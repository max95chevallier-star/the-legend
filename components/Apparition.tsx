"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Fait apparaître son contenu en fondu quand il entre à l'écran (repris de la
// référence). Sans JavaScript ou avec « réduire les animations », tout reste affiché.
export default function Apparition({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [etat, setEtat] = useState<"fixe" | "cachee" | "visible">("fixe");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let premiere = true;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!premiere) setEtat("visible");
          obs.disconnect();
        } else if (premiere) {
          setEtat("cachee"); // on ne cache que ce qui est hors de l'écran
        }
        premiere = false;
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className} ${etat === "fixe" ? "" : `apparition apparition-${etat}`}`}>
      {children}
    </div>
  );
}
