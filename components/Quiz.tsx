"use client";

import { useState } from "react";
import type { Pergunta } from "@/lib/quiz";

export function Quiz({ perguntas }: { perguntas: Pergunta[] }) {
  const [respostas, setRespostas] = useState<Record<number, string>>({});
  const feitas = Object.keys(respostas).length;
  const acertos = perguntas.filter((p, i) => respostas[i] === p.certa).length;

  return (
    <div className="space-y-6">
      {perguntas.map((p, i) => {
        const r = respostas[i];
        return (
          <fieldset key={i} className="rounded-xl border border-white/15 bg-mataEscura/40 p-6">
            <legend className="px-2 text-sm font-bold text-ouro">Pergunta {i + 1} de {perguntas.length}</legend>
            <p className="font-serif text-2xl font-bold">Quem é: {p.pista}</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {p.opcoes.map((o) => {
                const certa = o.slug === p.certa;
                const estilo = !r
                  ? "border-ouro/60 hover:border-ouro"
                  : certa
                    ? "bg-ouro text-mataEscura border-ouro"
                    : r === o.slug
                      ? "border-red-300 text-red-200 line-through"
                      : "border-white/20 opacity-60";
                return (
                  <button
                    key={o.slug}
                    type="button"
                    disabled={!!r}
                    onClick={() => setRespostas((x) => ({ ...x, [i]: o.slug }))}
                    className={`min-h-[44px] rounded-full border px-5 font-bold ${estilo}`}
                  >
                    {o.nome}
                  </button>
                );
              })}
            </div>
            {r && (
              <p className="mt-4" aria-live="polite">
                {r === p.certa ? "Isso! " : "Quase. "}
                <a href={`/herois/${p.certa}`} className="font-bold text-ouro underline">
                  Leia a história de {p.opcoes.find((o) => o.slug === p.certa)?.nome}
                </a>
              </p>
            )}
          </fieldset>
        );
      })}
      {feitas === perguntas.length && (
        <div className="rounded-xl bg-ouro p-6 text-mataEscura">
          <p className="font-serif text-3xl font-bold">
            Você acertou {acertos} de {perguntas.length}.
          </p>
          <p className="mt-2">Toda semana tem um quiz novo, com o herói da semana.</p>
          <button type="button" onClick={() => setRespostas({})} className="mt-4 min-h-[44px] rounded-full bg-mataEscura px-6 font-bold text-white">
            Jogar de novo
          </button>
        </div>
      )}
    </div>
  );
}
