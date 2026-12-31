"use client";

import { useState } from "react";
import { article, nombre, valeur } from "../../lib/format";
import type { Comparaison, Engine, Organe, Point, VersionComparee } from "../../lib/types";
import Filtres from "../Filtres";
import Credit from "../vitrine/Credit";
import Voiture from "../vitrine/Voiture";

type Champ = "displacementCc" | "powerCh" | "torqueNm" | "zeroToHundredS" | "topSpeedKmh" | "weightKg";
type Def = { nom: string } & ({ champ: Champ; unite: string } | { texte: "layout" | "gearbox" } | { cle: string });
const GROUPES: { nom: string; lignes: Def[] }[] = [
  {
    nom: "Moteur et batterie",
    lignes: [
      { nom: "Moteur", texte: "layout" },
      { nom: "Cylindrée", champ: "displacementCc", unite: "cm³" },
      { nom: "Puissance", champ: "powerCh", unite: "ch" },
      { nom: "Couple", champ: "torqueNm", unite: "Nm" },
      { nom: "Boîte", texte: "gearbox" },
      { nom: "Roues motrices", cle: "roues" },
      { nom: "Batterie", cle: "batterie" },
      { nom: "Recharge rapide", cle: "recharge" },
      { nom: "Autonomie (WLTP)", cle: "autonomie" },
      { nom: "0-100 km/h", champ: "zeroToHundredS", unite: "s" },
      { nom: "Vitesse max", champ: "topSpeedKmh", unite: "km/h" },
    ],
  },
  {
    nom: "Châssis",
    lignes: [
      { nom: "Poids", champ: "weightKg", unite: "kg" },
      { nom: "Structure", cle: "structure" },
      { nom: "Suspension", cle: "suspension" },
      { nom: "Roues arrière directrices", cle: "direction" },
      { nom: "Diamètre de braquage", cle: "braquage" },
      { nom: "Hauteur", cle: "hauteur" },
      { nom: "Voies avant / arrière", cle: "voies" },
      { nom: "Coffres avant + arrière", cle: "coffres" },
      { nom: "Places", cle: "places" },
    ],
  },
  {
    nom: "Jantes et freins",
    lignes: [
      { nom: "Jantes de série", cle: "jantes" },
      { nom: "Pneus avant", cle: "pav" },
      { nom: "Pneus arrière", cle: "par" },
      { nom: "Disques avant / arrière", cle: "disques" },
      { nom: "Pistons avant / arrière", cle: "pistons" },
      { nom: "Couleur des étriers", cle: "etriers" },
    ],
  },
  {
    nom: "Style et intérieur",
    lignes: [
      { nom: "Extérieur", cle: "exterieur" },
      { nom: "Sièges de série", cle: "sieges" },
      { nom: "Intérieur de série", cle: "interieur" },
    ],
  },
];

