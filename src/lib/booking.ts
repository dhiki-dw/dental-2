import "server-only";
import { createHmac, randomBytes } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { clinicNow, DAY_KEYS, toMinutes, toTime } from "./clock";
import { business, hours, services } from "./site";

const SLOT_MINUTES = 30;
/** Chairs available per slot. */
const SLOT_CAPACITY = 2;
const BOOKING_WINDOW_DAYS = 90;

const serviceSlugs: [string, ...string[]] = ["not-sure", ...services.map((s) => s.slug)];

export const bookingSchema = z.object({
  service: z.enum(serviceSlugs, { error: "Choose a service" }),
  date: z.iso.date({ error: "Choose a date" }),
  time: z.string({ error: "Choose a time" }).regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a time"),
  firstName: z.string({ error: "Enter your first name" }).trim().min(1, "Enter your first name").max(60),
  lastName: z.string({ error: "Enter your last name" }).trim().min(1, "Enter your last name").max(60),
  email: z.email({ error: "Enter a valid email" }).max(120),
  phone: z
    .string({ error: "Enter your phone number" })
    .trim()
    .transform((v) => v.replace(/[^\d+]/g, ""))
    .pipe(z.string().regex(/^\+?1?\d{10}$/, "Enter a 10-digit US phone number")),
  patientType: z.enum(["new", "returning"], { error: "Tell us if you've visited before" }),
  insurance: z.string().trim().max(100).optional().default(""),
  notes: z.string().trim().max(1000, "Keep notes under 1,000 characters").optional().default(""),
  smsOptIn: z.boolean().optional().default(false),
  consent: z.literal(true, { error: "Please agree so we can contact you" }),
  // Spam protection: honeypot must stay empty, and a human takes more than 3 seconds to fill the form.
  website: z.string().max(0).optional().default(""),
  startedAt: z.number({ error: "Please reload the page and try again" }).int().positive(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export type Booking = Omit<BookingInput, "website" | "startedAt" | "consent"> & {
  id: string;
  status: "requested" | "confirmed" | "cancelled";
  createdAt: string;
  source: string;
};

/* ---------- time helpers (all clinic times are America/Chicago) ---------- */

function dayDiff(a: string, b: string) {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** All slots the clinic offers on a date, ignoring existing bookings. */
export function slotsForDate(date: string, now = new Date()): string[] {
  const weekday = DAY_KEYS[new Date(`${date}T00:00:00Z`).getUTCDay()];
  const day = hours.find((h) => h.day === weekday);
  if (!day?.opens || !day.closes) return [];

  const today = clinicNow(now);
  const ahead = dayDiff(today.date, date);
  if (ahead < 0 || ahead > BOOKING_WINDOW_DAYS) return [];

  const slots: string[] = [];
  // Last appointment starts 60 minutes before closing.
  for (let m = toMinutes(day.opens); m <= toMinutes(day.closes) - 60; m += SLOT_MINUTES) {
    // Same-day: need at least 90 minutes' notice.
    if (ahead === 0 && m < today.minutes + 90) continue;
    slots.push(toTime(m));
  }
  return slots;
}

/* ---------- storage: a JSON file, written atomically behind a mutex ---------- */

const bookingsFile = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.BOOKINGS_FILE || "data/bookings.json");
let queue: Promise<unknown> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = queue.then(fn, fn);
  queue = run.catch(() => undefined);
  return run;
}

export async function readBookings(): Promise<Booking[]> {
  try {
    return JSON.parse(await readFile(bookingsFile, "utf8")) as Booking[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw err;
  }
}

async function writeBookings(list: Booking[]) {
  await mkdir(path.dirname(bookingsFile), { recursive: true });
  const tmp = `${bookingsFile}.${process.pid}.tmp`;
  await writeFile(tmp, JSON.stringify(list, null, 2));
  await rename(tmp, bookingsFile);
}

export async function availability(date: string) {
  const offered = slotsForDate(date);
  if (!offered.length) return [];
  const taken = new Map<string, number>();
  for (const b of await readBookings()) {
    if (b.date === date && b.status !== "cancelled") taken.set(b.time, (taken.get(b.time) ?? 0) + 1);
  }
  return offered.map((time) => ({ time, available: (taken.get(time) ?? 0) < SLOT_CAPACITY }));
}

export class SlotUnavailableError extends Error {}

function referenceId() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  return "CMX-" + Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

export function createBooking(input: BookingInput, source: string): Promise<Booking> {
  return withLock(async () => {
    if (!slotsForDate(input.date).includes(input.time)) throw new SlotUnavailableError("That time isn't offered.");
    const list = await readBookings();
    const taken = list.filter((b) => b.date === input.date && b.time === input.time && b.status !== "cancelled").length;
    if (taken >= SLOT_CAPACITY) throw new SlotUnavailableError("That time was just taken.");

    const { website: _hp, startedAt: _s, consent: _c, ...data } = input;
    const booking: Booking = { ...data, id: referenceId(), status: "requested", createdAt: new Date().toISOString(), source };
    list.push(booking);
    await writeBookings(list);
    return booking;
  });
}

/* ---------- outbound webhook (email, CRM, Slack, Zapier, n8n ...) ---------- */

export async function notifyWebhook(booking: Booking) {
  const url = process.env.BOOKING_WEBHOOK_URL;
  if (!url) return;
  const body = JSON.stringify({ event: "booking.requested", practice: business.name, booking });
  const headers: Record<string, string> = { "content-type": "application/json" };
  if (process.env.BOOKING_WEBHOOK_SECRET) {
    headers["x-clingmax-signature"] = createHmac("sha256", process.env.BOOKING_WEBHOOK_SECRET).update(body).digest("hex");
  }
  try {
    await fetch(url, { method: "POST", headers, body, signal: AbortSignal.timeout(5000) });
  } catch (err) {
    // The booking is already saved; a failed notification must not fail the patient's request.
    console.error("[booking] webhook failed", booking.id, err);
  }
}

/* ---------- simple in-memory rate limit (per server instance) ---------- */

const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}
