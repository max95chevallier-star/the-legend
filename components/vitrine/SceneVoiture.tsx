import type { CSSProperties } from "react";
import type { Brand, Image } from "../../lib/types";
import LogoHalo from "./LogoHalo";
import VoitureAuSol from "./VoitureAuSol";

// Photo d'une voiture dans la fiche d'un modèle : sol brillant comme dans la
// vitrine, et le logo de la marque à la couleur de la voiture derrière elle.
export default function SceneVoiture({ marque, image, sizes }: { marque: Brand; image: Image; sizes: string }) {
  const couleurs = image.neons ?? [marque.accentColor, marque.accentColor];
  return (
    <div className="scene" style={{ "--ratio": image.width / image.height, "--vif": couleurs[1] } as CSSProperties}>
      <LogoHalo marque={marque} couleurs={couleurs} className="scene-logo" />
      <div className="vitrine-voiture">
        <VoitureAuSol image={image} sizes={sizes} />
      </div>
    </div>
  );
}