// Chaque version face à la version de base de SA génération (décision de Max) :
// deux photos, la vue transparente où ce qui change est en rouge, puis la fiche
// technique côte à côte. Une valeur différente est en rouge et en gras.
export default function Comparateur({ comparaison, moteurs, generations, schemas }: { comparaison: Comparaison; moteurs: Engine[]; generations: { slug: string; name: string }[]; schemas: string }) {
  const [gen, setGen] = useState(comparaison.generations[0].slug);
  const [choix, setChoix] = useState<string | null>(null);
  const [filtre, setFiltre] = useState(false);
  const g = comparaison.generations.find((x) => x.slug === gen)!;
  const moteur = (id: string) => moteurs.find((m) => m.id === id)!;
  const autres = Object.keys(g.versions).filter((id) => id !== g.base);
  const id = choix && autres.includes(choix) ? choix : autres[0];
  const [mb, mv] = [moteur(g.base), moteur(id)];
  const [vb, vv] = [g.versions[g.base], g.versions[id]];
  const reperes = Object.entries(vv.reperes) as [Organe, string][];
  const places = ecarter(reperes.map(([o]) => vv.points[o]));

  const electrique = mb.energy === "electrique";
  const groupes = GROUPES.map(({ nom, lignes }) => ({
    nom: electrique ? nom : nom.replace(" et batterie", ""),
    lignes: lignes
      .filter((l) => !(electrique && "texte" in l && l.texte === "layout"))
      .map((l) => {
        if (!("champ" in l)) {
          const [a, b] = "texte" in l ? [valeur(mb[l.texte]), valeur(mv[l.texte])] : [vb.valeurs[l.cle] ?? null, vv.valeurs[l.cle] ?? null];
          return { nom: l.nom, a, b, ecart: null, change: a !== null && b !== null && a !== b };
        }
        const [a, b] = [valeur(mb[l.champ]), valeur(mv[l.champ])];
        const e = a !== null && b !== null ? Math.round((b - a) * 10) / 10 : 0;
        const ecrire = (n: number | null) => (n === null ? null : `${nombre(n)}\u00a0${l.unite}`);
        return { nom: l.nom, a: ecrire(a), b: ecrire(b), ecart: e ? `${e > 0 ? "+" : "−"}\u00a0${nombre(Math.abs(e))}` : null, change: e !== 0 };
      })
      .filter((l) => (l.a !== null || l.b !== null) && (!filtre || l.change)),
  })).filter((x) => x.lignes.length > 0);

  return (
    <div>
      <div className="grid gap-6">
        {comparaison.generations.length > 1 && (
          <div>
            <p className="mb-3 text-sm text-discret">Génération</p>
            <Filtres label="Génération à comparer" tous={null} options={comparaison.generations.map((x) => ({ cle: x.slug, label: x.nom ?? generations.find((y) => y.slug === x.slug)?.name ?? x.slug }))} choix={gen} onChoix={(c) => c && setGen(c)} />
          </div>
        )}
        <div>
          <p className="mb-3 text-sm text-discret">Comparer la {mb.name} de base avec</p>
          <Filtres label="Version à comparer" tous={null} options={autres.map((x) => ({ cle: x, label: moteur(x).name.replace(new RegExp(`^${mb.name} (?!\\()`), "") }))} choix={id} onChoix={setChoix} />
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 items-start gap-4 md:gap-12">
        <Fiche nom={mb.name} role="Version de base" version={vb} />
        <Fiche nom={mv.name} role="Version comparée" version={vv} />
      </div>

      <section aria-label="Vue transparente" className="mt-14 grid items-center gap-6 lg:grid-cols-[3fr_2fr] lg:gap-12">
        <div>
          <div className="relative">
            {/* eslint-disable-next-line @next/next/no-img-element -- dessin déjà préparé par scripts/schemas */}
            <img src={`${schemas}-${id}.webp`} width={1440} height={680} loading="lazy" decoding="async" className="block h-auto w-full" alt={`Vue transparente de la ${mv.name}, ce qui change face à la ${mb.name} est en rouge`} />
            {reperes.map(([o], i) => (
              <span key={o} aria-hidden="true" className="repere" style={{ left: `${places[i][0]}%`, top: `${places[i][1]}%` }}>
                {i + 1}
              </span>
            ))}
          </div>
          <p className="mt-2 text-xs text-discret">Schéma dessiné pour Legends : les organes sont à leur place, leurs formes sont simplifiées.</p>
        </div>
        <div>
          <h3 className="titre text-lg">
            Ce qui change sur {article(mv.name)} <span className="whitespace-nowrap">{mv.name}</span>
          </h3>
          <ol className="mt-4 grid gap-3">
            {reperes.map(([o, texte], i) => (
              <li key={o} className="flex gap-3">
                <span className="repere repere-liste">{i + 1}</span>
                <span className="pt-0.5">{texte}</span>
              </li>
            ))}
          </ol>
          {reperes.length === 0 && (
            <p className="mt-4">
              Aucune différence mécanique relevée avec la {mb.name}.
              {vv.valeurs.exterieur && <> À l’extérieur : {vv.valeurs.exterieur[0].toLowerCase() + vv.valeurs.exterieur.slice(1)}.</>}
            </p>
          )}
        </div>
      </section>

      <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
        <p className="text-sm text-discret">
          <span className="font-semibold text-rouge">En rouge</span>, ce qui diffère de la version de base. Un tiret : pas encore de source fiable.
        </p>
        <button type="button" aria-pressed={filtre} onClick={() => setFiltre(!filtre)} className={`min-h-11 cursor-pointer border px-4 text-sm transition-colors ${filtre ? "border-texte bg-texte text-fond" : "border-contour hover:border-texte"}`}>
          Seulement les différences
        </button>
      </div>
      <table className="comparatif mt-4">
        <caption className="sr-only">
          Fiche technique : {mb.name} et {mv.name}
        </caption>
        <thead>
          <tr>
            <td />
            <th scope="col">{mb.name}</th>
            <th scope="col">{mv.name}</th>
          </tr>
        </thead>
        {groupes.map(({ nom, lignes }) => (
          <tbody key={nom}>
            <tr>
              <th scope="rowgroup" colSpan={3} className="titre comparatif-groupe">
                {nom}
              </th>
            </tr>
            {lignes.map((l) => (
              <tr key={l.nom}>
                <th scope="row">{l.nom}</th>
                <td>{l.a ?? <Vide />}</td>
                <td className={l.change ? "font-semibold text-rouge" : ""}>
                  {l.b ?? <Vide />}
                  {l.ecart && <span className="ml-2 text-sm font-normal whitespace-nowrap">({l.ecart})</span>}
                  {l.change && <span className="sr-only"> (différent)</span>}
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>

      {(g.couleurs || g.interieurs) && (
        <section aria-label="Couleurs et intérieurs" className="mt-14">
          <h3 className="titre border-b border-texte pb-2 text-lg">Couleurs et intérieurs au catalogue</h3>
          {g.couleurs && (
            <>
              <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
                {g.couleurs.liste.map((c) => (
                  <li key={c.nom} className="flex items-center gap-3 text-sm">
                    <span aria-hidden="true" className="size-8 shrink-0 rounded-full border border-contour" style={{ background: c.teinte }} />
                    {c.nom}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-discret">
                {g.couleurs.note && `${g.couleurs.note} `}Noms du catalogue international, teintes approchées à l’écran.
              </p>
            </>
          )}
          {g.interieurs && (
            <dl className="mt-8 grid gap-6 md:grid-cols-3">
              {g.interieurs.map((i) => (
                <div key={i.nom}>
                  <dt className="font-semibold">{i.nom}</dt>
                  <dd className="mt-1 text-sm">{i.teintes.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>
      )}
    </div>
  );
}

// Repousse les numéros trop proches pour qu'ils restent lisibles sur téléphone
// (8 % de la largeur entre deux centres ; le dessin est deux fois plus large que haut).
function ecarter(points: Point[], min = 8): Point[] {
  const p = points.map(([x, y]): Point => [x, y / 2.12]);
  for (let tour = 0; tour < 40; tour++)
    for (let i = 0; i < p.length; i++)
      for (let j = i + 1; j < p.length; j++) {
        const [dx, dy] = [p[j][0] - p[i][0] || 0.1, p[j][1] - p[i][1]];
        const d = Math.hypot(dx, dy);
        if (d >= min) continue;
        const k = (min - d) / d / 2;
        p[i] = [p[i][0] - dx * k, p[i][1] - dy * k];
        p[j] = [p[j][0] + dx * k, p[j][1] + dy * k];
      }
  return p.map(([x, y]) => [Math.round(x * 10) / 10, Math.round(y * 21.2) / 10]);
}

function Fiche({ nom, role, version }: { nom: string; role: string; version: VersionComparee }) {
  return (
    <figure>
      <div className="flex aspect-[13/9] items-end">
        {version.image ? (
          <div className="w-full">
            <Voiture image={version.image} sizes="(min-width: 768px) 40vw, 46vw" />
          </div>
        ) : (
          <p className="grid aspect-[2/1] w-full place-items-center bg-surface p-3 text-center text-sm text-discret">Pas encore de photo libre de cette version</p>
        )}
      </div>
      <figcaption className="mt-4 border-t border-texte pt-3">
        <span className="block text-xs text-discret">{role}</span>
        <span className="titre block text-lg md:text-2xl">{nom}</span>
        <span className="mt-1 block min-h-12">
          {version.image && <Credit image={version.image} />}
          {version.noteImage && <span className="block text-xs text-discret">{version.noteImage}</span>}
        </span>
      </figcaption>
    </figure>
  );
}

const Vide = () => (
  <span className="font-normal text-discret">
    <span aria-hidden="true">–</span>
    <span className="sr-only">Non renseigné</span>
  </span>
);
