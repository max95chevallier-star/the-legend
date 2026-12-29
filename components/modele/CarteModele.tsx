import Link from "next/link";
import type { ReactNode } from "react";

// Carte d'un modèle dans une grille.
export default function CarteModele({ href, nom, annees, type, designer, children }: { href: string; nom: string; annees: string; type: string; designer: string; children: ReactNode }) {
  return (
    <Link href={href} className="group block">
      <span className="flex aspect-[4/3] items-center overflow-hidden bg-surface p-5">
        <span className="block w-full transition-transform duration-500 ease-doux group-hover:scale-[1.04]">{children}</span>
      </span>
      <span className="mt-4 flex items-baseline justify-between gap-4 border-b border-filet pb-3 transition-colors duration-300 group-hover:border-texte">
        <span className="titre text-xl">{nom}</span>
        <span className="chiffres text-sm text-discret">{annees}</span>
      </span>
      <span className="mt-3 flex justify-between gap-4 text-sm text-discret">
        <span>{type}</span>
        <span className="text-right">{designer}</span>
      </span>
    </Link>
  );
}
