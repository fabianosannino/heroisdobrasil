import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-serif" });
const sans = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.heroisdobrasil.com.br"),
  title: "Heróis do Brasil",
  description:
    "Os brasileiros que fizeram (e fazem) este país — e quase ninguém conhece. Um herói por semana, com fatos checados.",
  openGraph: {
    title: "Heróis do Brasil",
    description: "Os brasileiros que fizeram (e fazem) este país — e quase ninguém conhece.",
    url: "https://www.heroisdobrasil.com.br",
    siteName: "Heróis do Brasil",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable}`}>
      <body className="bg-mata text-white font-sans antialiased">{children}</body>
    </html>
  );
}
