// Décor de la vitrine : une galerie blanche en perspective, des arches de néon
// à la couleur de la voiture et un sol brillant qui les reflète.
// Dessin pur (aucune image), les animations sont dans globals.css (.vitrine-*).
const FUITE = { x: 800, y: 420 };
const PROFONDEURS = [1.22, 0.92, 0.7, 0.54, 0.42, 0.33, 0.265];
// la grande arche est presque transparente, celle du fond brille à plein
const INTENSITES = [0.14, 0.28, 0.45, 0.62, 0.78, 0.9, 1];

// une arche : montants droits, plafond arrondi, ouverte au sol
// sens = -1 : son image dans le sol
function arche(k: number, sens = 1) {
  const bas = FUITE.y + 250 * k;
  const haut = bas - sens * 690 * k;
  const r = 230 * k;
  const g = FUITE.x - 760 * k;
  const d = FUITE.x + 760 * k;
  return `M${g} ${bas}V${haut + sens * r}Q${g} ${haut} ${g + r} ${haut}H${d - r}Q${d} ${haut} ${d} ${haut + sens * r}V${bas}`;
}

const fond = PROFONDEURS[PROFONDEURS.length - 1];
const solFond = FUITE.y + 250 * fond;
const SOL = `M0 1000V${FUITE.y + 250 * 1.05}L${FUITE.x - 760 * fond} ${solFond}H${FUITE.x + 760 * fond}L1600 ${FUITE.y + 250 * 1.05}V1000Z`;

/** neons : la teinte des premières arches, puis celle du fond. */
export default function Galerie({ neons: [avant, arriere] }: { neons: [string, string] }) {
  const teinte = (i: number) => `color-mix(in oklab, ${arriere} ${Math.round((i / (PROFONDEURS.length - 1)) * 100)}%, ${avant})`;
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="vitrine-decor absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="g-sol" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="0.45" stopColor="var(--fond)" />
          <stop offset="1" stopColor="var(--filet)" />
        </linearGradient>
        <radialGradient id="g-lueur">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-reflet" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="m-lueur" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000">
          <ellipse cx={FUITE.x} cy={solFond + 60} rx="760" ry="230" fill="url(#g-lueur)" />
        </mask>
        <mask id="m-reflet" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="1000">
          <rect y={solFond} width="1600" height={1000 - solFond} fill="url(#g-reflet)" />
        </mask>
        <clipPath id="c-sol">
          <path d={SOL} />
        </clipPath>
      </defs>

      {/* murs : chaque tronçon est un peu plus clair que le précédent */}
      {PROFONDEURS.map((k, i) => (
        <path key={k} d={`${arche(k)}Z`} style={{ fill: `color-mix(in srgb, var(--mur) ${100 - i * 15}%, white)` }} />
      ))}
      <ellipse cx={FUITE.x} cy={FUITE.y + 20} rx="430" ry="250" fill="url(#g-lueur)" opacity="0.85" />

      {/* sol brillant : il prend la lumière des néons et montre leur image */}
      <path d={SOL} fill="url(#g-sol)" />
      <g clipPath="url(#c-sol)">
        <rect y={solFond} width="1600" height={1000 - solFond} mask="url(#m-lueur)" style={{ fill: arriere, opacity: 0.16 }} />
        <g mask="url(#m-reflet)">
          {PROFONDEURS.map((k, i) => (
            <g key={k} className="vitrine-neon" style={{ animationDelay: `${(PROFONDEURS.length - 1 - i) * 90}ms` }}>
              <path d={arche(k, -1)} style={{ fill: "none", stroke: teinte(i), strokeWidth: 14 + 26 * k, opacity: 0.12 * INTENSITES[i] }} />
              <path d={arche(k, -1)} style={{ fill: "none", stroke: teinte(i), strokeWidth: 5 + 9 * k, opacity: 0.34 * INTENSITES[i] }} />
            </g>
          ))}
        </g>
      </g>

      {/* néons, allumés du fond vers l'avant : halo, tube, cœur blanc */}
      {PROFONDEURS.map((k, i) => (
        <g key={k} className="vitrine-neon" style={{ animationDelay: `${(PROFONDEURS.length - 1 - i) * 90}ms` }}>
          <path d={arche(k)} style={{ fill: "none", stroke: "white", strokeWidth: 8 + 12 * k }} />
          <g style={{ stroke: teinte(i), fill: "none" }}>
            <path d={arche(k)} strokeWidth={26 + 34 * k} opacity={0.1 * INTENSITES[i]} />
            <path d={arche(k)} strokeWidth={14 + 20 * k} opacity={0.2 * INTENSITES[i]} />
            <path d={arche(k)} strokeWidth={5 + 9 * k} opacity={INTENSITES[i]} />
          </g>
          <path d={arche(k)} style={{ fill: "none", stroke: "white", strokeWidth: 1 + 2.4 * k, opacity: 0.75 }} />
        </g>
      ))}
    </svg>
  );
}
