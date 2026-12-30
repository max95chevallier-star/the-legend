"use client";

import { useState, type ReactNode } from "react";
import type { BodyType } from "../../lib/types";
import Filtres from "../Filtres";

export type FicheListe = {
  slug: string;
  nom: string;
  types: BodyType[];
  statut: "production" | "historique";
  debut: number | null;
  fin: number | null; // null = encore produit, ou fin inconnue
  carte: ReactNode; // dessinée à la construction du site
};

const PREMIERE = 1950;
const DERNIERE = 2020;
const PAS = (DERNIERE - PREMIERE) / 10 + 1;
const fr = new Intl.Collator("fr", { numeric: true });

// Onglet « Modèles » : filtres par type, décennie et statut, tri, grille.
// Une voiture appartient à toutes les décennies où elle a été produite.
export default function ExplorateurModeles({ fiches, types }: { fiches: FicheListe[]; types: { cle: BodyType; label: string }[] }) {
  const [type, setType] = useState<BodyType | null>(null);
  const [statut, setStatut] = useState<FicheListe["statut"] | null>(null);
  const [cran, setCran] = useState(0); // 0 = toutes les décennies
  const [tri, setTri] = useState<"date" | "nom">("date");

  const decennie = cran === 0 ? null : PREMIERE + (cran - 1) * 10;
  const texteDecennie = decennie === null ? "Toutes les décennies" : `Années ${decennie}`;
  const visibles = fiches
    .filter((f) => type === null || f.types.includes(type))
    .filter((f) => statut === null || f.statut === statut)
    .filter((f) => decennie === null || (f.debut !== null && f.debut <= decennie + 9 && (f.fin ?? (f.statut === "production" ? DERNIERE : f.debut)) >= decennie))
    .sort((a, b) => (tri === "date" ? (a.debut ?? 9999) - (b.debut ?? 9999) : 0) || fr.compare(a.nom, b.nom));

  const toutAfficher = () => {
    setType(null);
    setStatut(null);
    setCran(0);
  };
  const libelle = "mb-3 text-sm text-discret";

  return (
    <>
      <div className="grid gap-8 border-b border-filet pb-10 lg:grid-cols-2 lg:gap-x-16">
        <div>
          <p className={libelle}>Type</p>
          <Filtres label="Type de voiture" options={types} choix={type} onChoix={setType} />
        </div>
        <div>
          <p className={libelle}>Statut</p>
          <Filtres
            label="Statut"
            options={[
              { cle: "production", label: "En production" },
              { cle: "historique", label: "Historique" },
            ]}
            choix={statut}
            onChoix={setStatut}
          />
        </div>
        <div>
          <label htmlFor="decennie" className="flex items-baseline justify-between text-sm text-discret">
            Décennie <span className="titre chiffres text-xl text-texte">{texteDecennie}</span>
          </label>
          <input
            id="decennie"
            type="range"
            min={0}
            max={PAS}
            value={cran}
            onChange={(e) => setCran(Number(e.target.value))}
            aria-valuetext={texteDecennie}
            className="curseur mt-1"
          />
          <div aria-hidden="true" className="chiffres flex justify-between text-xs text-discret">
            <span>Toutes</span>
            <span>{PREMIERE}</span>
            {Array.from({ length: PAS - 1 }, (_, i) => (
              <span key={i}>{String((PREMIERE + (i + 1) * 10) % 100).padStart(2, "0")}</span>
            ))}
          </div>
        </div>
        <div>
          <p className={libelle}>Tri</p>
          <Filtres
            label="Tri"
            tous={null}
            options={[
              { cle: "date", label: "Chronologique" },
              { cle: "nom", label: "Alphabétique" },
            ]}
            choix={tri}
            onChoix={(t) => t && setTri(t)}
          />
        </div>
      </div>
      <p role="status" className="mt-6 mb-8 text-sm text-discret">
        {visibles.length} modèle{visibles.length > 1 ? "s" : ""} sur {fiches.length}
      </p>
      {visibles.length > 0 ? (
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((f) => (
            <li key={f.slug}>{f.carte}</li>
          ))}
        </ul>
      ) : (
        <div className="py-10">
          <p className="text-lg">Aucun modèle ne réunit ces critères.</p>
          <button type="button" onClick={toutAfficher} className="mt-5 min-h-11 cursor-pointer border border-texte px-5 text-sm transition-colors hover:bg-texte hover:text-fond">
            Tout afficher
          </button>
        </div>
      )}
    </>
  );
}
