import { Cog, Gauge, RotateCw, Timer, Zap } from "lucide-react";
import type { Engine, Fact } from "../../lib/types";
import Donnee from "../Donnee";

// Bande des chiffres clés sous l'affiche. Une donnée non prouvée n'y figure
// pas : elle reste visible, « Non renseigné », dans le tableau des motorisations.
export default function SpecsAffiche({ moteur }: { moteur: Engine }) {
  const specs: { libelle: string; Icone: typeof Cog; fait: Fact<number> | Fact<string>; unite?: string }[] = [
    { libelle: "Moteur", Icone: Cog, fait: moteur.layout },
    { libelle: "Puissance", Icone: Zap, fait: moteur.powerCh, unite: moteur.powerStandard ? `ch ${moteur.powerStandard}` : "ch" },
    { libelle: "Couple", Icone: RotateCw, fait: moteur.torqueNm, unite: "Nm" },
    { libelle: "0 à 100 km/h", Icone: Timer, fait: moteur.zeroToHundredS, unite: "s" },
    { libelle: "Vitesse max", Icone: Gauge, fait: moteur.topSpeedKmh, unite: "km/h" },
  ];
  return (
    <div className="border-y border-filet bg-surface/70">
      <div className="conteneur py-7 md:py-9">
        <p className="text-sm text-discret">
          {moteur.name}
          {moteur.from.verified && `, ${moteur.from.value}`}
        </p>
        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7 md:flex md:justify-between">
          {specs
            .filter((s) => s.fait.verified)
            .map(({ libelle, Icone, fait, unite }, i) => (
              <div key={libelle} className={i === 0 ? "col-span-2" : ""}>
                <dt className="flex items-center gap-2 text-sm text-discret">
                  <Icone aria-hidden="true" className="size-4" strokeWidth={1.5} />
                  {libelle}
                </dt>
                <dd className="titre mt-2 text-2xl lg:text-3xl">
                  <Donnee fait={fait} unite={unite} />
                </dd>
              </div>
            ))}
        </dl>
      </div>
    </div>
  );
}
