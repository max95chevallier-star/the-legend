import type { ReactNode } from "react";

// Section d'une page : filet, titre, phrase d'aide facultative.
// onglet : la section est dans un onglet qui porte déjà son nom, le titre n'est plus que lu.
export default function Section({ id, titre, aide, onglet = false, children }: { id: string; titre: string; aide?: string; onglet?: boolean; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={`conteneur scroll-mt-8 ${onglet ? "py-10 md:py-14" : "py-12 md:py-16"}`}>
      <div className={onglet ? "" : "border-t border-texte pt-5"}>
        <h2 id={`${id}-titre`} className={onglet ? "sr-only" : "titre text-2xl md:text-3xl"}>
          {titre}
        </h2>
        {aide && <p className={`max-w-2xl leading-relaxed text-discret ${onglet ? "" : "mt-3"}`}>{aide}</p>}
      </div>
      <div className={onglet && !aide ? "" : "mt-8 md:mt-10"}>{children}</div>
    </section>
  );
}
