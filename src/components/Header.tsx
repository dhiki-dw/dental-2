"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { business } from "@/lib/site";
import { Arrow, LogoMark, Phone } from "./Icons";
import { OpenStatus } from "./OpenStatus";

const links = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing & Insurance" },
  { href: "/about", label: "Our Dentists" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Visit" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="utility">
        <div className="container">
          <div className="utility__items">
            <OpenStatus />
            <span>Same-day emergencies</span>
            <span lang="es">Hablamos español</span>
          </div>
          <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
        </div>
      </div>
      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container">
          <Link href="/" className="logo" aria-label={`${business.name} home`}>
            <LogoMark />
            <span>
              ClingMax
              <small>Dental · Austin</small>
            </span>
          </Link>
          <nav id="site-nav" className={`nav${open ? " is-open" : ""}`} aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={pathname.startsWith(l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="header__cta">
            <a className="header__phone" href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
            <Link className="btn btn--coral btn--sm" href="/book">
              Book a visit <Arrow className="arrow" />
            </Link>
            <button
              className="menu-btn"
              aria-expanded={open}
              aria-controls="site-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span style={open ? { transform: "translateY(3px) rotate(45deg)" } : undefined} />
              <span style={open ? { transform: "translateY(-3px) rotate(-45deg)" } : undefined} />
            </button>
          </div>
        </div>
      </header>
      <div className="mobile-bar">
        <a className="btn btn--ghost-light" href={`tel:${business.phone}`}><Phone /> Call</a>
        <Link className="btn btn--coral" href="/book">Book a visit</Link>
      </div>
    </>
  );
}
