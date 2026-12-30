// Calculs de la carte : zoom, regroupement des logos trop proches, éventail.
import type { Boite } from "../../lib/carte";

export type Point = { x: number; y: number };
export type Zoom = { k: number; x: number; y: number };
export type Grappe = { cle: string; membres: string[]; x: number; y: number };

export function zoomer([x0, y0, x1, y1]: Boite, w: number, h: number): Zoom {
  const k = Math.min(w / (x1 - x0), h / (y1 - y0)) * 0.94;
  return { k, x: w / 2 - (k * (x0 + x1)) / 2, y: h / 2 - (k * (y0 + y1)) / 2 };
}

/** Réunit les points dont les étiquettes (l × h) se toucheraient. */
export function grouper(points: (Point & { slug: string })[], l: number, h: number): Grappe[] {
  let g = points.map((p) => ({ membres: [p], x: p.x, y: p.y }));
  for (let fusion = true; fusion; ) {
    fusion = false;
    boucle: for (let i = 0; i < g.length; i++) {
      for (let j = i + 1; j < g.length; j++) {
        if (Math.abs(g[i].x - g[j].x) >= l || Math.abs(g[i].y - g[j].y) >= h) continue;
        const membres = [...g[i].membres, ...g[j].membres];
        const moyenne = (axe: "x" | "y") => membres.reduce((s, p) => s + p[axe], 0) / membres.length;
        g = [...g.filter((_, n) => n !== i && n !== j), { membres, x: moyenne("x"), y: moyenne("y") }];
        fusion = true;
        break boucle;
      }
    }
  }
  return g.map((c) => {
    const membres = c.membres.map((m) => m.slug).sort();
    return { cle: membres.join("+"), membres, x: c.x, y: c.y };
  });
}

/** Éventail : les logos en cercle autour de la grappe, sans sortir du cadre. */
export function eventail(c: Grappe, l: number, h: number, w: number, haut: number) {
  const n = c.membres.length;
  const diagonale = Math.hypot(l, h);
  const r = Math.max(l * 1.12, (diagonale * 1.02) / (2 * Math.sin(Math.PI / Math.max(n, 2))));
  const borner = (v: number, marge: number, max: number) => (max < 2 * marge ? max / 2 : Math.min(max - marge, Math.max(marge, v)));
  const centre = { x: borner(c.x, r + l / 2 + 6, w), y: borner(c.y, r + h / 2 + 6, haut) };
  const places = c.membres.map((slug, i) => {
    const a = (i / n) * 2 * Math.PI - Math.PI / 2;
    return { slug, x: centre.x + r * Math.cos(a), y: centre.y + r * Math.sin(a) };
  });
  return { centre, places };
}

/** Grand écran : chaque logo s'écarte de ses voisins, au plus près de sa ville. */
export function ecarter(points: (Point & { slug: string })[], l: number, h: number, w: number, haut: number) {
  // deux marques de la même ville partent de deux endroits à peine différents
  const p = points.map((v, i) => ({ ...v, vx: v.x, vy: v.y, x: v.x + Math.cos(i * 2.4) * 3, y: v.y - h * 0.9 + Math.sin(i * 2.4) * 3 }));
  for (let tour = 0; tour < 400; tour++) {
    for (const a of p) {
      a.x += (a.vx - a.x) * 0.02;
      a.y += (a.vy - h * 0.9 - a.y) * 0.02;
    }
    for (let i = 0; i < p.length; i++) {
      for (let j = i + 1; j < p.length; j++) {
        const [a, b] = [p[i], p[j]];
        const [dx, dy] = [b.x - a.x, b.y - a.y];
        const [mx, my] = [l - Math.abs(dx), h - Math.abs(dy)];
        if (mx <= 0 || my <= 0) continue;
        if (mx < my * 1.4) {
          const s = (Math.sign(dx) || 1) * mx * 0.5;
          a.x -= s;
          b.x += s;
        } else {
          const s = (Math.sign(dy) || 1) * my * 0.5;
          a.y -= s;
          b.y += s;
        }
      }
    }
    // les villes restent visibles : aucun logo ne se pose dessus
    for (const a of p) {
      for (const v of p) {
        const [dx, dy] = [a.x - v.vx, a.y - v.vy];
        const [mx, my] = [l / 2 + 2 - Math.abs(dx), h / 2 + 2 - Math.abs(dy)];
        if (mx <= 0 || my <= 0) continue;
        if (mx < my) a.x += (Math.sign(dx) || 1) * mx * 0.3;
        else a.y += (Math.sign(dy) || -1) * my * 0.3;
      }
    }
    for (const a of p) {
      a.x = Math.min(w - l / 2 - 4, Math.max(l / 2 + 4, a.x));
      a.y = Math.min(haut - h / 2 - 4, Math.max(h / 2 + 4, a.y));
    }
  }
  return p.map(({ slug, x, y, vx, vy }) => ({ slug, x, y, vx, vy }));
}
