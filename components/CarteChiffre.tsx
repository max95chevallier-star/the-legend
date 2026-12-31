import type { ReactNode } from "react";

// Chiffre clé : grande valeur, libellé dessous, filet d'accent facultatif.
export default function CarteChiffre({ libelle, accent = false, children }: { libelle: string; accent?: boolean; children: ReactNode }) {
  return (
    <div className={`border-t-2 pt-4 ${accent ? "border-accent" : "border-filet"}`}>
      <dd className="titre text-4xl md:text-[28px] lg:text-4xl xl:text-5xl">{children}</dd>
      <dt className="mt-3 text-sm text-discret">{libelle}</dt>
    </div>
  );
}
