import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { bookingSchema, createBooking, notifyWebhook, rateLimited, readBookings, SlotUnavailableError } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MIN_FILL_MS = 3000;

function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/** POST /api/bookings: create an appointment request. */
export async function POST(req: NextRequest) {
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Send JSON." }, { status: 415 });
  }
  if (rateLimited(clientIp(req))) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please call us at (512) 555-0142." },
      { status: 429, headers: { "retry-after": "600" } },
    );
  }

  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(payload);
  if (!parsed.success) {
    const { fieldErrors } = z.flattenError(parsed.error);
    // Bots that trip the honeypot get a generic success so they learn nothing.
    if (fieldErrors.website) return NextResponse.json({ ok: true, id: "CMX-RECEIVED" }, { status: 201 });
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }
  if (Date.now() - parsed.data.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true, id: "CMX-RECEIVED" }, { status: 201 });
  }

  try {
    const booking = await createBooking(parsed.data, req.headers.get("referer") ?? "website");
    await notifyWebhook(booking);
    return NextResponse.json(
      { ok: true, id: booking.id, date: booking.date, time: booking.time, service: booking.service },
      { status: 201 },
    );
  } catch (err) {
    if (err instanceof SlotUnavailableError) {
      return NextResponse.json(
        { ok: false, error: `${err.message} Please pick another time.`, fieldErrors: { time: ["Pick another time"] } },
        { status: 409 },
      );
    }
    console.error("[booking] failed", err);
    return NextResponse.json({ ok: false, error: "Something went wrong. Please call (512) 555-0142." }, { status: 500 });
  }
}

/** GET /api/bookings: list bookings (staff only, Authorization: Bearer ADMIN_API_TOKEN). */
export async function GET(req: NextRequest) {
  const token = process.env.ADMIN_API_TOKEN;
  const given = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  const ok =
    !!token && token !== "change-me-to-a-long-random-string" && given.length === token.length &&
    timingSafeEqual(Buffer.from(given), Buffer.from(token));
  if (!ok) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });

  const date = req.nextUrl.searchParams.get("date");
  const list = await readBookings();
  const bookings = (date ? list.filter((b) => b.date === date) : list).sort((a, b) =>
    `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`),
  );
  return NextResponse.json({ ok: true, count: bookings.length, bookings });
}
