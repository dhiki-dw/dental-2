import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingForm } from "@/components/BookingForm";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbEntity, graph, webPageEntity } from "@/lib/schema";
import { business } from "@/lib/site";

const description = "Book a dental appointment online at ClingMax Dental in South Austin, TX. See live availability, choose a time, and get confirmation within one business hour. Evening and Saturday times available.";

export const metadata: Metadata = {
  title: "Book a Dental Appointment Online",
  description,
  alternates: { canonical: "/book" },
  openGraph: { title: "Book Online | ClingMax Dental Austin", description, url: "/book" },
};

const crumbs = [{ name: "Home", path: "/" }, { name: "Book online", path: "/book" }];

export default function BookPage() {
  return (
    <>
      <JsonLd data={graph(webPageEntity({ path: "/book", name: "Book an appointment", description, type: "WebPage" }), breadcrumbEntity(crumbs))} />
      <section className="page-head" style={{ paddingBottom: 32 }}>
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <p className="eyebrow">Book online · takes about 2 minutes</p>
          <h1>Let&rsquo;s get you <em className="wonk">in the chair.</em></h1>
          <p className="lede">Choose what you need and a time that works. Times shown are live and in Central Time. Prefer to talk? Call {business.phoneDisplay}.</p>
        </div>
      </section>
      <section style={{ paddingBottom: 40 }}>
        <div className="container">
          <Suspense fallback={<div className="form"><div className="skeleton" style={{ height: 400 }} /></div>}>
            <BookingForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
