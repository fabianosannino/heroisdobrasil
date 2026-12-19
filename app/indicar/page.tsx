import type { Metadata } from "next";
import { Indicacao } from "@/components/Indicacao";

export const metadata: Metadata = {
  title: "Indique um herói",
  description: "Conhece um brasileiro ou brasileira que fez algo extraordinário e é pouco lembrado? Conte a história e acompanhe a checagem até a publicação.",
  alternates: { canonical: "/indicar" },
};

const passos = [
  ["Você conta", "Quem é, onde aconteceu e onde lemos sobre a história."],
  ["Nós checamos", "Cada fato precisa aparecer em pelo menos duas fontes independentes."],
  ["Você acompanha", "Com o código da indicação, dá para ver em que etapa ela está."],
];

export default function Indicar() {
  return (
    <main className="bg-ouro text-mataEscura">
      <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
        <h1 className="font-serif text-5xl font-extrabold leading-[1.05]">Conhece um herói esquecido?</h1>
        <p className="mt-4 max-w-2xl text-lg">
          Pode ser alguém da sua cidade, da sua família ou de um livro que quase ninguém leu. Vale gente viva ou não, de qualquer região.
        </p>
        <ol className="mt-8 grid gap-4 md:grid-cols-3">
          {passos.map(([t, d], i) => (
            <li key={t} className="rounded-xl border border-mataEscura/30 p-4">
              <p className="font-serif text-xl font-bold">
                {i + 1}. {t}
              </p>
              <p className="mt-1">{d}</p>
            </li>
          ))}
        </ol>
        <Indicacao />
      </div>
    </main>
  );
}
