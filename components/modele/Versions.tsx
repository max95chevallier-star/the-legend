"use client";

import { useEffect, useState } from "react";
import { periode, valeur } from "../../lib/format";
import type { Engine } from "../../lib/types";
import Donnee from "../Donnee";
import Filtres from "../Filtres";

// ordre des familles ; une famille absente de cette liste passe devant
const ORDRE = ["Carrera", "Targa", "Turbo", "GT et RS", "Séries spéciales"];
const PERFS = [
  { nom: "0-100 km/h", champ: "zeroToHundredS", unite: "s" },
  { nom: "Vitesse max", champ: "topSpeedKmh", unite: "km/h" },
  { nom: "Poids", champ: "weightKg", unite: "kg" },
] as const;
const an = (m: Engine) => valeur(m.from) ?? 9999;

// fin de production inconnue : « dès 2009 »
const dates = (m: Engine) => (m.to?.verified === false && m.from.verified ? `dès ${m.from.value}` : (periode(m.from, m.to) ?? "Dates à vérifier"));

// Toutes les versions d'un modèle : une ligne par version, la fiche technique
// s'ouvre au clic. Deux filtres qui se croisent, génération et famille. La
// barre compare la puissance à la version la plus puissante du modèle.
export default function Versions({ moteurs, generations }: { moteurs: Engine[]; generations: { slug: string; name: string }[] }) {
  const gens = generations.filter((g) => moteurs.some((m) => m.generation === g.slug));
  const familles = [...new Set(moteurs.flatMap((m) => m.family ?? []))].sort((a, b) => ORDRE.indexOf(a) - ORDRE.indexOf(b));
  const parGeneration = gens.length > 1 && moteurs.length > 8;
  const [gen, setGen] = useState<string | null>(parGeneration ? gens[0].slug : null);
  const [famille, setFamille] = useState<string | null>(null);

  // « Voir ses versions », dans une génération, mène à #versions-964
  useEffect(() => {
    const suivre = () => {
      const g = generations.find((x) => location.hash === `#versions-${x.slug}`);
      if (g) {
        setGen(g.slug);
        setFamille(null);
      }
    };
    suivre();
    addEventListener("hashchange", suivre);
    // un second clic sur le même lien ne change pas l'adresse
    const clic = (e: MouseEvent) => (e.target as Element).closest?.('a[href^="#versions-"]') && setTimeout(suivre);
    addEventListener("click", clic);
    return () => {
      removeEventListener("hashchange", suivre);
      removeEventListener("click", clic);
    };
  }, [generations]);

  // les deux premières données que les sources connaissent ; pour une voiture de course, souvent la vitesse et le poids
  const connues = PERFS.filter(({ champ }) => moteurs.some((m) => valeur(m[champ]) !== null));
  const colonnes = (connues.length >= 2 ? connues : PERFS).slice(0, 2);
  const max = Math.max(...moteurs.map((m) => valeur(m.powerCh) ?? 0));
  const visible = (m: Engine) => (gen === null || m.generation === gen) && (famille === null || m.family === famille);
  const total = moteurs.filter(visible).length;
  // une seule génération : rangée par famille ; toutes : rangées par génération
  const groupes =
    gen === null && gens.length > 1
      ? gens.map((g) => ({ cle: g.slug, nom: g.name, liste: moteurs.filter((m) => m.generation === g.slug) }))
      : familles.length > 1
        ? familles.map((f) => ({ cle: f, nom: f, liste: moteurs.filter((m) => m.family === f) }))
        : [{ cle: "tout", nom: null, liste: moteurs }];

  return (
    <div>
      {generations.map((g) => (
        <span key={g.slug} id={`versions-${g.slug}`} className="block scroll-mt-20" />
      ))}
      {(parGeneration || familles.length > 1) && (
        <div className="mb-10 grid gap-6">
          {parGeneration && (
            <div>
              <p className="mb-3 text-sm text-discret">Génération</p>
              <Filtres label="Génération" tous="Toutes" options={gens.map((g) => ({ cle: g.slug, label: g.name }))} choix={gen} onChoix={setGen} />
            </div>
          )}
          {familles.length > 1 && (
            <div>
              <p className="mb-3 text-sm text-discret">Famille</p>
              <Filtres label="Famille de versions" tous="Toutes" options={familles.map((f) => ({ cle: f, label: f }))} choix={famille} onChoix={setFamille} />
            </div>
          )}
          <p role="status" className="text-sm text-discret">
            {total === 0 ? "Aucune version de cette famille dans cette génération." : `${total} version${total > 1 ? "s" : ""}`}
          </p>
        </div>
      )}
      <div className="grid gap-10">
        {groupes.map(({ cle, nom, liste }) => {
          const lignes = liste.filter(visible).sort((a, b) => an(a) - an(b));
          if (lignes.length === 0) return null;
          return (
            <section key={cle} aria-label={nom ?? "Versions"}>
              {nom && <h3 className="titre border-b border-texte pb-2 text-lg">{nom}</h3>}
              {lignes.map((m) => (
                <details key={m.id} className="version border-b border-filet">
                  <summary>
                    <span className="version-nom">
                      <span className="font-semibold">{m.name}</span>
                      <span className="chiffres block text-sm text-discret">{dates(m)}</span>
                    </span>
                    <span className="version-puissance">
                      <span className="titre chiffres text-lg whitespace-nowrap">
                        <Donnee court fait={m.powerCh} unite="ch" />
                      </span>
                      {valeur(m.powerCh) !== null && (
                        <span aria-hidden="true" className="version-barre">
                          <span style={{ width: `${((valeur(m.powerCh) ?? 0) / max) * 100}%` }} />
                        </span>
                      )}
                    </span>
                    {colonnes.map(({ nom, champ, unite }) => (
                      <span key={nom} className="version-perf">
                        <span className="block text-xs text-discret">{nom}</span>
                        <Donnee court fait={m[champ]} unite={unite} />
                      </span>
                    ))}
                    <span aria-hidden="true" className="version-signe" />
                  </summary>
                  <dl className="version-fiche">
                    <Ligne nom="Moteur"><Donnee court fait={m.layout} /></Ligne>
                    <Ligne nom="Cylindrée"><Donnee court fait={m.displacementCc} unite="cm³" /></Ligne>
                    <Ligne nom="Couple"><Donnee court fait={m.torqueNm} unite="Nm" /></Ligne>
                    <Ligne nom="Boîte"><Donnee court fait={m.gearbox} /></Ligne>
                    <Ligne nom="0-100 km/h" petit><Donnee court fait={m.zeroToHundredS} unite="s" /></Ligne>
                    <Ligne nom="Vitesse max" petit><Donnee court fait={m.topSpeedKmh} unite="km/h" /></Ligne>
                    <Ligne nom="Poids"><Donnee court fait={m.weightKg} unite="kg" /></Ligne>
                    {m.also && <Ligne nom="Existe aussi en">{m.also.join(", ")}</Ligne>}
                  </dl>
                </details>
              ))}
            </section>
          );
        })}
      </div>
      {moteurs.some((m) => visible(m) && valeur(m.gearbox)?.includes(" ou ")) && (
        <p className="mt-6 text-sm text-discret">Quand deux boîtes sont citées, les chiffres sont ceux de la première.</p>
      )}
    </div>
  );
}

function Ligne({ nom, petit, children }: { nom: string; petit?: boolean; children: React.ReactNode }) {
  return (
    <div className={petit ? "version-petit" : ""}>
      <dt className="text-xs text-discret">{nom}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
