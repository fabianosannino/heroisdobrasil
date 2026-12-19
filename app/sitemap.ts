import type { MetadataRoute } from "next";
import { herois, SITE_URL } from "@/lib/herois";

export default function sitemap(): MetadataRoute.Sitemap {
  const ultima = herois.map((h) => h.publicadoEm).sort().at(-1);
  return [
    { url: SITE_URL, lastModified: ultima, changeFrequency: "weekly", priority: 1 },
    ...herois.map((h) => ({
      url: `${SITE_URL}/herois/${h.slug}`,
      lastModified: h.publicadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
