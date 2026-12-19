import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <p className="text-sm font-bold text-ouro">Erro 404</p>
      <h1 className="mt-2 font-serif text-5xl font-extrabold leading-tight">Esta página não existe.</h1>
      <p className="mt-4 text-lg text-white/80">
        O endereço pode ter mudado ou ter sido digitado errado. Os heróis continuam no mesmo lugar.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link href="/#herois" className="rounded-full bg-ouro px-6 py-3 font-bold text-mataEscura hover:brightness-110">
          Ver todos os heróis
        </Link>
        <Link href="/" className="rounded-full border border-ouro px-6 py-3 font-bold text-ouro hover:bg-ouro/10">
          Ir para o início
        </Link>
      </div>
    </main>
  );
}
