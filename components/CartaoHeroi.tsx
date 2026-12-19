import Link from "next/link";
import type { Heroi } from "@/lib/tipos";
import { Retrato } from "./Retrato";

export type ItemHeroi = Pick<Heroi, "slug" | "nome" | "epoca" | "numero" | "retrato" | "ficha">;

/** Cartão de um herói: compacto (retrato à esquerda) no celular, em coluna a partir de 640 px. */
export function CartaoHeroi({ heroi: h }: { heroi: ItemHeroi }) {
  return (
    <Link
      href={`/herois/${h.slug}`}
      className="group flex h-full items-center gap-4 overflow-hidden rounded-xl border border-white/15 bg-mataEscura/40 p-3 hover:border-ouro sm:block sm:p-0"
    >
      <div className="w-20 shrink-0 overflow-hidden rounded sm:w-auto sm:rounded-none">
        <Retrato heroi={h as Heroi} className="transition duration-300 group-hover:scale-[1.03]" />
      </div>
      <div className="min-w-0 sm:p-5">
        <p className="text-xs font-bold text-ouro">
          Nº {h.numero} · {h.epoca}
        </p>
        <h3 className="mt-1 font-serif text-xl font-bold group-hover:text-ouro sm:mt-2 sm:text-2xl">{h.nome}</h3>
        <p className="mt-1 text-sm text-white/80 sm:mt-2 sm:text-base">{h.ficha.feito}.</p>
      </div>
    </Link>
  );
}
