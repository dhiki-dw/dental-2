import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HoursTable } from "@/components/HoursTable";
import { Arrow, Pin } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbEntity, graph, webPageEntity } from "@/lib/schema";
import { business, fullAddress } from "@/lib/site";

const description = `ClingMax Dental is at ${fullAddress()}, in South Austin near Zilker and Bouldin Creek. Free covered parking. Call ${business.phoneDisplay}. Open Mon–Thu 8–7, Fri 8–3, Sat 9–2.`;

export const metadata: Metadata = {
  title: "Directions, Hours & Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Visit ClingMax Dental, South Lamar, Austin", description, url: "/contact" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Visit", path: "/contact" }];

export default function Contact() {
  return (
    <>
      <JsonLd data={graph(webPageEntity({ path: "/contact", name: "Contact ClingMax Dental", description, type: "ContactPage" }), breadcrumbEntity(crumbs))} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Visit</p>
          <h1>Find us on <em className="wonk">South Lamar.</em></h1>
          <p className="lede">{description}</p>
        </div>
      </section>
      <section className="section--tight">
        <div className="container visit">
          <div className="visit__card">
            <h2 style={{ fontSize: "1.6rem" }}>{business.name}</h2>
            <address style={{ fontStyle: "normal", marginBottom: 16 }}>
              <p style={{ display: "flex", gap: 10, fontWeight: 600, margin: 0 }}><Pin /> {fullAddress()}</p>
            </address>
            <p><strong>Phone:</strong> <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a><br />
              <strong>Text:</strong> <a href={`sms:${business.sms}`}>(512) 555-0143</a><br />
              <strong>Email:</strong> <a href={`mailto:${business.email}`}>{business.email}</a></p>
            <h3 style={{ fontSize: "1.2rem", marginTop: 24 }}>Hours (Central Time)</h3>
            <HoursTable />
            <h3 style={{ fontSize: "1.2rem" }}>Getting here</h3>
            <p><strong>Parking:</strong> {business.parking}</p>
            <p><strong>Transit:</strong> {business.transit}</p>
            <p><strong>Neighborhood:</strong> {business.neighborhood}. We see patients from {business.areaServed.join(", ")}.</p>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a className="btn" href={business.mapsUrl} target="_blank" rel="noopener">Open in Google Maps</a>
              <Link className="btn btn--coral" href="/book">Book online <Arrow className="arrow" /></Link>
            </div>
          </div>
          <div className="visit__map" style={{ minHeight: 600 }}>
            <iframe title={`Map to ${business.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress())}&z=15&output=embed`} />
          </div>
        </div>
      </section>
    </>
  );
}
