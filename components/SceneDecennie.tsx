import Link from "next/link";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

// Une décennie de la frise (moodboard « PORSCHEvolution », en clair) :
// voiture de profil sur fond studio, décennie, modèle et légende.
export default function SceneDecennie({
  id,
  decennie,
  modele,
  legende,
  href,
  suivante,
  children,
}: {
  id: string;
  decennie: number;
  modele: string;
  legende: string;
  href: string;
  suivante?: string; // id de la scène suivante
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={`Années ${decennie}`} className="studio relative flex min-h-[560px] snap-start flex-col md:min-h-[640px]">
      <div className="conteneur flex flex-col gap-4 pt-10 md:flex-row md:items-start md:justify-center md:gap-8 md:pt-14">
        <p className="titre chiffres text-5xl md:text-6xl">{decennie}</p>
        <div className="max-w-sm border-l border-contour pl-5 md:pl-8">
          <h3 className="text-xl font-semibold text-accent">
            <Link href={href} className="underline-offset-4 hover:underline">
              {modele}
            </Link>
          </h3>
          <p className="mt-1 text-[15px] leading-relaxed">{legende}</p>
        </div>
      </div>
      <div className="mx-auto mt-auto w-full max-w-5xl px-4 pb-24">{children}</div>
      {suivante && (
        <a href={`#${suivante}`} aria-label="Décennie suivante" className="absolute bottom-5 left-1/2 grid size-12 -translate-x-1/2 place-items-center border border-contour bg-fond transition-colors hover:border-texte">
          <ChevronDown size={22} strokeWidth={1.5} aria-hidden="true" />
        </a>
      )}
    </section>
  );
}
