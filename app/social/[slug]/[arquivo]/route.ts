// Versões em JPEG das placas (o Instagram só aceita JPEG na publicação por API).
// /social/<slug>/post.jpg (1080×1080) e /social/<slug>/story.jpg (1080×1920).

import sharp from "sharp";
import { placaImagem } from "@/lib/og";
import { acervo, getHeroi } from "@/lib/herois";

export const dynamicParams = false;
export const runtime = "nodejs";

const ARQUIVOS = { "post.jpg": "post", "story.jpg": "story" } as const;

export function generateStaticParams() {
  return acervo.flatMap((h) => Object.keys(ARQUIVOS).map((arquivo) => ({ slug: h.slug, arquivo })));
}

export async function GET(_: Request, { params }: { params: { slug: string; arquivo: string } }) {
  const h = getHeroi(params.slug);
  const formato = ARQUIVOS[params.arquivo as keyof typeof ARQUIVOS];
  if (!h || !formato) return new Response("Não encontrado", { status: 404 });

  const png = Buffer.from(await (await placaImagem(h, formato)).arrayBuffer());
  const jpg = await sharp(png).jpeg({ quality: 90, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=86400, immutable" },
  });
}
