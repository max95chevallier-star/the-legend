// Lecture des fichiers de data/ (à la construction du site uniquement).
import { existsSync, readFileSync, readdirSync } from "fs";
import path from "path";
import type { OngletMarque } from "./liens";
import type { BodyType, Brand, Comparaison, Designer, Fact, History, Model, ModelRef, Video } from "./types";

const racine = path.join(process.cwd(), "data");
// typographie française : espaces insécables devant : ; ? ! » % et dans les nombres
const insecables = (t: string) => t.replace(/ (?=[:;?!»%€])|(?<=«) |(?<=\d) (?=\d{3}(?!\d))/g, "\u00a0");
const lire = <T,>(...morceaux: string[]): T =>
  JSON.parse(readFileSync(path.join(racine, ...morceaux), "utf-8"), (_, v) => (typeof v === "string" ? insecables(v) : v));
const slugs = (...morceaux: string[]) => readdirSync(path.join(racine, ...morceaux)).sort();

export const marques: Brand[] = slugs("marques").map((m) => lire<Brand>("marques", m, "marque.json"));
export const modeles: Model[] = marques.flatMap((m) =>
  slugs("marques", m.slug, "modeles").filter((f) => f.endsWith(".json")).map((f) => lire<Model>("marques", m.slug, "modeles", f)),
);
export const designers = lire<Designer[]>("designers.json");
const videos = lire<Record<string, Video[]>>("videos.json");
/** Comparaison des versions d'un modèle, ou undefined s'il n'en a pas encore. */
export function comparaisonDe(m: Model): Comparaison | undefined {
  const f = path.join("comparaisons", `${m.brand}-${m.slug}.json`);
  return existsSync(path.join(racine, f)) ? lire<Comparaison>(f) : undefined;
}
export const videosDe = (m: Model): Video[] => videos[`${m.brand}/${m.slug}`] ?? [];
export const histoire = lire<History>("histoire.json");

function trouver<T>(v: T | undefined, quoi: string): T {
  if (!v) throw new Error(`Introuvable dans data/ : ${quoi}`);
  return v;
}
export const marque = (slug: string) => trouver(marques.find((m) => m.slug === slug), `marque ${slug}`);
export const modele = (r: ModelRef) =>
  trouver(modeles.find((m) => m.brand === r.brand && m.slug === r.model), `modèle ${r.brand}/${r.model}`);
export const modelesDe = (slug: string) => modeles.filter((m) => m.brand === slug);
export const designersPar = (f: Fact<string[]> | undefined): Designer[] =>
  (f?.verified ? f.value : []).map((s) => trouver(designers.find((d) => d.slug === s), `designer ${s}`));
/** Designers du modèle d'origine. */
export const designersDe = (m: Model) => designersPar(m.designers);
/** Tous ceux qui ont droit à un chapitre : le modèle, puis ses générations. */
export const designersCites = (m: Model) => [...new Set([...designersDe(m), ...m.generations.flatMap((g) => designersPar(g.designers))])];

export const TYPES: Record<BodyType, string> = {
  berline: "Berline", coupe: "Coupé", sportive: "Sportive", supercar: "Supercar",
  gt: "GT", cabriolet: "Cabriolet", suv: "SUV", break: "Break",
};
export const PAYS: Record<string, string> = {
  DE: "Allemagne", FR: "France", GB: "Royaume-Uni", IT: "Italie", JP: "Japon", SE: "Suède", US: "États-Unis",
  AT: "Autriche", FI: "Finlande", SK: "Slovaquie" };

/** Onglets d'une fiche marque : ceux qui n'ont encore rien à montrer sont cachés. */
export function ongletsDe(b: Brand): { cle: OngletMarque; label: string }[] {
  const tous: { cle: OngletMarque; label: string; plein: boolean }[] = [
    { cle: "histoire", label: "Histoire", plein: true },
    { cle: "modeles", label: "Modèles", plein: modelesDe(b.slug).length > 0 },
    { cle: "sport", label: "Sport", plein: b.sportStory.length > 0 },
    { cle: "fabrication", label: "Fabrication", plein: b.factories.length > 0 },
  ];
  return tous.filter((o) => o.plein).map(({ cle, label }) => ({ cle, label }));
}
/** Marques dont un onglet existe, pour ne construire que des pages utiles. */
export const marquesAvec = (cle: OngletMarque) => marques.filter((b) => ongletsDe(b).some((o) => o.cle === cle)).map((b) => ({ marque: b.slug }));
