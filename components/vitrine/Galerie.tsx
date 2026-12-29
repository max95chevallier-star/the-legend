// Décor de la vitrine : une galerie blanche en perspective, des arches de
// lumière, un sol brillant traversé par la livrée de la marque, un podium.
// Dessin pur (aucune image), les animations sont dans globals.css (.vitrine-*).
const FUITE = { x: 800, y: 420 };
const PROFONDEURS = [1.22, 0.92, 0.7, 0.54, 0.42, 0.33, 0.265];

// une arche : montants droits, plafond arrondi, ouverte au sol
function arche(k: number) {
  const l = 760 * k;
  const haut = FUITE.y - 440 * k;
  const bas = FUITE.y + 250 * k;
  const r = 230 * k;
  const g = FUITE.x - l;
  const d = FUITE.x + l;
  return `M${g} ${bas}V${haut + r}Q${g} ${haut} ${g + r} ${haut}H${d - r}Q${d} ${haut} ${d} ${haut + r}V${bas}`;
}

export default function Galerie({ bandes }: { bandes: string[] }) {
  const fond = PROFONDEURS[PROFONDEURS.length - 1];
  const solFond = FUITE.y + 250 * fond;
  const largeurFond = 760 * fond;
  // la livrée : étroite au fond de la galerie, large au premier plan, arrêtée au podium
  const bande = (i: number) => {
    const n = bandes.length;
    const x = (demi: number, j: number) => FUITE.x - demi + (2 * demi * j) / n;
    return `M${x(34, i)} ${solFond}L${x(34, i + 1)} ${solFond}L${x(330, i + 1)} 1000L${x(330, i)} 1000Z`;
  };
  return (
    <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className="vitrine-decor absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id="g-sol" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="var(--fond)" />
          <stop offset="1" stopColor="var(--filet)" />
        </linearGradient>
        <radialGradient id="g-lueur">
          <stop offset="0" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="g-livree" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="white" stopOpacity="0.15" />
          <stop offset="0.5" stopColor="white" />
        </linearGradient>
        <mask id="m-livree">
          <rect y={solFond} width="1600" height={826 - solFond} fill="url(#g-livree)" />
        </mask>
      </defs>

      {/* murs : chaque tronçon est un peu plus clair que le précédent */}
      {PROFONDEURS.map((k, i) => (
        <path key={k} d={`${arche(k)}Z`} style={{ fill: `color-mix(in srgb, var(--mur) ${100 - i * 15}%, white)` }} />
      ))}
      <path d={`M0 1000V${FUITE.y + 250 * 1.05}L${FUITE.x - largeurFond} ${solFond}H${FUITE.x + largeurFond}L1600 ${FUITE.y + 250 * 1.05}V1000Z`} fill="url(#g-sol)" />

      {/* reflets des arches sur le sol */}
      <g className="vitrine-reflets">
        {PROFONDEURS.slice(1).map((k) => (
          <path key={k} d={`M${FUITE.x - 760 * k} ${FUITE.y + 250 * k}H${FUITE.x + 760 * k}`} style={{ stroke: "white", strokeWidth: 9 * k, opacity: 0.9 }} />
        ))}
      </g>
      <g mask="url(#m-livree)">
        {bandes.map((c, i) => (
          <path key={i} d={bande(i)} fill={c} />
        ))}
      </g>

      {/* néons, allumés du fond vers l'avant */}
      {PROFONDEURS.map((k, i) => (
        <g key={k} className="vitrine-neon" style={{ animationDelay: `${(PROFONDEURS.length - 1 - i) * 90}ms` }}>
          <path d={arche(k)} style={{ fill: "none", stroke: "var(--ombre)", strokeWidth: 26 * k, opacity: 0.35 }} />
          <path d={arche(k)} style={{ fill: "none", stroke: "white", strokeWidth: 13 * k }} />
        </g>
      ))}
      <ellipse cx={FUITE.x} cy={FUITE.y + 20} rx="430" ry="250" fill="url(#g-lueur)" opacity="0.85" />

      {/* podium */}
      <g className="vitrine-podium">
        <ellipse cx="800" cy="826" rx="690" ry="68" style={{ fill: "var(--ombre)", opacity: 0.55 }} />
        <ellipse cx="800" cy="812" rx="680" ry="64" style={{ fill: "var(--fond)" }} />
        <ellipse cx="800" cy="812" rx="680" ry="64" className="vitrine-anneau" pathLength="1" style={{ fill: "none", stroke: "var(--accent)", strokeWidth: 3 }} />
        <ellipse cx="800" cy="812" rx="630" ry="55" style={{ fill: "none", stroke: "var(--filet)", strokeWidth: 1.5 }} />
      </g>
    </svg>
  );
}
