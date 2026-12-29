import Link from "next/link";
import type { ReactNode } from "react";

export type Panneau = { href: string; nom: string; detail: string; image: ReactNode };

// Sélecteur de générations en bandes obliques (styles .oblique* dans globals.css).
export default function PanneauxObliques({ label, panneaux }: { label: string; panneaux: Panneau[] }) {
  return (
    <nav aria-label={label} className="obliques">
      {panneaux.map((p) => (
        <Link key={p.nom} href={p.href} className="oblique">
          <span className="oblique-image" aria-hidden="true">
            {p.image}
          </span>
          <span className="oblique-texte">
            <span className="titre-gamme text-3xl md:text-4xl">{p.nom}</span>
            <span className="chiffres mt-2 text-sm">{p.detail}</span>
            <span className="absolute top-6 right-5 border-b border-texte pb-1 text-sm min-[900px]:static min-[900px]:mt-auto">Explorer</span>
          </span>
        </Link>
      ))}
    </nav>
  );
}
