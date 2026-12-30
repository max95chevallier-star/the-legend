import type { Metadata } from "next";
import type { ReactNode } from "react";
import FriseHistoire from "../../../../components/marque/FriseHistoire";
import { marque as lireMarque, marques, PAYS } from "../../../../lib/donnees";

type Props = { params: Promise<{ marque: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marques.map((m) => ({ marque: m.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = lireMarque((await params).marque);
  return { title: b.name, description: `${b.name}, ${b.city} (${PAYS[b.country]}) : histoire, modèles, sport et fabrication.` };
}

const liste = new Intl.ListFormat("fr", { type: "conjunction" });

export default async function Histoire({ params }: Props) {
  const b = lireMarque((await params).marque);
  const vide = <span className="text-discret">Non renseigné</span>;
  const identite: [string, ReactNode, string?][] = [
    ["Fondation", b.founded.verified ? <span className="titre chiffres text-4xl md:text-6xl">{b.founded.value}</span> : vide, b.founded.note],
    [b.founders.verified && b.founders.value.length === 1 ? "Fondateur" : "Fondateurs", b.founders.verified ? liste.format(b.founders.value) : vide, b.founders.note],
    ["Ville historique", b.city, PAYS[b.country]],
  ];
  return (
    <>
      <dl className="grid gap-8 md:grid-cols-3">
        {identite.map(([libelle, valeur, note], i) => (
          <div key={libelle} className={`border-t-2 pt-4 ${i === 0 ? "border-accent" : "border-filet"}`}>
            <dt className="text-sm text-discret">{libelle}</dt>
            <dd className="mt-3 text-xl leading-snug">
              {valeur}
              {note && <span className="mt-2 block text-base text-discret">{note}</span>}
            </dd>
          </div>
        ))}
      </dl>
      {b.history.length > 0 ? (
        <div className="mt-16 md:mt-28">
          <h2 className="titre mb-12 text-3xl md:mb-16 md:text-5xl">Son histoire</h2>
          <FriseHistoire chapitres={b.history} />
        </div>
      ) : (
        <p className="mt-16 max-w-[60ch] text-lg text-discret">Son histoire est en cours d’écriture. Elle paraîtra une fois chaque date vérifiée.</p>
      )}
    </>
  );
}
