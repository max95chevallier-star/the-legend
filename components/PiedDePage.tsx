import Link from "next/link";
import { liens } from "../lib/liens";

// Même organisation que la référence : présentation, plan du site, mention légale.
const colonnes = [
  { titre: "Explorer", liens: [{ href: liens.accueil, label: "Accueil" }, { href: liens.marques, label: "Marques" }, { href: liens.recherche, label: "Recherche" }] },
  { titre: "Le site", liens: [{ href: liens.aPropos, label: "À propos et sources" }] },
];

export default function PiedDePage() {
  return (
    <footer className="relative z-1 mt-24 border-t border-filet bg-surface">
      <div className="conteneur grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="titre text-2xl">LEGENDS</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-discret">
            Les voitures mythiques de 1950 à aujourd’hui : marques, modèles, générations et motorisations.
          </p>
        </div>
        {colonnes.map((c) => (
          <nav key={c.titre} aria-label={c.titre}>
            <p className="text-sm font-semibold">{c.titre}</p>
            <ul className="mt-2 text-sm">
              {c.liens.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-10 items-center text-discret transition-colors hover:text-texte">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="conteneur border-t border-filet py-6 text-xs leading-relaxed text-discret">
        Projet indépendant, sans lien avec les constructeurs cités. Les logos et noms de marques appartiennent à leurs propriétaires et servent uniquement à les identifier.
      </p>
    </footer>
  );
}
