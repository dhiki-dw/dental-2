import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { Reviewed } from "@/components/Reviewed";
import { breadcrumbEntity, faqEntity, graph, webPageEntity } from "@/lib/schema";
import { generalFaqs, services } from "@/lib/site";

const description = "Answers to common questions about ClingMax Dental in South Austin, TX: new patients, hours, insurance, prices, sedation, emergencies and every treatment we offer.";

export const metadata: Metadata = {
  title: "Dental FAQ: Insurance, Prices, Hours & Treatments",
  description,
  alternates: { canonical: "/faq" },
  openGraph: { title: "FAQ | ClingMax Dental Austin", description, url: "/faq" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "FAQ", path: "/faq" }];

export default function FaqPage() {
  const all = [...generalFaqs, ...services.flatMap((s) => s.faqs)];
  return (
    <>
      <JsonLd data={graph(webPageEntity({ path: "/faq", name: "Frequently asked questions", description }), breadcrumbEntity(crumbs), faqEntity(all))} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">FAQ</p>
          <h1>Good questions, <em className="wonk">plain answers.</em></h1>
          <p className="lede">Everything patients ask before their first visit, answered by our dentists.</p>
          <Reviewed />
        </div>
      </section>
      <section className="section--tight">
        <div className="container" style={{ maxWidth: 940 }}>
          <h2 id="practice">About the practice</h2>
          <Faq items={generalFaqs} />
          {services.map((s) => (
            <div key={s.slug} style={{ marginTop: 56 }}>
              <h2 id={s.slug}>{s.name}</h2>
              <Faq items={s.faqs} />
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
