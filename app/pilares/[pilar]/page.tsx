import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { noAr, PILARES, rotaPilar, SITE_URL, SLUG_PILAR, type Pilar } from "@/lib/herois";
import { CartaoHeroi } from "@/components/CartaoHeroi";

type Props = { params: { pilar: string } };

const TODOS = Object.keys(PILARES) as Pilar[];
const ler = (slug: string) => TODOS.find((p) => SLUG_PILAR[p] === slug) ?? null;
export const revalidate = 3600;

const doPilar = (p: Pilar) => noAr().filter((h) => h.pilar === p).sort((a, b) => a.numero - b.numero);

export const dynamicParams = false;
export const generateStaticParams = () => TODOS.map((p) => ({ pilar: SLUG_PILAR[p] }));

export function generateMetadata({ params }: Props): Metadata {
  const p = ler(params.pilar);
  if (!p) return {};
  return {
    title: PILARES[p].titulo,
    description: `${PILARES[p].texto} ${doPilar(p).length} histórias checadas, com as fontes.`,
    alternates: { canonical: rotaPilar(p) },
  };
}

export default function PaginaPilar({ params }: Props) {
  const p = ler(params.pilar);
  if (!p) notFound();
  const lista = doPilar(p);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: PILARES[p].titulo,
    itemListElement: lista.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.nome, url: `${SITE_URL}/herois/${h.slug}` })),
  };
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/#herois" className="inline-block py-2 text-sm font-bold text-ouro hover:underline">
        ← Todos os heróis
      </Link>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-ouro">{lista.length} heróis</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl font-extrabold leading-[1.05]">{PILARES[p].titulo}</h1>
      <p className="mt-5 max-w-2xl text-xl text-white/85">{PILARES[p].texto}</p>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {lista.map((h) => (
          <li key={h.slug}>
            <CartaoHeroi heroi={h} />
          </li>
        ))}
      </ul>

      <nav aria-labelledby="outros" className="mt-12 grid gap-4 sm:grid-cols-2">
        <h2 id="outros" className="sr-only">
          Outros pilares
        </h2>
        {TODOS.filter((o) => o !== p).map((o) => (
          <Link key={o} href={rotaPilar(o)} className="block rounded-xl bg-mataEscura p-6 hover:brightness-110">
            <span className="font-serif text-2xl font-bold text-ouro">{PILARES[o].titulo}</span>
            <span className="mt-2 block text-white/80">{PILARES[o].texto}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
