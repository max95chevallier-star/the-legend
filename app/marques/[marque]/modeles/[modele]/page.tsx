import type { Metadata } from "next";
import Link from "next/link";
import CarteChiffre from "../../../../../components/CarteChiffre";
import Donnee from "../../../../../components/Donnee";
import Section from "../../../../../components/Section";
import ThemeMarque from "../../../../../components/marque/ThemeMarque";
import { ChapitreDesigners, NomsDesigners } from "../../../../../components/modele/Designers";
import Observateur from "../../../../../components/vitrine/Observateur";
import Vitrine from "../../../../../components/vitrine/Vitrine";
import { designersDe, marque as lireMarque, modele as lireModele, modeles, PAYS } from "../../../../../lib/donnees";
import { periode } from "../../../../../lib/format";
import { liens } from "../../../../../lib/liens";

type Props = { params: Promise<{ marque: string; modele: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => modeles.map((m) => ({ marque: m.brand, modele: m.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await params;
  const m = lireModele({ brand: p.marque, model: p.modele });
  return { title: `${lireMarque(m.brand).name} ${m.name}`, description: m.summary };
}

export default async function FicheModele({ params }: Props) {
  const p = await params;
  const m = lireModele({ brand: p.marque, model: p.modele });
  const b = lireMarque(m.brand);
  const designers = designersDe(m);
  return (
    <ThemeMarque marque={b}>
      <Observateur />
      <Vitrine
        marque={b}
        modele={m}
        priorite
        haut={
          <div className="flex items-start justify-between gap-6">
            <div>
              <h1 className="titre text-3xl md:text-5xl">
                <Link href={liens.marque(b.slug)} className="underline-offset-8 hover:underline">
                  {b.name}
                </Link>{" "}
                {m.name}
              </h1>
              <p className="mt-3 md:text-lg">
                <NomsDesigners modele={m} designers={designers} />
                {m.coachbuilder?.verified && <>, carrosserie {m.coachbuilder.value}</>}
              </p>
            </div>
            <p className="chiffres shrink-0 text-right md:text-lg">
              {PAYS[b.country]}
              <br />
              {periode(m.yearStart, m.yearEnd)}
            </p>
          </div>
        }
        bas={<p className="titre-gamme text-center text-2xl text-balance md:text-4xl">{m.tagline}</p>}
      />
      <Section id="recit" titre="En bref">
        <p className="max-w-[60ch] text-xl leading-relaxed md:text-2xl">{m.summary}</p>
        <dl className="mt-12 grid gap-8 sm:grid-cols-3">
          <CarteChiffre libelle="Première année de production" accent>
            <Donnee fait={m.yearStart} annee />
          </CarteChiffre>
          <CarteChiffre libelle="Dernière année de production">{m.yearEnd ? <Donnee fait={m.yearEnd} annee /> : <span className="text-2xl md:text-3xl">En production</span>}</CarteChiffre>
          <CarteChiffre libelle={`Exemplaires produits${m.production?.note ? ` (${m.production.note})` : ""}`}>
            <Donnee fait={m.production} />
          </CarteChiffre>
        </dl>
        <p className="mt-12 text-discret">La fiche complète (récit, générations, motorisations, éditions spéciales) est en préparation.</p>
      </Section>
      {designers.length > 0 && (
        <Section id="designer" titre={designers.length > 1 ? "Les designers" : designers[0].kind === "studio" ? "Le studio de design" : "Le designer"}>
          <ChapitreDesigners designers={designers} />
        </Section>
      )}
      <Section id="sources" titre="Sources">
        <ul className="grid gap-2">
          {m.sources.map((s) => (
            <li key={s.id}>
              <a href={s.url} className="underline decoration-contour underline-offset-4 hover:decoration-texte">
                {s.title}
              </a>{" "}
              <span className="text-discret">{s.publisher}</span>
            </li>
          ))}
        </ul>
      </Section>
    </ThemeMarque>
  );
}
