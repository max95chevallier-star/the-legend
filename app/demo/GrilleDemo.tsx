"use client";

import { useState } from "react";
import Filtres from "../../components/Filtres";
import CarteModele from "../../components/modele/CarteModele";
import SilhouetteDemo from "../../components/modele/SilhouetteDemo";

const modeles = [
  { nom: "Modèle A", type: "coupe", label: "Coupé" },
  { nom: "Modèle B", type: "spider", label: "Cabriolet" },
  { nom: "Modèle C", type: "berline", label: "Berline" },
] as const;

export default function GrilleDemo() {
  const [choix, setChoix] = useState<string | null>(null);
  const visibles = modeles.filter((m) => !choix || m.type === choix);
  return (
    <>
      <Filtres label="Type de carrosserie" options={modeles.map((m) => ({ cle: m.type as string, label: m.label }))} choix={choix} onChoix={setChoix} />
      <p aria-live="polite" className="mt-5 text-sm text-discret">
        {visibles.length} modèle{visibles.length > 1 ? "s" : ""}
      </p>
      <div className="mt-5 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {visibles.map((m) => (
          <CarteModele key={m.nom} href="#grille" nom={m.nom} annees="0000 – 0000" type={m.label} designer="Nom du designer">
            <SilhouetteDemo forme={m.type} />
          </CarteModele>
        ))}
      </div>
    </>
  );
}
