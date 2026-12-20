import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { acervo, EMAIL_CONTATO, getHeroi, noAr, publicado, minutosDeLeitura, PILARES, resumo, rotaPilar, SITE_URL } from "@/lib/herois";
import { series, dataSerie } from "@/lib/series";
import { DE_UF, rotaUF } from "@/lib/mapa";
import { Placa } from "@/components/Placa";
import { Retrato } from "@/components/Retrato";
import { Newsletter } from "@/components/Newsletter";
import { Compartilhar } from "@/components/Compartilhar";
import { EuNaoConhecia } from "@/components/EuNaoConhecia";

type Props = { params: { slug: string } };

export const dynamicParams = false;
// Herói com publicação agendada fica fora do ar até o dia; a página se refaz de hora em hora.
export const revalidate = 3600;

export function generateStaticParams() {
  return acervo.map((h) => ({ slug: h.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const h = getHeroi(params.slug);
  if (!h || !publicado(h)) return {};
  return {
    title: h.nome,
    description: resumo(h.gancho),
    alternates: { canonical: `/herois/${h.slug}` },
    openGraph: { title: `${h.nome} · Heróis do Brasil`, description: h.gancho, url: `/herois/${h.slug}`, type: "article" },
  };
}

const formatarData = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });

export default function PaginaHeroi({ params }: Props) {
  const h = getHeroi(params.slug);
  if (!h || !publicado(h)) notFound();
  const herois = noAr();

  const ordem = [...herois].sort((a, b) => a.numero - b.numero);
  const i = ordem.indexOf(h);
  const anterior = ordem[(i - 1 + ordem.length) % ordem.length];
  const proximo = ordem[(i + 1) % ordem.length];
  const relacionados = herois.filter((x) => x.slug !== h.slug && x.tipos.some((t) => h.tipos.includes(t))).slice(0, 3);
  const nasSeries = series.filter((s) => s.herois.includes(h.slug));
  const url = `${SITE_URL}/herois/${h.slug}`;
  // A frase em destaque não deve repetir o subtítulo que o leitor acabou de ler.
  const mostrarDestaque = !h.gancho.includes(h.destaque.texto.replace(/[.!]$/, ""));

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: h.nome,
    description: h.gancho,
    inLanguage: "pt-BR",
    datePublished: h.publicadoEm,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    about: { "@type": "Person", name: h.nome },
    citation: h.fontes.map((f) => f.url),
    publisher: { "@type": "Organization", name: "Heróis do Brasil", url: SITE_URL },
  };

  const ficha: [string, string][] = [
    ["Quem", h.ficha.quem],
    ["Onde", h.ficha.onde],
    ["Quando", h.ficha.quando],
    ["O que fez", h.ficha.feito],
    ["Reconhecimento", h.ficha.reconhecimento],
  ];

  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Link href="/#herois" className="inline-block py-2 text-sm font-bold text-ouro hover:underline">
        ← Todos os heróis
      </Link>

      <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-ouro">
        <Link href={rotaPilar(h.pilar)} className="hover:underline">
          {PILARES[h.pilar].titulo}
        </Link>{" "}
        · Herói nº {h.numero}
      </p>
      <h1 className="mt-3 font-serif text-4xl md:text-5xl font-extrabold leading-[1.05]">{h.nome}</h1>
      <p className="mt-5 max-w-3xl text-xl text-white/85">{h.gancho}</p>

      <div className="mt-8 grid grid-cols-[8.5rem_minmax(0,1fr)] items-start gap-5 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10">
        <figure>
          <div className="overflow-hidden rounded border-4 border-ouro">
            <Retrato heroi={h} prioridade />
          </div>
          <figcaption className="mt-2 text-xs text-white/75">Ilustração em estilo de gravura criada com inteligência artificial. Não é fotografia.</figcaption>
        </figure>

        <section aria-labelledby="ficha" className="md:rounded-xl md:border md:border-ouro/60 md:p-5">
          <h2 id="ficha" className="text-sm font-bold uppercase tracking-[0.1em] text-ouro">
            Em 30 segundos
          </h2>
          <dl className="mt-3 grid gap-x-4 gap-y-2 md:grid-cols-[7.5rem_1fr]">
            {ficha.map(([k, v]) => (
              <div key={k} className="md:contents">
                <dt className="font-bold text-ouro">{k}</dt>
                <dd className="text-white/90">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 hidden text-sm text-white/75 md:block">
            {minutosDeLeitura(h)} min de leitura · {h.fontes.length} fontes ·{" "}
            <Link href={rotaUF(h.uf)} className="text-ouro underline">
              Heróis {DE_UF[h.uf]}
            </Link>{" "}
            · Para sala de aula: {h.salaDeAula}
          </p>
        </section>
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,320px)]">
        <article className="max-w-2xl">
          {h.aviso && (
            <p role="note" className="mb-8 rounded-lg border-l-4 border-ouro bg-mataEscura p-4 text-white/90">
              <strong>Aviso de conteúdo:</strong> {h.aviso}
            </p>
          )}
          <h2 className="font-serif text-3xl font-bold">A história</h2>
          <div className="mt-6 space-y-5 text-lg leading-[1.5] text-white/85">
            {h.historia.map((p, k) => (
              <div key={k}>
                <p>{p}</p>
                {k === 0 && mostrarDestaque && (
                  <figure className="my-10 border-l-4 border-ouro pl-6">
                    <blockquote className="font-serif text-2xl md:text-3xl font-bold italic leading-snug text-white">
                      {h.destaque.autor ? `“${h.destaque.texto}”` : h.destaque.texto}
                    </blockquote>
                    {h.destaque.autor && <figcaption className="mt-3 text-sm text-ouro">— {h.destaque.autor}</figcaption>}
                  </figure>
                )}
              </div>
            ))}
          </div>

          <section aria-labelledby="fontes" className="mt-12 rounded-xl border border-white/15 p-6">
            <h2 id="fontes" className="font-serif text-2xl font-bold">
              Fontes
            </h2>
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
              Publicado em {formatarData(h.publicadoEm)}. Achou um erro?{" "}
              {EMAIL_CONTATO ? (
                <>
                  Escreva para <a href={`mailto:${EMAIL_CONTATO}`} className="text-ouro underline">{EMAIL_CONTATO}</a>.
                </>
              ) : (
                "Escreva pelo Instagram que corrigimos."
              )}
            </p>
          </section>

          <div className="mt-10">
            <EuNaoConhecia slug={h.slug} nome={h.nome} />
          </div>

          <section aria-labelledby="compartilhar" className="mt-10">
            <h2 id="compartilhar" className="font-serif text-2xl font-bold">
              Conte para alguém
            </h2>
            <p className="mt-2 text-white/75">A placa sai pronta para story e post.</p>
            <div className="mt-4 max-w-md">
              <Placa heroi={h} />
            </div>
            <div className="mt-5">
              <Compartilhar slug={h.slug} nome={h.nome} gancho={h.gancho} url={url} />
            </div>
          </section>

          <section aria-labelledby="receba" className="mt-10 rounded-xl bg-mataEscura p-6">
            <h2 id="receba" className="font-serif text-2xl font-bold">
              Receba um herói por semana
            </h2>
            <p className="mt-2 text-white/75">Uma história curta como esta, com as fontes. Dá para sair quando quiser.</p>
            <Newsletter id="news-heroi" />
          </section>
        </article>

        <aside className="space-y-10">
          <section aria-labelledby="linha">
            <h2 id="linha" className="font-serif text-2xl font-bold">
              Linha do tempo
            </h2>
            <ol className="mt-5 border-l-2 border-ouro/60 pl-5 space-y-4">
              {h.linhaDoTempo.map((m) => (
                <li key={m.ano + m.fato} className="relative">
                  <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-ouro" aria-hidden />
                  <p className="font-bold text-ouro">{m.ano}</p>
                  <p className="text-white/85">{m.fato}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="aula" className="rounded-xl bg-ouro p-5 text-mataEscura">
            <h2 id="aula" className="font-serif text-xl font-bold">
              Para a sala de aula
            </h2>
            <p className="mt-2">Ficha de uma página com a história, perguntas para conversa e uma atividade.</p>
            <a href={`/herois/${h.slug}/aula`} className="mt-4 inline-block rounded-full bg-mataEscura px-5 py-3 font-bold text-white">
              Abrir a ficha da aula
            </a>
          </section>

          {nasSeries.length > 0 && (
            <section aria-labelledby="series">
              <h2 id="series" className="font-serif text-xl font-bold">
                Nas séries
              </h2>
              <ul className="mt-3 space-y-1">
                {nasSeries.map((s) => (
                  <li key={s.slug}>
                    <a href={`/series#${s.slug}`} className="text-ouro hover:underline">
                      {s.titulo} ({dataSerie(s)})
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {relacionados.length > 0 && (
            <section aria-labelledby="rel">
              <h2 id="rel" className="font-serif text-xl font-bold">
                Leia também
              </h2>
              <ul className="mt-3 space-y-2">
                {relacionados.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/herois/${r.slug}`} className="inline-block py-1 text-ouro hover:underline">
                      {r.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      <nav aria-label="Navegação entre heróis" className="mt-16 grid gap-4 sm:grid-cols-2">
        <Link href={`/herois/${anterior.slug}`} className="block rounded-xl bg-mataEscura p-6 hover:brightness-110">
          <span className="text-sm font-bold text-ouro">← Herói nº {anterior.numero}</span>
          <span className="mt-1 block font-serif text-2xl font-bold">{anterior.nome}</span>
        </Link>
        <Link href={`/herois/${proximo.slug}`} className="block rounded-xl bg-mataEscura p-6 text-right hover:brightness-110">
          <span className="text-sm font-bold text-ouro">Herói nº {proximo.numero} →</span>
          <span className="mt-1 block font-serif text-2xl font-bold">{proximo.nome}</span>
        </Link>
      </nav>
    </main>
  );
}
