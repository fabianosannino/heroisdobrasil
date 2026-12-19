import Link from "next/link";
import { Nav } from "./Nav";

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-mataEscura/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-2">
        <Link href="/" className="py-2 font-serif text-xl font-bold tracking-wide">
          Heróis <span className="text-ouro">do Brasil</span>
        </Link>
        <Nav />
      </div>
    </header>
  );
}
