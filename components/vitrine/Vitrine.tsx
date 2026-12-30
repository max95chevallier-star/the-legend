import type { CSSProperties, ReactNode } from "react";
import type { Brand, Model } from "../../lib/types";
import Credit from "./Credit";
import Galerie from "./Galerie";
import Voiture from "./Voiture";

// Une voiture exposée plein écran dans la galerie : décor, nom géant,
// voiture et son reflet. Les textes de la page se posent en haut et en bas.
export default function Vitrine({
  marque,
  modele,
  priorite = false,
  courte = false,
  haut,
  bas,
}: {
  marque: Brand;
  modele: Model;
  priorite?: boolean;
  courte?: boolean; // laisse voir le début de la suite sous la vitrine
  haut?: ReactNode;
  bas?: ReactNode;
}) {
  const image = modele.images.find((i) => i.kind === "detouree");
  return (
    <div className={`vitrine ${haut ? "vitrine-titree" : ""} ${courte ? "vitrine-courte" : ""}`} style={{ "--accent": marque.accentColor, "--lettres": modele.name.length, "--ratio": image ? image.width / image.height : 2.6 } as CSSProperties}>
      <Galerie bandes={marque.livery} />
      <p aria-hidden="true" className="titre vitrine-geant">
        {modele.name}
      </p>
      <div className="vitrine-voiture">
        {image && (
          <>
            <div className="vitrine-reflet" aria-hidden="true">
              <Voiture image={image} decoratif />
            </div>
            <div className="relative">
              <Voiture image={image} priorite={priorite} />
            </div>
          </>
        )}
      </div>
      {haut && <div className="vitrine-haut conteneur relative pt-24 md:pt-32">{haut}</div>}
      <div className="conteneur relative mt-auto pb-6 md:pb-8">
        {bas}
        {image && <Credit image={image} className="mt-4" />}
      </div>
    </div>
  );
}
