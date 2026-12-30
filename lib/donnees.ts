// Lecture des fichiers de data/ (à la construction du site uniquement).
import { readFileSync, readdirSync } from "fs";
import path from "path";
import type { BodyType, Brand, Designer, HomeData, Model, ModelRef } from "./types";

const racine = path.join(process.cwd(), "data");
const lire = <T,>(...morceaux: string[]): T => JSON.parse(readFileSync(path.join(racine, ...morceaux), "utf-8"));
const slugs = (...morceaux: string[]) => readdirSync(path.join(racine, ...morceaux)).sort();

export const marques: Brand[] = slugs("marques").map((m) => lire<Brand>("marques", m, "marque.json"));
export const modeles: Model[] = marques.flatMap((m) =>
  slugs("marques", m.slug, "modeles").filter((f) => f.endsWith(".json")).map((f) => lire<Model>("marques", m.slug, "modeles", f)),
);
export const designers = lire<Designer[]>("designers.json");
export const accueil = lire<HomeData>("accueil.json");

function trouver<T>(v: T | undefined, quoi: string): T {
  if (!v) throw new Error(`Introuvable dans data/ : ${quoi}`);
  return v;
}
export const marque = (slug: string) => trouver(marques.find((m) => m.slug === slug), `marque ${slug}`);
export const modele = (r: ModelRef) =>
  trouver(modeles.find((m) => m.brand === r.brand && m.slug === r.model), `modèle ${r.brand}/${r.model}`);
export const modelesDe = (slug: string) => modeles.filter((m) => m.brand === slug);
export const designersDe = (m: Model) =>
  (m.designers.verified ? m.designers.value : []).map((s) => trouver(designers.find((d) => d.slug === s), `designer ${s}`));

export const TYPES: Record<BodyType, string> = {
  berline: "Berline", coupe: "Coupé", sportive: "Sportive", supercar: "Supercar",
  gt: "GT", cabriolet: "Cabriolet", suv: "SUV", break: "Break",
};
export const PAYS: Record<string, string> = { DE: "Allemagne", FR: "France", GB: "Royaume-Uni", IT: "Italie", JP: "Japon", SE: "Suède", US: "États-Unis" };
