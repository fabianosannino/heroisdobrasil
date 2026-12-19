"use client";

import { useState } from "react";
import Link from "next/link";
import { INSTAGRAM_DM } from "@/lib/herois";

type Estado = "parado" | "enviando" | "ok" | "erro" | "indisponivel";

const campo =
  "mt-1 w-full min-h-[44px] rounded-lg bg-white px-4 py-2 text-base text-mataEscura border border-mataEscura/30 focus:border-mataEscura";

export function Indicacao() {
  const [estado, setEstado] = useState<Estado>("parado");
  const [codigo, setCodigo] = useState<{ codigo: string; acompanhamento: boolean } | null>(null);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = Object.fromEntries(new FormData(form));
    setEstado("enviando");
    try {
      const r = await fetch("/api/indicacao", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });
      if (r.ok) {
        const d = await r.json().catch(() => ({}));
        if (d.codigo) setCodigo({ codigo: d.codigo, acompanhamento: !!d.acompanhamento });
        setEstado("ok");
        form.reset();
      } else setEstado(r.status === 503 ? "indisponivel" : "erro");
    } catch {
      setEstado("erro");
    }
  }

  if (estado === "ok")
    return (
      <div role="status" className="mt-8 text-lg">
        <p className="font-bold">Obrigado! Vamos checar a história em duas fontes antes de publicar.</p>
        {codigo && (
          <p className="mt-2">
            Seu código é <strong className="font-mono">{codigo.codigo}</strong>.{" "}
            {codigo.acompanhamento && (
              <a href={`/indicacao/${codigo.codigo}`} className="font-bold underline">
                Acompanhe aqui
              </a>
            )}
          </p>
        )}
      </div>
    );

  return (
    <form onSubmit={enviar} className="mt-8 grid gap-4 md:grid-cols-2">
      <label className="font-bold">
        Nome do herói ou heroína
        <input id="ind-nome" name="nome" required maxLength={120} className={campo} />
      </label>
      <label className="font-bold">
        Cidade e estado
        <input id="ind-cidade" name="cidade" required maxLength={120} placeholder="Ex.: Janaúba (MG)" className={campo} />
      </label>
      <label className="font-bold md:col-span-2">
        O que essa pessoa fez?
        <textarea id="ind-historia" name="historia" required maxLength={3000} rows={4} className={campo} />
      </label>
      <label className="font-bold md:col-span-2">
        Onde lemos sobre ela? (link de jornal, livro, site oficial)
        <input id="ind-fonte" name="fonte" maxLength={500} className={campo} />
      </label>
      <label className="font-bold">
        Seu e-mail (opcional, para darmos retorno)
        <input id="ind-email" name="email" type="email" autoComplete="email" maxLength={200} className={campo} />
      </label>
      <input name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="md:self-end">
        <button
          type="submit"
          disabled={estado === "enviando"}
          className="min-h-[44px] rounded-full bg-mataEscura px-6 py-3 font-bold text-white hover:brightness-125 disabled:opacity-60"
        >
          {estado === "enviando" ? "Enviando…" : "Enviar indicação"}
        </button>
      </div>
      <p className="text-sm md:col-span-2">
        Os dados servem só para checar a história e dar retorno a você.{" "}
        <Link href="/privacidade" className="font-bold underline">
          Política de privacidade
        </Link>
      </p>
      {(estado === "erro" || estado === "indisponivel") && (
        <p role="alert" className="md:col-span-2">
          {estado === "erro" ? "Não deu certo agora." : "O formulário ainda não está ativo."} Você pode mandar a
          indicação pelo{" "}
          <a href={INSTAGRAM_DM} className="font-bold underline">
            Direct do Instagram
          </a>
          .
        </p>
      )}
    </form>
  );
}
