import { useId, type CSSProperties } from "react";
import contours from "../../data/contours.json";
import type { Brand } from "../../lib/types";

// Logo de la marque à la couleur de la voiture, posé sur un halo, avec une
// lumière qui fait le tour de son contour (data/contours.json, dessiné par
// scripts/contours). Longueurs de la traînée, en centièmes de tour, de la plus
// longue et pâle à la plus courte et vive.
const TRAINEE = [
  { longueur: 24, epaisseur: 1, force: 0.35 },
  { longueur: 15, epaisseur: 1.5, force: 0.6 },
  { longueur: 6, epaisseur: 2, force: 1 },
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
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={clair} />
          <stop offset="0.7" stopColor={vif} />
        </linearGradient>
        <mask id={`${id}m`} maskUnits="userSpaceOnUse" {...cadre} style={{ maskType: "alpha" }}>
          <image href={b.logo.src} width="1000" height={1000 / (b.logo.ratio ?? 1)} />
        </mask>
      </defs>
      <path d={contour} className="logo-halo-lueur" strokeWidth={trait * 12} />
      <path d={contour} className="logo-halo-fond" />
      <rect {...cadre} fill={`url(#${id}t)`} mask={`url(#${id}m)`} />
      <path d={contour} className="logo-halo-ligne" strokeWidth={trait * 0.7} />
      {TRAINEE.map((t) => (
        <path
          key={t.longueur}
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
