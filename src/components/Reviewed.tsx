import { CONTENT_UPDATED, MEDICAL_REVIEWER } from "@/lib/site";

/** "Medically reviewed by" byline: visible E-E-A-T signal that matches the JSON-LD reviewedBy. */
export function Reviewed() {
  const date = new Date(`${CONTENT_UPDATED}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const initials = MEDICAL_REVIEWER.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("");
  return (
    <p className="reviewed">
      <span className="dot" aria-hidden="true">{initials}</span>
      <span>
        Medically reviewed by <b><a href={`/about#${MEDICAL_REVIEWER.slug}`}>{MEDICAL_REVIEWER.name}, {MEDICAL_REVIEWER.credentials}</a></b> · Updated <time dateTime={CONTENT_UPDATED}>{date}</time>
      </span>
    </p>
  );
}
