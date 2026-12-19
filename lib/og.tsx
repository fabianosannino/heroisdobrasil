import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

const fonte = (pacote: string, arquivo: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", pacote, "files", arquivo));

// Mesmas fontes do site (Playfair Display + Lato), em .woff porque o next/og não lê woff2.
export const fontes = async () => [
  { name: "Playfair", data: await fonte("playfair-display", "playfair-display-latin-800-normal.woff"), weight: 800 as const },
  { name: "Playfair", data: await fonte("playfair-display", "playfair-display-latin-700-normal.woff"), weight: 700 as const },
  { name: "Lato", data: await fonte("lato", "lato-latin-400-normal.woff"), weight: 400 as const },
];

// Cartão de compartilhamento nas cores do site (verde-mata e ouro).
export async function cartao({ selo, titulo, texto }: { selo: string; titulo: string; texto: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#103a2c",
          color: "white",
          fontFamily: "Lato",
        }}
      >
        <div style={{ display: "flex", fontFamily: "Playfair", fontSize: 34, fontWeight: 700 }}>
          <span>Heróis</span>
          <span style={{ color: "#e0a526", marginLeft: 10 }}>do Brasil</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#e0a526", letterSpacing: 3, textTransform: "uppercase" }}>{selo}</div>
          <div
            style={{
              fontFamily: "Playfair",
              fontSize: titulo.length > 22 ? 78 : 96,
              fontWeight: 800,
              lineHeight: 1.05,
              marginTop: 14,
            }}
          >
            {titulo}
          </div>
          <div style={{ fontSize: 30, marginTop: 22, opacity: 0.88, lineHeight: 1.35, maxWidth: 1040 }}>{texto}</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 160, background: "#e0a526" }} />
      </div>
    ),
    { ...ogSize, fonts: await fontes() }
  );
}
