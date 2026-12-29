import Link from "next/link";
import type { ReactNode } from "react";

// Bouton-lien. plein : action principale (une par écran) ; sinon contour fin.
export default function Bouton({ href, plein = false, children }: { href: string; plein?: boolean; children: ReactNode }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center px-7 text-[15px] font-medium transition-colors duration-300 ${
        plein ? "bg-texte text-fond hover:bg-discret" : "border border-contour hover:border-texte hover:bg-surface"
      }`}
    >
      {children}
    </Link>
  );
}
