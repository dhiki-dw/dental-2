import { hours, type DayKey } from "./site";

export const TIME_ZONE = "America/Chicago";
export const DAY_KEYS: DayKey[] = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export const toMinutes = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
export const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** "13:30" → "1:30 PM" */
export function to12h(t: string) {
  const m = toMinutes(t);
  const h = Math.floor(m / 60);
  const min = m % 60;
  return `${((h + 11) % 12) + 1}${min ? `:${String(min).padStart(2, "0")}` : ""} ${h < 12 ? "AM" : "PM"}`;
}

/** Current date ("YYYY-MM-DD"), weekday and minutes-since-midnight at the clinic. */
export function clinicNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  return {
    date,
    day: DAY_KEYS[new Date(`${date}T00:00:00Z`).getUTCDay()],
    minutes: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** Human status like "Open now · until 7 PM" or "Closed · opens Mon 8 AM". */
export function openStatus(now = new Date()) {
  const { day, minutes } = clinicNow(now);
  const today = hours.find((h) => h.day === day);
  if (today?.opens && today.closes && minutes >= toMinutes(today.opens) && minutes < toMinutes(today.closes)) {
    return { open: true, text: `Open now · until ${to12h(today.closes)}` };
  }
  if (today?.opens && minutes < toMinutes(today.opens)) {
    return { open: false, text: `Opens today at ${to12h(today.opens)}` };
  }
  const start = DAY_KEYS.indexOf(day);
  for (let i = 1; i <= 7; i++) {
    const next = hours.find((h) => h.day === DAY_KEYS[(start + i) % 7]);
    if (next?.opens) return { open: false, text: `Closed · opens ${i === 1 ? "tomorrow" : next.label} at ${to12h(next.opens)}` };
  }
  return { open: false, text: "Closed" };
}
