import type { MetadataRoute } from "next";
import { noAr, PILARES, rotaPilar, SITE_URL, type Pilar, type UF } from "@/lib/herois";
import { rotaUF } from "@/lib/mapa";

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const herois = noAr();
  const ultima = herois.map((h) => h.publicadoEm).sort().at(-1);
  return [
    { url: SITE_URL, lastModified: ultima, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/series`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/quiz`, changeFrequency: "weekly", priority: 0.5 },
    { url: `${SITE_URL}/sobre`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/indicar`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/privacidade`, changeFrequency: "yearly", priority: 0.2 },
    ...(Object.keys(PILARES) as Pilar[]).map((p) => ({ url: `${SITE_URL}${rotaPilar(p)}`, lastModified: ultima, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...([...new Set(herois.map((h) => h.uf))] as UF[]).sort().map((u) => ({ url: `${SITE_URL}${rotaUF(u)}`, lastModified: ultima, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...herois.map((h) => ({
      url: `${SITE_URL}/herois/${h.slug}`,
      lastModified: h.publicadoEm,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
