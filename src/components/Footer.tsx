import Link from "next/link";
import { business, fullAddress, hours, services } from "@/lib/site";
import { to12h } from "@/lib/clock";
import { LogoMark } from "./Icons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href="/" className="logo">
              <LogoMark />
              <span>ClingMax<small>Dental · Austin</small></span>
            </Link>
            <address style={{ fontStyle: "normal" }}>
              <strong style={{ color: "#fff" }}>{business.name}</strong><br />
              <a href={business.mapsUrl} target="_blank" rel="noopener">{fullAddress()}</a><br />
              <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a> · <a href={`mailto:${business.email}`}>{business.email}</a>
            </address>
          </div>
          <div>
            <h3>Services</h3>
            <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
          </div>
          <div>
            <h3>Practice</h3>
            <ul>
              <li><Link href="/book">Book an appointment</Link></li>
              <li><Link href="/pricing">Pricing & insurance</Link></li>
              <li><Link href="/about">Our dentists</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Directions & parking</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </div>
          <div>
            <h3>Hours</h3>
            <ul>
              {hours.map((h) => (
                <li key={h.day}>{h.label.slice(0, 3)} · {h.opens && h.closes ? `${to12h(h.opens)}–${to12h(h.closes)}` : "Closed"}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="footer__big" aria-hidden="true">hold on to your smile</p>
        <div className="footer__legal">
          <span>© {year} {business.legalName}. All rights reserved.</span>
          <span>Serving {business.areaServed.slice(0, 5).join(", ")} & greater Austin, TX.</span>
        </div>
      </div>
    </footer>
  );
}
