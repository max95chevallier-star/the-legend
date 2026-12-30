import type { CSSProperties } from "react";
import type { Brand } from "../../lib/types";
import FondCouleurs from "./FondCouleurs";

// Accueil d'une fiche marque : son logo seul, tel quel, devant des reflets
// animés à ses couleurs. Sans logo libre : son nom, dans la police du site.
export default function VitrineMarque({ marque: b }: { marque: Brand }) {
  const [x, y, l, h] = b.logo?.box ?? [0, 0, 1000, 1000];
  const [main, light, deep] = b.glow;
  return (
    <div className="vitrine vitrine-marque" style={{ "--vive": main, "--claire": light, "--profonde": deep, "--forme": l / h, "--lettres": b.name.length } as CSSProperties}>
      <div aria-hidden="true" className="fond-couleurs">
        <FondCouleurs couleurs={b.glow} />
      </div>
      <h1 className={b.logo ? "sr-only" : "titre marque-nom"}>{b.name}</h1>
      {b.logo && (
        <svg viewBox={`${x} ${y} ${l} ${h}`} aria-hidden="true" className="marque-logo">
          <image href={b.logo.src} width="1000" height={1000 / (b.logo.ratio ?? 1)} />
        </svg>
      )}
    </div>
  );
}
