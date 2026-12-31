"use client";

import { useState, type ReactNode } from "react";
import type { BodyType } from "../../lib/types";
import Filtres from "../Filtres";

export type Famille = { cle: string; label: string; texte: string };
export type FicheListe = {
  slug: string;
  nom: string;
  types: BodyType[];
  famille: string | null;
  statut: "production" | "historique";
  debut: number | null;
  fin: number | null; // null = encore produit, ou fin inconnue
  carte: ReactNode; // dessinée à la construction du site
};

const PREMIERE = 1950;
const DERNIERE = 2020;
const PAS = (DERNIERE - PREMIERE) / 10 + 1;
const fr = new Intl.Collator("fr", { numeric: true });

// Onglet « Modèles » : filtres par famille, type, décennie et statut, tri, grille.
// Quand la marque a des familles, la grille est découpée en sections.
// Une voiture appartient à toutes les décennies où elle a été produite.
export default function ExplorateurModeles({ fiches, types, familles = [] }: { fiches: FicheListe[]; types: { cle: BodyType; label: string }[]; familles?: Famille[] }) {
  const [type, setType] = useState<BodyType | null>(null);
  const [famille, setFamille] = useState<string | null>(null);
  const [statut, setStatut] = useState<FicheListe["statut"] | null>(null);
  const [cran, setCran] = useState(0); // 0 = toutes les décennies
  const [tri, setTri] = useState<"date" | "nom">("date");

  const decennie = cran === 0 ? null : PREMIERE + (cran - 1) * 10;
  const texteDecennie = decennie === null ? "Toutes les décennies" : `Années ${decennie}`;
  const visibles = fiches
    .filter((f) => type === null || f.types.includes(type))
    .filter((f) => famille === null || f.famille === famille)
    .filter((f) => statut === null || f.statut === statut)
    .filter((f) => decennie === null || (f.debut !== null && f.debut <= decennie + 9 && (f.fin ?? (f.statut === "production" ? DERNIERE : f.debut)) >= decennie))
    .sort((a, b) => (tri === "date" ? (a.debut ?? 9999) - (b.debut ?? 9999) : 0) || fr.compare(a.nom, b.nom));

  const toutAfficher = () => {
    setType(null);
    setFamille(null);
    setStatut(null);
    setCran(0);
  };
  const sections = familles.map((s) => ({ ...s, fiches: visibles.filter((f) => f.famille === s.cle) })).filter((s) => s.fiches.length > 0);
  const grille = (liste: FicheListe[]) => (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 sm:gap-y-12 ${liste.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {liste.map((f) => (
        <li key={f.slug}>{f.carte}</li>
      ))}
    </ul>
  );
  const libelle = "mb-3 text-sm text-discret";

  const autres = (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-x-16">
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
        <input id="decennie" type="range" min={0} max={PAS} value={cran} onChange={(e) => setCran(Number(e.target.value))} aria-valuetext={texteDecennie} className="curseur mt-1" />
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
  );

  return (
    <>
      <div className="border-b border-filet pb-10">
        {familles.length > 0 ? (
          <>
            <p className={libelle}>Famille</p>
            <Filtres label="Famille" tous="Toutes" options={familles} choix={famille} onChoix={setFamille} />
            <details className="mt-6">
              <summary className="min-h-11 cursor-pointer py-2.5 text-sm">Filtrer par type, statut ou décennie</summary>
              <div className="mt-4">{autres}</div>
            </details>
          </>
        ) : (
          autres
        )}
      </div>
      <p role="status" className="mt-6 mb-8 text-sm text-discret">
        {visibles.length} modèle{visibles.length > 1 ? "s" : ""} sur {fiches.length}
      </p>
      {visibles.length > 0 ? (
        sections.length > 0 ? (
          <div className="space-y-16 md:space-y-24">
            {sections.map((s) => (
              <section key={s.cle} aria-labelledby={`famille-${s.cle}`}>
                <div className="mb-7 border-t border-texte pt-5 md:mb-10">
                  <h3 id={`famille-${s.cle}`} className="titre flex items-baseline justify-between gap-4 text-2xl md:text-3xl">
                    {s.label}
                    <span className="chiffres text-sm whitespace-nowrap text-discret">
                      {s.fiches.length} modèle{s.fiches.length > 1 ? "s" : ""}
                    </span>
                  </h3>
                  <p className="mt-2 max-w-2xl text-discret">{s.texte}</p>
                </div>
                {grille(s.fiches)}
              </section>
            ))}
          </div>
        ) : (
          grille(visibles)
        )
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
