import type { CSSProperties } from "react";
import type { Brand } from "../../lib/types";
import LogoHalo from "./LogoHalo";

// Grand logo de la marque derrière la voiture, en transparence. Le fichier est
// montré tel quel : le cadre (logo.box) ne fait que sauter ses marges vides.
// Avec `couleurs` (fiche modèle) : en noir, halo et contour animé à ces couleurs.
// Sans logo libre : le nom de la marque, dans la police du site.
export default function LogoGeant({ marque: b, couleurs }: { marque: Brand; couleurs?: [string, string] }) {
  if (!b.logo?.box)
    return (
      <p aria-hidden="true" className="titre vitrine-logo vitrine-logo-nom" style={{ "--lettres": b.name.length } as CSSProperties}>
        {b.name}
      </p>
    );
  const [x, y, l, h] = b.logo.box;
  const place = `vitrine-logo ${b.logo.whole ? "vitrine-logo-entier" : l / h > 1.8 ? "vitrine-logo-large" : ""}`;
  if (couleurs) return <LogoHalo marque={b} couleurs={couleurs} className={place} />;
  return (
    <svg viewBox={`${x} ${y} ${l} ${h}`} aria-hidden="true" className={place} style={{ "--forme": l / h } as CSSProperties}>
      <image href={b.logo.src} width="1000" height={1000 / (b.logo.ratio ?? 1)} />
    </svg>
  );
}
