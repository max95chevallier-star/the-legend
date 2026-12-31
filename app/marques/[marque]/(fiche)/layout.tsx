import type { ReactNode } from "react";
import LienSources from "../../../../components/LienSources";
import OngletsMarque from "../../../../components/marque/OngletsMarque";
import ThemeMarque from "../../../../components/marque/ThemeMarque";
import VitrineMarque from "../../../../components/marque/VitrineMarque";
import Observateur from "../../../../components/vitrine/Observateur";
import Passage from "../../../../components/vitrine/Passage";
import { marque as lireMarque, ongletsDe } from "../../../../lib/donnees";
import { liens } from "../../../../lib/liens";

// Cadre d'une fiche marque, commun à ses onglets : vitrine, onglets, renvoi aux sources.
export default async function CadreFiche({ children, params }: { children: ReactNode; params: Promise<{ marque: string }> }) {
  const b = lireMarque((await params).marque);
  return (
    <ThemeMarque marque={b}>
      <Observateur />
      <Passage image={<VitrineMarque marque={b} />}>
      <div className="conteneur pt-6">
        <OngletsMarque nom={b.name} onglets={ongletsDe(b).map((o) => ({ href: liens.marque(b.slug, o.cle), label: o.label }))} />
      </div>
      <div className="conteneur py-12 md:py-20">{children}</div>
      <LienSources groupe={b.slug} className="conteneur pb-4" />
      </Passage>
    </ThemeMarque>
  );
}
