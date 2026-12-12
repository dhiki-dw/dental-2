import { NextResponse, type NextRequest } from "next/server";
import { availability } from "@/lib/booking";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** GET /api/availability?date=YYYY-MM-DD → open appointment times for that day (clinic time, America/Chicago). */
export async function GET(req: NextRequest) {
  const date = req.nextUrl.searchParams.get("date") ?? "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) {
    return NextResponse.json({ ok: false, error: "Use ?date=YYYY-MM-DD" }, { status: 400 });
  }
  const slots = await availability(date);
  return NextResponse.json(
    { ok: true, date, timeZone: "America/Chicago", slots },
    { headers: { "cache-control": "no-store" } },
  );
}
