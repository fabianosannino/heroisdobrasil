import { INSTAGRAM } from "@/lib/herois";
import { Newsletter } from "./Newsletter";

export function Rodape() {
  return (
    <footer className="bg-mataEscura">
      <div className="mx-auto max-w-5xl px-6 py-14 grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-serif text-2xl font-bold">Um herói por semana no seu e-mail</h2>
          <p className="mt-2 text-white/75">Uma história curta, com as fontes. Sem spam, e dá para sair quando quiser.</p>
          <Newsletter />
        </div>
        <div className="text-sm text-white/70 md:text-right md:self-end">
          <p>
            Heróis do Brasil · heroisdobrasil.com.br ·{" "}
            <a href={INSTAGRAM} className="text-ouro hover:underline">
              @heroisdobrasil.com.br
            </a>
          </p>
          <p className="mt-2">
            Os textos contam histórias públicas e checadas em pelo menos duas fontes. Para pedir correção ou
            retirada, escreva pelo Instagram.
          </p>
        </div>
      </div>
    </footer>
  );
}
