import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { acervo, getHeroi, publicado, SITE_URL } from "@/lib/herois";
import { Retrato } from "@/components/Retrato";
import { Imprimir } from "@/components/Imprimir";

type Props = { params: { slug: string } };
export const dynamicParams = false;
export const revalidate = 3600;
export const generateStaticParams = () => acervo.map((h) => ({ slug: h.slug }));

export function generateMetadata({ params }: Props): Metadata {
  const h = getHeroi(params.slug);
  return h && publicado(h) ? { title: `${h.nome}: ficha para a aula`, alternates: { canonical: `/herois/${h.slug}/aula` } } : {};
}

/** Ficha de uma página para professores: imprime em A4 com fundo branco. */
export default function Aula({ params }: Props) {
  const h = getHeroi(params.slug);
  if (!h || !publicado(h)) notFound();
  const perguntas = [
    `O que ${h.nome} fez que exigiu coragem, persistência ou criatividade?`,
    "Que problema da época essa pessoa enfrentou? Ele ainda existe hoje, de outra forma?",
    "Abra uma das fontes e encontre um fato que não está neste texto.",
    "Por que você acha que essa história é pouco conhecida?",
    "Quem na sua cidade ou na sua família poderia estar nesta lista? Por quê?",
  ];
  return (
    <main className="mx-auto max-w-3xl bg-white px-8 py-10 text-[#14231d] print:max-w-none print:px-0 print:py-0">
      <div className="nao-imprimir mb-8 flex flex-wrap items-center justify-between gap-4">
        <a href={`/herois/${h.slug}`} className="font-bold text-[#7a5a0e] underline">
          ← Voltar para a história
        </a>
        <Imprimir />
      </div>
      <header className="flex gap-6 items-start border-b-4 border-ouro pb-6">
        <div className="w-28 shrink-0 border-2 border-[#0b2b20]">
          <Retrato heroi={h} />
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-[#7a5a0e]">Heróis do Brasil · Ficha para a aula · {h.salaDeAula}</p>
          <h1 className="mt-2 font-serif text-4xl font-extrabold">{h.nome}</h1>
          <p className="mt-2 text-lg">{h.gancho}</p>
        </div>
      </header>

      {h.aviso && (
        <p className="mt-5 border-l-4 border-ouro bg-[#fbf3dd] p-3 text-sm">
          <strong>Para o professor:</strong> {h.aviso} Avalie a turma antes de usar.
        </p>
      )}

      <section className="mt-6">
        <h2 className="font-serif text-2xl font-bold">A história</h2>
        <div className="mt-3 space-y-3 leading-relaxed">
          {h.historia.map((p, k) => (
            <p key={k}>{p}</p>
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h2 className="font-serif text-2xl font-bold">Linha do tempo</h2>
        <ul className="mt-3 grid grid-cols-[6rem_1fr] gap-x-4 gap-y-1">
          {h.linhaDoTempo.map((m) => (
            <li key={m.ano + m.fato} className="contents">
              <span className="font-bold text-[#7a5a0e]">{m.ano}</span>
              <span>{m.fato}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="font-serif text-2xl font-bold">Para conversar</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-6">
          {perguntas.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ol>
      </section>

      <section className="mt-6 rounded border-2 border-dashed border-[#7a5a0e] p-4">
        <h2 className="font-serif text-xl font-bold">Atividade: a placa da sua cidade</h2>
        <p className="mt-2">
          Escolha alguém da sua cidade que fez algo extraordinário. Em grupo, escreva a placa: nome, o que fez numa frase,
          lugar e data, e duas fontes onde a história foi contada. As melhores podem ser indicadas em heroisdobrasil.com.br.
        </p>
      </section>

      <footer className="mt-6 border-t pt-3 text-xs">
        Fontes: {h.fontes.map((f) => f.titulo).join("; ")}. Versão online: {SITE_URL}/herois/{h.slug}. Retrato: ilustração criada
        com IA, não é fotografia.
      </footer>
    </main>
  );
}
