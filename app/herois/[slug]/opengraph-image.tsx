import { cartao, ogSize } from "@/lib/og";
import { getHeroi, herois } from "@/lib/herois";

export const alt = "Heróis do Brasil";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return herois.map((h) => ({ slug: h.slug }));
}

const encurtar = (t: string, max: number) =>
  t.length <= max ? t : t.slice(0, t.lastIndexOf(" ", max)).replace(/[,.;:]$/, "") + "…";

export default function Image({ params }: { params: { slug: string } }) {
  const h = getHeroi(params.slug);
  const texto = h ? encurtar(h.gancho, 210) : "";
  return cartao({ selo: h ? `${h.pilar} · ${h.epoca}` : "", titulo: h?.nome ?? "Heróis do Brasil", texto });
}
