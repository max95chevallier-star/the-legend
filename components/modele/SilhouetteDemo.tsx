// Silhouettes dessinées pour la page de démo : des voitures imaginaires, qui
// tiennent la place des photos libres de droits. À ne pas utiliser sur une vraie fiche.
const CARROSSERIES = {
  coupe: {
    caisse: "M70 206C60 176 70 152 100 140C170 126 226 100 300 76C368 52 440 42 504 45C572 49 624 78 684 119C764 123 866 138 914 164C938 178 942 202 935 226L930 236L847 238A72 72 0 0 0 703 238L297 238A72 72 0 0 0 153 238L84 234C74 228 72 216 70 206Z",
    vitres: "M306 106C364 78 432 64 502 66C556 69 600 90 642 121L342 126C322 124 310 118 306 106Z",
    montant: "M458 68L446 124",
    portes: "M446 124C438 160 440 200 452 236M446 124L650 121C664 150 662 196 640 236",
  },
  spider: {
    caisse: "M70 206C60 176 72 154 104 144C190 122 296 114 384 124C420 138 520 140 588 126C690 118 850 134 914 164C938 178 942 202 935 226L930 236L847 238A72 72 0 0 0 703 238L297 238A72 72 0 0 0 153 238L84 234C74 228 72 216 70 206Z",
    vitres: "M600 126L546 72L554 70L640 122Z",
    montant: "M384 124C388 104 404 96 424 98L436 134",
    portes: "M440 136C432 168 436 204 448 236M588 126C612 156 610 200 592 236",
  },
  berline: {
    caisse: "M66 204C60 172 66 146 92 136L206 126C254 92 300 62 356 54C430 44 520 44 572 54C624 68 664 96 704 126C790 130 872 142 914 164C938 178 942 202 935 226L930 236L847 238A72 72 0 0 0 703 238L297 238A72 72 0 0 0 153 238L82 234C72 228 68 214 66 204Z",
    vitres: "M250 126C288 94 322 76 364 70C434 62 514 62 562 70C602 80 632 100 662 126Z",
    montant: "M452 65L456 126",
    portes: "M456 126L460 236M264 126C286 170 300 200 310 236M660 126C668 160 664 200 650 236",
  },
};

export default function SilhouetteDemo({
  forme = "coupe",
  trait = false,
  couleur = "var(--contour)",
}: {
  forme?: keyof typeof CARROSSERIES;
  trait?: boolean; // dessin au trait « blueprint »
  couleur?: string;
}) {
  const c = CARROSSERIES[forme];
  const ligne = { fill: "none", stroke: "var(--texte)", strokeWidth: 1.5 };
  return (
    <svg viewBox="0 0 1000 300" className="block h-auto w-full" role="img" aria-label={`Silhouette d’exemple (${forme})`}>
      {!trait && <ellipse cx="500" cy="272" rx="440" ry="12" style={{ fill: "var(--texte)", opacity: 0.18, filter: "blur(9px)" }} />}
      {/* fond sombre des passages de roue */}
      {!trait && <path d="M154 236A71 71 0 0 1 296 236ZM704 236A71 71 0 0 1 846 236Z" style={{ fill: "var(--texte)", opacity: 0.7 }} />}
      <path d={c.caisse} style={trait ? ligne : { fill: couleur }} />
      {!trait && <path d="M70 206C200 190 760 184 938 200L935 226L930 236L84 234C74 228 72 216 70 206Z" style={{ fill: "var(--texte)", opacity: 0.12 }} />}
      <path d={c.vitres} style={trait ? ligne : { fill: "var(--texte)", opacity: 0.82 }} />
      <path d={`${c.montant}${c.portes}`} style={{ ...ligne, opacity: trait ? 1 : 0.35 }} />
      {[225, 775].map((x) => (
        <g key={x}>
          <circle cx={x} cy="214" r="58" style={trait ? ligne : { fill: "var(--texte)" }} />
          <circle cx={x} cy="214" r="38" style={trait ? ligne : { fill: "var(--filet)" }} />
          {[0, 72, 144, 216, 288].map((a) => (
            <path key={a} d={`M${x} 206V178`} transform={`rotate(${a} ${x} 214)`} style={{ fill: "none", stroke: "var(--texte)", strokeWidth: trait ? 1.5 : 7 }} />
          ))}
          <circle cx={x} cy="214" r="8" style={trait ? ligne : { fill: "var(--texte)" }} />
        </g>
      ))}
      {trait && <path d="M40 272H960M225 282V292M775 282V292M225 287H775" style={{ ...ligne, opacity: 0.5 }} />}
    </svg>
  );
}
