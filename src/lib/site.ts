/**
 * ClingMax Dental: single source of truth for business facts.
 *
 * Every page, the JSON-LD structured data, the sitemap, llms.txt and the booking
 * API read from this file. The address, phone, doctors, insurers and prices below
 * are PLACEHOLDERS for a sample Austin, TX practice. Replace them with the real
 * details before launch: search engines and AI assistants cross-check the
 * name/address/phone (NAP) against your Google Business Profile.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.clingmaxdental.com").replace(/\/$/, "");

export const business = {
  name: "ClingMax Dental",
  shortName: "ClingMax",
  legalName: "ClingMax Dental, PLLC",
  tagline: "Hold on to your smile.",
  description:
    "ClingMax Dental is a family and cosmetic dental practice on South Lamar in Austin, Texas, offering checkups, dental implants, clear aligners, whitening and same-day emergency care, with evening and Saturday hours.",
  foundingYear: 2016,
  phone: "+1-512-555-0142",
  phoneDisplay: "(512) 555-0142",
  sms: "+1-512-555-0143",
  email: "hello@clingmaxdental.com",
  address: {
    street: "2408 S Lamar Blvd, Suite 210",
    city: "Austin",
    region: "TX",
    regionName: "Texas",
    postalCode: "78704",
    country: "US",
  },
  geo: { lat: 30.2449, lng: -97.7812 },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=ClingMax+Dental+2408+S+Lamar+Blvd+Austin+TX+78704",
  neighborhood: "South Lamar (Zilker / Bouldin Creek)",
  parking: "Free covered parking in the garage behind the building; enter from Treadwell St.",
  transit: "CapMetro Route 803 (MetroRapid) stops at S Lamar & Treadwell, a 2-minute walk.",
  areaServed: [
    "Austin",
    "South Austin",
    "Zilker",
    "Bouldin Creek",
    "Barton Hills",
    "South Congress",
    "Travis Heights",
    "Downtown Austin",
    "Westlake",
    "Sunset Valley",
  ],
  languages: ["English", "Spanish"],
  priceRange: "$$",
  paymentAccepted: ["Cash", "Credit Card", "Debit Card", "HSA", "FSA", "CareCredit", "Apple Pay"],
  social: {
    instagram: "https://www.instagram.com/clingmaxdental",
    facebook: "https://www.facebook.com/clingmaxdental",
    google: "https://g.page/clingmaxdental",
  },
} as const;

export type DayKey = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";

/** Opening hours, 24h "HH:MM". Days without an entry are closed. */
export const hours: { day: DayKey; label: string; opens?: string; closes?: string }[] = [
  { day: "Mo", label: "Monday", opens: "08:00", closes: "19:00" },
  { day: "Tu", label: "Tuesday", opens: "08:00", closes: "19:00" },
  { day: "We", label: "Wednesday", opens: "08:00", closes: "19:00" },
  { day: "Th", label: "Thursday", opens: "08:00", closes: "19:00" },
  { day: "Fr", label: "Friday", opens: "08:00", closes: "15:00" },
  { day: "Sa", label: "Saturday", opens: "09:00", closes: "14:00" },
  { day: "Su", label: "Sunday" },
];

export const insurers = [
  "Delta Dental PPO",
  "Cigna Dental PPO",
  "Aetna Dental PPO",
  "MetLife PDP",
  "Guardian DentalGuard",
  "United Concordia",
  "Blue Cross Blue Shield of Texas",
  "Humana Dental PPO",
];

export const membership = {
  name: "ClingMax Club",
  monthly: 29,
  yearly: 319,
  includes: [
    "2 checkups and cleanings a year",
    "All routine X-rays",
    "1 emergency exam a year",
    "15% off every other treatment",
    "No deductibles, no claim forms, no annual maximum",
  ],
};

export type Doctor = {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  bio: string;
  education: string[];
  memberships: string[];
  languages: string[];
  focus: string[];
};

