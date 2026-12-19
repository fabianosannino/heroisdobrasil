import type { Metadata } from "next";
import { quizDaSemana } from "@/lib/quiz";
import { heroiDaSemana } from "@/lib/herois";
import { Quiz } from "@/components/Quiz";

export const revalidate = 86400;
export const metadata: Metadata = {
  title: "Quiz da semana",
  description: "Três perguntas rápidas sobre heróis brasileiros. Um quiz novo toda semana.",
  alternates: { canonical: "/quiz" },
};

export default function PaginaQuiz() {
  const semana = heroiDaSemana();
  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <p className="text-sm font-bold text-ouro">Quiz da semana · com {semana.nome}</p>
      <h1 className="mt-2 font-serif text-5xl font-extrabold">Você conhece esses heróis?</h1>
      <p className="mt-4 text-lg text-white/80">Leia a pista e escolha quem é. Cada resposta leva à história completa.</p>
      <div className="mt-10">
        <Quiz perguntas={quizDaSemana()} />
      </div>
    </main>
  );
}
