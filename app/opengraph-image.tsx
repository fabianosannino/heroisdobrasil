import { cartao, ogSize } from "@/lib/og";
import { heroiDaSemana } from "@/lib/herois";

export const alt = "Heróis do Brasil: todo país tem heróis.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return cartao({
    selo: "Manifesto",
    titulo: "Todo país tem heróis.",
    texto: "Um nome por semana que deveria estar na boca de todo brasileiro. Com fatos checados.",
    heroi: heroiDaSemana(),
  });
}
