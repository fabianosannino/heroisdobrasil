"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links: [string, string, string][] = [
  ["/#herois", "Heróis", "/herois"],
  ["/series", "Séries", "/series"],
  ["/quiz", "Quiz", "/quiz"],
  ["/indicar", "Indique", "/indica"],
  ["/sobre", "Sobre", "/sobre"],
];

/** Menu principal: marca a seção atual para quem vê e para leitores de tela. */
export function Nav() {
  const caminho = usePathname();
  return (
    <nav aria-label="Principal" className="flex w-full flex-wrap items-center justify-between gap-x-2 gap-y-1 text-sm font-bold sm:w-auto sm:gap-x-5 md:text-base">
      {links.map(([href, txt, base]) => {
        const atual = caminho.startsWith(base);
        return (
          <Link
            key={href}
            href={href}
            aria-current={atual ? "page" : undefined}
            className={`border-b-2 py-2 hover:text-ouro ${atual ? "border-ouro" : "border-transparent"}`}
          >
            {txt}
          </Link>
        );
      })}
    </nav>
  );
}
