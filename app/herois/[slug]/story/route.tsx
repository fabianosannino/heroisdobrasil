import { placaImagem } from "@/lib/og";
import { getHeroi, herois } from "@/lib/herois";

export const dynamicParams = false;

export function generateStaticParams() {
  return herois.map((h) => ({ slug: h.slug }));
}

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const h = getHeroi(params.slug);
  if (!h) return new Response("Não encontrado", { status: 404 });
  return placaImagem(h, "story");
}