export const doctors: Doctor[] = [
  {
    slug: "dr-maya-ellison",
    name: "Dr. Maya Ellison",
    credentials: "DDS",
    role: "Founder & General Dentist",
    bio: "Dr. Ellison opened ClingMax in 2016 after eight years in community dentistry. She focuses on prevention and conservative, tooth-saving treatment, and is known for explaining every option (including doing nothing) before recommending anything.",
    education: ["DDS, The University of Texas School of Dentistry at Houston", "BS Biology, The University of Texas at Austin"],
    memberships: ["American Dental Association", "Texas Dental Association", "Capital Area Dental Society"],
    languages: ["English", "Spanish"],
    focus: ["Preventive care", "Cosmetic bonding & veneers", "Clear aligners"],
  },
  {
    slug: "dr-rafael-ortiz",
    name: "Dr. Rafael Ortiz",
    credentials: "DMD",
    role: "Implant & Restorative Dentist",
    bio: "Dr. Ortiz leads ClingMax's implant and restorative program. He plans every implant with 3D cone-beam imaging and guided surgery, and completes most single-tooth implants in-house from placement to final crown.",
    education: ["DMD, University of Pennsylvania School of Dental Medicine", "Implant fellowship, International Congress of Oral Implantologists"],
    memberships: ["American Dental Association", "International Congress of Oral Implantologists"],
    languages: ["English", "Spanish"],
    focus: ["Dental implants", "Root canal therapy", "Crowns & bridges"],
  },
];

