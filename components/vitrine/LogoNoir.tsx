import { useId, type CSSProperties } from "react";
import type { Brand } from "../../lib/types";

// Logo de la marque tout en noir, derrière la voiture des fiches modèle.
// --cache : part du logo cachée par le toit (rien pour un logo large ou `whole`).
export default function LogoNoir({ marque: b, className = "" }: { marque: Brand; className?: string }) {
  const id = useId();
  if (!b.logo?.box) return null;
  const [x, y, l, h] = b.logo.box;
  const cadre = { x, y, width: l, height: h };
  return (
    <svg
      viewBox={`${x} ${y} ${l} ${h}`}
      aria-hidden="true"
      className={`logo-noir ${l / h > 1.8 ? "logo-large" : ""} ${className}`}
      style={{ "--forme": l / h, "--cache": l / h > 1.8 || b.logo.whole ? -0.08 : 0.26 } as CSSProperties}
    >
      <mask id={id} maskUnits="userSpaceOnUse" {...cadre} style={{ maskType: "alpha" }}>
        <image href={b.logo.src} width="1000" height={1000 / (b.logo.ratio ?? 1)} />
      </mask>
      <rect {...cadre} mask={`url(#${id})`} />
    </svg>
  );
}
