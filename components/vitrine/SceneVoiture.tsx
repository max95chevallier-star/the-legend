import type { CSSProperties } from "react";
import type { Brand, Image } from "../../lib/types";
import LogoNoir from "./LogoNoir";
import VoitureAuSol from "./VoitureAuSol";

// Photo d'une voiture dans la fiche d'un modèle : sol brillant comme dans la
// vitrine, et derrière elle le logo de la marque et une
// ligne d'horizon éclairée à sa couleur.
export default function SceneVoiture({ marque, image, sizes }: { marque: Brand; image: Image; sizes: string }) {
  const couleurs = image.neons ?? [marque.accentColor, marque.accentColor];
  return (
    <div className="scene" style={{ "--ratio": image.width / image.height, "--vif": couleurs[1] } as CSSProperties}>
      <span className="horizon" aria-hidden="true" />
      <LogoNoir marque={marque} className="scene-logo" />
      <div className="vitrine-voiture">
        <VoitureAuSol image={image} sizes={sizes} />
      </div>
    </div>
  );
}
