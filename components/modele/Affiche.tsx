import { Cog, Gauge, RotateCw, Timer, Weight, Zap } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { Engine } from "../../lib/types";
import Donnee from "../Donnee";

// « Mode affiche » : nom géant derrière la voiture, bande verticale aux
// couleurs de la marque, chiffres clés en pictogrammes.
export default function Affiche({
  marque,
  nom,
  annees,
  signature,
  numero,
  pays,
  accroche,
  bandes,
  contour = false,
  moteur,
  niveau: Titre = "h1",
  children,
}: {
  marque: string;
  nom: string;
  annees: string;
  signature: string; // designers et carrossier
  numero?: string; // « 01 »
  pays: ReactNode; // drapeau
  accroche?: string;
  bandes: string[];
  contour?: boolean; // nom en contour plutôt qu'en plein
  moteur?: Engine;
  niveau?: "h1" | "h2" | "h3";
  children: ReactNode; // la voiture détourée
}) {
  const specs = [
    { icone: Cog, libelle: "Moteur", valeur: <Donnee fait={moteur?.layout} /> },
    { icone: Zap, libelle: "Puissance", valeur: <Donnee fait={moteur?.powerCh} unite="ch" /> },
    { icone: RotateCw, libelle: "Couple", valeur: <Donnee fait={moteur?.torqueNm} unite="Nm" /> },
    { icone: Timer, libelle: "0-100 km/h", valeur: <Donnee fait={moteur?.zeroToHundredS} unite="s" /> },
    { icone: Gauge, libelle: "Vitesse max", valeur: <Donnee fait={moteur?.topSpeedKmh} unite="km/h" /> },
    { icone: Weight, libelle: "Poids", valeur: <Donnee fait={moteur?.weightKg} unite="kg" /> },
  ];
  return (
    <article className="affiche flex min-h-[calc(100svh-5rem)] flex-col">
      <div className="conteneur relative z-10 flex items-start justify-between gap-6 pt-8 md:pt-10">
        <div>
          <Titre className="titre text-2xl md:text-3xl">
            {marque} {nom}
          </Titre>
          <p className="chiffres mt-2 text-[15px]">{annees}</p>
          <p className="mt-1 text-[15px] text-discret">{signature}</p>
        </div>
        <div className="flex flex-col items-end gap-3">
          {pays}
          {numero && <p className="titre chiffres text-2xl">{numero}</p>}
        </div>
      </div>

      <div className="relative my-auto grid place-items-center py-10">
        {/* bande de livrée, derrière tout */}
        <div aria-hidden="true" className="absolute top-0 -bottom-24 left-1/2 md:-top-24 flex w-[22cqw] max-w-72 -translate-x-1/2">
          {bandes.map((c, i) => (
            <span key={i} className="flex-1" style={{ background: c }} />
          ))}
        </div>
        <p
          aria-hidden="true"
          className={`titre affiche-geant relative [grid-area:1/1] self-start ${contour ? "affiche-contour" : "text-geant mix-blend-multiply"}`}
          style={{ "--lettres": nom.length } as CSSProperties}
        >
          {nom}
        </p>
        <div className="relative mt-[17cqw] w-[min(94cqw,1080px)] [grid-area:1/1]">{children}</div>
      </div>

      <div className="relative z-10 border-t border-filet bg-fond">
        <div className="conteneur py-6 md:py-8">
          {accroche && <p className="libelle mb-6 text-center">{accroche}</p>}
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
            {specs.map(({ icone: Icone, libelle, valeur }) => (
              <div key={libelle} className="relative pl-9">
                <dt className="text-xs text-discret">
                  <Icone size={22} strokeWidth={1.25} aria-hidden="true" className="absolute top-0.5 left-0 text-texte" />
                  {libelle}
                </dt>
                <dd className="mt-0.5 text-lg font-semibold">{valeur}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}
