import { projeter } from "../../lib/carte";
import type { Factory } from "../../lib/types";
import { zoomer } from "../carte/grappes";

const [L, H] = [900, 620];

// Mini-carte des sites de production, numérotés comme dans la liste.
// Dessinée à la construction du site : aucun script à charger.
export default function CarteUsines({ usines }: { usines: Factory[] }) {
  const points = usines.map((u) => ({ ...projeter(u.coords.lng, u.coords.lat), actif: !u.to }));
  const [xs, ys] = [points.map((p) => p.x), points.map((p) => p.y)];
  // au moins 50 × 35 unités : un site seul ne zoome pas à l'infini
  const cadre = (v: number[], mini: number) => {
    const [a, b] = [Math.min(...v), Math.max(...v)];
    const marge = Math.max(6, (mini - (b - a)) / 2);
    return [a - marge, b + marge];
  };
  const [x0, x1] = cadre(xs, 50);
  const [y0, y1] = cadre(ys, 35);
  const z = zoomer([x0, y0, x1, y1], L, H);
  return (
    <svg viewBox={`0 0 ${L} ${H}`} role="img" aria-label={`Carte des sites de production : ${usines.map((u, i) => `${i + 1}, ${u.city}`).join(" ; ")}`} className="block h-auto w-full border border-filet">
      <g style={{ transform: `translate(${z.x}px, ${z.y}px) scale(${z.k / 10})` }}>
        <use href="/carte/monde.svg#terres" className="fill-surface stroke-[var(--ombre)]" strokeWidth={0.8} />
        <use href="/carte/monde.svg#frontieres" className="stroke-[var(--ombre)]" strokeWidth={0.8} />
      </g>
      {points.map((p, i) => (
        <g key={i} transform={`translate(${z.x + z.k * p.x} ${z.y + z.k * p.y})`}>
          <circle r={22} className={p.actif ? "fill-texte" : "fill-fond stroke-texte"} strokeWidth={2} />
          <text textAnchor="middle" dy="0.36em" fontSize={22} fontWeight={700} className={p.actif ? "fill-fond" : "fill-texte"}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>
  );
}
