import type { MetadataRoute } from "next";
import { herois, SITE_URL } from "@/lib/herois";

export default function sitemap(): MetadataRoute.Sitemap {
  const ultima = herois.map((h) => h.publicadoEm).sort().at(-1);
  return [
    { url: SITE_URL, lastModified: ultima, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/series`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/quiz`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE_URL}/sobre`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
    ...herois.map((h) => ({
      url: `${SITE_URL}/herois/${h.slug}`,
      lastModified: h.publicadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
