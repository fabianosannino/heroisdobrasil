import Image from "next/image";
import Link from "next/link";
import { EMAIL_CONTATO, INSTAGRAM } from "@/lib/herois";
import { Newsletter } from "./Newsletter";

const links = [
  ["/#herois", "Heróis"],
  ["/series", "Séries no calendário"],
  ["/quiz", "Quiz da semana"],
  ["/indicar", "Indique um herói"],
  ["/sobre", "Sobre e critérios"],
  ["/privacidade", "Privacidade"],
];

export function Rodape() {
  return (
    <footer className="bg-mata border-t border-ouro/30">
      <div className="mx-auto max-w-6xl px-6 py-14 grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,1fr)]">
        <div>
          <h2 className="font-serif text-2xl font-bold">Um herói por semana no seu e-mail</h2>
          <p className="mt-2 text-white/75">Uma história curta, com as fontes. Sem spam, e dá para sair quando quiser.</p>
          <Newsletter id="news-rodape" />
        </div>
        <nav aria-label="Rodapé">
          <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1">
            {links.map(([href, txt]) => (
              <li key={href}>
                <Link href={href} className="inline-block py-2 font-bold hover:text-ouro">
                  {txt}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-sm text-white/75">
          <Link href="/" className="mb-5 block w-fit">
            <Image src="/marca/logo.svg" unoptimized width={1650} height={695} alt="Heróis do Brasil" className="h-auto w-[152px]" />
          </Link>
          <p className="font-bold text-white">Correções e retirada</p>
          {EMAIL_CONTATO && (
            <p className="mt-1">
              <a href={`mailto:${EMAIL_CONTATO}`} className="text-ouro hover:underline">
                {EMAIL_CONTATO}
              </a>
            </p>
          )}
          <p className="mt-1">
            <a href={INSTAGRAM} className="text-ouro hover:underline">
              @heroisdobrasil.com.br
            </a>
          </p>
          <p className="mt-1">
            <a href="https://www.linkedin.com/company/heroisdobrasil/" className="text-ouro hover:underline">
              Heróis do Brasil no LinkedIn
            </a>
          </p>
          <p className="mt-4">
            Histórias públicas, checadas em pelo menos duas fontes. Os retratos são ilustrações criadas com inteligência
            artificial.
          </p>
        </div>
      </div>
    </footer>
  );
}
