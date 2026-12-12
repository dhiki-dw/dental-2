"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { clinicNow, to12h } from "@/lib/clock";
import { business, formatUSD, hours, insurers, services } from "@/lib/site";
import { Arrow, ServiceIcon } from "./Icons";

type Slot = { time: string; available: boolean };
type Errors = Partial<Record<string, string[]>>;
type Result = { id: string; date: string; time: string; service: string };

const openDays = new Set(hours.filter((h) => h.opens).map((h) => h.day));
const DAY_KEYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const;

function nextDays(n: number) {
  const start = new Date(`${clinicNow().date}T12:00:00Z`);
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(start);
    d.setUTCDate(d.getUTCDate() + i);
    const iso = d.toISOString().slice(0, 10);
    return {
      iso,
      open: openDays.has(DAY_KEYS[d.getUTCDay()]),
      dow: i === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" }),
      day: d.getUTCDate(),
      month: d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
    };
  });
}

const longDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });

export function BookingForm() {
  const params = useSearchParams();
  const initialService = services.some((s) => s.slug === params.get("service")) ? params.get("service")! : "";
  const [service, setService] = useState(initialService);
  const [days, setDays] = useState<ReturnType<typeof nextDays>>([]);
  const [date, setDate] = useState(params.get("date") ?? "");
  const [time, setTime] = useState(params.get("time") ?? "");
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [patientType, setPatientType] = useState<"new" | "returning">("new");
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    const list = nextDays(28);
    setDays(list);
    if (!params.get("date")) setDate(list.find((d) => d.open)?.iso ?? "");
  }, [params]);

  useEffect(() => {
    if (!date) return;
    const ctrl = new AbortController();
    setSlotsLoading(true);
    fetch(`/api/availability?date=${date}`, { signal: ctrl.signal })
      .then((r) => r.json())
      .then((j) => {
        setSlots(j.slots ?? []);
        setTime((t) => (j.slots?.some((s: Slot) => s.time === t && s.available) ? t : ""));
      })
      .catch(() => {})
      .finally(() => setSlotsLoading(false));
    return () => ctrl.abort();
  }, [date]);

  function clearError(name: string) {
    if (!name || !errors[name]) return;
    setErrors(({ [name]: _gone, ...rest }) => rest);
  }

  const svc = useMemo(() => services.find((s) => s.slug === service), [service]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      service,
      date,
      time,
      firstName: String(fd.get("firstName") ?? ""),
      lastName: String(fd.get("lastName") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      patientType,
      insurance: String(fd.get("insurance") ?? ""),
      notes: String(fd.get("notes") ?? ""),
      smsOptIn: fd.get("smsOptIn") === "on",
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
    };

    setSubmitting(true);
    setFormError("");
    setErrors({});
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (res.ok && json.ok) {
        setResult(json);
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.dispatchEvent(new CustomEvent("clingmax:booked", { detail: { service } }));
        return;
      }
      setErrors(json.fieldErrors ?? {});
      setFormError(json.error ?? "Please check the form.");
      if (res.status === 409) {
        setTime("");
        const r = await fetch(`/api/availability?date=${date}`);
        setSlots((await r.json()).slots ?? []);
      }
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>(".has-error input, .has-error select, .form-alert")?.focus());
    } catch {
      setFormError(`We couldn't reach the server. Please call us at ${business.phoneDisplay}.`);
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    const s = services.find((x) => x.slug === result.service);
    return (
      <div className="form success" role="status">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="54" fill="#cbe7fa" />
          <path d="m38 62 15 15 30-32" fill="none" stroke="#0c2238" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" className="draw" />
        </svg>
        <h2>You&rsquo;re on the books.</h2>
        <p className="lede" style={{ marginInline: "auto" }}>
          {s ? s.name : "Your visit"} on <strong>{longDate(result.date)}</strong> at <strong>{to12h(result.time)}</strong>.
          We&rsquo;ll text and email to confirm within one business hour.
        </p>
        <div className="success__ref">{result.id}</div>
        <p className="muted">Keep this reference handy. Need to change something? Call {business.phoneDisplay}.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 24 }}>
          <Link className="btn" href="/contact">Directions & parking</Link>
          <Link className="btn btn--ghost" href="/">Back to home</Link>
        </div>
      </div>
    );
  }

  const err = (k: string) => errors[k]?.[0];

  return (
    <div className="book-layout">
      <form
        ref={formRef}
        className="form"
        onSubmit={onSubmit}
        onInput={(e) => clearError((e.target as HTMLInputElement).name)}
        noValidate aria-describedby={formError ? "form-error" : undefined}>
        {formError && <div id="form-error" className="form-alert" role="alert" tabIndex={-1}>{formError}</div>}

        <fieldset>
          <legend><span className="n">1</span> What can we help with?</legend>
          <div className="service-picker">
            {[...services.map((s) => ({ slug: s.slug, name: s.name, icon: s.icon })), { slug: "not-sure", name: "Not sure yet", icon: "shield" as const }].map((s) => (
              <div className="service-opt" key={s.slug}>
                <input type="radio" name="service" id={`svc-${s.slug}`} value={s.slug} checked={service === s.slug} onChange={() => { setService(s.slug); clearError("service"); }} />
                <label htmlFor={`svc-${s.slug}`}><ServiceIcon name={s.icon} />{s.name}</label>
              </div>
            ))}
          </div>
          {err("service") && <p className="error">{err("service")}</p>}
        </fieldset>

        <fieldset>
          <legend><span className="n">2</span> Pick a day & time</legend>
          <div className="days" role="group" aria-label="Day">
            {days.map((d) => (
              <button key={d.iso} type="button" className="day" disabled={!d.open} aria-pressed={date === d.iso} onClick={() => setDate(d.iso)} aria-label={`${longDate(d.iso)}${d.open ? "" : ", closed"}`}>
                <span>{d.dow}</span>
                <b>{d.day}</b>
                <span>{d.month}</span>
              </button>
            ))}
          </div>
          <div className="slots" role="group" aria-label="Time (Central Time)">
            {slotsLoading || !slots
              ? Array.from({ length: 8 }, (_, i) => <div key={i} className="skeleton" />)
              : slots.length === 0
                ? <p className="muted" style={{ gridColumn: "1 / -1" }}>No times left on this day. Try the next one, or call for same-day emergencies.</p>
                : slots.map((s) => (
                    <button key={s.time} type="button" className="slot" disabled={!s.available} aria-pressed={time === s.time} onClick={() => { setTime(s.time); clearError("time"); }}>
                      {to12h(s.time)}
                    </button>
                  ))}
          </div>
          {(err("time") || err("date")) && <p className="error" style={{ marginTop: 10 }}>{err("time") ?? err("date")}</p>}
        </fieldset>

        <fieldset>
          <legend><span className="n">3</span> About you</legend>
          <div style={{ display: "grid", gap: 16 }}>
            <div className="field">
              <span className="label" id="pt-label">Have you visited ClingMax before?</span>
              <div className="segmented" role="radiogroup" aria-labelledby="pt-label">
                <input type="radio" id="pt-new" name="patientType" checked={patientType === "new"} onChange={() => setPatientType("new")} />
                <label htmlFor="pt-new">I&rsquo;m new</label>
                <input type="radio" id="pt-ret" name="patientType" checked={patientType === "returning"} onChange={() => setPatientType("returning")} />
                <label htmlFor="pt-ret">I&rsquo;ve been before</label>
              </div>
            </div>
            <div className="grid-2">
              <Field name="firstName" label="First name" autoComplete="given-name" error={err("firstName")} />
              <Field name="lastName" label="Last name" autoComplete="family-name" error={err("lastName")} />
              <Field name="email" label="Email" type="email" autoComplete="email" error={err("email")} />
              <Field name="phone" label="Mobile phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(512) 555-0100" error={err("phone")} />
            </div>
            <div className="field">
              <label htmlFor="insurance">Dental insurance <span className="muted">(optional)</span></label>
              <input className="input" id="insurance" name="insurance" list="insurers" placeholder="e.g. Delta Dental PPO, or 'none'" />
              <datalist id="insurers">{insurers.map((i) => <option key={i} value={i} />)}<option value="No insurance" /><option value="ClingMax Club member" /></datalist>
              <span className="hint">We&rsquo;ll check your benefits before your visit.</span>
            </div>
            <div className={`field${err("notes") ? " has-error" : ""}`}>
              <label htmlFor="notes">Anything we should know? <span className="muted">(optional)</span></label>
              <textarea className="textarea" id="notes" name="notes" maxLength={1000} placeholder="e.g. upper-left molar hurts when I chew; nervous about the dentist" />
              <span className="hint">Please don&rsquo;t include sensitive medical history here; we&rsquo;ll go over it privately at your visit.</span>
              {err("notes") && <span className="error">{err("notes")}</span>}
            </div>
            <div className="hp" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <label className="check"><input type="checkbox" name="smsOptIn" /> <span>Text me appointment reminders. Msg & data rates may apply; reply STOP to opt out.</span></label>
            <label className={`check${err("consent") ? " has-error" : ""}`}>
              <input type="checkbox" name="consent" required aria-invalid={!!err("consent")} />
              <span>I agree that ClingMax Dental may contact me about this request, per the <Link href="/privacy">privacy policy</Link>.</span>
            </label>
            {err("consent") && <p className="error">{err("consent")}</p>}
          </div>
        </fieldset>

        <button className="btn btn--coral" type="submit" disabled={submitting} style={{ width: "100%", minHeight: 58, fontSize: "1.06rem" }}>
          {submitting ? "Booking…" : <>Request this appointment <Arrow className="arrow" /></>}
        </button>
        <p className="muted" style={{ fontSize: "0.86rem", textAlign: "center", marginTop: 14 }}>
          No payment needed. Having a dental emergency right now? Call <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>.
        </p>
      </form>

      <aside className="summary-card" aria-label="Appointment summary">
        <h2>Your visit</h2>
        <dl>
          <div><dt>Treatment</dt><dd>{svc?.name ?? (service === "not-sure" ? "Exam & advice" : <span className="muted">Choose a service</span>)}</dd></div>
          <div><dt>When</dt><dd>{date ? longDate(date) : "—"}{time ? ` · ${to12h(time)}` : ""}</dd></div>
          <div><dt>Typical length</dt><dd>{svc?.duration ?? "45–60 minutes"}</dd></div>
          <div><dt>Starting price</dt><dd>{svc ? formatUSD(svc.priceFrom) : "Quoted at your visit"}</dd></div>
          <div><dt>Insurance</dt><dd>{svc?.insurance ?? "We check your benefits before you arrive."}</dd></div>
          <div><dt>Where</dt><dd>{business.address.street}<br />{business.address.city}, {business.address.region} {business.address.postalCode}</dd></div>
        </dl>
        <p className="muted" style={{ margin: 0, fontSize: "0.88rem" }}>{business.parking}</p>
      </aside>
    </div>
  );
}

function Field({ name, label, error, ...rest }: { name: string; label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={`field${error ? " has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input className="input" id={name} name={name} required aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} {...rest} />
      {error && <span className="error" id={`${name}-err`}>{error}</span>}
    </div>
  );
}
