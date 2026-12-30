"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Boite, Vue } from "../../lib/carte";
import CarteMarques, { type MarqueCarte } from "./CarteMarques";
import LogoMarque from "./LogoMarque";

const VUES: { cle: Vue; label: string }[] = [
  { cle: "tous", label: "Tous" },
  { cle: "europe", label: "Europe" },
  { cle: "amerique-du-nord", label: "Amérique du Nord" },
  { cle: "asie", label: "Asie" },
  { cle: "oceanie", label: "Océanie" },
  { cle: "amerique-du-sud", label: "Amérique du Sud" },
];
const EPOQUES = [
  { cle: "avant-1914", label: "Avant 1914", de: 0, a: 1913 },
  { cle: "1914-1945", label: "De 1914 à 1945", de: 1914, a: 1945 },
  { cle: "apres-1945", label: "Après 1945", de: 1946, a: 9999 },
];

// Continents, filtres, carte et liste par pays : tout réagit ensemble.
export default function ExplorateurMarques({ marques, cadres }: { marques: MarqueCarte[]; cadres: Record<Vue, Boite> }) {
  const [vue, setVue] = useState<Vue>("tous");
  const [pays, setPays] = useState("");
  const [epoque, setEpoque] = useState("");

  const choisies = useMemo(() => {
    const e = EPOQUES.find((x) => x.cle === epoque);
    return marques.filter(
      (m) =>
        (vue === "tous" || m.continent === vue) &&
        (!pays || m.pays === pays) &&
        (!e || (m.fondation !== null && m.fondation >= e.de && m.fondation <= e.a)),
    );
  }, [marques, vue, pays, epoque]);

  const listePays = [...new Map(marques.map((m) => [m.pays, m.paysNom]))].sort((a, b) => a[1].localeCompare(b[1], "fr"));
  const groupes = listePays.map(([cle, nom]) => ({ cle, nom, marques: choisies.filter((m) => m.pays === cle) })).filter((g) => g.marques.length);

  const changerVue = (v: Vue) => {
    setVue(v);
    // un pays d'un autre continent viderait la carte
    if (v !== "tous" && pays && !marques.some((m) => m.pays === pays && m.continent === v)) setPays("");
  };
  const changerPays = (p: string) => {
    setPays(p);
    const m = marques.find((x) => x.pays === p);
    if (m && vue !== m.continent) setVue(m.continent);
  };
  const liste = "min-h-11 w-full cursor-pointer border border-contour bg-fond px-2 text-sm md:px-3 hover:border-texte md:w-auto";

  return (
    <>
      <div className="conteneur flex flex-col gap-5 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div role="group" aria-label="Continent" className="-mx-5 flex gap-x-6 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
          {VUES.map((v) => (
            <button
              key={v.cle}
              type="button"
              aria-pressed={vue === v.cle}
              onClick={() => changerVue(v.cle)}
              className={`min-h-11 shrink-0 cursor-pointer border-b-2 text-base transition-colors focus-visible:-outline-offset-2 ${
                vue === v.cle ? "border-accent font-semibold" : "border-transparent text-discret hover:text-texte"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-3 md:flex">
          <select aria-label="Pays" value={pays} onChange={(e) => changerPays(e.target.value)} className={liste}>
            <option value="">Tous les pays</option>
            {listePays.map(([cle, nom]) => (
              <option key={cle} value={cle}>{nom}</option>
            ))}
          </select>
          <select aria-label="Époque de fondation" value={epoque} onChange={(e) => setEpoque(e.target.value)} className={liste}>
            <option value="">Toutes époques</option>
            {EPOQUES.map((e) => (
              <option key={e.cle} value={e.cle}>{e.label}</option>
            ))}
          </select>
        </div>
      </div>

      <CarteMarques marques={choisies} vue={vue} cadres={cadres} onVue={changerVue} />

      <section aria-labelledby="liste" className="conteneur pt-14 md:pt-24">
        <h2 id="liste" className="titre text-3xl md:text-5xl">Par pays</h2>
        <p role="status" className="mt-4 text-discret">
          {choisies.length === 0 ? "Aucune marque ne correspond à ces choix." : `${choisies.length} marque${choisies.length > 1 ? "s" : ""}`}
        </p>
        {groupes.map((g) => (
          <div key={g.cle} className="mt-10 border-t border-texte pt-4 md:mt-14 md:grid md:grid-cols-[14rem_1fr] md:gap-6">
            <h3 className="mb-4 text-xl font-semibold">{g.nom}</h3>
            <ul className="grid grid-cols-2 pt-px pl-px sm:grid-cols-3 lg:grid-cols-4">
              {g.marques.map((m) => (
                <li key={m.slug} className="-mt-px -ml-px border border-filet">
                  <Link href={m.href} className="group flex h-full flex-col p-4 transition-colors duration-300 hover:bg-surface focus-visible:-outline-offset-4 md:p-5">
                    <LogoMarque nom={m.nom} logo={m.logo} className="mx-auto my-3 h-14 w-28 transition-[scale] duration-300 group-hover:scale-108 md:my-5 md:h-16" />
                    <span className="mt-3 font-semibold">{m.nom}</span>
                    <span className="text-sm text-discret">
                      {m.ville}
                      {m.fondation && <span className="chiffres">, {m.fondation}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
