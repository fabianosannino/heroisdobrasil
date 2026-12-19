"use client";

import { useState } from "react";
import { INSTAGRAM } from "@/lib/herois";

type Estado = "parado" | "enviando" | "ok" | "erro" | "indisponivel";

export function Newsletter() {
  const [estado, setEstado] = useState<Estado>("parado");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const dados = Object.fromEntries(new FormData(form));
    setEstado("enviando");
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      });
      if (r.ok) {
        setEstado("ok");
        form.reset();
      } else setEstado(r.status === 503 ? "indisponivel" : "erro");
    } catch {
      setEstado("erro");
    }
  }

  if (estado === "ok") return <p className="mt-6 font-bold text-ouro">Pronto! O próximo herói chega no seu e-mail.</p>;

  return (
    <form onSubmit={enviar} className="mt-6 flex flex-wrap gap-3">
      <label htmlFor="news-email" className="sr-only">
        Seu e-mail
      </label>
      <input
        id="news-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="seu@email.com"
        className="min-h-[44px] flex-1 min-w-[220px] rounded-full bg-white/10 px-5 text-base text-white placeholder:text-white/50 border border-white/25 focus:border-ouro"
      />
      {/* Campo-isca contra robôs: pessoas não o veem. */}
      <input name="site" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={estado === "enviando"}
        className="min-h-[44px] rounded-full bg-ouro px-6 font-bold text-mataEscura hover:brightness-110 disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando…" : "Quero receber"}
      </button>
      {estado === "erro" && <p className="w-full text-sm text-white/80">Não deu certo. Tente de novo em instantes.</p>}
      {estado === "indisponivel" && (
        <p className="w-full text-sm text-white/80">
          A newsletter abre em breve. Enquanto isso, siga no{" "}
          <a href={INSTAGRAM} className="text-ouro underline">
            Instagram
          </a>
          .
        </p>
      )}
    </form>
  );
}
