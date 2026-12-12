import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { Arrow, Check, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { Reviewed } from "@/components/Reviewed";
import { breadcrumbEntity, faqEntity, graph, ids, procedureEntity, webPageEntity } from "@/lib/schema";
import { business, formatUSD, getService, services } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  const title = `${s.name} in Austin, TX`;
  const description = `${s.answer.split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".")}`.slice(0, 300);
  return {
    title,
    description,
    keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: `${title} | ClingMax Dental`, description, url: `/services/${s.slug}`, type: "article" },
  };
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: s.name, path: `/services/${s.slug}` },
  ];
  const others = services.filter((x) => x.slug !== s.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={graph(
          webPageEntity({ path: `/services/${s.slug}`, name: `${s.name} in Austin, TX`, description: s.answer, about: { "@id": ids.service(s.slug) } }),
          procedureEntity(s),
          breadcrumbEntity(crumbs),
          faqEntity(s.faqs),
        )}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">{s.name} · South Austin</p>
          <h1>{s.name} <em className="wonk">in Austin, TX</em></h1>
          <div className="answer-box">
            <strong>The short answer</strong>
            {s.answer}
          </div>
          <Reviewed />
        </div>
      </section>

      <section className="section--tight">
        <div className="container detail">
          <article className="prose">
            <h2 style={{ marginTop: 0 }}>Is it right for you?</h2>
            <ul className="ticks">{s.goodFor.map((g) => <li key={g}><Check />{g}</li>)}</ul>

            <h2>What happens, step by step</h2>
            <ol className="steps">
              {s.steps.map((st) => (
                <li key={st.title}><div><h3>{st.title}</h3><p>{st.body}</p></div></li>
              ))}
            </ol>

            <h2>Aftercare</h2>
            <ul>{s.aftercare.map((a) => <li key={a}>{a}</li>)}</ul>

            <h2>Cost &amp; insurance</h2>
            <p>
              {s.name} at ClingMax Dental starts at <strong>{formatUSD(s.priceFrom)}</strong>. {s.priceNote} {s.insurance}{" "}
              See <Link href="/pricing">all prices and how insurance works</Link>.
            </p>

            <h2>{s.name} FAQs</h2>
            <Faq items={s.faqs} openFirst />
          </article>

          <aside className="aside" aria-label={`${s.name} at a glance`}>
            <div>
              <div className="muted" style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>Starting at</div>
              <div className="big">{formatUSD(s.priceFrom)}</div>
            </div>
            <dl>
              <div><dt>Time</dt><dd>{s.duration}</dd></div>
              <div><dt>Insurance</dt><dd>{s.insurance}</dd></div>
              <div><dt>Where</dt><dd>{business.address.street}, Austin</dd></div>
            </dl>
            <Link className="btn btn--coral" href={`/book?service=${s.slug}`}>Book {s.name.toLowerCase()} <Arrow className="arrow" /></Link>
            <a className="btn btn--ghost" href={`tel:${business.phone}`}>Call {business.phoneDisplay}</a>
          </aside>
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <h2 style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)" }}>Related services</h2>
          <div className="cards" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="card" style={{ minHeight: 0 }}>
                <span className="card__icon"><ServiceIcon name={o.icon} /></span>
                <h3>{o.name}</h3>
                <p>{o.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand title={`Ready for ${s.name.toLowerCase()}? Pick a time that suits you.`} service={s.slug} />
    </>
  );
}
