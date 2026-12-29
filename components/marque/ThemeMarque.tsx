import type { CSSProperties, ReactNode } from "react";
import type { Brand } from "../../lib/types";

// Applique la couleur d'accent d'une marque à tout ce qu'il contient.
export default function ThemeMarque({ marque, children }: { marque: Pick<Brand, "accentColor">; children: ReactNode }) {
  return <div style={{ "--accent": marque.accentColor } as CSSProperties}>{children}</div>;
}
