// ---------- Briques communes ----------
/** Une donnée : soit prouvée par une source, soit vide et à vérifier. */
export type Fact<T> =
  | { value: T; verified: true; source: string; note?: string } // source = id d'une Source
  | { value: null; verified: false; note?: string };

export type Source = {
  id: string; title: string; publisher?: string; url?: string; accessed?: string;
};
/** Position dans une photo, en % de sa largeur et de sa hauteur. */
export type Point = [x: number, y: number];
export type Image = {
  src: string; width: number; height: number; alt: string;
  kind: "photo" | "detouree" | "blueprint";
  author: string; license: string; licenseUrl?: string; pageUrl: string;
  edits?: string; // ex. « détourée » : à signaler pour les licences CC BY et BY-SA
  neons?: [string, string]; // vitrine : teinte claire puis intense de la carrosserie
  wheels?: Point[]; // où les pneus touchent le sol : avant et arrière du côté visible, puis avant de l'autre côté (photo de trois quarts)
};
export type Logo = {
  src: string; pageUrl: string; author?: string; license: string;
  ratio?: number; // largeur / hauteur du fichier
  box?: [x: number, y: number, w: number, h: number]; // partie dessinée, pour un fichier large de 1000
  whole?: boolean; // vitrine : montré en entier au-dessus de la voiture (illisible à moitié caché)
};
export type Chapter = {
  id: string; title: string; from?: Fact<number>; to?: Fact<number>;
  paragraphs: string[]; image?: Image; sources: string[];
  links?: { label: string; href: string }[]; // ex. vers archive-sport-auto
};
export type Continent =
  | "europe" | "amerique-du-nord" | "asie" | "oceanie" | "amerique-du-sud";
export type BodyType =
  | "berline" | "coupe" | "sportive" | "supercar" | "gt" | "cabriolet" | "suv" | "break";

// ---------- Marque ----------
export type Brand = {
  slug: string; name: string;
  completeness: "complete" | "squelette";
  status: "active" | "disparue";
  country: string; // code ISO, ex. "DE" : donne le nom et le drapeau
  city: string; continent: Continent; coords: { lat: number; lng: number };
  founded: Fact<number>; defunct?: Fact<number>;
  founders: Fact<string[]>; motto?: Fact<string>;
  accentColor: string; livery: string[]; // bandes du mode affiche
  glow: [main: string, light: string, deep: string]; // couleurs du fond animé de la fiche marque
  logo?: Logo; // ajouté avec la carte (étape 5)
  lines?: { id: string; name: string; text: string; models: string[] }[]; // familles de la page Modèles, dans l'ordre d'affichage
  history: Chapter[]; sportStory: Chapter[];
  factories: Factory[];
  sources: Source[];
};
export type Factory = {
  id: string; name: string; city: string; country: string;
  coords: { lat: number; lng: number };
  from: Fact<number>; to?: Fact<number>; // pas de « to » = toujours en activité
  models: string[]; note?: string;
};

// ---------- Modèle ----------
export type Model = {
  slug: string; brand: string; name: string; tagline?: string; summary: string;
  types: BodyType[]; status: "production" | "historique";
  yearStart: Fact<number>; yearEnd?: Fact<number>;
  designers: Fact<string[]>; coachbuilder?: Fact<string>;
  story: Chapter[];
  generations: Generation[]; engines: Engine[]; specialEditions: Edition[];
  production?: Fact<number>; launchPrice?: Fact<Price>;
  posterEngine?: string; // motorisation affichée sur l'affiche
  images: Image[]; sources: Source[];
};
export type Price = { amount: number; currency: string; year: number };
export type Generation = {
  slug: string; name: string; from: Fact<number>; to?: Fact<number>;
  designers?: Fact<string[]>; summary: string;
  phases: { name: string; year: Fact<number>; changes: string[] }[];
  image?: Image;
};
export type Engine = {
  id: string; name: string; code?: Fact<string>;
  generation?: string;
  family?: string; // famille de versions, ex. « Turbo » : regroupe et filtre la liste
  also?: string[]; // déclinaisons au même moteur, ex. « Carrera 4 », « Cabriolet »
  layout: Fact<string>; energy: "essence" | "diesel" | "hybride" | "electrique";
  displacementCc?: Fact<number>;
  powerCh: Fact<number>; powerStandard?: "DIN" | "SAE brut" | "SAE net" | "CEE";
  torqueNm: Fact<number>; gearbox: Fact<string>;
  zeroToHundredS: Fact<number>; topSpeedKmh: Fact<number>; weightKg: Fact<number>;
  from: Fact<number>; to?: Fact<number>;
};
export type Edition = {
  slug: string; name: string;
  kind: "serie-limitee" | "version-sportive" | "course" | "one-off";
  generation?: string; engine?: string; year: Fact<number>;
  units?: Fact<number>; summary: string; image?: Image;
};

// ---------- Vidéos ----------
/** Essai ou reportage en français sur YouTube (data/videos.json, par « marque/modèle »). */
export type Video = {
  youtube: string; title: string; channel: string; duration?: string; // « 14:37 »
  about?: string; // version ou génération montrée, ex. « 964 »
};

// ---------- Designer ----------
export type Designer = {
  slug: string; name: string; kind: "personne" | "studio"; nationality: Fact<string>;
  born?: Fact<number>; died?: Fact<number>; studios: string[]; bio: string;
  sources: Source[];
};
export type ModelRef = { brand: string; model: string };
/** Grande frise de l'accueil (data/histoire.json). */
export type History = { title: string; intro: string; chapters: Chapter[]; sources: Source[] };

// ---------- Comparaison des versions ----------
/** Organe dessiné dans la vue transparente (scripts/schemas/scene.js). */
export type Organe = "moteur" | "turbos" | "hybride" | "boite" | "integrale" | "aileron" | "moteurAvant" | "moteurArriere" | "batterie" | "suspension" | "directionArriere" | "freins" | "jantes" | "sieges";
export type VersionComparee = {
  sources: string[]; // ids des sources du modèle
  valeurs: Record<string, string | null>; // clés de LIGNES (components/modele/Comparateur.tsx) ; null = pas de source fiable
  reperes: Partial<Record<Organe, string>>; // ce qui change face à la version de base, une phrase par organe
  image?: Image; noteImage?: string;
  schema: { rouge: string[]; [reglage: string]: unknown }; // réglages du dessin
  points: Record<string, Point>; // place des organes sur le dessin, écrite par dessiner.mjs
};
/** Les versions d'une génération face à sa version de base (data/comparaisons/<marque>-<modele>.json). */
export type Comparaison = {
  generations: {
    slug: string; base: string;
    nom?: string; // quand une génération a deux bases (avant et après un restylage)
    forme?: string; // silhouette du dessin (scripts/schemas/formes.mjs), sinon celle du modèle
    couleurs?: { sources: string[]; note?: string; liste: { nom: string; teinte: string }[] };
    interieurs?: { nom: string; teintes: string[] }[];
    versions: Record<string, VersionComparee>;
  }[];
};
