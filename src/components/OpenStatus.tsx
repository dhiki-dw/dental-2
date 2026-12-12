"use client";
import { useEffect, useState } from "react";
import { openStatus } from "@/lib/clock";

export function OpenStatus() {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(openStatus());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span aria-live="polite">
      <span className={`open-dot${s && !s.open ? " open-dot--closed" : ""}`} aria-hidden="true" />
      {s?.text ?? "Mon–Thu 8–7 · Fri 8–3 · Sat 9–2"}
    </span>
  );
}
