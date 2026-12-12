import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { business, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How ClingMax Dental collects, uses and protects the information you send through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <section className="page-head">
      <div className="container prose" style={{ maxWidth: 820 }}>
        <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }]} />
        <h1>Privacy policy</h1>
        <p className="muted">Template for review by your compliance advisor before launch.</p>
        <h2>What we collect</h2>
        <p>When you request an appointment we collect your name, email, phone number, the service and time you chose, your insurance carrier if you provide it, and any note you add.</p>
        <h2>How we use it</h2>
        <p>Only to schedule and confirm your appointment, verify insurance benefits, and send reminders you opted into. We never sell your information.</p>
        <h2>Health information</h2>
        <p>Please don&rsquo;t send detailed medical history through the website. Protected health information is handled in our practice-management system under HIPAA once you become a patient.</p>
        <h2>Text messages</h2>
        <p>If you opt in to SMS reminders, message frequency varies. Reply STOP to opt out or HELP for help. Message and data rates may apply.</p>
        <h2>Contact</h2>
        <p>{business.legalName}, {fullAddress()} · <a href={`tel:${business.phone}`}>{business.phoneDisplay}</a> · <a href={`mailto:${business.email}`}>{business.email}</a></p>
      </div>
    </section>
  );
}