export type Service = {
  slug: string;
  name: string;
  short: string;
  /** One or two sentences that directly answer "what is it / should I get it" (answer-first for AI search). */
  answer: string;
  keywords: string[];
  icon: "shield" | "spark" | "root" | "align" | "bolt" | "layers" | "canal" | "kids";
  duration: string;
  priceFrom: number;
  priceNote: string;
  insurance: string;
  goodFor: string[];
  steps: { title: string; body: string }[];
  aftercare: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "checkups-and-cleanings",
    name: "Checkups & Cleanings",
    short: "A 60-minute exam, cleaning and low-dose digital X-rays, every six months.",
    answer:
      "A ClingMax checkup is a 60-minute visit with a full dental exam, professional cleaning, oral cancer screening and low-dose digital X-rays when due. Most adults should come every six months; most PPO insurance plans cover it at 100%.",
    keywords: ["dental cleaning Austin", "dental checkup Austin", "dentist near me", "teeth cleaning South Austin"],
    icon: "shield",
    duration: "60 minutes",
    priceFrom: 189,
    priceNote: "New-patient exam, cleaning and X-rays without insurance. $0 for ClingMax Club members.",
    insurance: "Usually covered at 100% by PPO plans, twice a year.",
    goodFor: ["Everyone, every six months", "New patients who haven't seen a dentist in a while", "Bleeding or tender gums"],
    steps: [
      { title: "Catch-up conversation", body: "We review your history, medications and anything that's bothering you. Ten minutes, no rush." },
      { title: "Digital X-rays & intraoral photos", body: "Low-dose X-rays and photos you see on the screen, so you know exactly what we see." },
      { title: "Cleaning & polish", body: "Your hygienist removes plaque and tartar with gentle ultrasonic and hand instruments." },
      { title: "Exam & plan", body: "The dentist checks every tooth, your gums, bite and an oral cancer screening, then walks you through any findings." },
    ],
    aftercare: ["You can eat and drink right away.", "Mild gum sensitivity for a day is normal after a deep clean."],
    faqs: [
      { q: "How often should I get a dental cleaning?", a: "Every six months for most adults. If you have gum disease, we usually recommend every three to four months." },
      { q: "Do dental X-rays hurt or expose me to much radiation?", a: "No. Our digital X-rays are painless and a full set uses roughly the same radiation as a short domestic flight." },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    short: "Permanent, natural-looking tooth replacement, planned in 3D and placed in-house.",
    answer:
      "A dental implant is a titanium post placed in the jaw that holds a porcelain crown, replacing a missing tooth permanently. At ClingMax a single implant with crown starts at $3,950 and usually takes 3 to 6 months from placement to final tooth, with a temporary tooth in the meantime.",
    keywords: ["dental implants Austin", "single tooth implant cost Austin", "implant dentist South Austin", "replace missing tooth"],
    icon: "root",
    duration: "3–6 months total, 2–4 short visits",
    priceFrom: 3950,
    priceNote: "Single implant, abutment and crown. Bone grafting, if needed, is quoted separately.",
    insurance: "Many PPO plans cover part of the crown; we file and estimate for you before you commit.",
    goodFor: ["One or more missing teeth", "A cracked tooth that can't be saved", "Loose dentures"],
    steps: [
      { title: "3D consultation", body: "A cone-beam CT scan shows bone height and nerve position. You leave with a written plan and price." },
      { title: "Guided placement", body: "Using a 3D-printed guide, the implant is placed under local anesthetic in about an hour. Sedation is available." },
      { title: "Healing", body: "The implant bonds with your bone over 8–16 weeks. You wear a temporary tooth so no one can tell." },
      { title: "Final crown", body: "We scan digitally (no goop) and fit a custom porcelain crown, shade-matched to your teeth." },
    ],
    aftercare: ["Soft foods for the first week.", "Brush and floss the implant like a natural tooth.", "Keep your six-month checkups; implants need cleanings too."],
    faqs: [
      { q: "How long do dental implants last?", a: "The implant itself can last a lifetime with good care. The crown on top typically lasts 15 years or more." },
      { q: "Does getting an implant hurt?", a: "Most patients say it is easier than a tooth extraction. Expect two or three days of mild soreness managed with over-the-counter pain relievers." },
      { q: "Am I too old for an implant?", a: "There is no upper age limit. What matters is your general health and bone, which we check at the consultation." },
    ],
  },
  {
    slug: "clear-aligners",
    name: "Clear Aligners",
    short: "Near-invisible orthodontics for adults and teens, from $3,800 with monitoring included.",
    answer:
      "Clear aligners are removable, near-invisible trays that straighten teeth in small steps. Most ClingMax aligner cases take 6 to 18 months, cost from $3,800 including retainers, and need a check-in every 8 to 10 weeks.",
    keywords: ["clear aligners Austin", "invisible braces Austin", "teeth straightening South Austin", "aligners cost Austin"],
    icon: "align",
    duration: "6–18 months",
    priceFrom: 3800,
    priceNote: "Full treatment with refinements and your first set of retainers. 0% financing available.",
    insurance: "Plans with orthodontic benefits often cover $1,000–$2,000; HSA/FSA eligible.",
    goodFor: ["Crowded or gapped teeth", "Crossbite or mild overbite", "Teeth that shifted after braces"],
    steps: [
      { title: "Scan & preview", body: "A 3D scan lets you preview your finished smile on screen at the first visit." },
      { title: "Your trays", body: "Wear each set about 22 hours a day, swapping every one to two weeks." },
      { title: "Check-ins", body: "Quick visits every 8–10 weeks, some of which can be done by photo from home." },
      { title: "Retainers", body: "Clear retainers keep your result. Your first set is included." },
    ],
    aftercare: ["Remove trays to eat and drink anything but water.", "Brush before putting trays back in.", "Wear retainers nightly for life."],
    faqs: [
      { q: "Are clear aligners as effective as braces?", a: "For mild to moderate crowding, spacing and many bite issues, yes. Complex cases may still need braces, and we'll tell you honestly at the scan." },
      { q: "Do aligners hurt?", a: "You'll feel pressure for a day or two with each new set. That's the teeth moving, and it fades quickly." },
    ],
  },
  {
    slug: "teeth-whitening",
    name: "Teeth Whitening",
    short: "Professional whitening in one 90-minute visit or with custom take-home trays.",
    answer:
      "Professional teeth whitening safely lightens teeth by several shades, far more than store-bought strips. ClingMax offers in-office whitening in one 90-minute visit from $495, or custom take-home trays from $295.",
    keywords: ["teeth whitening Austin", "professional whitening South Austin", "zoom whitening Austin cost"],
    icon: "spark",
    duration: "90 minutes in-office, or 2 weeks at home",
    priceFrom: 295,
    priceNote: "Take-home trays $295; in-office whitening $495 (includes trays for touch-ups).",
    insurance: "Cosmetic, so not covered by insurance. ClingMax Club members save 15%.",
    goodFor: ["Coffee, tea or wine stains", "Yellowing with age", "Before a wedding or big event"],
    steps: [
      { title: "Shade check", body: "We record your starting shade and make sure there's no decay or sensitivity to treat first." },
      { title: "Protect", body: "Your gums are protected with a light-cured barrier." },
      { title: "Whiten", body: "Three 15-minute rounds of professional-strength gel." },
      { title: "Seal", body: "A desensitizing treatment finishes the visit." },
    ],
    aftercare: ["Avoid coffee, red wine and curry for 48 hours.", "Use the included trays for a 1-night touch-up every few months."],
    faqs: [
      { q: "Is professional teeth whitening safe for enamel?", a: "Yes, when supervised by a dentist. Peroxide gels lighten stains inside the tooth without removing enamel." },
      { q: "How long does whitening last?", a: "One to three years, depending on coffee, tea, wine and tobacco. Touch-ups with your trays keep it bright." },
    ],
  },
  {
    slug: "emergency-dentist",
    name: "Emergency Dentistry",
    short: "Same-day care for toothaches, broken teeth and swelling. Call before 3 PM.",
    answer:
      "ClingMax keeps same-day emergency appointments open every weekday and Saturday for toothaches, broken or knocked-out teeth, lost fillings and swelling. Call (512) 555-0142; an emergency exam with X-ray costs $95 and is often covered by insurance.",
    keywords: ["emergency dentist Austin", "same day dentist Austin", "toothache South Austin", "broken tooth dentist Austin"],
    icon: "bolt",
    duration: "Seen the same day, usually within 2 hours",
    priceFrom: 95,
    priceNote: "Emergency exam and X-ray. Treatment is quoted before we start.",
    insurance: "Emergency exams are usually covered by PPO plans.",
    goodFor: ["Severe toothache", "Broken, chipped or knocked-out tooth", "Facial swelling", "Lost crown or filling"],
    steps: [
      { title: "Call us", body: "Tell us what happened. If a tooth is knocked out, keep it in milk and come straight in." },
      { title: "Fast relief", body: "We diagnose with an X-ray and get you out of pain first, often in the same visit." },
      { title: "A clear plan", body: "If more treatment is needed, you get options and prices before anything else happens." },
    ],
    aftercare: ["Follow the specific instructions we give you; every emergency is different."],
    faqs: [
      { q: "What counts as a dental emergency?", a: "Severe pain, swelling, a knocked-out or badly broken tooth, or bleeding that won't stop. Facial swelling with fever or trouble breathing needs the ER first." },
      { q: "What should I do if a tooth gets knocked out?", a: "Pick it up by the crown, not the root, rinse briefly, and keep it in milk or inside your cheek. Getting to a dentist within 60 minutes gives the best chance of saving it." },
    ],
  },
  {
    slug: "porcelain-veneers",
    name: "Porcelain Veneers",
    short: "Thin, handcrafted porcelain shells for chipped, stained or uneven front teeth.",
    answer:
      "Porcelain veneers are thin custom shells bonded to the front of teeth to change their color, shape and size. At ClingMax veneers start at $1,450 per tooth, take two visits about two weeks apart, and typically last 10 to 15 years.",
    keywords: ["porcelain veneers Austin", "veneers cost Austin", "cosmetic dentist Austin", "smile makeover Austin"],
    icon: "layers",
    duration: "2 visits, about 2 weeks apart",
    priceFrom: 1450,
    priceNote: "Per tooth, including a digital smile design and trial smile.",
    insurance: "Cosmetic, so usually not covered. 0% financing available.",
    goodFor: ["Chips or worn edges", "Stains that whitening can't fix", "Small gaps or uneven teeth"],
    steps: [
      { title: "Smile design", body: "We photograph and scan your smile, then design the new teeth digitally with you." },
      { title: "Trial smile", body: "A temporary mock-up lets you test-drive the shape before anything is final." },
      { title: "Bonding", body: "Your handmade porcelain veneers are bonded in place and polished." },
    ],
    aftercare: ["Don't bite nails, pens or ice.", "Wear a night guard if you grind your teeth."],
    faqs: [
      { q: "Do veneers ruin your natural teeth?", a: "Modern veneers need only a thin layer of enamel, often 0.3–0.5 mm, and some cases need none. We always choose the most conservative option." },
    ],
  },
  {
    slug: "root-canal-therapy",
    name: "Root Canal Therapy",
    short: "Pain-relieving, tooth-saving treatment, usually done in a single visit.",
    answer:
      "A root canal removes infected or inflamed pulp from inside a tooth, then seals it so you keep the tooth. With modern anesthesia it feels similar to a filling. ClingMax completes most root canals in one 60–90 minute visit, starting at $950 for a front tooth.",
    keywords: ["root canal Austin", "root canal cost Austin", "tooth infection dentist Austin"],
    icon: "canal",
    duration: "60–90 minutes, usually one visit",
    priceFrom: 950,
    priceNote: "Front tooth from $950; molars from $1,250. A crown is usually recommended afterwards.",
    insurance: "PPO plans typically cover 50–80% after deductible.",
    goodFor: ["Lingering pain with hot or cold", "A darkening tooth", "An abscess or gum pimple"],
    steps: [
      { title: "Numb", body: "Profound local anesthetic. We don't start until you're completely comfortable." },
      { title: "Clean", body: "The infected pulp is removed and the canals cleaned and shaped." },
      { title: "Seal", body: "Canals are filled and sealed, and the tooth gets a temporary filling." },
      { title: "Protect", body: "A crown a few weeks later protects the tooth for the long run." },
    ],
    aftercare: ["Chew on the other side until your crown is placed.", "Mild tenderness for 2–3 days is normal."],
    faqs: [
      { q: "Is a root canal painful?", a: "Not today. The procedure itself feels like a long filling. It is the infection beforehand that hurts, and the root canal relieves it." },
      { q: "Is it better to pull the tooth instead?", a: "Keeping your natural tooth is almost always better and cheaper in the long run than extracting and replacing it with an implant." },
    ],
  },
  {
    slug: "family-and-kids-dentistry",
    name: "Family & Kids Dentistry",
    short: "Gentle first visits, sealants and fluoride for kids from age one, alongside their parents.",
    answer:
      "ClingMax sees children from their first tooth or first birthday, whichever comes first. Kids' visits are short, playful and scheduled back-to-back with parents' appointments, so the whole family is done in one trip.",
    keywords: ["kids dentist Austin", "family dentist South Austin", "pediatric dental Austin", "child first dental visit"],
    icon: "kids",
    duration: "30–45 minutes",
    priceFrom: 129,
    priceNote: "Child exam, cleaning and fluoride without insurance.",
    insurance: "Children's preventive care is usually covered at 100%, including sealants.",
    goodFor: ["A child's first dental visit", "Sealants for new molars", "Families who want one dental home"],
    steps: [
      { title: "Meet & ride the chair", body: "We let kids explore the chair and the tools first, so nothing is a surprise." },
      { title: "Count & clean", body: "A gentle polish and count of every tooth, with a parent close by." },
      { title: "Fluoride & sealants", body: "Quick, painless protection for cavity-prone teeth." },
    ],
    aftercare: ["Brush twice a day with a rice-grain-sized smear of fluoride toothpaste for under-3s, pea-sized after."],
    faqs: [
      { q: "When should my child first see a dentist?", a: "By their first birthday or within six months of their first tooth, which is the American Academy of Pediatric Dentistry's recommendation." },
    ],
  },
];

