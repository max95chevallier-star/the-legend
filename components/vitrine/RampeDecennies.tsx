"use client";

import { useEffect, useState } from "react";

// Années cliquables, collées en bas de l'écran pendant la visite des décennies.
export default function RampeDecennies({ decennies }: { decennies: number[] }) {
  const [active, setActive] = useState(decennies[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number(e.target.id.slice(6)))),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    decennies.forEach((d) => {
      const el = document.getElementById(`annees${d}`);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [decennies]);

  return (
    <nav aria-label="Décennies" className="sticky bottom-0 z-20 border-t border-filet bg-fond">
      <ul className="mx-auto flex max-w-6xl">
        {decennies.map((d) => (
          <li key={d} className="flex-1">
            <a
              href={`#annees${d}`}
              aria-current={active === d ? "true" : undefined}
              className={`chiffres -mt-px flex min-h-12 items-center justify-center border-t-2 text-sm transition-colors focus-visible:-outline-offset-2 md:min-h-14 md:text-base ${
                active === d ? "border-texte font-semibold" : "border-transparent text-discret hover:text-texte"
              }`}
            >
              <span className="md:hidden">{String(d).slice(2)}</span>
              <span className="max-md:hidden">{d}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
