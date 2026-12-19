"use client";

export function Imprimir() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="nao-imprimir min-h-[44px] rounded-full bg-ouro px-6 font-bold text-mataEscura"
    >
      Imprimir ou salvar em PDF
    </button>
  );
}
