import type { Metadata } from "next";
import type { ReactNode } from "react";
import ListeSources from "../../components/ListeSources";
import OuvrirAncre from "../../components/OuvrirAncre";
import PageHeader from "../../components/PageHeader";
import { designers, histoire, marques, modelesDe } from "../../lib/donnees";
import { ancreSources } from "../../lib/liens";
import type { Source } from "../../lib/types";

export const metadata: Metadata = { title: "À propos" };

export default function APropos() {
  const groupes = marques
    .map((b) => ({ b, modeles: modelesDe(b.slug).filter((m) => m.sources.length > 0) }))
    .filter(({ b, modeles }) => b.sources.length > 0 || modeles.length > 0)
    .sort((x, y) => x.b.name.localeCompare(y.b.name, "fr"));
  return (
    <>
      <OuvrirAncre />
      <PageHeader titre="À propos">
        <p>Legends rassemble les voitures mythiques de 1950 à aujourd’hui. Chaque chiffre affiché s’appuie sur une source ; sans source, il reste vide.</p>
      </PageHeader>
      <section id="sources" aria-labelledby="sources-titre" className="conteneur scroll-mt-8 pb-10">
        <div className="border-t border-texte pt-5">
          <h2 id="sources-titre" className="titre text-2xl md:text-3xl">
            Sources
          </h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-discret">
            Toutes les sources du site, rangées par marque puis par modèle. L’auteur et la licence de chaque photo restent indiqués sous la photo.
          </p>
        </div>
        <div className="mt-8">
          {groupes.map(({ b, modeles }) => (
            <Groupe key={b.slug} id={ancreSources(b.slug)} titre={b.name} sources={[...b.sources, ...modeles.flatMap((m) => m.sources)]}>
              {b.sources.length > 0 && (
                <Bloc titre="La marque">
                  <ListeSources sources={b.sources} />
                </Bloc>
              )}
              {modeles.map((m) => (
                <Bloc key={m.slug} id={ancreSources(b.slug, m.slug)} titre={m.name}>
                  <ListeSources sources={m.sources} />
                </Bloc>
              ))}
            </Groupe>
          ))}
          <Groupe id={ancreSources("designers")} titre="Designers" sources={designers.flatMap((d) => d.sources)}>
            {[...designers]
              .sort((x, y) => x.name.localeCompare(y.name, "fr"))
              .map((d) => (
                <Bloc key={d.slug} titre={d.name}>
                  <ListeSources sources={d.sources} />
                </Bloc>
              ))}
          </Groupe>
          <Groupe id={ancreSources("histoire")} titre={histoire.title} sources={histoire.sources}>
            <ListeSources sources={histoire.sources} />
          </Groupe>
        </div>
      </section>
    </>
  );
}

function Groupe({ id, titre, sources, children }: { id: string; titre: string; sources: Source[]; children: ReactNode }) {
  const n = new Set(sources.map((s) => s.url)).size;
  return (
    <details id={id} className="scroll-mt-4 border-b border-filet">
      <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 py-3">
        <span className="titre text-lg md:text-xl">{titre}</span>
        <span className="chiffres text-sm whitespace-nowrap text-discret">
          {n} source{n > 1 ? "s" : ""}
        </span>
      </summary>
      <div className="grid gap-7 pt-2 pb-10">{children}</div>
    </details>
  );
}

function Bloc({ id, titre, children }: { id?: string; titre: string; children: ReactNode }) {
  return (
    <div id={id} className="scroll-mt-6">
      <h3 className="font-semibold">{titre}</h3>
      {children}
    </div>
  );
}
