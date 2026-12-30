import type { CSSProperties, ReactNode } from "react";
import type { Brand, Model } from "../../lib/types";
import Credit from "./Credit";
import Galerie from "./Galerie";
import LogoGeant from "./LogoGeant";
import VoitureAuSol from "./VoitureAuSol";

// Une voiture exposée plein écran dans la galerie : décor, nom géant,
// voiture et son reflet. Les textes de la page se posent en haut et en bas.
export default function Vitrine({
  marque,
  modele,
  priorite = false,
  courte = false,
  fiche = false,
  haut,
  bas,
}: {
  marque: Brand;
  modele: Model;
  priorite?: boolean;
  fiche?: boolean; // page du modèle : pas de néons, logo noir et horizon couleur voiture ; le titre dit déjà le nom
  courte?: boolean; // laisse voir le début de la suite sous la vitrine
  haut?: ReactNode;
  bas?: ReactNode;
}) {
  const image = modele.images.find((i) => i.kind === "detouree");
  const couleurs: [string, string] = image?.neons ?? [marque.accentColor, marque.accentColor];
  return (
    <div className={`vitrine vitrine-modele ${haut ? "vitrine-titree" : ""} ${fiche ? "vitrine-fiche" : ""} ${courte ? "vitrine-courte" : ""}`} style={{ "--accent": marque.accentColor, "--vif": couleurs[1], "--lettres": modele.name.length, "--ratio": image ? image.width / image.height : 2.6 } as CSSProperties}>
      {fiche ? <span className="horizon" aria-hidden="true" /> : <Galerie neons={couleurs} />}
      {!fiche && <LogoGeant marque={marque} />}
      <div className="vitrine-voiture">{image && <VoitureAuSol image={image} priorite={priorite} />}</div>
      {!fiche && (
        <p aria-hidden="true" className="titre vitrine-numero">
          {modele.name}
        </p>
      )}
      {haut && <div className="vitrine-haut conteneur relative pt-24 md:pt-32">{haut}</div>}
      {fiche && (
        // sur téléphone, le logo remplit la place entre le titre et la voiture
        <div className="vitrine-place">
          <LogoGeant marque={marque} noir />
        </div>
      )}
      <div className="conteneur relative mt-auto pb-6 md:pb-8">
        {bas}
        {image && <Credit image={image} className="mt-4" />}
      </div>
    </div>
  );
}
