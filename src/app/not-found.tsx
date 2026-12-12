import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head" style={{ minHeight: "50vh" }}>
      <div className="container">
        <p className="eyebrow">404</p>
        <h1>This page <em className="wonk">slipped out.</em></h1>
        <p className="lede">Unlike our implants. Let&rsquo;s get you somewhere useful.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="btn btn--coral" href="/book">Book a visit</Link>
          <Link className="btn btn--ghost" href="/services">Browse services</Link>
        </div>
      </div>
    </section>
  );
}
