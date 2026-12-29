import type { ReactNode } from "react";

// Section d'une page : filet, titre, phrase d'aide facultative.
export default function Section({ id, titre, aide, children }: { id: string; titre: string; aide?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="conteneur scroll-mt-8 py-12 md:py-16">
      <div className="border-t border-texte pt-5">
        <h2 id={`${id}-titre`} className="titre text-2xl md:text-3xl">
          {titre}
        </h2>
        {aide && <p className="mt-3 max-w-2xl leading-relaxed text-discret">{aide}</p>}
      </div>
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  );
}
