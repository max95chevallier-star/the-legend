"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { liens } from "../../lib/liens";
import { chercher, corriger, preparer, type Entree, type Genre } from "../../lib/recherche";

const GROUPES: { genre: Genre; titre: string }[] = [
  { genre: "marque", titre: "Marques" },
  { genre: "modele", titre: "Modèles" },
  { genre: "generation", titre: "Générations" },
  { genre: "version", titre: "Versions" },
  { genre: "edition", titre: "Éditions spéciales" },
  { genre: "designer", titre: "Designers" },
];
const AVEC_PHOTO: Genre[] = ["modele", "generation"];
const DEBUT = 6; // résultats montrés d'emblée dans chaque groupe

// Un seul champ pour tout le site. Vide : la liste des marques.
export default function Recherche({ index }: { index: Entree[] }) {
  const prets = useMemo(() => preparer(index), [index]);
  const [texte, setTexte] = useState("");
  const [ouverts, setOuverts] = useState<Genre[]>([]);
  const champ = useRef<HTMLInputElement>(null);
  const cherche = useDeferredValue(texte);
  const { trouves, corrige } = useMemo(() => {
    const exact = chercher(prets, cherche);
    const autre = exact.length === 0 ? corriger(prets, cherche) : null;
    return autre ? { trouves: chercher(prets, autre), corrige: autre } : { trouves: exact, corrige: null };
  }, [prets, cherche]);

  // au retour d'une fiche, la recherche est encore là (?q=…)
  useEffect(() => {
    const lire = () => setTexte(new URLSearchParams(location.search).get("q") ?? "");
    lire();
    champ.current?.focus({ preventScroll: true });
  }, []);

  const ecrire = (t: string) => {
    setTexte(t);
    setOuverts([]);
    history.replaceState(history.state, "", t.trim() ? `?q=${encodeURIComponent(t.trim())}` : location.pathname);
  };
  const vide = cherche.trim() === "";

  return (
    <div className="conteneur min-h-[80svh] pt-28 md:pt-40">
      <h1 className="titre text-[clamp(36px,7vw,88px)]">Recherche</h1>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-8 md:mt-12">
        <label htmlFor="q" className="text-sm text-discret">
          Une marque, un modèle, une version, un designer
        </label>
        <input
          ref={champ}
          id="q"
          type="search"
          value={texte}
          onChange={(e) => ecrire(e.target.value)}
          placeholder="GT3 RS"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          className="mt-2 block h-16 w-full border-b border-texte bg-transparent text-2xl placeholder:text-discret focus-visible:border-b-[3px] focus-visible:outline-none! [&::-webkit-search-cancel-button]:grayscale [&::-webkit-search-cancel-button]:brightness-0 md:h-20 md:text-4xl"
        />
      </form>
      <p role="status" className="mt-4 text-sm text-discret">
        {vide ? "" : trouves.length === 0 ? "Aucun résultat. Essayez un nom plus court, ou une autre orthographe." : `${trouves.length} résultat${trouves.length > 1 ? "s" : ""}${corrige ? ` pour « ${corrige} »` : ""}`}
      </p>
      {vide ? (
        <section aria-labelledby="toutes" className="mt-10">
          <h2 id="toutes" className="text-sm text-discret">
            Ou choisissez une marque
          </h2>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1">
            {index
              .filter((e) => e.genre === "marque")
              .map((e) => (
                <li key={e.href}>
                  <Link href={e.href} prefetch={false} className="titre inline-flex min-h-11 items-center text-lg underline decoration-transparent underline-offset-8 transition-colors hover:decoration-texte md:text-xl">
                    {e.nom}
                  </Link>
                </li>
              ))}
          </ul>
          <Link href={liens.marques} className="mt-8 inline-flex min-h-11 items-center underline decoration-contour underline-offset-4 hover:decoration-texte">
            Voir les marques sur la carte
          </Link>
        </section>
      ) : (
        <div className="mt-8 grid gap-12 md:mt-10 md:gap-16">
          {GROUPES.map(({ genre, titre }) => {
            const liste = trouves.filter((e) => e.genre === genre);
            if (liste.length === 0) return null;
            const vus = ouverts.includes(genre) ? liste : liste.slice(0, DEBUT);
            return (
              <section key={genre} aria-labelledby={`r-${genre}`}>
                <h2 id={`r-${genre}`} className="flex items-baseline justify-between border-t border-texte pt-4">
                  <span className="titre text-xl md:text-2xl">{titre}</span>
                  <span className="chiffres text-sm text-discret">{liste.length}</span>
                </h2>
                <ul className={AVEC_PHOTO.includes(genre) ? "mt-5 grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-3 md:gap-x-6" : "mt-2 md:grid md:grid-cols-2 md:gap-x-10"}>
                  {vus.map((e, i) => (
                    <li key={`${e.href}-${i}`}>{AVEC_PHOTO.includes(genre) ? <Modele e={e} /> : <Ligne e={e} />}</li>
                  ))}
                </ul>
                {liste.length > vus.length && (
                  <button
                    type="button"
                    onClick={() => setOuverts((o) => [...o, genre])}
                    className="mt-5 min-h-11 cursor-pointer border border-contour px-4 text-sm transition-colors hover:border-texte"
                  >
                    Afficher les {liste.length}
                  </button>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Modele({ e }: { e: Entree }) {
  return (
    <Link href={e.href} prefetch={false} className="group block">
      <span className="flex aspect-[16/10] items-end justify-center overflow-hidden bg-gradient-to-b from-surface to-filet px-2 pb-5">
        {e.image && (
          <picture className="block w-full transition-transform duration-700 ease-doux group-hover:scale-[1.06]" style={{ maxWidth: `${Math.min(100, (e.image.w / e.image.h) * 46)}%` }}>
            <source type="image/avif" srcSet={`${e.image.src}-640.avif`} />
            <img src={`${e.image.src}-640.webp`} alt="" width={e.image.w} height={e.image.h} loading="lazy" decoding="async" className="block h-auto w-full" />
          </picture>
        )}
      </span>
      <span className="titre mt-3 block md:text-lg">{e.nom}</span>
      <span className="chiffres mt-1 block text-sm text-discret">{e.detail}</span>
    </Link>
  );
}

function Ligne({ e }: { e: Entree }) {
  return (
    <Link href={e.href} prefetch={false} className="group block border-b border-filet py-3 transition-colors hover:border-texte">
      <span className="block font-semibold">{e.nom}</span>
      <span className="mt-0.5 block text-sm text-discret">{e.detail}</span>
    </Link>
  );
}
