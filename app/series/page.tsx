import type { Metadata } from "next";
import { series, dataSerie, heroisDaSerie, proximaSerie } from "@/lib/series";
import { Retrato } from "@/components/Retrato";

export const revalidate = 86400;
export const metadata: Metadata = {
  title: "Séries no calendário",
  description: "Heróis do Brasil organizados por datas: Dia do Professor, Dia da Ciência, Consciência Negra, Dia Mundial Humanitário e outras.",
  alternates: { canonical: "/series" },
};

const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export default function Series() {
  const proxima = proximaSerie();
  const ordenadas = [...series].sort((a, b) => a.mes * 100 + a.dia - (b.mes * 100 + b.dia));
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-serif text-5xl font-extrabold">Séries no calendário</h1>
      <p className="mt-4 max-w-2xl text-lg text-white/80">
        Cada data do ano ganha uma seleção de heróis. Bom para escolas, imprensa e para quem quer saber o que lembrar em cada
        dia.
      </p>
      <ol className="mt-12 space-y-10">
        {ordenadas.map((s) => (
          <li key={s.slug} id={s.slug} className="scroll-mt-6 grid gap-6 md:grid-cols-[7rem_minmax(0,1fr)]">
            <div className={`rounded-xl p-4 text-center ${s.slug === proxima.slug ? "bg-ouro text-mataEscura" : "bg-mataEscura"}`}>
              <p className="font-serif text-4xl font-extrabold">{String(s.dia).padStart(2, "0")}</p>
              <p className="font-bold uppercase">{MESES[s.mes - 1]}</p>
              {s.slug === proxima.slug && <p className="mt-1 text-xs font-bold">Próxima</p>}
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold">{s.titulo}</h2>
              <p className="mt-1 text-white/80">{s.texto}</p>
              <ul className="mt-4 flex flex-wrap gap-3">
                {heroisDaSerie(s).map((h) => (
                  <li key={h.slug}>
                    <a href={`/herois/${h.slug}`} className="flex items-center gap-3 rounded-full border border-white/15 py-1 pl-1 pr-4 hover:border-ouro">
                      <span className="block w-10 overflow-hidden rounded-full">
                        <Retrato heroi={h} />
                      </span>
                      <span className="font-bold">{h.nome}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className="sr-only">Data: {dataSerie(s)}</p>
            </div>
          </li>
        ))}
      </ol>
    </main>
  );
}
