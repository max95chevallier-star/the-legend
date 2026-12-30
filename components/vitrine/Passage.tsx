import type { ReactNode } from "react";

// L'image du haut reste en place et s'efface pendant que la suite de la page
// glisse par-dessus (styles : .passage-* dans globals.css).
export default function Passage({ image, children }: { image: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="passage-image">{image}</div>
      <div className="passage-suite">{children}</div>
    </>
  );
}
