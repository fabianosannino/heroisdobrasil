import { statSync } from "node:fs";
import { join } from "node:path";
import { herois, SITE_URL } from "@/lib/herois";

export const revalidate = 86400;

const esc = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const imagem = (slug: string) => {
  try {
    const { size } = statSync(join(process.cwd(), "public", "herois", `${slug}.jpg`));
    return `<enclosure url="${SITE_URL}/herois/${slug}.jpg" type="image/jpeg" length="${size}" />\n`;
  } catch {
    return "";
  }
};

/** Feed RSS 2.0 com os heróis publicados, do mais recente para o mais antigo. */
export function GET() {
  const itens = [...herois].sort((a, b) => b.publicadoEm.localeCompare(a.publicadoEm) || b.numero - a.numero);
  const data = (iso: string) => new Date(`${iso}T12:00:00-03:00`).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>Heróis do Brasil</title>
<link>${SITE_URL}</link>
<description>Os brasileiros que fizeram (e fazem) este país. Um herói por semana, com fatos checados.</description>
<language>pt-BR</language>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${itens
  .map(
    (h) => `<item>
<title>${esc(h.nome)}</title>
<link>${SITE_URL}/herois/${h.slug}</link>
<guid isPermaLink="true">${SITE_URL}/herois/${h.slug}</guid>
<pubDate>${data(h.publicadoEm)}</pubDate>
<description>${esc(h.gancho)}</description>
${imagem(h.slug)}</item>`
  )
  .join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