export const promises = [
  { title: "A price before every procedure", body: "You get a written estimate, with your insurance applied, before any treatment starts. No surprise bills." },
  { title: "On time, or your next cleaning is on us", body: "If we keep you waiting more than 15 minutes past your appointment time, your next cleaning is free." },
  { title: "Evenings & Saturdays", body: "Open until 7 PM Monday to Thursday and 9 AM–2 PM on Saturdays." },
  { title: "Same-day emergencies", body: "We hold emergency slots open every day we're open. Call before 3 PM to be seen today." },
];

export const generalFaqs: { q: string; a: string }[] = [
  {
    q: "Is ClingMax Dental accepting new patients?",
    a: "Yes. ClingMax Dental in Austin, TX is accepting new adult and child patients. Most new patients can be seen within a week, and emergencies the same day.",
  },
  {
    q: "Where is ClingMax Dental located?",
    a: "We're at 2408 S Lamar Blvd, Suite 210, Austin, TX 78704, near Zilker and Bouldin Creek. Free covered parking is behind the building, entered from Treadwell St.",
  },
  {
    q: "What are ClingMax Dental's hours?",
    a: "Monday to Thursday 8 AM–7 PM, Friday 8 AM–3 PM and Saturday 9 AM–2 PM. We are closed on Sunday.",
  },
  {
    q: "What dental insurance does ClingMax accept?",
    a: "We're in-network with most major PPO plans, including Delta Dental, Cigna, Aetna, MetLife, Guardian, United Concordia, BCBS of Texas and Humana. We file claims for you and check your benefits before your visit.",
  },
  {
    q: "How much does a dental visit cost without insurance?",
    a: "A new-patient exam, cleaning and X-rays costs $189 without insurance. Or join the ClingMax Club for $29 a month, which covers two cleanings, exams and X-rays a year plus 15% off treatment.",
  },
  {
    q: "Do you offer sedation for nervous patients?",
    a: "Yes. We offer nitrous oxide (laughing gas) and oral sedation, plus noise-cancelling headphones, weighted blankets and a hand signal to pause at any time.",
  },
  {
    q: "Do you speak Spanish?",
    a: "Yes. Both of our dentists and several team members speak Spanish. Hablamos español.",
  },
  {
    q: "Do you offer payment plans or financing?",
    a: "Yes. We accept CareCredit and offer 0% financing for 6–12 months on treatment over $1,000, plus HSA and FSA cards.",
  },
];

export const quickFacts: [string, string][] = [
  ["Practice", "ClingMax Dental (general, cosmetic & implant dentistry)"],
  ["Address", "2408 S Lamar Blvd, Suite 210, Austin, TX 78704"],
  ["Phone", "(512) 555-0142"],
  ["Hours", "Mon–Thu 8–7 · Fri 8–3 · Sat 9–2 · Sun closed"],
  ["New patients", "Accepting adults and children; most seen within a week"],
  ["Emergencies", "Same-day appointments; $95 emergency exam"],
  ["Insurance", "In-network with most PPO plans; files claims for you"],
  ["No insurance", "ClingMax Club, $29/month"],
  ["Languages", "English, Spanish"],
  ["Founded", "2016"],
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export function fullAddress() {
  const a = business.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
}

/** Date the content was last reviewed (shown on pages, used as dateModified). */
export const CONTENT_UPDATED = "2026-12-12";
export const MEDICAL_REVIEWER = doctors[0];
