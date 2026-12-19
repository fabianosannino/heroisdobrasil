const links = [
  ["/#herois", "Heróis"],
  ["/series", "Séries"],
  ["/quiz", "Quiz"],
  ["/#indique", "Indique"],
  ["/sobre", "Sobre"],
];

export function Cabecalho() {
  return (
    <header className="mx-auto max-w-6xl px-6 pt-8 flex flex-wrap items-center justify-between gap-4">
      <a href="/" className="font-serif text-xl font-bold tracking-wide">
        Heróis <span className="text-ouro">do Brasil</span>
      </a>
      <nav aria-label="Principal" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-bold">
        {links.map(([href, txt]) => (
          <a key={href} href={href} className="py-2 hover:text-ouro">
            {txt}
          </a>
        ))}
      </nav>
    </header>
  );
}
