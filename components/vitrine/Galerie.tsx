// Décor de la vitrine : une galerie blanche en perspective, des arches de néon
// et un sol brillant qui les reflète. Les néons de l'avant ont la couleur de la
// voiture, ceux du fond restent blancs pour laisser lire le logo.
// Dessin pur (aucune image), les animations sont dans globals.css (.vitrine-*).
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

/** neons : la teinte de l'arche la plus proche, puis celle de la dernière arche colorée. */
export default function Galerie({ neons }: { neons: [string, string] }) {
  return (
    <>
      <Decor neons={neons} forme={LARGE} className="max-md:invisible" />
      <Decor neons={neons} forme={ETROITE} className="md:invisible" />
    </>
  );
}

function Decor({ neons: [avant, arriere], forme, className }: { neons: [string, string]; forme: Forme; className: string }) {
  const arche = (k: number, sens = 1) => tracer(forme, k, sens);
  const SOL = sol(forme);
  const teinte = (i: number) =>
    i < COULEURS.length ? `color-mix(in oklab, ${arriere} ${Math.round((i / (COULEURS.length - 1)) * 100)}%, ${avant})` : HALO_BLANC;
  const force = (i: number) => COULEURS[i] ?? BLANCS[i - COULEURS.length];
  const lumiere = (i: number) => BLANCS[i - COULEURS.length] ?? 1;
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={`vitrine-decor absolute inset-0 h-full w-full ${className}`}>
      <defs>
        <linearGradient id={`g-sol-${forme.id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="0.45" stopColor="var(--fond)" />
          <stop offset="1" stopColor="var(--filet)" />
        </linearGradient>
        <radialGradient id={`g-lueur-${forme.id}`}>
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`g-reflet-${forme.id}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={`m-lueur-${forme.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000">
          <ellipse cx={FUITE.x} cy={solFond + 60} rx="760" ry="230" fill={`url(#g-lueur-${forme.id})`} />
        </mask>
        <mask id={`m-reflet-${forme.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000">
          <rect y={solFond} width="1600" height={1000 - solFond} fill={`url(#g-reflet-${forme.id})`} />
        </mask>
        <clipPath id={`c-sol-${forme.id}`}>
          <path d={SOL} />
        </clipPath>
      </defs>

      {/* murs : chaque tronçon est un peu plus clair que le précédent */}
      {PROFONDEURS.map((k, i) => (
        <path key={k} d={`${arche(k)}Z`} style={{ fill: `color-mix(in srgb, var(--mur) ${100 - i * 18}%, white)` }} />
      ))}
      <ellipse cx={FUITE.x} cy={FUITE.y + 20} rx="430" ry="250" fill={`url(#g-lueur-${forme.id})`} opacity="0.85" />

      {/* sol brillant : il prend la lumière des néons et montre leur image */}
      <path d={SOL} fill={`url(#g-sol-${forme.id})`} />
      <g clipPath={`url(#c-sol-${forme.id})`}>
        <rect y={solFond} width="1600" height={1000 - solFond} mask={`url(#m-lueur-${forme.id})`} style={{ fill: arriere, opacity: 0.1 }} />
        <g mask={`url(#m-reflet-${forme.id})`}>
          {PROFONDEURS.map((k, i) => (
            <g key={k} className="vitrine-neon" style={{ animationDelay: `${(PROFONDEURS.length - 1 - i) * 90}ms` }}>
              <path d={arche(k, -1)} style={{ fill: "none", stroke: teinte(i), strokeWidth: 14 + 26 * k, opacity: 0.12 * force(i) }} />
              <path d={arche(k, -1)} style={{ fill: "none", stroke: teinte(i), strokeWidth: 5 + 9 * k, opacity: 0.34 * force(i) }} />
            </g>
          ))}
        </g>
      </g>

      {/* néons, allumés du fond vers l'avant : halo, tube, cœur blanc */}
      {PROFONDEURS.map((k, i) => (
        <g key={k} className="vitrine-neon" style={{ animationDelay: `${(PROFONDEURS.length - 1 - i) * 90}ms` }}>
          <path d={arche(k)} style={{ fill: "none", stroke: "white", strokeWidth: 8 + 12 * k, opacity: lumiere(i) }} />
          <g style={{ stroke: teinte(i), fill: "none" }}>
            <path d={arche(k)} strokeWidth={26 + 34 * k} opacity={0.1 * force(i)} />
            <path d={arche(k)} strokeWidth={14 + 20 * k} opacity={0.2 * force(i)} />
            <path d={arche(k)} strokeWidth={5 + 9 * k} stroke={i < COULEURS.length ? undefined : "white"} opacity={force(i)} />
          </g>
          <path d={arche(k)} style={{ fill: "none", stroke: "white", strokeWidth: 1 + 2.4 * k, opacity: 0.75 * lumiere(i) }} />
        </g>
      ))}
    </svg>
  );
}
