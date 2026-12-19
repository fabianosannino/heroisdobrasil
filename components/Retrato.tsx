import Image from "next/image";
import type { Heroi } from "@/lib/herois";

const iniciais = (nome: string) =>
  nome
    .split(" ")
    .filter((p) => p.length > 2 || p === nome.split(" ")[0])
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

/** Retrato do herói (ilustração gerada por IA) ou monograma, sempre em 3:4. */
export function Retrato({ heroi, prioridade = false, className = "" }: { heroi: Heroi; prioridade?: boolean; className?: string }) {
  if (!heroi.retrato)
    return (
      <div
        className={`aspect-[3/4] w-full bg-[#f4ecd6] flex items-center justify-center [container-type:inline-size] ${className}`}
        role="img"
        aria-label={`Monograma de ${heroi.nome}`}
      >
        <span className="font-serif text-[28cqw] font-extrabold leading-none text-mata">{iniciais(heroi.nome)}</span>
      </div>
    );
  return (
    <Image
      src={`/herois/${heroi.slug}.jpg`}
      alt={`Ilustração de ${heroi.nome} em estilo de gravura`}
      width={720}
      height={960}
      priority={prioridade}
      sizes="(max-width: 768px) 90vw, 360px"
      className={`aspect-[3/4] w-full object-cover ${className}`}
    />
  );
}
