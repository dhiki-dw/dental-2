import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Arrow, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbEntity, graph, ids, webPageEntity } from "@/lib/schema";
import { formatUSD, services, SITE_URL } from "@/lib/site";

const description =
  "Dental services at ClingMax Dental in South Austin, TX: checkups and cleanings, dental implants, clear aligners, whitening, veneers, root canals, kids' dentistry and same-day emergency care, with starting prices.";

export const metadata: Metadata = {
  title: "Dental Services in South Austin",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Dental Services | ClingMax Dental Austin", description, url: "/services" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Services", path: "/services" }];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageEntity({ path: "/services", name: "Dental services", description, type: "CollectionPage" }),
          breadcrumbEntity(crumbs),
          {
            "@type": "ItemList",
            name: "ClingMax Dental services",
            itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/services/${s.slug}`, item: { "@id": ids.service(s.slug) } })),
          },
        )}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Services</p>
          <h1>Dental care for <em className="wonk">every</em> chapter.</h1>
          <p className="lede">
            ClingMax Dental offers eight core services in South Austin, all done in-house. Every price below is a real
            starting price; you&rsquo;ll get a written estimate with your insurance applied before any treatment.
          </p>
        </div>
      </section>
      <section className="section--tight">
        <div className="container cards">
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="card reveal">
              <span className="card__icon"><ServiceIcon name={s.icon} /></span>
              <h2 style={{ fontSize: "1.5rem", margin: "6px 0 0" }}>{s.name}</h2>
              <p>{s.short}</p>
              <span className="card__foot"><span>From {formatUSD(s.priceFrom)} · {s.duration.split(",")[0]}</span><span className="go" aria-hidden="true"><Arrow /></span></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand title="Not sure which one you need? Book an exam and we'll tell you honestly." />
    </>
  );
}
