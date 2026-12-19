import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { noAr, SITE_URL, type UF } from "@/lib/herois";
import { DE_UF, GRADE, NOME_UF, rotaUF } from "@/lib/mapa";
import { CartaoHeroi } from "@/components/CartaoHeroi";

type Props = { params: { uf: string } };

export const revalidate = 3600;

const doEstado = (uf: UF) => noAr().filter((h) => h.uf === uf).sort((a, b) => a.numero - b.numero);
const comHeroi = (Object.keys(GRADE) as UF[]).filter((u) => doEstado(u).length > 0).sort((a, b) => NOME_UF[a].localeCompare(NOME_UF[b], "pt-BR"));

export const dynamicParams = false;
export const generateStaticParams = () => comHeroi.map((u) => ({ uf: u.toLowerCase() }));

const ler = (p: string) => {
  const uf = p.toUpperCase() as UF;
  return uf in GRADE && doEstado(uf).length > 0 ? uf : null;
};

export function generateMetadata({ params }: Props): Metadata {
  const uf = ler(params.uf);
  if (!uf) return {};
  const lista = doEstado(uf);
  const nomes = lista.slice(0, 3).map((h) => h.nome).join(", ");
  return {
    title: `Heróis ${DE_UF[uf]}`,
    description: `${lista.length === 1 ? "Um brasileiro" : `${lista.length} brasileiros`} que nasceram ou fizeram história ${NOME_UF[uf] === "Distrito Federal" ? "no Distrito Federal" : `no estado ${DE_UF[uf]}`}: ${nomes}${lista.length > 3 ? " e outros" : ""}. Histórias checadas, com as fontes.`,
    alternates: { canonical: rotaUF(uf) },
  };
}

export default function Estado({ params }: Props) {
  const uf = ler(params.uf);
  if (!uf) notFound();
  const lista = doEstado(uf);
  const ld = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Heróis ${DE_UF[uf]}`,
    itemListElement: lista.map((h, i) => ({ "@type": "ListItem", position: i + 1, name: h.nome, url: `${SITE_URL}/herois/${h.slug}` })),
  };
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/#herois" className="inline-block py-2 text-sm font-bold text-ouro hover:underline">
        ← Todos os heróis
      </Link>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-ouro">O herói da sua terra · {uf}</p>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl font-extrabold leading-[1.05]">Heróis {DE_UF[uf]}</h1>
      <p className="mt-5 max-w-2xl text-xl text-white/85">
        {lista.length === 1 ? "Um brasileiro que nasceu ou fez história aqui." : `${lista.length} brasileiros que nasceram ou fizeram história aqui.`} Cada
        história é checada em pelo menos duas fontes.
      </p>

      <ul className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
        {lista.map((h) => (
          <li key={h.slug}>
            <CartaoHeroi heroi={h} />
          </li>
        ))}
      </ul>

      <section aria-labelledby="falta" className="mt-12 rounded-xl bg-ouro p-6 text-mataEscura">
        <h2 id="falta" className="font-serif text-2xl font-bold">
          Falta alguém {DE_UF[uf]}?
        </h2>
        <p className="mt-2 max-w-2xl">Conte quem é e onde lemos sobre a história. Você recebe um código para acompanhar a checagem.</p>
        <Link href="/indicar" className="mt-4 inline-block rounded-full bg-mataEscura px-6 py-3 font-bold text-white">
          Indicar um herói
        </Link>
      </section>

      <nav aria-labelledby="outros" className="mt-12">
        <h2 id="outros" className="font-serif text-2xl font-bold">
          Outros estados
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {comHeroi
            .filter((u) => u !== uf)
            .map((u) => (
              <li key={u}>
                <Link href={rotaUF(u)} className="inline-flex min-h-[44px] items-center rounded-full border border-ouro px-4 text-sm font-bold hover:bg-ouro/10">
                  {NOME_UF[u]} ({doEstado(u).length})
                </Link>
              </li>
            ))}
        </ul>
      </nav>
    </main>
  );
}
