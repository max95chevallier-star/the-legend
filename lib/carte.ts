// Place une ville sur la carte du monde (à la construction du site).
import { CARTE } from "./carteMonde";
import type { Continent } from "./types";

/** Projection « Natural Earth » : la même que celle du fond de carte (scripts/carte.mjs). */
export function projeter(lng: number, lat: number): { x: number; y: number } {
  const [l, p] = [(lng * Math.PI) / 180, (lat * Math.PI) / 180];
  const p2 = p * p;
  const p4 = p2 * p2;
  const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
  const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
  const deux = (n: number) => Math.round(n * 100) / 100;
  return { x: deux(CARTE.centre[0] + CARTE.echelle * x), y: deux(CARTE.centre[1] - CARTE.echelle * y) };
}

export type Boite = [x0: number, y0: number, x1: number, y1: number];
export type Vue = Continent | "tous";

// Cadre montré pour chaque continent : ouest, sud, est, nord.
const CADRES: Record<Vue, [number, number, number, number]> = {
  tous: [-128, -50, 155, 66],
  europe: [-7, 43.2, 16, 58],
  "amerique-du-nord": [-126, 22, -66, 52],
  asie: [98, 18, 150, 46],
  oceanie: [112, -46, 178, -8],
  "amerique-du-sud": [-82, -54, -34, 12],
};
export const cadres = Object.fromEntries(
  Object.entries(CADRES).map(([cle, [o, s, e, n]]) => {
    const coins = [[o, s], [e, s], [o, n], [e, n], [o, 0], [e, 0]]
      .filter(([, lat]) => lat >= s && lat <= n)
      .map(([lng, lat]) => projeter(lng, lat));
    const [xs, ys] = [coins.map((c) => c.x), coins.map((c) => c.y)];
    return [cle, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]];
  }),
) as Record<Vue, Boite>;
