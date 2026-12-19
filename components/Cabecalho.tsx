import Image from "next/image";
import Link from "next/link";
import { Nav } from "./Nav";

export function Cabecalho() {
  return (
    <header className="sticky top-0 z-30 border-b border-ouro/30 bg-mata">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-x-6 px-4 pb-1 sm:flex-row sm:px-6 sm:pb-0">
        <Link href="/" className="block shrink-0 p-4 sm:px-0 sm:py-[18px]">
          <Image src="/marca/logo.svg" unoptimized alt="Heróis do Brasil" width={1650} height={695} priority className="h-auto w-[152px] sm:w-[170px]" />
        </Link>
        <Nav />
      </div>
    </header>
  );
}
