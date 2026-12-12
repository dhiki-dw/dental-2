"use client";
import Link from "next/link";
import { useState } from "react";
import { formatUSD, services } from "@/lib/site";
import { Arrow } from "./Icons";

type Match = { label: string; service: string; urgency: "Today" | "This week" | "When convenient"; advice: string };

const symptoms: Match[] = [
  { label: "My tooth hurts", service: "emergency-dentist", urgency: "Today", advice: "Throbbing or lingering pain usually means inflammation or infection inside the tooth. We'll find the cause with an X-ray and get you out of pain today." },
  { label: "I chipped or broke a tooth", service: "emergency-dentist", urgency: "Today", advice: "Save any pieces in milk. Small chips can often be bonded in one visit; larger breaks may need a crown." },
  { label: "My face or gum is swollen", service: "emergency-dentist", urgency: "Today", advice: "Swelling can signal an abscess. Call us now. If you have a fever or trouble swallowing or breathing, go to the ER first." },
  { label: "Cold drinks make it zing", service: "root-canal-therapy", urgency: "This week", advice: "Short, sharp sensitivity is often exposed dentin or a small cavity. Pain that lingers after the cold is gone may need a root canal. An exam tells which." },
  { label: "I'm missing a tooth", service: "dental-implants", urgency: "When convenient", advice: "Neighboring teeth slowly drift into a gap, so it's worth planning a replacement. An implant is the closest thing to a natural tooth." },
  { label: "My teeth are crooked", service: "clear-aligners", urgency: "When convenient", advice: "Most crowding and spacing can be fixed with clear aligners in 6–18 months. A 3D scan shows your result before you commit." },
  { label: "My teeth look yellow", service: "teeth-whitening", urgency: "When convenient", advice: "Professional whitening lifts years of coffee and tea staining in a single visit. If it's chips or shape too, veneers might fit better." },
  { label: "I want a smile makeover", service: "porcelain-veneers", urgency: "When convenient", advice: "Veneers change color, shape and length at once. We design your new smile digitally and let you test-drive it first." },
  { label: "My gums bleed when I brush", service: "checkups-and-cleanings", urgency: "This week", advice: "Bleeding gums are the first sign of gum disease, and the early stage is fully reversible with a professional cleaning." },
  { label: "I'm just due for a cleaning", service: "checkups-and-cleanings", urgency: "When convenient", advice: "Every six months keeps small problems small. Most PPO plans cover it in full." },
  { label: "My child needs a first visit", service: "family-and-kids-dentistry", urgency: "When convenient", advice: "Bring them by age one or within six months of the first tooth. We keep it short, playful and pain-free." },
];

export function SymptomFinder() {
  const [picked, setPicked] = useState<Match | null>(null);
  const svc = picked ? services.find((s) => s.slug === picked.service) : null;

  return (
    <div className="finder reveal">
      <div>
        <p className="eyebrow">Not sure what you need?</p>
        <h2 style={{ fontSize: "clamp(1.8rem, 3.4vw, 2.8rem)" }}>
          Tell us what&rsquo;s going on. <em className="wonk">We&rsquo;ll point the way.</em>
        </h2>
        <p className="muted" style={{ marginBottom: 24 }}>Tap the one that sounds most like you.</p>
        <div className="chips" role="group" aria-label="Symptoms">
          {symptoms.map((s) => (
            <button key={s.label} type="button" className="chip" aria-pressed={picked?.label === s.label} onClick={() => setPicked(s)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="finder__result" aria-live="polite">
        {picked && svc ? (
          <div key={picked.label} className="fade-in" style={{ display: "contents" }}>
            <div>
              <div className="finder__meta">
                <span className={`pill ${picked.urgency === "Today" ? "pill--hot" : "pill--sky"}`}>Be seen: {picked.urgency}</span>
                <span className="pill">From {formatUSD(svc.priceFrom)}</span>
              </div>
              <h3>{svc.name}</h3>
              <p>{picked.advice}</p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn btn--coral" href={`/book?service=${svc.slug}`}>
                Book {picked.urgency === "Today" ? "today" : "this"} <Arrow className="arrow" />
              </Link>
              <Link className="btn btn--ghost-light" href={`/services/${svc.slug}`}>Learn more</Link>
            </div>
          </div>
        ) : (
          <div className="finder__empty">
            <div>
              <svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true" style={{ margin: "0 auto 16px" }}>
                <circle cx="60" cy="60" r="44" fill="none" stroke="#8bc8f0" strokeWidth="2" strokeDasharray="4 8" className="orbit" style={{ transformOrigin: "60px 60px" }} />
                <path d="M42 52c0-6 4.6-10 10-10 3 0 4.8 1.2 8 1.2s5-1.2 8-1.2c5.4 0 10 4 10 10 0 7-2.8 11.6-4 18.6-1 6-2 12.4-5.6 12.4-4 0-3.4-12-8.4-12s-4.4 12-8.4 12c-3.6 0-4.6-6.4-5.6-12.4-1.2-7-4-11.6-4-18.6Z" fill="#fcfeff" />
              </svg>
              <p style={{ margin: 0 }}>Pick a symptom to see the likely treatment, how soon to come in, and the starting price.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
