import { cartao, encurtar, ogSize } from "@/lib/og";
import { getHeroi, herois, PILARES } from "@/lib/herois";

export const alt = "Heróis do Brasil";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return herois.map((h) => ({ slug: h.slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const h = getHeroi(params.slug)!;
  return cartao({ selo: `${PILARES[h.pilar].titulo} · nº ${h.numero}`, titulo: h.nome, texto: encurtar(h.gancho, 150), heroi: h });
}
