import Link from "next/link";
import { designersDe, TYPES } from "../../lib/donnees";
import { periode } from "../../lib/format";
import { liens } from "../../lib/liens";
import type { Brand, Model } from "../../lib/types";
import Voiture from "../vitrine/Voiture";

// Carte d'un modèle dans une grille.
export default function CarteModele({ marque, modele }: { marque: Brand; modele: Model }) {
  const image = modele.images.find((i) => i.kind === "detouree");
  const designers = designersDe(modele).map((d) => d.name).join(", ");
  return (
    <Link href={liens.modele(marque.slug, modele.slug)} className="group block">
      <span className="flex aspect-[16/10] items-end overflow-hidden bg-gradient-to-b from-surface to-filet px-5 pb-8">
        <span className="block w-full transition-transform duration-700 ease-doux group-hover:scale-[1.06]">
          {image && <Voiture image={image} sizes="(min-width: 1024px) 400px, 92vw" decoratif />}
        </span>
      </span>
      <span className="mt-4 flex items-baseline justify-between gap-4 border-b border-filet pb-3 transition-colors duration-300 group-hover:border-texte">
        <span className="titre text-xl">
          {marque.name} {modele.name}
        </span>
        <span className="chiffres text-sm whitespace-nowrap text-discret">{periode(modele.yearStart, modele.yearEnd)}</span>
      </span>
      <span className="mt-3 block text-sm text-discret">
        {modele.types.map((t) => TYPES[t]).join(", ")}
        {designers && (
          <>
            <br />
            Dessinée par {designers}
          </>
        )}
      </span>
    </Link>
  );
}
