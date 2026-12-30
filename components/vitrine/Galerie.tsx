import type { CSSProperties } from "react";

// Décor de la vitrine : une galerie blanche en perspective, des arches de néon
// et un sol brillant qui les reflète. Les néons de l'avant ont la couleur de la
// voiture, ceux du fond restent blancs pour laisser lire le logo.
// Dessin pur (aucune image), les animations sont dans globals.css (.vitrine-*).
//
// Le dessin est calculé une seule fois, en texte, et partagé par toutes les
// vitrines : seules les deux teintes changent (--avant et --arriere). React n'a
// ainsi rien à reprendre dans le navigateur, ce qui allège beaucoup l'accueil.
const FUITE = { x: 800, y: 420 };
const PROFONDEURS = [1.22, 0.92, 0.68, 0.48, 0.36, 0.275];
// force de la couleur, de l'avant vers le fond ; au-delà, l'arche est blanche.
// La première déborde de l'écran : on en voit deux.
const COULEURS = [0.3, 0.5, 1];
// force des arches blanches qui suivent : elles se fondent peu à peu dans le mur
const BLANCS = [0.5, 0.22, 0.07];
const HALO_BLANC = "#b4b8ba";

// deux proportions : sur téléphone, un couloir étroit pour que les montants
// restent à l'écran et que les plafonds colorés passent entre le menu et les textes
type Forme = { id: string; demi: number; hauteur: number; rayon: number };
const LARGE: Forme = { id: "l", demi: 760, hauteur: 690, rayon: 230 };
const ETROITE: Forme = { id: "e", demi: 270, hauteur: 735, rayon: 110 };

// une arche : montants droits, plafond arrondi, ouverte au sol
// sens = -1 : son image dans le sol
function tracer({ demi, hauteur, rayon }: Forme, k: number, sens: number) {
  const bas = FUITE.y + 250 * k;
  const haut = bas - sens * hauteur * k;
  const r = rayon * k;
  const g = FUITE.x - demi * k;
  const d = FUITE.x + demi * k;
  return `M${g} ${bas}V${haut + sens * r}Q${g} ${haut} ${g + r} ${haut}H${d - r}Q${d} ${haut} ${d} ${haut + sens * r}V${bas}`;
}

const fond = PROFONDEURS[PROFONDEURS.length - 1];
const solFond = FUITE.y + 250 * fond;
const solAvant = FUITE.y + 250 * 1.05;
const sol = ({ demi }: Forme) =>
  `M0 1000V${solAvant}H${FUITE.x - demi * 1.05}L${FUITE.x - demi * fond} ${solFond}H${FUITE.x + demi * fond}L${FUITE.x + demi * 1.05} ${solAvant}H1600V1000Z`;

const teinte = (i: number) =>
  i < COULEURS.length ? `color-mix(in oklab, var(--arriere) ${Math.round((i / (COULEURS.length - 1)) * 100)}%, var(--avant))` : HALO_BLANC;
const force = (i: number) => COULEURS[i] ?? BLANCS[i - COULEURS.length];
const lumiere = (i: number) => BLANCS[i - COULEURS.length] ?? 1;
const n = (v: number) => +v.toFixed(3);

function dessiner(forme: Forme) {
  const { id } = forme;
  const SOL = sol(forme);
  const trait = (k: number, sens: number, couleur: string, largeur: number, opacite: number) =>
    `<path d="${tracer(forme, k, sens)}" style="fill:none;stroke:${couleur}" stroke-width="${n(largeur)}" opacity="${n(opacite)}"/>`;
  const neon = (i: number, traits: string) => `<g class="vitrine-neon" style="animation-delay:${(PROFONDEURS.length - 1 - i) * 90}ms">${traits}</g>`;
  const fonte = (nom: string, couleurs: string) => `<linearGradient id="g-${nom}-${id}" x1="0" x2="0" y1="0" y2="1">${couleurs}</linearGradient>`;
  const VERS_RIEN = '<stop offset="0" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/>';
  const cadre = 'maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000"';
  const zoneSol = `y="${solFond}" width="1600" height="${1000 - solFond}"`;

  const murs = PROFONDEURS.map((k, i) => `<path d="${tracer(forme, k, 1)}Z" style="fill:color-mix(in srgb, var(--mur) ${100 - i * 18}%, white)"/>`).join("");
  const reflets = PROFONDEURS.map((k, i) => neon(i, trait(k, -1, teinte(i), 14 + 26 * k, 0.12 * force(i)) + trait(k, -1, teinte(i), 5 + 9 * k, 0.34 * force(i)))).join("");
  // néons, allumés du fond vers l'avant : halo, tube, cœur blanc
  const neons = PROFONDEURS.map((k, i) =>
    neon(
      i,
      trait(k, 1, "white", 8 + 12 * k, lumiere(i)) +
        trait(k, 1, teinte(i), 26 + 34 * k, 0.1 * force(i)) +
        trait(k, 1, teinte(i), 14 + 20 * k, 0.2 * force(i)) +
        trait(k, 1, i < COULEURS.length ? teinte(i) : "white", 5 + 9 * k, force(i)) +
        trait(k, 1, "white", 1 + 2.4 * k, 0.75 * lumiere(i)),
    ),
  ).join("");

  return {
    __html:
      `<defs>${fonte("sol", '<stop offset="0" stop-color="white"/><stop offset="0.45" stop-color="var(--fond)"/><stop offset="1" stop-color="var(--filet)"/>')}` +
      `<radialGradient id="g-lueur-${id}">${VERS_RIEN}</radialGradient>${fonte("reflet", VERS_RIEN)}` +
      `<mask id="m-lueur-${id}" ${cadre}><ellipse cx="${FUITE.x}" cy="${solFond + 60}" rx="760" ry="230" fill="url(#g-lueur-${id})"/></mask>` +
      `<mask id="m-reflet-${id}" ${cadre}><rect ${zoneSol} fill="url(#g-reflet-${id})"/></mask>` +
      `<clipPath id="c-sol-${id}"><path d="${SOL}"/></clipPath></defs>` +
      // murs : chaque tronçon est un peu plus clair que le précédent
      `${murs}<ellipse cx="${FUITE.x}" cy="${FUITE.y + 20}" rx="430" ry="250" fill="url(#g-lueur-${id})" opacity="0.85"/>` +
      // sol brillant : il prend la lumière des néons et montre leur image
      `<path d="${SOL}" fill="url(#g-sol-${id})"/>` +
      `<g clip-path="url(#c-sol-${id})"><rect ${zoneSol} mask="url(#m-lueur-${id})" style="fill:var(--arriere)" opacity="0.1"/><g mask="url(#m-reflet-${id})">${reflets}</g></g>` +
      neons,
  };
}

const DESSINS = [
  { dessin: dessiner(LARGE), visible: "max-md:invisible" },
  { dessin: dessiner(ETROITE), visible: "md:invisible" },
];

/** neons : la teinte de l'arche la plus proche, puis celle de la dernière arche colorée. */
export default function Galerie({ neons: [avant, arriere] }: { neons: [string, string] }) {
  return DESSINS.map(({ dessin, visible }) => (
    <svg
      key={visible}
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={`vitrine-decor absolute inset-0 h-full w-full ${visible}`}
      style={{ "--avant": avant, "--arriere": arriere } as CSSProperties}
      dangerouslySetInnerHTML={dessin}
    />
  ));
}
