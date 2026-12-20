import { placaImagem } from "@/lib/og";
import { acervo, getHeroi } from "@/lib/herois";

export const dynamicParams = false;

export function generateStaticParams() {
  return acervo.map((h) => ({ slug: h.slug }));
}

export async function GET(_: Request, { params }: { params: { slug: string } }) {
  const h = getHeroi(params.slug);
  if (!h) return new Response("Não encontrado", { status: 404 });
  return placaImagem(h, "story");
}
