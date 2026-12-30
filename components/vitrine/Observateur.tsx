"use client";

import { useEffect } from "react";

// Anime les vitrines de la page : chacune s'allume quand elle arrive à
// l'écran (data-allumee), et la rampe des décennies suit la lecture.
// Sans JavaScript, tout est déjà allumé.
export default function Observateur() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const vitrines = document.querySelectorAll<HTMLElement>(".vitrine");
    vitrines.forEach((v) => (v.dataset.allumee = v.getBoundingClientRect().top < innerHeight ? "oui" : "non"));
    const obs = new IntersectionObserver(
      (entrees) => entrees.forEach((e) => e.isIntersecting && ((e.target as HTMLElement).dataset.allumee = "oui")),
      { threshold: 0.35 },
    );
    vitrines.forEach((v) => obs.observe(v));
    // effet de passage (globals.css) pour les navigateurs sans animation-timeline
    const racine = document.documentElement;
    const defiler = () => racine.style.setProperty("--defile", String(Math.min(1, scrollY / (innerHeight * 0.75))));
    const secours = !CSS.supports("animation-timeline: scroll()");
    if (secours) {
      defiler();
      addEventListener("scroll", defiler, { passive: true });
    }
    return () => {
      removeEventListener("scroll", defiler);
      racine.style.removeProperty("--defile");
      obs.disconnect();
      vitrines.forEach((v) => delete v.dataset.allumee);
    };
  }, []);
  return null;
}
