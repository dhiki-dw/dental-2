"use client";
import { useEffect, useState } from "react";
import { clinicNow, to12h } from "@/lib/clock";
import { hours } from "@/lib/site";

export function HoursTable() {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(clinicNow().day), []);
  return (
    <table className="hours">
      <caption className="sr-only">Opening hours (Central Time)</caption>
      <tbody>
        {hours.map((h) => (
          <tr key={h.day} className={today === h.day ? "is-today" : undefined}>
            <td>{h.label}</td>
            <td>{h.opens && h.closes ? <><time>{to12h(h.opens)}</time> – <time>{to12h(h.closes)}</time></> : "Closed"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
