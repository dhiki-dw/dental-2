import type { Service } from "@/lib/site";

type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export function LogoMark({ className }: P) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#0c2238" />
      <path d="M11 14.5c0-3 2.4-5 5.2-5 1.6 0 2.6.7 3.8.7s2.2-.7 3.8-.7c2.8 0 5.2 2 5.2 5 0 3.6-1.4 6-2 9.6-.5 3.1-1 6.4-2.9 6.4-2.1 0-1.7-6.2-4.1-6.2s-2 6.2-4.1 6.2c-1.9 0-2.4-3.3-2.9-6.4-.6-3.6-2-6-2-9.6Z" fill="#fcfeff" />
      <path d="M14.5 16.2c1.6 1.6 3.4 2.4 5.5 2.4s3.9-.8 5.5-2.4" stroke="#ff6f4f" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function ServiceIcon({ name, className }: { name: Service["icon"]; className?: string }) {
  switch (name) {
    case "shield":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m8.5 12 2.4 2.4 4.6-4.8" /></svg>);
    case "spark":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" /><circle cx="12" cy="12" r="2.2" /></svg>);
    case "root":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M6.5 7.5C6.5 5 8.3 3.5 10.2 3.5c.8 0 1.2.3 1.8.3s1-.3 1.8-.3c1.9 0 3.7 1.5 3.7 4 0 1.7-.6 2.8-1 4H7.5c-.4-1.2-1-2.3-1-4Z" /><path d="M9 14.5h6M9.8 17.5h4.4M10.6 20.5h2.8" /></svg>);
    case "align":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M3.5 10c2.5-3 5.5-4.5 8.5-4.5s6 1.5 8.5 4.5" /><path d="M5 13.5c2.1 2.3 4.5 3.5 7 3.5s4.9-1.2 7-3.5" /><path d="M8 8.2v2.6M12 7.5v3M16 8.2v2.6" /></svg>);
    case "bolt":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z" /></svg>);
    case "layers":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M7 4.5h7.5a3 3 0 0 1 3 3V17a2.5 2.5 0 0 1-2.5 2.5H9.5A2.5 2.5 0 0 1 7 17V4.5Z" /><path d="M4.5 7v10.5A2.5 2.5 0 0 0 7 20" /></svg>);
    case "canal":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><path d="M6.5 7C6.5 4.6 8.3 3 10.2 3c.8 0 1.2.3 1.8.3s1-.3 1.8-.3C15.7 3 17.5 4.6 17.5 7c0 2.7-1.1 4.5-1.5 7.2-.4 2.4-.8 6.8-2.2 6.8-1.6 0-1-5.2-1.8-5.2s-.2 5.2-1.8 5.2C8.8 21 8.4 16.6 8 14.2 7.6 11.5 6.5 9.7 6.5 7Z" /><path d="M10.5 8.5v4M13.5 8.5v4" /></svg>);
    case "kids":
      return (<svg viewBox="0 0 24 24" className={className} {...base}><circle cx="12" cy="12" r="8.5" /><path d="M8.5 13.5c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2" /><path d="M9 9.5h.01M15 9.5h.01" strokeWidth="2.6" /></svg>);
  }
}

export function Check({ className }: P) {
  return (<svg viewBox="0 0 24 24" className={className} {...base} strokeWidth={2.2}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>);
}

export function Arrow({ className }: P) {
  return (<svg viewBox="0 0 24 24" width="18" height="18" className={className} {...base} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
}

export function Phone({ className }: P) {
  return (<svg viewBox="0 0 24 24" width="18" height="18" className={className} {...base}><path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z" /></svg>);
}

export function Calendar({ className }: P) {
  return (<svg viewBox="0 0 24 24" width="22" height="22" className={className} {...base}><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="m9 15 2 2 4-4" /></svg>);
}

export function Pin({ className }: P) {
  return (<svg viewBox="0 0 24 24" width="18" height="18" className={className} {...base}><path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 0 1 18.5 10c0 5.4-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></svg>);
}

/** Decorative smile arc used in CTA bands. */
export function SmileArc({ className }: P) {
  return (
    <svg viewBox="0 0 300 160" className={className} aria-hidden="true">
      <path d="M20 30c30 70 80 110 130 110S250 100 280 30" fill="none" stroke="#0c2238" strokeWidth="26" strokeLinecap="round" />
    </svg>
  );
}
