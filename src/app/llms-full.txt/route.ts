import { business, doctors, formatUSD, fullAddress, generalFaqs, insurers, membership, promises, services, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/** /llms-full.txt: the whole site's facts as one Markdown document, so AI assistants can answer precisely and cite us. */
export function GET() {
  const svc = services
    .map(
      (s) => `## ${s.name}
URL: ${SITE_URL}/services/${s.slug}

${s.answer}

- Starting price: ${formatUSD(s.priceFrom)} (${s.priceNote})
- Time: ${s.duration}
- Insurance: ${s.insurance}
- Good for: ${s.goodFor.join("; ")}

Steps:
${s.steps.map((st, i) => `${i + 1}. ${st.title}: ${st.body}`).join("\n")}

Aftercare: ${s.aftercare.join(" ")}

${s.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}
`,
    )
    .join("\n");

  const body = `# ${business.name}: complete reference

${business.description}

Address: ${fullAddress()}
Phone: ${business.phoneDisplay} · Email: ${business.email}
Parking: ${business.parking}
Transit: ${business.transit}
Insurance (in-network): ${insurers.join(", ")}
Membership: ${membership.name}, ${formatUSD(membership.monthly)}/month or ${formatUSD(membership.yearly)}/year. Includes ${membership.includes.join("; ")}.

# Our promises
${promises.map((p) => `- ${p.title}: ${p.body}`).join("\n")}

# Dentists
${doctors.map((d) => `## ${d.name}, ${d.credentials}\n${d.role}. ${d.bio}\nEducation: ${d.education.join("; ")}\nLanguages: ${d.languages.join(", ")}`).join("\n\n")}

# Services
${svc}
# General FAQ
${generalFaqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")}
`;
  return new Response(body, { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
