import type { Metadata } from "next";
import { Archivo, Inter, Marcellus } from "next/font/google";
import EnTete from "../components/EnTete";
import PiedDePage from "../components/PiedDePage";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus" });

export const metadata: Metadata = {
  title: { default: "Legends", template: "%s · Legends" },
  description: "75 ans de légendes automobiles : marques, modèles, générations et motorisations, de 1950 à aujourd’hui.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${archivo.variable} ${inter.variable} ${marcellus.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <a href="#contenu" className="sr-only z-50 bg-texte px-4 py-3 text-fond focus:not-sr-only focus:absolute focus:top-3 focus:left-3">
          Aller au contenu
        </a>
        <EnTete />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <PiedDePage />
      </body>
    </html>
  );
}
