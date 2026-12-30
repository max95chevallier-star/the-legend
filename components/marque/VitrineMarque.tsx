import type { CSSProperties } from "react";
import { PAYS } from "../../lib/donnees";
import type { Brand, Image } from "../../lib/types";
import LogoMarque from "../carte/LogoMarque";
import Credit from "../vitrine/Credit";
import Galerie from "../vitrine/Galerie";
import Voiture from "../vitrine/Voiture";

// En-tête d'une fiche marque : la galerie, le nom en géant, et la voiture
// emblématique sur le podium (sans voiture, le nom se pose sur le podium).
export default function VitrineMarque({ marque: b, image }: { marque: Brand; image?: Image }) {
  return (
    <div
      className={`vitrine vitrine-titree vitrine-marque ${image ? "" : "vitrine-vide"}`}
      style={{ "--lettres": b.name.length, "--ratio": image ? image.width / image.height : 2.6 } as CSSProperties}
    >
      <Galerie bandes={b.livery} />
      <h1 className="titre vitrine-geant">{b.name}</h1>
      {image && (
        <div className="vitrine-voiture">
          <div className="vitrine-reflet" aria-hidden="true">
            <Voiture image={image} decoratif />
          </div>
          <div className="relative">
            <Voiture image={image} priorite />
          </div>
        </div>
      )}
      <div className="vitrine-haut conteneur relative flex items-start justify-between gap-6 pt-24 md:pt-32">
        {b.logo ? <LogoMarque nom={b.name} logo={b.logo.src} className="h-14 w-28 object-left md:h-20 md:w-40" /> : <span />}
        <p className="text-right md:text-lg">
          {b.city}
          <br />
          {PAYS[b.country]}
        </p>
      </div>
      <div className="conteneur relative mt-auto pb-6 md:pb-8">{image && <Credit image={image} />}</div>
    </div>
  );
}
