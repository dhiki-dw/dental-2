import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { HeroArt } from "@/components/HeroArt";
import { HoursTable } from "@/components/HoursTable";
import { Arrow, Check, Pin, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { SymptomFinder } from "@/components/SymptomFinder";
import { faqEntity, graph, webPageEntity } from "@/lib/schema";
import { business, doctors, formatUSD, fullAddress, generalFaqs, insurers, membership, promises, quickFacts, services } from "@/lib/site";

export default function Home() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageEntity({ path: "/", name: "ClingMax Dental, South Austin Dentist", description: business.description, type: "WebPage" }),
          faqEntity(generalFaqs.slice(0, 6)),
        )}
      />

      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="eyebrow">Family, cosmetic &amp; implant dentistry · Austin, TX</p>
            <h1>
              <span className="line">Hold on to</span>{" "}
              <span className="line"><em className="wonk">your</em> smile.</span>
            </h1>
            <p className="lede">
              <strong>ClingMax Dental</strong> is a South Lamar dental practice in Austin, Texas, for checkups,
              implants, clear aligners and same-day emergencies. Open evenings and Saturdays, in-network with most PPO
              plans, with a written price before every procedure.
            </p>
            <div className="hero__actions">
              <Link className="btn btn--coral" href="/book">Book your visit <Arrow className="arrow" /></Link>
              <Link className="btn btn--ghost" href="/services/emergency-dentist">Dental emergency?</Link>
            </div>
            <ul className="trust">
              <li><Check /> Accepting new patients</li>
              <li><Check /> Most PPO insurance</li>
              <li><Check /> Mon–Thu until 7 PM &amp; Saturdays</li>
              <li><Check /> Se habla español</li>
            </ul>
          </div>
          <HeroArt />
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <span key={k}>
              {services.map((s) => <span key={s.slug}>{s.name}</span>)}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <SymptomFinder />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="services-h">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Services</p>
              <h2 id="services-h">Everything your mouth needs, <em className="wonk">under one roof.</em></h2>
              <p>From a six-month cleaning to a full implant, planned and done in-house by two dentists who&rsquo;ll still be here in ten years.</p>
            </div>
            <Link className="btn btn--ghost" href="/services">All services <Arrow className="arrow" /></Link>
          </div>
          <div className="cards">
            {services.map((s, i) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="card reveal" style={{ transitionDelay: `${(i % 4) * 70}ms` }}>
                <span className="card__icon"><ServiceIcon name={s.icon} /></span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="card__foot">
                  <span>From {formatUSD(s.priceFrom)}</span>
                  <span className="go" aria-hidden="true"><Arrow /></span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark" aria-labelledby="promise-h">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">The ClingMax promise</p>
              <h2 id="promise-h">Dentistry without the <em className="wonk">fine print.</em></h2>
            </div>
          </div>
          <div className="promises">
            {promises.map((p, i) => (
              <div className="promise reveal" key={p.title} style={{ transitionDelay: `${i * 90}ms` }}>
                <div className="promise__n">0{i + 1}</div>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="pricing-h">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Insurance &amp; pricing</p>
            <h2 id="pricing-h">Insured, uninsured, <em className="wonk">either way.</em></h2>
            <p className="lede">
              We&rsquo;re in-network with most major PPO plans and file every claim for you. No insurance? The ClingMax Club
              covers your preventive care for {formatUSD(membership.monthly)} a month.
            </p>
            <ul className="insurers">{insurers.map((i) => <li key={i}>{i}</li>)}</ul>
            <p style={{ marginTop: 24 }}><Link href="/pricing">See every price &amp; how insurance works →</Link></p>
          </div>
          <div className="club reveal">
            <p className="eyebrow" style={{ color: "var(--ink)" }}>{membership.name}</p>
            <div className="club__price">{formatUSD(membership.monthly)}<small> / month</small></div>
            <ul className="ticks">{membership.includes.map((x) => <li key={x}><Check />{x}</li>)}</ul>
            <Link className="btn" href="/pricing#club">Join the Club <Arrow className="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="team-h">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Your dentists</p>
              <h2 id="team-h">Two doctors. <em className="wonk">Same faces</em> every visit.</h2>
            </div>
            <Link className="btn btn--ghost" href="/about">Meet the team <Arrow className="arrow" /></Link>
          </div>
          <div className="team">
            {doctors.map((d, i) => (
              <article className="doc reveal" key={d.slug}>
                <div className="doc__avatar" style={{ background: i ? "var(--blue)" : "var(--coral)" }} aria-hidden="true">
                  {d.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}
                </div>
                <div>
                  <h3 style={{ marginBottom: 4 }}><Link href={`/about#${d.slug}`} style={{ textDecoration: "none" }}>{d.name}, {d.credentials}</Link></h3>
                  <div className="doc__role">{d.role}</div>
                  <p style={{ margin: 0, color: "var(--ink-2)" }}>{d.bio}</p>
                  <div className="tags">{d.focus.map((f) => <span className="tag" key={f}>{f}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="facts-h">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">At a glance</p>
              <h2 id="facts-h">ClingMax Dental, <em className="wonk">the short version.</em></h2>
            </div>
          </div>
          <dl className="facts reveal">
            {quickFacts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="visit-h">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="eyebrow">Visit us</p>
              <h2 id="visit-h">On South Lamar, <em className="wonk">with free parking.</em></h2>
            </div>
          </div>
          <div className="visit">
            <div className="visit__card reveal">
              <p style={{ display: "flex", gap: 10, fontWeight: 600 }}><Pin /> <a href={business.mapsUrl} target="_blank" rel="noopener">{fullAddress()}</a></p>
              <p className="muted">{business.parking} {business.transit}</p>
              <HoursTable />
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <a className="btn btn--sm" href={business.mapsUrl} target="_blank" rel="noopener">Get directions</a>
                <a className="btn btn--ghost btn--sm" href={`tel:${business.phone}`}>{business.phoneDisplay}</a>
              </div>
            </div>
            <div className="visit__map reveal">
              <iframe
                title={`Map to ${business.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${encodeURIComponent(fullAddress())}&z=15&output=embed`}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }} aria-labelledby="faq-h">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="reveal">
            <p className="eyebrow">Questions</p>
            <h2 id="faq-h">Asked &amp; <em className="wonk">answered.</em></h2>
            <p className="lede">Straight answers to what new patients ask us most. Still wondering? Call or text {business.phoneDisplay}.</p>
            <Link className="btn btn--ghost" href="/faq">All FAQs <Arrow className="arrow" /></Link>
          </div>
          <div className="reveal"><Faq items={generalFaqs.slice(0, 6)} openFirst /></div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
