import Link from "next/link";
import { designersDe, TYPES } from "../../lib/donnees";
import { periode } from "../../lib/format";
import { liens } from "../../lib/liens";
import type { Brand, Model } from "../../lib/types";
import Voiture from "../vitrine/Voiture";

// Carte d'un modèle dans une grille.
// court : sur la page de la marque, sans répéter son nom, et tient à deux par ligne sur téléphone.
export default function CarteModele({ marque, modele, court = false }: { marque: Brand; modele: Model; court?: boolean }) {
  const image = modele.images.find((i) => i.kind === "detouree");
  const designers = designersDe(modele).map((d) => d.name).join(", ");
  return (
    <Link href={liens.modele(marque.slug, modele.slug)} className="group block">
      <span className={`flex aspect-[16/10] items-end overflow-hidden bg-gradient-to-b from-surface to-filet ${court ? "px-2 pb-5 sm:px-5 sm:pb-8" : "px-5 pb-8"}`}>
        <span
          className="mx-auto block w-full transition-transform duration-700 ease-doux group-hover:scale-[1.06]"
          style={image && { maxWidth: `${Math.min(100, (image.width / image.height) * 46)}%` }} // une photo haute rapetisse au lieu d'être coupée
        >
          {image && <Voiture image={image} sizes={`(min-width: 1024px) 400px, ${court ? "46vw" : "92vw"}`} decoratif />}
        </span>
      </span>
      <span className={`mt-4 flex justify-between border-b border-filet pb-3 transition-colors duration-300 group-hover:border-texte ${court ? "flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4" : "items-baseline gap-4"}`}>
        <span className={court ? "titre text-lg sm:text-xl" : "titre text-xl"}>
          {!court && marque.name} {modele.name}
        </span>
        <span className="chiffres text-sm whitespace-nowrap text-discret">{periode(modele.yearStart, modele.yearEnd)}</span>
      </span>
      <span className={`mt-3 ${court ? "hidden sm:block" : "block"} text-sm text-discret`}>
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
