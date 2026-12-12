"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { clinicNow, to12h } from "@/lib/clock";
import { Calendar } from "./Icons";

function addDays(date: string, n: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/** Asks the availability API for the first open slot in the next week. */
export function NextSlot() {
  const [label, setLabel] = useState<string | null>(null);
  const [href, setHref] = useState("/book");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const today = clinicNow().date;
      for (let i = 0; i < 8 && !cancelled; i++) {
        const date = addDays(today, i);
        try {
          const res = await fetch(`/api/availability?date=${date}`);
          const json = await res.json();
          const slot = json.slots?.find((s: { available: boolean }) => s.available);
          if (slot) {
            const day = i === 0 ? "Today" : i === 1 ? "Tomorrow" : new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", timeZone: "UTC" });
            if (!cancelled) {
              setLabel(`${day}, ${to12h(slot.time)}`);
              setHref(`/book?date=${date}&time=${slot.time}`);
            }
            return;
          }
        } catch {
          return;
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <Link className="next-slot" href={href}>
      <span className="next-slot__icon"><Calendar /></span>
      <span>
        <span className="next-slot__label">Next opening</span>
        <span className="next-slot__value" style={{ display: "block" }}>{label ?? "Checking the schedule…"}</span>
      </span>
      <span aria-hidden="true" style={{ fontSize: 22 }}>→</span>
    </Link>
  );
}
