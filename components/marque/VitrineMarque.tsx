import type { CSSProperties } from "react";
import { PAYS } from "../../lib/donnees";
import type { Brand, Image } from "../../lib/types";
import LogoMarque from "../carte/LogoMarque";
import Credit from "../vitrine/Credit";
import Galerie from "../vitrine/Galerie";
import VoitureAuSol from "../vitrine/VoitureAuSol";

// En-tête d'une fiche marque : la galerie, le nom en géant, et la voiture
// emblématique posée au sol (sans voiture, c'est le nom qui s'y pose).
export default function VitrineMarque({ marque: b, image }: { marque: Brand; image?: Image }) {
  return (
    <div
      className={`vitrine vitrine-titree vitrine-marque ${image ? "" : "vitrine-vide"}`}
      style={{ "--lettres": b.name.length, "--ratio": image ? image.width / image.height : 2.6 } as CSSProperties}
    >
      <Galerie neons={image?.neons ?? [b.accentColor, b.accentColor]} />
      <h1 className="titre vitrine-geant">{b.name}</h1>
      {image && (
        <div className="vitrine-voiture">
          <VoitureAuSol image={image} priorite />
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
