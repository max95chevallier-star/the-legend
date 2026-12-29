import Link from "next/link";
import type { ReactNode } from "react";

// En-tête d'une page : fil d'Ariane, titre, sous-titre.
export default function PageHeader({
  fil = [],
  titre,
  children,
}: {
  fil?: { label: string; href: string }[];
  titre: string;
  children?: ReactNode;
}) {
  return (
    <header className="conteneur pt-28 pb-10 md:pt-40 md:pb-14">
      {fil.length > 0 && (
        <nav aria-label="Fil d’Ariane" className="mb-4 text-sm text-discret">
          <ol className="flex flex-wrap gap-x-2">
            {fil.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className="underline-offset-4 hover:text-texte hover:underline">
                  {f.label}
                </Link>{" "}
                /
              </li>
            ))}
          </ol>
        </nav>
      )}
      <h1 className="titre text-[clamp(36px,7vw,88px)] text-balance">{titre}</h1>
      {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-discret">{children}</div>}
    </header>
  );
}
