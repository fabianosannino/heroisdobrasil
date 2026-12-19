import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Cabecalho } from "@/components/Cabecalho";
import { Rodape } from "@/components/Rodape";
import { SITE_URL } from "@/lib/herois";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-serif" });
const sans = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });

const descricao =
  "Os brasileiros que fizeram (e fazem) este país — e quase ninguém conhece. Um herói por semana, com fatos checados.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Heróis do Brasil", template: "%s · Heróis do Brasil" },
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Heróis do Brasil",
    description: "Os brasileiros que fizeram (e fazem) este país — e quase ninguém conhece.",
    url: SITE_URL,
    siteName: "Heróis do Brasil",
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-mata text-white font-sans antialiased">
        <Cabecalho />
        {children}
        <Rodape />
        <Analytics />
      </body>
    </html>
  );
}
