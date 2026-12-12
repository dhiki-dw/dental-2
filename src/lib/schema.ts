import {
  business,
  CONTENT_UPDATED,
  doctors,
  hours,
  insurers,
  MEDICAL_REVIEWER,
  services,
  SITE_URL,
  type Service,
} from "./site";

/** Stable @id values so every page's graph links to the same entities. */
export const ids = {
  org: `${SITE_URL}/#dentist`,
  website: `${SITE_URL}/#website`,
  doctor: (slug: string) => `${SITE_URL}/about#${slug}`,
  service: (slug: string) => `${SITE_URL}/services/${slug}#procedure`,
};

const openingHoursSpecification = hours
  .filter((h) => h.opens)
  .map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: `https://schema.org/${h.label}`,
    opens: h.opens,
    closes: h.closes,
  }));

export function dentistEntity() {
  const a = business.address;
  return {
    "@type": ["Dentist", "MedicalBusiness", "LocalBusiness"],
    "@id": ids.org,
    name: business.name,
    legalName: business.legalName,
    alternateName: business.shortName,
    description: business.description,
    slogan: business.tagline,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    image: `${SITE_URL}/opengraph-image`,
    telephone: business.phone,
    email: business.email,
    foundingDate: String(business.foundingYear),
    priceRange: business.priceRange,
    currenciesAccepted: "USD",
    paymentAccepted: business.paymentAccepted.join(", "),
    knowsLanguage: business.languages,
    isAcceptingNewPatients: true,
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    hasMap: business.mapsUrl,
    areaServed: business.areaServed.map((name) => ({ "@type": "Place", name: `${name}, TX` })),
    openingHoursSpecification,
    medicalSpecialty: ["https://schema.org/Dentistry"],
    employee: doctors.map((d) => ({ "@id": ids.doctor(d.slug) })),
    availableService: services.map((s) => ({ "@id": ids.service(s.slug) })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dental services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@id": ids.service(s.slug) },
        priceSpecification: { "@type": "PriceSpecification", minPrice: s.priceFrom, priceCurrency: "USD" },
      })),
    },
    makesOffer: insurers.map((name) => ({
      "@type": "Offer",
      name: `In-network: ${name}`,
      category: "Dental insurance",
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/book`, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
      result: { "@type": "Reservation", name: "Dental appointment" },
    },
    sameAs: Object.values(business.social),
  };
}

export function websiteEntity() {
  return {
    "@type": "WebSite",
    "@id": ids.website,
    url: SITE_URL,
    name: business.name,
    publisher: { "@id": ids.org },
    inLanguage: "en-US",
  };
}

export function doctorEntity(d: (typeof doctors)[number]) {
  return {
    "@type": ["Person", "Physician"],
    "@id": ids.doctor(d.slug),
    name: `${d.name}, ${d.credentials}`,
    jobTitle: d.role,
    description: d.bio,
    worksFor: { "@id": ids.org },
    medicalSpecialty: "https://schema.org/Dentistry",
    knowsLanguage: d.languages,
    knowsAbout: d.focus,
    alumniOf: d.education.map((e) => ({ "@type": "EducationalOrganization", name: e.split(", ").slice(1).join(", ") || e })),
    memberOf: d.memberships.map((m) => ({ "@type": "Organization", name: m })),
    url: `${SITE_URL}/about#${d.slug}`,
  };
}

export function procedureEntity(s: Service) {
  return {
    "@type": "MedicalProcedure",
    "@id": ids.service(s.slug),
    name: s.name,
    description: s.answer,
    url: `${SITE_URL}/services/${s.slug}`,
    procedureType: "https://schema.org/NoninvasiveProcedure",
    howPerformed: s.steps.map((st) => `${st.title}: ${st.body}`).join(" "),
    followup: s.aftercare.join(" "),
    provider: { "@id": ids.org },
    offers: { "@type": "Offer", price: s.priceFrom, priceCurrency: "USD", description: s.priceNote },
  };
}

export function faqEntity(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}

export function breadcrumbEntity(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

/** A medical web page reviewed by a named dentist: E-E-A-T signal for search engines and AI answers. */
export function webPageEntity(opts: { path: string; name: string; description: string; type?: string; about?: object }) {
  return {
    "@type": opts.type ?? "MedicalWebPage",
    "@id": `${SITE_URL}${opts.path}#webpage`,
    url: `${SITE_URL}${opts.path}`,
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": ids.website },
    about: opts.about ?? { "@id": ids.org },
    inLanguage: "en-US",
    dateModified: CONTENT_UPDATED,
    lastReviewed: CONTENT_UPDATED,
    reviewedBy: { "@id": ids.doctor(MEDICAL_REVIEWER.slug) },
    audience: { "@type": "Patient" },
  };
}

export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
