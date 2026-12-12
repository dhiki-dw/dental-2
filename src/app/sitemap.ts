import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, services, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(`${CONTENT_UPDATED}T00:00:00Z`);
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/book", 0.9, "weekly"),
    page("/services", 0.9),
    ...services.map((s) => page(`/services/${s.slug}`, s.slug === "emergency-dentist" ? 0.9 : 0.8)),
    page("/pricing", 0.8),
    page("/about", 0.7),
    page("/faq", 0.7),
    page("/contact", 0.8),
    page("/privacy", 0.2, "yearly"),
  ];
}
