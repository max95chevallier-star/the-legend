"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Boite, Vue } from "../../lib/carte";
import type { Continent } from "../../lib/types";
import { ecarter, eventail, grouper, zoomer, type Point } from "./grappes";
import LogoMarque from "./LogoMarque";

export type MarqueCarte = {
  slug: string; nom: string; href: string; logo?: string;
  pays: string; paysNom: string; ville: string; fondation: number | null;
  continent: Continent; x: number; y: number;
};

const DOUCEUR = "cubic-bezier(.2,.7,.2,1)";

// Carte du monde des marques. Le fond glisse et zoome sur le continent choisi ;
// les logos trop proches se réunissent en une grappe qui s'ouvre au clic.
export default function CarteMarques({ marques, vue, cadres, onVue }: { marques: MarqueCarte[]; vue: Vue; cadres: Record<Vue, Boite>; onVue: (v: Vue) => void }) {
  const cadre = useRef<HTMLDivElement>(null);
  const [taille, setTaille] = useState({ w: 0, h: 0 });
  const [ouverte, setOuverte] = useState<string | null>(null);
  const [survol, setSurvol] = useState<string | null>(null);

  useEffect(() => {
    const mesure = new ResizeObserver(([e]) => setTaille({ w: e.contentRect.width, h: e.contentRect.height }));
    mesure.observe(cadre.current!);
    return () => mesure.disconnect();
  }, []);

  const { w, h } = taille;
  const pret = w > 0;
  const [l, ht] = w < 640 ? [62, 44] : [84, 56]; // étiquette d'un logo
  const zoom = zoomer(cadres[vue], w || 1200, h || 600);
  // un continent sur grand écran : tous les logos sont visibles, reliés à leur ville
  const etale = vue !== "tous" && w >= 900;
  const { grappes, attaches } = useMemo(() => {
    const z = zoomer(cadres[vue], w || 1200, h || 600);
    const points = marques.map((m) => ({ slug: m.slug, x: z.x + z.k * m.x, y: z.y + z.k * m.y }));
    if (!etale) return { grappes: grouper(points, l + 4, ht + 4), attaches: [] };
    const attaches = ecarter(points, l + 14, ht + 14, w, h);
    return { grappes: attaches.map((a) => ({ cle: a.slug, membres: [a.slug], x: a.x, y: a.y })), attaches };
  }, [marques, cadres, vue, etale, w, h, l, ht]);

  const active = grappes.find((g) => g.cle === ouverte && g.membres.length > 1);
  const rayon = active && eventail(active, l, ht, w, h);
  const parSlug = new Map(marques.map((m) => [m.slug, m]));

  const fermer = (rendreFocus = false) => {
    const cle = ouverte;
    setOuverte(null);
    if (rendreFocus && cle) cadre.current?.querySelector<HTMLElement>(`[data-grappe="${cle}"]`)?.focus();
  };
  const cliquerGrappe = (cle: string, membres: string[]) => {
    if (ouverte === cle) return fermer();
    // carte du monde : la grappe d'un continent mène d'abord à ce continent
    if (vue === "tous") {
      onVue(parSlug.get(membres[0])!.continent);
      cadre.current?.focus({ preventScroll: true });
      return;
    }
    setOuverte(cle);
  };

  const position = (p: Point): CSSProperties => ({
    width: l,
    height: ht,
    transform: `translate(${p.x - l / 2}px, ${p.y - ht / 2}px)`,
    transition: `transform 900ms ${DOUCEUR}, opacity 400ms`,
  });

  return (
    <div
      ref={cadre}
      role="region"
      aria-label="Carte du monde des marques"
      tabIndex={-1}
      onKeyDown={(e) => e.key === "Escape" && ouverte && fermer(true)}
      onClick={(e) => e.target === e.currentTarget && fermer()}
      className="relative h-[clamp(320px,56svh,460px)] overflow-hidden border-y border-filet outline-none md:h-[clamp(460px,76svh,780px)]"
    >
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
        <g
          className="motion-reduce:!transition-none"
          style={{ transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.k / 10})`, transition: pret ? `transform 900ms ${DOUCEUR}` : undefined, opacity: pret ? 1 : 0 }}
        >
          <use href="/carte/monde.svg#terres" className="fill-surface stroke-[var(--ombre)]" strokeWidth={0.8} />
          <use href="/carte/monde.svg#frontieres" className="stroke-geant" strokeWidth={0.8} />
        </g>
        {attaches.length > 0 && (
          <g key={`${vue}-${marques.length}`} className="carte-attaches stroke-discret" strokeWidth={1}>
            {attaches.map((a) => (
              <g key={a.slug} className={survol === a.slug ? "stroke-accent" : ""}>
                <line x1={a.vx} y1={a.vy} x2={a.x} y2={a.y} />
                <circle cx={a.vx} cy={a.vy} r={3.5} className={survol === a.slug ? "fill-accent" : "fill-texte"} stroke="none" />
              </g>
            ))}
          </g>
        )}
        {active && rayon && (
          <g className="stroke-texte" strokeWidth={1}>
            {rayon.places.map((p) => (
              <line key={p.slug} x1={rayon.centre.x} y1={rayon.centre.y} x2={p.x} y2={p.y} />
            ))}
          </g>
        )}
      </svg>

      {pret &&
        grappes.flatMap((g) => {
          const estActive = g === active;
          const efface = active !== undefined && !estActive;
          const seule = g.membres.length === 1;
          const elements = g.membres.map((slug, i) => {
            const m = parSlug.get(slug)!;
            const p = estActive && rayon ? rayon.places[i] : g;
            const visible = seule || estActive;
            const bulle = survol === slug && visible && !efface;
            const cote = p.x < 120 ? "left-0" : p.x > w - 120 ? "right-0" : "left-1/2 -translate-x-1/2";
            return (
              <Link
                key={slug}
                href={m.href}
                inert={!visible || efface}
                ref={estActive && i === 0 ? premier : undefined}
                onMouseEnter={() => setSurvol(slug)}
                onMouseLeave={() => setSurvol(null)}
                onFocus={() => setSurvol(slug)}
                onBlur={() => setSurvol(null)}
                style={{ ...position(p), opacity: visible ? (efface ? 0.25 : 1) : 0, zIndex: bulle ? 30 : estActive ? 20 : 1 }}
                className="absolute left-0 top-0 block motion-reduce:!transition-none"
              >
                <span className="sr-only">{`${m.nom}, ${m.ville}${m.fondation ? `, fondée en ${m.fondation}` : ""}`}</span>
                <span
                  className={`flex h-full w-full items-center justify-center border bg-fond p-1.5 transition-[scale,border-color] duration-300 md:p-2 ${
                    bulle ? "scale-115 border-texte" : "border-contour"
                  }`}
                >
                  <LogoMarque nom={m.nom} logo={m.logo} className="h-full w-full" />
                </span>
                {bulle && (
                  <span aria-hidden="true" className={`pointer-events-none absolute w-max bg-texte px-4 py-3 text-left text-sm text-fond ${cote} ${p.y > 150 ? "bottom-full mb-3" : "top-full mt-3"}`}>
                    <span className="titre block text-lg">{m.nom}</span>
                    <span className="mt-1.5 block">{m.ville}</span>
                    {m.fondation && <span className="block">Fondée en {m.fondation}</span>}
                  </span>
                )}
              </Link>
            );
          });
          if (seule) return elements;
          const noms = g.membres.map((s) => parSlug.get(s)!.nom).join(", ");
          return [
            ...elements,
            <button
              key={`grappe-${g.membres[0]}`}
              type="button"
              data-grappe={g.cle}
              aria-expanded={vue === "tous" ? undefined : estActive}
              title={estActive ? undefined : noms}
              inert={efface}
              onClick={() => cliquerGrappe(g.cle, g.membres)}
              style={{ ...position(estActive && rayon ? rayon.centre : g), opacity: efface ? 0.25 : 1, zIndex: estActive ? 21 : 2 }}
              className="absolute left-0 top-0 flex cursor-pointer flex-col items-center justify-center bg-texte text-fond motion-reduce:!transition-none"
            >
              <span className="sr-only">{estActive ? "Refermer le groupe" : `${g.membres.length} marques : ${noms}`}</span>
              <span aria-hidden="true" className="titre chiffres text-lg leading-none md:text-2xl">
                {estActive ? "×" : g.membres.length}
              </span>
              {!estActive && <span aria-hidden="true" className="mt-0.5 text-[10px] leading-none md:text-xs">marques</span>}
            </button>,
          ];
        })}

      {pret && marques.length === 0 && <p className="absolute inset-x-0 bottom-6 text-center">Aucune marque ici pour l’instant.</p>}
    </div>
  );
}

// À l'ouverture d'un éventail, le clavier passe au premier logo.
const premier = (el: HTMLElement | null) => el?.focus({ preventScroll: true });
