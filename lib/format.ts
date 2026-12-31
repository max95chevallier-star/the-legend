// Mise en forme française des nombres et des périodes.
import type { Fact, Price } from "./types";

const fr = new Intl.NumberFormat("fr-FR");
export const nombre = (n: number) => fr.format(n);

/** Valeur d'une donnée, ou null si elle reste à vérifier. */
export const valeur = <T,>(f: Fact<T> | undefined): T | null => (f?.verified ? f.value : null);

/** « 1964 – 1973 », « depuis 2018 » ; null si l'année de début n'est pas connue. */
export function periode(de: Fact<number>, a?: Fact<number>): string | null {
  const debut = valeur(de);
  if (debut === null) return null;
  if (!a) return `depuis ${debut}`;
  const fin = valeur(a);
  return fin === null ? `${debut} – ?` : fin === debut ? `${debut}` : `${debut} – ${fin}`;
}

/** « 21 900 DM », avec la monnaie de l'époque. */
const MONNAIES: Record<string, string> = { DEM: "DM", EUR: "€", FRF: "F", GBP: "£", ITL: "lires", USD: "$" };
export const prix = (p: Price) => `${nombre(p.amount)}\u00a0${MONNAIES[p.currency] ?? p.currency}`;

/** « le Macan », mais « la 911 » : Porsche dit ses tout-terrains, le Boxster et le Cayman au masculin. */
export function article(nom: string): "le" | "la" {
  return /^(Macan|Cayenne|Boxster|Cayman)\b/.test(nom) ? "le" : "la";
}
