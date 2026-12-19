"use client";

import { useState } from "react";

export function Compartilhar({ slug, nome, gancho, url }: { slug: string; nome: string; gancho: string; url: string }) {
  const [copiado, setCopiado] = useState(false);
  const texto = `${nome}: ${gancho} ${url}`;
  async function copiar() {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }
  const botao = "min-h-[44px] inline-flex items-center rounded-full px-5 font-bold";
  return (
    <div className="flex flex-wrap gap-3">
      <a href={`https://wa.me/?text=${encodeURIComponent(texto)}`} className={`${botao} bg-ouro text-mataEscura hover:brightness-110`} rel="noopener">
        Enviar no WhatsApp
      </a>
      <a href={`/herois/${slug}/story`} download={`heroi-${slug}-story.png`} className={`${botao} border border-ouro text-ouro hover:bg-ouro/10`}>
        Baixar para story
      </a>
      <a href={`/herois/${slug}/post`} download={`heroi-${slug}-post.png`} className={`${botao} border border-ouro text-ouro hover:bg-ouro/10`}>
        Baixar post
      </a>
      <button type="button" onClick={copiar} className={`${botao} border border-white/30 hover:border-ouro`}>
        {copiado ? "Link copiado" : "Copiar link"}
      </button>
    </div>
  );
}
