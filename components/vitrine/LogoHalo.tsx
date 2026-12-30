import { useId, type CSSProperties } from "react";
import contours from "../../data/contours.json";
import type { Brand } from "../../lib/types";

// Logo de la marque en noir, entouré d'un halo à la couleur de la voiture et
// d'une lumière de même couleur qui fait le tour de son contour (data/contours.json, dessiné par
// scripts/contours). Longueurs de la traînée, en centièmes de tour, de la plus
// longue et pâle à la plus courte et vive.
const TRAINEE = [
  { longueur: 26, epaisseur: 7, force: 0.12 },
  { longueur: 20, epaisseur: 4, force: 0.22 },
  { longueur: 24, epaisseur: 1.2, force: 0.5 },
  { longueur: 14, epaisseur: 1.8, force: 1 },
];

export default function LogoHalo({ marque: b, couleurs: [clair, vif], className = "" }: { marque: Brand; couleurs: [string, string]; className?: string }) {
  const id = useId();
  const contour = (contours as Record<string, string>)[b.slug];
  if (!b.logo?.box || !contour) return null;
  const [x, y, l, h] = b.logo.box;
  const trait = Math.sqrt(l * h) * 0.011;
  const cadre = { x, y, width: l, height: h };
  return (
    <svg viewBox={cadre.x + " " + cadre.y + " " + l + " " + h} aria-hidden="true" className={`logo-halo ${className}`} style={{ "--forme": l / h, "--cache": l / h > 1.8 ? -0.12 : 0.26, "--clair": clair, "--vif": vif } as CSSProperties}>
      <defs>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" {...cadre} style={{ maskType: "alpha" }}>
          <image href={b.logo.src} width="1000" height={1000 / (b.logo.ratio ?? 1)} />
        </mask>
      </defs>
      <path d={contour} className="logo-halo-lueur" strokeWidth={trait * 12} />
      <path d={contour} className="logo-halo-fond" />
      <rect {...cadre} className="logo-halo-noir" mask={`url(#${id}m)`} />
      <path d={contour} className="logo-halo-ligne" strokeWidth={trait * 0.7} />
      {TRAINEE.map((t) => (
        <path
          key={t.epaisseur}
          d={contour}
          pathLength={100}
          className="logo-halo-course"
          strokeWidth={trait * t.epaisseur}
          strokeDasharray={`${t.longueur} ${50 - t.longueur}`}
          style={{ "--l": t.longueur, opacity: t.force } as CSSProperties}
        />
      ))}
    </svg>
  );
}
