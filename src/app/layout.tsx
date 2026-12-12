import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { Reveal } from "@/components/Reveal";
import { dentistEntity, graph, websiteEntity } from "@/lib/schema";
import { business, SITE_URL } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});
const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ClingMax Dental | Family, Cosmetic & Implant Dentist in South Austin, TX",
    template: "%s | ClingMax Dental Austin",
  },
  description: business.description,
  applicationName: business.name,
  keywords: ["dentist Austin TX", "South Austin dentist", "dentist 78704", "emergency dentist Austin", "dental implants Austin", "family dentist Austin", "cosmetic dentist Austin"],
  authors: [{ name: business.name, url: SITE_URL }],
  creator: business.name,
  publisher: business.name,
  formatDetection: { telephone: true, address: true, email: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: business.name,
    title: "ClingMax Dental | South Austin Dentist",
    description: business.description,
  },
  twitter: { card: "summary_large_image", title: "ClingMax Dental | South Austin Dentist", description: business.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  other: {
    "geo.region": "US-TX",
    "geo.placename": "Austin",
    "geo.position": `${business.geo.lat};${business.geo.lng}`,
    ICBM: `${business.geo.lat}, ${business.geo.lng}`,
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f7fc",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${fraunces.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-friendly summary" />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <JsonLd data={graph(dentistEntity(), websiteEntity())} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
