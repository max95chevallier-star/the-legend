import type { Metadata } from "next";
import Link from "next/link";
import CarteChiffre from "../../../../../components/CarteChiffre";
import Donnee from "../../../../../components/Donnee";
import LienSources from "../../../../../components/LienSources";
import Section from "../../../../../components/Section";
import FriseHistoire from "../../../../../components/marque/FriseHistoire";
import ThemeMarque from "../../../../../components/marque/ThemeMarque";
import { ChapitreDesigners, NomsDesigners } from "../../../../../components/modele/Designers";
import Editions from "../../../../../components/modele/Editions";
import { ListeGenerations, SelecteurGenerations } from "../../../../../components/modele/Generations";
import SpecsAffiche from "../../../../../components/modele/SpecsAffiche";
import Videos from "../../../../../components/modele/Videos";
import Versions from "../../../../../components/modele/Versions";
import Observateur from "../../../../../components/vitrine/Observateur";
import Passage from "../../../../../components/vitrine/Passage";
import Vitrine from "../../../../../components/vitrine/Vitrine";
import { designersCites, designersDe, marque as lireMarque, modele as lireModele, modeles, PAYS, videosDe } from "../../../../../lib/donnees";
import { periode, prix } from "../../../../../lib/format";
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
  const videos = videosDe(m);
  const cites = designersCites(m);
  const affiche = m.engines.find((e) => e.id === m.posterEngine);
  const enTravaux = m.story.length === 0;
  // une section sans contenu n'existe pas, son lien non plus
  const sommaire: [string, string, boolean][] = [
    ["recit", "Récit", m.story.length > 0],
    ["generations", "Générations", m.generations.length > 0],
    ["motorisations", "Versions et moteurs", m.engines.length > 0],
    ["editions", "Éditions spéciales", m.specialEditions.length > 0],
    ["videos", "En vidéo", videos.length > 0],
    ["chiffres", "Chiffres clés", !enTravaux],
    ["designer", cites.length > 1 ? "Designers" : "Designer", cites.length > 0],
  ];
  return (
    <ThemeMarque marque={b}>
      <Observateur />
      <Passage
        image={
          <Vitrine
            marque={b}
            modele={m}
            priorite
            courte={Boolean(affiche)}
            haut={
              <div className="flex items-start justify-between gap-6">
                <div className="vitrine-titre">
                  <h1 className="titre text-2xl min-[390px]:text-3xl md:text-[28px] lg:text-4xl xl:text-5xl">
                    <Link href={liens.marque(b.slug)} className="md:whitespace-nowrap underline-offset-8 hover:underline">
                      {b.name}
                    </Link>{" "}
                    <span className={m.name.includes(" ") ? "" : "whitespace-nowrap"}>{m.name}</span>
                  </h1>
                  <p className="mt-3 md:text-lg">
                    <NomsDesigners modele={m} designers={designers} />
                    {m.coachbuilder?.verified && !designers.some((d) => d.name === m.coachbuilder?.value) && <>, carrosserie {m.coachbuilder.value}</>}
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
        }
      >
      {affiche && <SpecsAffiche moteur={affiche} />}
      <Section id="en-bref" titre="En bref">
        <p className="max-w-[60ch] text-xl leading-relaxed md:text-2xl">{m.summary}</p>
        {enTravaux ? (
          <p className="mt-10 text-discret">La fiche complète (récit, générations, motorisations, éditions spéciales) est en préparation.</p>
        ) : (
          <nav aria-label="Sommaire de la fiche" className="mt-10 flex flex-wrap gap-x-8 gap-y-1">
            {sommaire.map(
              ([id, label, plein]) =>
                plein && (
                  <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center underline decoration-contour underline-offset-8 hover:decoration-texte">
                    {label}
                  </a>
                ),
            )}
          </nav>
        )}
      </Section>
      {m.story.length > 0 && (
        <Section id="recit" titre="Le récit">
          <FriseHistoire chapitres={m.story} />
        </Section>
      )}
      {m.generations.length > 0 && (
        <>
          <section id="generations" aria-labelledby="generations-titre" className="scroll-mt-8 pt-12 md:pt-16">
            <div className="conteneur">
              <h2 id="generations-titre" className="titre border-t border-texte pt-5 text-2xl md:text-3xl">
                {m.generations.length > 1 ? `${m.generations.length} générations` : "La génération"}
              </h2>
            </div>
            {m.generations.length > 1 && (
              <div className="mt-8 px-5 min-[900px]:px-0 md:mt-10">
                <SelecteurGenerations generations={m.generations} />
              </div>
            )}
          </section>
          <div className="conteneur py-16 md:py-28">
            <ListeGenerations marque={b} modele={m} />
          </div>
        </>
      )}
      {m.engines.length > 0 && (
        <Section id="motorisations" titre="Versions et moteurs" aide="Touchez une version pour ouvrir sa fiche technique. La barre compare sa puissance à celle de la version la plus puissante. Un tiret signale une valeur encore sans source fiable.">
          <Versions moteurs={m.engines} generations={m.generations.map(({ slug, name }) => ({ slug, name }))} />
        </Section>
      )}
      {m.specialEditions.length > 0 && (
        <Section id="editions" titre="Éditions spéciales">
          <Editions marque={b} editions={m.specialEditions} />
        </Section>
      )}
      {videos.length > 0 && (
        <Section id="videos" titre="En vidéo" aide="Des essais et des reportages en français. Chaque vidéo s’ouvre sur YouTube.">
          <Videos videos={videos} />
        </Section>
      )}
      {(!enTravaux || m.production || m.launchPrice) && (
        <Section id="chiffres" titre="Chiffres clés">
          <dl className="grid gap-8 md:grid-cols-3">
            <CarteChiffre libelle={`Exemplaires produits${m.production?.note ? ` (${m.production.note})` : ""}`} accent>
              <Donnee fait={m.production} />
            </CarteChiffre>
            <CarteChiffre libelle={`Prix de lancement${m.launchPrice?.verified ? ` (${m.launchPrice.value.year})` : ""}`}>
              {m.launchPrice?.verified ? <span className="chiffres whitespace-nowrap">{prix(m.launchPrice.value)}</span> : <Donnee fait={undefined} />}
            </CarteChiffre>
            <CarteChiffre libelle="Années de production">
              <span className="chiffres">{periode(m.yearStart, m.yearEnd)}</span>
            </CarteChiffre>
          </dl>
        </Section>
      )}
      {cites.length > 0 && (
        <Section id="designer" titre={cites.length > 1 ? "Les designers" : cites[0].kind === "studio" ? "Le studio de design" : "Le designer"}>
          <ChapitreDesigners designers={cites} />
        </Section>
      )}
      <LienSources groupe={`${b.slug}-${m.slug}`} className="conteneur pt-4" />
      </Passage>
    </ThemeMarque>
  );
}
