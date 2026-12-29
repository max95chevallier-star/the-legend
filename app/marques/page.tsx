import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../../components/PageHeader";
import { marques, PAYS } from "../../lib/donnees";
import { liens } from "../../lib/liens";

export const metadata: Metadata = { title: "Marques" };

export default function Marques() {
  return (
    <>
      <PageHeader titre="Marques">
        <p>La carte du monde des marques arrive à la prochaine étape.</p>
      </PageHeader>
      <ul className="border-t border-filet">
        {marques.map((m) => (
          <li key={m.slug} className="border-b border-filet">
            <Link href={liens.marque(m.slug)} className="conteneur flex items-baseline justify-between gap-6 py-4 transition-colors duration-300 hover:bg-texte hover:text-fond focus-visible:-outline-offset-4 md:py-5">
              <span className="titre text-3xl md:text-6xl">{m.name}</span>
              <span>{PAYS[m.country]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
