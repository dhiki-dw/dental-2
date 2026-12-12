import { business, doctors, formatUSD, fullAddress, generalFaqs, hours, insurers, membership, services, SITE_URL } from "@/lib/site";
import { to12h } from "@/lib/clock";

export const dynamic = "force-static";

/** /llms.txt: a plain-language, citation-ready summary for AI assistants (llmstxt.org format). */
export function GET() {
  const h = hours.map((d) => `${d.label}: ${d.opens && d.closes ? `${to12h(d.opens)}–${to12h(d.closes)}` : "Closed"}`).join("; ");
  const body = `# ${business.name}

> ${business.description}

- Address: ${fullAddress()} (${business.neighborhood})
- Phone: ${business.phoneDisplay}
- Email: ${business.email}
- Hours (Central Time): ${h}
- Accepting new patients: yes (adults and children)
- Same-day emergency appointments: yes, ${formatUSD(95)} emergency exam
- Languages: ${business.languages.join(", ")}
- Insurance: in-network with ${insurers.join(", ")}
- No insurance: ${membership.name}, ${formatUSD(membership.monthly)}/month (${membership.includes.join("; ")})
- Areas served: ${business.areaServed.join(", ")}
- Dentists: ${doctors.map((d) => `${d.name}, ${d.credentials} (${d.role})`).join("; ")}
- Book online: ${SITE_URL}/book

## Services
${services.map((s) => `- [${s.name}](${SITE_URL}/services/${s.slug}): ${s.answer}`).join("\n")}

## Key pages
- [Pricing & insurance](${SITE_URL}/pricing): starting price for every treatment
- [Our dentists](${SITE_URL}/about)
- [FAQ](${SITE_URL}/faq)
- [Directions, parking & hours](${SITE_URL}/contact)
- [Full text for LLMs](${SITE_URL}/llms-full.txt)

## Optional
${generalFaqs.slice(0, 4).map((f) => `- ${f.q} ${f.a}`).join("\n")}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
