import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Arrow, Check } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reviewed } from "@/components/Reviewed";
import { breadcrumbEntity, faqEntity, graph, ids, webPageEntity } from "@/lib/schema";
import { business, formatUSD, insurers, membership, services, SITE_URL } from "@/lib/site";

const description = `Dental prices at ClingMax Dental in Austin, TX: new-patient exam and cleaning ${formatUSD(189)}, emergency exam ${formatUSD(95)}, implants from ${formatUSD(3950)}. In-network with most PPO plans, or join the ${membership.name} for ${formatUSD(membership.monthly)}/month.`;

export const metadata: Metadata = {
  title: "Dental Prices, Insurance & Membership Plan",
  description,
  alternates: { canonical: "/pricing" },
  openGraph: { title: "Dental Prices & Insurance | ClingMax Dental Austin", description, url: "/pricing" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Pricing & insurance", path: "/pricing" }];
const faqs = [
  { q: "How much is a dental cleaning in Austin without insurance?", a: `At ClingMax Dental, a new-patient exam, cleaning and X-rays is ${formatUSD(189)} without insurance. ${membership.name} members pay ${formatUSD(membership.monthly)} a month and their cleanings are included.` },
  { q: "Will I know the cost before treatment?", a: "Yes. You always receive a written estimate with your insurance benefits applied, and nothing starts until you approve it." },
  { q: "Do you take my dental insurance?", a: `We are in-network with ${insurers.slice(0, -1).join(", ")} and ${insurers.at(-1)}. Out-of-network PPO plans are welcome too; we'll file the claim for you.` },
  { q: "Do you offer dental financing in Austin?", a: "Yes. CareCredit and 0% in-house financing for 6–12 months on treatment over $1,000. HSA and FSA cards are accepted." },
];

export default function Pricing() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageEntity({ path: "/pricing", name: "Dental prices & insurance", description }),
          breadcrumbEntity(crumbs),
          faqEntity(faqs),
          {
            "@type": "Offer",
            "@id": `${SITE_URL}/pricing#club`,
            name: membership.name,
            description: membership.includes.join("; "),
            price: membership.monthly,
            priceCurrency: "USD",
            priceSpecification: { "@type": "UnitPriceSpecification", price: membership.monthly, priceCurrency: "USD", billingDuration: "P1M", unitText: "month" },
            offeredBy: { "@id": ids.org },
          },
        )}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Pricing &amp; insurance</p>
          <h1>Real prices, <em className="wonk">out loud.</em></h1>
          <div className="answer-box">
            <strong>The short answer</strong>
            A new-patient exam, cleaning and X-rays at ClingMax Dental costs {formatUSD(189)} without insurance and is
            usually {formatUSD(0)} with a PPO plan. We&rsquo;re in-network with most major PPOs, and uninsured patients can join
            the {membership.name} for {formatUSD(membership.monthly)} a month.
          </div>
          <Reviewed />
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <table className="price-table reveal">
            <caption className="sr-only">Starting prices without insurance</caption>
            <thead><tr><th scope="col">Treatment</th><th scope="col">From</th><th scope="col">What&rsquo;s included</th></tr></thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.slug}>
                  <td><Link href={`/services/${s.slug}`}>{s.name}</Link><div className="muted" style={{ fontSize: "0.88rem" }}>{s.insurance}</div></td>
                  <td>{formatUSD(s.priceFrom)}</td>
                  <td className="muted">{s.priceNote}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="muted" style={{ fontSize: "0.86rem", marginTop: 12 }}>Self-pay starting prices. Your exact price depends on your mouth and your plan; you&rsquo;ll always get it in writing first.</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Insurance</p>
            <h2>In-network with most <em className="wonk">PPO plans.</em></h2>
            <p className="lede">Send us your insurance details when you book and we&rsquo;ll verify your benefits before you arrive, then file every claim for you.</p>
            <ul className="insurers">{insurers.map((i) => <li key={i}>{i}</li>)}</ul>
            <p className="muted" style={{ marginTop: 18 }}>Plan not listed? Most out-of-network PPO plans still reimburse well. Call {business.phoneDisplay} and we&rsquo;ll check in five minutes.</p>
          </div>
          <div className="club reveal" id="club">
            <p className="eyebrow" style={{ color: "var(--ink)" }}>No insurance? Meet the</p>
            <h2 style={{ marginBottom: 12 }}>{membership.name}</h2>
            <div className="club__price">{formatUSD(membership.monthly)}<small> / month · or {formatUSD(membership.yearly)} / year</small></div>
            <ul className="ticks">{membership.includes.map((x) => <li key={x}><Check />{x}</li>)}</ul>
            <Link className="btn" href="/book?service=checkups-and-cleanings">Join at your first visit <Arrow className="arrow" /></Link>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container" style={{ maxWidth: 900 }}>
          <h2>Pricing questions</h2>
          <Faq items={faqs} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
