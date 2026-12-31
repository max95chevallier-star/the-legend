"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type OngletFiche = { id: string; label: string; contenu: ReactNode };

// Une fiche modèle rangée en onglets : une seule section à l'écran à la fois.
// La barre reste collée en haut pendant la lecture. Toute adresse #… (recherche,
// designer, génération, versions) ouvre d'abord l'onglet qui contient sa cible.
// Les sections cachées restent dans la page ; sans JavaScript, tout est affiché.
export default function OngletsFiche({ label, onglets }: { label: string; onglets: OngletFiche[] }) {
  const [vue, setVue] = useState<{ actif: string; cible?: string }>({ actif: onglets[0].id });
  const cadre = useRef<HTMLDivElement>(null);
  const barre = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ouvrir = (ancre: string) => {
      const id = decodeURIComponent(ancre.slice(1));
      const panneau = id && document.getElementById(id)?.closest<HTMLElement>("[data-onglet]");
      if (panneau) setVue({ actif: panneau.dataset.onglet!, cible: id });
    };
    const suivre = () => ouvrir(location.hash);
    // un lien interne ne prévient pas toujours (même adresse, ou lien de Next.js)
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href*='#']");
      if (a && a.pathname === location.pathname && !e.ctrlKey && !e.metaKey && !e.shiftKey) setTimeout(() => ouvrir(a.hash));
    };
    suivre();
    addEventListener("hashchange", suivre);
    addEventListener("click", clic);
    return () => {
      removeEventListener("hashchange", suivre);
      removeEventListener("click", clic);
    };
  }, []);

  // une fois l'onglet affiché : montrer la cible, et l'onglet dans sa rangée
  useEffect(() => {
    const b = barre.current;
    const bouton = b?.querySelector<HTMLElement>("[aria-selected=true]");
    if (b && bouton) b.scrollTo({ left: bouton.offsetLeft - (b.clientWidth - bouton.offsetWidth) / 2, behavior: "smooth" });
    if (!vue.cible) return;
    const cible = document.getElementById(`onglet-${vue.cible}`) ? cadre.current : document.getElementById(vue.cible);
    cible?.scrollIntoView({ behavior: "instant" });
  }, [vue]);

  const choisir = (id: string) => {
    history.replaceState(null, "", `#${id}`);
    // déjà descendu dans la fiche : la nouvelle section se lit depuis son début
    setVue({ actif: id, cible: cadre.current!.getBoundingClientRect().top < 0 ? id : undefined });
  };

  const clavier = (e: KeyboardEvent) => {
    const i = onglets.findIndex((o) => o.id === vue.actif);
    const n = onglets.length;
    const j = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (j === undefined) return;
    e.preventDefault();
    choisir(onglets[j].id);
    document.getElementById(`onglet-${onglets[j].id}`)?.focus({ preventScroll: true });
  };

  return (
    <div ref={cadre} className="fiche-onglets">
      <noscript>
        <style>{`.fiche-barre{display:none}.fiche-panneau[data-cache]{display:block}`}</style>
      </noscript>
      <div className="fiche-barre">
        <div ref={barre} role="tablist" aria-label={label} onKeyDown={clavier} className="conteneur fiche-rangee">
          {onglets.map((o) => {
            const actif = o.id === vue.actif;
            return (
              <button
                key={o.id}
                id={`onglet-${o.id}`}
                type="button"
                role="tab"
                aria-selected={actif}
                aria-controls={`panneau-${o.id}`}
                tabIndex={actif ? 0 : -1}
                onClick={() => choisir(o.id)}
                className={`flex min-h-14 cursor-pointer items-center border-b-[3px] whitespace-nowrap transition-colors focus-visible:-outline-offset-2 ${
                  actif ? "border-accent font-semibold" : "border-transparent text-discret hover:text-texte"
                }`}
              >
                {o.label}
              </button>
            );
          })}
        </div>
      </div>
      {onglets.map((o, i) => {
        const suite = onglets[i + 1];
        return (
          <div key={o.id} id={`panneau-${o.id}`} data-onglet={o.id} role="tabpanel" aria-labelledby={`onglet-${o.id}`} data-cache={o.id !== vue.actif || undefined} className="fiche-panneau">
            {o.contenu}
            {suite && (
              <div className="conteneur pb-10">
                <button type="button" onClick={() => choisir(suite.id)} className="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 border-y border-filet text-left transition-colors hover:border-texte">
                  <span>
                    <span className="text-discret">Suite :</span> <span className="font-semibold">{suite.label}</span>
                  </span>
                  <ArrowRight size={20} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
