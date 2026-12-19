import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHeroi, herois, SITE_URL } from "@/lib/herois";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return herois.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const h = getHeroi(params.slug);
  if (!h) return {};
  return {
    title: h.nome,
    description: h.gancho,
    alternates: { canonical: `/herois/${h.slug}` },
    openGraph: { title: `${h.nome} · Heróis do Brasil`, description: h.gancho, url: `/herois/${h.slug}`, type: "article" },
  };
}

const formatarData = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export default function PaginaHeroi({ params }: Props) {
  const h = getHeroi(params.slug);
  if (!h) notFound();

  const i = herois.indexOf(h);
  const proximo = herois[(i + 1) % herois.length];

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h.nome,
    description: h.gancho,
    inLanguage: "pt-BR",
    datePublished: h.publicadoEm,
    mainEntityOfPage: `${SITE_URL}/herois/${h.slug}`,
    about: { "@type": "Person", name: h.nome },
    citation: h.fontes.map((f) => f.url),
    publisher: { "@type": "Organization", name: "Heróis do Brasil", url: SITE_URL },
  };

  return (
    <main className="mx-auto max-w-3xl px-6 py-16 md:py-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <a href="/#herois" className="text-sm font-bold text-ouro hover:underline">
        ← Todos os heróis
      </a>
      <p className="mt-10 text-xs font-bold uppercase tracking-[0.2em] text-ouro">
        {h.pilar} · {h.epoca}
      </p>
      <h1 className="mt-4 font-serif text-5xl md:text-6xl font-extrabold leading-[1.05]">{h.nome}</h1>
      <p className="mt-6 text-xl md:text-2xl text-white/85">{h.gancho}</p>

      <div className="mt-10 space-y-5 text-lg leading-relaxed text-white/85">
        {h.historia.map((p, k) => (
          <p key={k}>{p}</p>
        ))}
      </div>

      <section className="mt-14 rounded-xl border border-white/15 p-6">
        <h2 className="font-serif text-2xl font-bold">Fontes</h2>
        <ul className="mt-4 space-y-2">
          {h.fontes.map((f) => (
            <li key={f.url}>
              <a href={f.url} className="text-ouro underline-offset-4 hover:underline" rel="noopener">
                {f.titulo}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-white/70">
          Publicado em {formatarData(h.publicadoEm)}. Achou um erro? Escreva pelo Instagram que corrigimos.
        </p>
      </section>

      <a
        href={`/herois/${proximo.slug}`}
        className="mt-12 block rounded-xl bg-mataEscura p-6 hover:brightness-110"
      >
        <span className="text-sm font-bold text-ouro">Próximo herói</span>
        <span className="mt-1 block font-serif text-2xl font-bold">{proximo.nome} →</span>
      </a>
    </main>
  );
}
