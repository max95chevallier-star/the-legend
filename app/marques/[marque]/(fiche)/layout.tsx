import type { ReactNode } from "react";
import OngletsMarque from "../../../../components/marque/OngletsMarque";
import ThemeMarque from "../../../../components/marque/ThemeMarque";
import VitrineMarque from "../../../../components/marque/VitrineMarque";
import Observateur from "../../../../components/vitrine/Observateur";
import Passage from "../../../../components/vitrine/Passage";
import { accueil, marque as lireMarque, modelesDe, ongletsDe } from "../../../../lib/donnees";
import { liens } from "../../../../lib/liens";

// Cadre d'une fiche marque, commun à ses onglets : vitrine, identité, sources.
export default async function CadreFiche({ children, params }: { children: ReactNode; params: Promise<{ marque: string }> }) {
  const b = lireMarque((await params).marque);
  const modeles = modelesDe(b.slug);
  const vedette = modeles.find((m) => m.slug === accueil.hero.model && b.slug === accueil.hero.brand) ?? modeles[0];
  return (
    <ThemeMarque marque={b}>
      <Observateur />
      <Passage image={<VitrineMarque marque={b} image={vedette?.images.find((i) => i.kind === "detouree")} />}>
      <div className="conteneur pt-6">
        <OngletsMarque nom={b.name} onglets={ongletsDe(b).map((o) => ({ href: liens.marque(b.slug, o.cle), label: o.label }))} />
      </div>
      <div className="conteneur py-12 md:py-20">{children}</div>
      <section aria-labelledby="sources" className="conteneur pb-8">
        <details className="border-t border-texte pt-4">
          <summary id="sources" className="min-h-11 cursor-pointer text-lg font-semibold">
            Sources ({b.sources.length})
          </summary>
          <ul className="grid gap-2 pt-2 md:grid-cols-2">
            {b.sources.map((s) => (
              <li key={s.id}>
                <a href={s.url} className="underline decoration-contour underline-offset-4 hover:decoration-texte">
                  {s.title}
                </a>{" "}
                <span className="text-discret">{s.publisher}</span>
              </li>
            ))}
          </ul>
        </details>
      </section>
      </Passage>
    </ThemeMarque>
  );
}
