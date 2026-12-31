import Link from "next/link";
import Bouton from "../components/Bouton";
import FriseHistoire from "../components/marque/FriseHistoire";
import FilmAccueil from "../components/vitrine/FilmAccueil";
import LegendeDuJour from "../components/vitrine/LegendeDuJour";
import Observateur from "../components/vitrine/Observateur";
import Passage from "../components/vitrine/Passage";
import Vitrine from "../components/vitrine/Vitrine";
import Voiture from "../components/vitrine/Voiture";
import { accueil, designers, designersDe, histoire, marque, marques, modele, modeles, TYPES } from "../lib/donnees";
import { nombre } from "../lib/format";
import { liens } from "../lib/liens";
import type { BodyType } from "../lib/types";

const TYPES_ACCUEIL: BodyType[] = ["berline", "coupe", "sportive", "supercar", "cabriolet", "suv", "gt"];

export default function Accueil() {
  const hero = modele(accueil.hero);
  const chiffres = [
    { valeur: marques.length, libelle: "marques" },
    { valeur: modeles.length, libelle: "modèles" },
    { valeur: designers.length, libelle: "designers" },
  ];
  // un nom par designer, avec toutes ses voitures ; le lien ouvre la première
  const signatures = designers
    .map((d) => ({ d, siens: modeles.filter((m) => designersDe(m).includes(d)) }))
    .filter((s) => s.siens.length > 0)
    .sort((a, b) => a.d.name.localeCompare(b.d.name, "fr"));

  return (
    <>
      <Observateur />
      <Passage
        image={
          <div className="vitrine vitrine-film">
            <FilmAccueil />
            <div className="conteneur relative mt-auto pb-6 md:pb-8">
              <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
                <div>
                  <h1 className="titre text-[clamp(44px,9vw,136px)] leading-none">Legends</h1>
                  <p className="mt-4 text-lg md:mt-6 md:text-2xl">75 ans de légendes automobiles</p>
                </div>
                <Bouton href={liens.marques} plein>
                  Explorer les marques
                </Bouton>
              </div>
              <p className="mt-4 text-xs">
                Vidéos{"\u00a0"}: <a href="https://www.pexels.com/fr-fr/@kelly/" className="underline underline-offset-2">Kelly</a>,{" "}
                <a href="https://www.pexels.com/fr-fr/license/" className="underline underline-offset-2">licence Pexels</a>, passées en noir et blanc, phare colorisé
              </p>
            </div>
          </div>
        }
      >

      <section aria-label="Le site en chiffres" className="conteneur py-20 md:py-32">
        <dl className="grid grid-cols-3 gap-4">
          {chiffres.map((c) => (
            <div key={c.libelle} className="flex flex-col-reverse items-center text-center">
              <dt className="mt-3 text-sm text-discret md:text-lg">{c.libelle}</dt>
              <dd className="titre chiffres text-[clamp(56px,15vw,220px)]">{nombre(c.valeur)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-label={`${marque(hero.brand).name} ${hero.name}`}>
        <Vitrine
          marque={marque(hero.brand)}
          modele={hero}
          bas={
            <div className="bas-vitrine gap-5 max-md:flex max-md:flex-col max-md:items-start">
              <p className="titre-gamme text-xl text-balance min-[360px]:text-2xl lg:text-3xl">{hero.tagline}</p>
              <div className="md:col-start-3 md:justify-self-end">
                <Bouton href={liens.modele(hero.brand, hero.slug)}>Découvrir la {hero.name}</Bouton>
              </div>
            </div>
          }
        />
      </section>

      <section aria-labelledby="jour" className="conteneur py-24 md:py-40">
        <h2 id="jour" className="text-lg text-discret md:text-xl">
          La légende du jour
        </h2>
        <LegendeDuJour
          legendes={accueil.legends.map((r) => {
            const m = modele(r);
            const b = marque(r.brand);
            const image = m.images.find((i) => i.kind === "detouree");
            return (
              <Link key={m.slug} href={liens.modele(b.slug, m.slug)} className="group mt-4 grid items-center gap-8 lg:grid-cols-[1fr_1.5fr]">
                <span>
                  <span className="titre block text-[clamp(40px,6vw,88px)]">
                    {b.name} {m.name}
                  </span>
                  <span className="titre-gamme mt-6 block text-2xl md:text-3xl">{m.tagline}</span>
                  <span className="mt-8 inline-block border-b border-texte pb-1">Ouvrir la fiche</span>
                </span>
                <span className="block transition-transform duration-700 ease-doux group-hover:-translate-x-4">
                  {image && <Voiture image={image} sizes="(min-width: 1024px) 760px, 92vw" decoratif />}
                </span>
              </Link>
            );
          })}
        />
      </section>

      <section aria-labelledby="histoire" className="conteneur border-t border-filet pt-20 md:pt-32">
        <h2 id="histoire" className="titre text-[clamp(32px,6vw,84px)] text-balance">
          {histoire.title}
        </h2>
        <p className="mt-6 mb-14 max-w-[60ch] text-lg leading-relaxed md:mb-20 md:text-xl">{histoire.intro}</p>
        <FriseHistoire chapitres={histoire.chapters} />
        <details className="mt-12 text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer items-center text-discret">Sources de cette histoire</summary>
          <ul className="mt-2 grid gap-2">
            {histoire.sources.map((s) => (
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

      <section aria-labelledby="designers" className="conteneur pt-24 md:pt-40">
        <h2 id="designers" className="text-lg text-discret md:text-xl">
          Ils les ont dessinées
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 md:gap-x-12">
          {signatures.map(({ d, siens }) => (
            <li key={d.slug}>
              <Link href={liens.designer(siens[0].brand, siens[0].slug, d.slug)} className="group inline-flex min-h-11 items-baseline gap-2">
                <span className="titre-gamme text-2xl underline decoration-transparent underline-offset-8 transition-colors group-hover:decoration-texte md:text-4xl">{d.name}</span>
                <span className="text-sm text-discret">{siens.map((m) => m.name).join(", ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="types" className="mt-24 border-t border-filet md:mt-40">
        <h2 id="types" className="sr-only">
          Explorer par type
        </h2>
        <ul>
          {TYPES_ACCUEIL.map((t) => {
            const n = modeles.filter((m) => m.types.includes(t)).length;
            const ligne = "conteneur flex items-baseline justify-between gap-6 py-4 md:py-6";
            const nom = "titre text-[clamp(36px,7.5vw,112px)]";
            return (
              <li key={t} className="border-b border-filet">
                {n > 0 ? (
                  <Link href={liens.type(t)} className={`${ligne} group transition-colors duration-300 hover:bg-texte hover:text-fond focus-visible:-outline-offset-4`}>
                    <span className={`${nom} transition-transform duration-500 ease-doux group-hover:translate-x-3`}>{TYPES[t]}</span>
                    <span className="chiffres text-lg md:text-2xl">{n}</span>
                  </Link>
                ) : (
                  <span className={`${ligne} text-discret`}>
                    <span className={`${nom}`}>{TYPES[t]}</span>
                    <span className="text-sm">Bientôt</span>
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      </Passage>
    </>
  );
}
