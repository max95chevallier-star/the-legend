// Le seul endroit qui construit les adresses du site.
import type { BodyType } from "./types";

export type OngletMarque = "histoire" | "modeles" | "sport" | "fabrication" | "designers";

export const liens = {
  accueil: "/",
  marques: "/marques",
  marque: (marque: string, onglet: OngletMarque = "histoire") =>
    onglet === "histoire" ? `/marques/${marque}` : `/marques/${marque}/${onglet}`,
  modele: (marque: string, modele: string) => `/marques/${marque}/modeles/${modele}`,
  type: (type: BodyType) => `/types/${type}`,
  designer: (designer: string) => `/designers/${designer}`,
  aPropos: "/a-propos",
  demo: "/demo",
};
