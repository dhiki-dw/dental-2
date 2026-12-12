import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbEntity, doctorEntity, graph, webPageEntity } from "@/lib/schema";
import { business, doctors } from "@/lib/site";

const description = `Meet the dentists of ClingMax Dental in South Austin: ${doctors.map((d) => `${d.name}, ${d.credentials} (${d.role})`).join(" and ")}. Founded in ${business.foundingYear}.`;

export const metadata: Metadata = {
  title: "Our Dentists & Story",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "Meet the ClingMax Dentists", description, url: "/about" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Our dentists", path: "/about" }];

export default function About() {
  return (
    <>
      <JsonLd data={graph(webPageEntity({ path: "/about", name: "About ClingMax Dental", description, type: "AboutPage" }), breadcrumbEntity(crumbs), ...doctors.map(doctorEntity))} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Since {business.foundingYear}</p>
          <h1>A practice built to <em className="wonk">keep</em> your teeth.</h1>
          <p className="lede">
            ClingMax started with a simple idea: the best dental work is the work you never need. We named the practice
            for what we want your teeth to do, hold on, for life. That means prevention first, conservative treatment,
            and clear prices, from a small team you&rsquo;ll get to know by name.
          </p>
        </div>
      </section>

      <section className="section--tight">
        <div className="container" style={{ display: "grid", gap: 20 }}>
          {doctors.map((d, i) => (
            <article id={d.slug} key={d.slug} className="doc reveal" style={{ gridTemplateColumns: "160px 1fr", scrollMarginTop: 120 }}>
              <div className="doc__avatar" style={{ width: 160, height: 190, background: i ? "var(--blue)" : "var(--coral)", fontSize: "3.4rem" }} aria-hidden="true">
                {d.name.replace("Dr. ", "").split(" ").map((p) => p[0]).join("")}
              </div>
              <div>
                <h2 style={{ fontSize: "clamp(1.8rem, 3vw, 2.4rem)", marginBottom: 4 }}>{d.name}, {d.credentials}</h2>
                <div className="doc__role">{d.role}</div>
                <p>{d.bio}</p>
                <div className="split" style={{ gap: 24, alignItems: "start" }}>
                  <div><strong>Education</strong><ul>{d.education.map((e) => <li key={e}>{e}</li>)}</ul></div>
                  <div><strong>Memberships</strong><ul>{d.memberships.map((m) => <li key={m}>{m}</li>)}</ul></div>
                </div>
                <div className="tags">{[...d.focus, ...d.languages.map((l) => `Speaks ${l}`)].map((f) => <span className="tag" key={f}>{f}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Come meet us. The first conversation is always unhurried." />
    </>
  );
}
