import { INSTAGRAM } from "@/lib/herois";

export function Cabecalho() {
  return (
    <header className="mx-auto max-w-5xl px-6 pt-10 flex flex-wrap items-center justify-between gap-4">
      <a href="/" className="font-serif text-xl font-bold tracking-wide">
        Heróis <span className="text-ouro">do Brasil</span>
      </a>
      <nav className="flex items-center gap-5 text-sm font-bold">
        <a href="/#herois" className="hover:text-ouro">
          Heróis
        </a>
        <a href="/#indique" className="hover:text-ouro">
          Indique
        </a>
        <a href={INSTAGRAM} className="text-ouro hover:underline">
          Instagram
        </a>
      </nav>
    </header>
  );
}
