"use client";

import { useEffect, useState } from "react";

type Contagem = { ativo: boolean; nao?: number; sim?: number };

/** Botão "Eu não conhecia": mede quantas pessoas descobriram o herói aqui. Sem login. */
export function EuNaoConhecia({ slug, nome }: { slug: string; nome: string }) {
  const [c, setC] = useState<Contagem>({ ativo: false });
  const [voto, setVoto] = useState<string | null>(null);
  const chave = `conhecia:${slug}`;

  useEffect(() => {
    try {
      setVoto(localStorage.getItem(chave));
    } catch {}
    fetch(`/api/conhecia?slug=${slug}`)
      .then((r) => (r.ok ? r.json() : { ativo: false }))
      .then(setC)
      .catch(() => {});
  }, [slug, chave]);

  async function votar(resposta: "nao" | "sim") {
    if (voto) return;
    setVoto(resposta);
    try {
      localStorage.setItem(chave, resposta);
    } catch {}
    const r = await fetch("/api/conhecia", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, resposta }),
    }).catch(() => null);
    const d = r && r.ok ? await r.json() : null;
    if (d?.ativo) setC((x) => ({ ...x, ...d, ativo: true }));
  }

  const n = (x?: number) => (x ?? 0).toLocaleString("pt-BR");
  return (
    <div className="rounded-xl bg-mataEscura p-6">
      <p className="font-serif text-2xl font-bold">Você já conhecia {nome}?</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => votar("nao")}
          disabled={!!voto}
          aria-pressed={voto === "nao"}
          className="min-h-[44px] rounded-full bg-ouro px-6 font-bold text-mataEscura disabled:opacity-70"
        >
          Eu não conhecia
        </button>
        <button
          type="button"
          onClick={() => votar("sim")}
          disabled={!!voto}
          aria-pressed={voto === "sim"}
          className="min-h-[44px] rounded-full border border-white/30 px-6 font-bold disabled:opacity-70"
        >
          Já conhecia
        </button>
      </div>
      <p className="mt-3 text-white/80" aria-live="polite">
        {voto && "Obrigado! "}
        {c.ativo && (c.nao ?? 0) > 0 && `${n(c.nao)} ${c.nao === 1 ? "pessoa não conhecia" : "pessoas não conheciam"} esta história.`}
      </p>
    </div>
  );
}
