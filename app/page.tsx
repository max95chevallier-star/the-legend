import Link from "next/link";
import Bouton from "../components/Bouton";
import { NomsDesigners } from "../components/modele/Designers";
import FilmAccueil from "../components/vitrine/FilmAccueil";
import LegendeDuJour from "../components/vitrine/LegendeDuJour";
import Observateur from "../components/vitrine/Observateur";
import Passage from "../components/vitrine/Passage";
import RampeDecennies from "../components/vitrine/RampeDecennies";
import Vitrine from "../components/vitrine/Vitrine";
import Voiture from "../components/vitrine/Voiture";
import { accueil, designers, designersDe, marque, marques, modele, modeles, TYPES } from "../lib/donnees";
import { nombre, periode } from "../lib/format";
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
  const signatures = modeles.flatMap((m) => designersDe(m).map((d) => ({ d, m })));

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

      <section aria-labelledby="decennies" className="pt-20 md:pt-32">
        <h2 id="decennies" className="titre conteneur pb-12 text-[clamp(32px,6vw,84px)] text-balance md:pb-20">
          Une décennie, une légende
        </h2>
        <div className="decennies relative">
          {accueil.decades.map((d) => {
            const m = modele(d);
            const b = marque(d.brand);
            return (
              <section key={d.decade} id={`annees${d.decade}`} aria-label={`Années ${d.decade}`} className="scroll-mt-0">
                <Vitrine
                  marque={b}
                  modele={m}
                  haut={
                    <>
                      <p className="titre chiffres text-5xl md:text-7xl">{d.decade}</p>
                      {/* à l'écran, le logo et le nom sous la voiture suffisent */}
                      <h3 className="sr-only">
                        {b.name} {m.name}
                      </h3>
                    </>
                  }
                  bas={
                    <div className="bas-vitrine gap-4 max-md:mb-1 max-md:flex max-md:flex-col max-md:items-center max-md:text-center">
                      <p className="chiffres text-balance max-md:order-1">
                        {periode(m.yearStart, m.yearEnd)}
                        <br />
                        <NomsDesigners modele={m} designers={designersDe(m)} />
                      </p>
                      <p className="max-w-lg leading-relaxed text-balance md:col-start-3 md:row-span-2 md:row-start-1 md:justify-self-end">{m.summary}</p>
                      <div className="max-md:order-2 md:col-start-1">
                        <Bouton href={liens.modele(b.slug, m.slug)}>{/^[AEIOU]/.test(m.name) ? "Découvrir l’" : "Découvrir la "}{m.name}</Bouton>
                      </div>
                    </div>
                  }
                />
              </section>
            );
          })}
          <RampeDecennies decennies={accueil.decades.map((d) => d.decade)} />
        </div>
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

      <section aria-labelledby="types" className="border-t border-filet">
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

      <section aria-labelledby="designers" className="conteneur pt-24 md:pt-40">
        <h2 id="designers" className="text-lg text-discret md:text-xl">
          Ils les ont dessinées
        </h2>
        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-2 md:gap-x-12">
          {signatures.map(({ d, m }) => (
            <li key={d.slug}>
              <Link href={liens.designer(m.brand, m.slug, d.slug)} className="group inline-flex min-h-11 items-baseline gap-2">
                <span className="titre-gamme text-2xl underline decoration-transparent underline-offset-8 transition-colors group-hover:decoration-texte md:text-4xl">{d.name}</span>
                <span className="text-sm text-discret">{m.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      </Passage>
    </>
  );
}
