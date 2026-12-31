import type { CSSProperties } from "react";
import { designersPar } from "../../lib/donnees";
import { periode } from "../../lib/format";
import type { Brand, Generation, Model } from "../../lib/types";
import Apparition from "../Apparition";
import Donnee from "../Donnee";
import Credit from "../vitrine/Credit";
import SceneVoiture from "../vitrine/SceneVoiture";
import Voiture from "../vitrine/Voiture";
import { NomsDesigners } from "./Designers";
import PanneauxObliques from "./PanneauxObliques";

export const ancreGeneration = (g: Generation) => `generation-${g.slug}`;

// Sélecteur en bandes obliques : un clic descend à la génération choisie.
export function SelecteurGenerations({ generations }: { generations: Generation[] }) {
  return (
    <PanneauxObliques
      label="Choisir une génération"
      panneaux={generations.map((g) => ({
        href: `#${ancreGeneration(g)}`,
        nom: g.name,
        detail: periode(g.from, g.to) ?? "",
        image: g.image && (
          <span className="absolute right-3 bottom-4 block w-[56%] max-w-[420px] min-[900px]:right-auto min-[900px]:bottom-[16%] min-[900px]:left-1/2 min-[900px]:w-[440px] min-[900px]:max-w-none min-[900px]:-translate-x-1/2">
            <Voiture image={g.image} sizes="440px" decoratif />
          </span>
        ),
      }))}
    />
  );
}

// Chaque génération : photo, ce qu'elle est, puis ses étapes datées.
export function ListeGenerations({ marque, modele }: { marque: Brand; modele: Model }) {
  const versions = (g: Generation) => modele.engines.filter((e) => e.generation === g.slug).length;
  return (
    <div className="grid gap-24 md:gap-36">
      {modele.generations.map((g) => {
        const designers = designersPar(g.designers);
        return (
          <article
            key={g.slug}
            id={ancreGeneration(g)}
            aria-labelledby={`${ancreGeneration(g)}-titre`}
            className="scroll-mt-10"
          >
            <Apparition>
              <div className={`grid items-end gap-8 ${g.image ? "photo-large" : ""}`}>
                <div>
                  {g.image && (
                    <>
                      <SceneVoiture marque={marque} image={g.image} sizes="(min-width: 1024px) 620px, 92vw" />
                      <Credit image={g.image} className="mt-2" />
                    </>
                  )}
                </div>
                <div className="photo-texte" style={{ "--lettres": Math.max(5, g.name.length) } as CSSProperties}>
                  <div className="photo-titre">
                    <p className="chiffres text-lg text-discret">{periode(g.from, g.to) ?? "Dates à vérifier"}</p>
                    <h3 id={`${ancreGeneration(g)}-titre`} className="titre-gamme mt-2 text-5xl md:text-7xl">
                      {g.name}
                    </h3>
                  </div>
                  <div className="photo-recit">
                    <p className="mt-5 max-w-[55ch] text-lg leading-relaxed">{g.summary}</p>
                    {designers.length > 0 && (
                      <p className="mt-4">
                        <NomsDesigners modele={modele} designers={designers} intro={"Design\u00a0:"} />
                      </p>
                    )}
                    {versions(g) > 1 && (
                      <p className="mt-2">
                        <a href={`#versions-${g.slug}`} className="inline-flex min-h-9 items-center font-medium underline decoration-contour underline-offset-4 hover:decoration-texte">
                          Voir ses {versions(g)} versions
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </div>
              {g.phases.length > 0 && (
                <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                  {g.phases.map((p) => (
                    <li key={p.name} className="border-t border-contour pt-4">
                      <p className="titre text-2xl">
                        <Donnee fait={p.year} annee />
                      </p>
                      <h4 className="mt-3 font-semibold">{p.name}</h4>
                      <ul className="mt-2 grid gap-1.5 leading-relaxed text-discret">
                        {p.changes.map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              )}
            </Apparition>
          </article>
        );
      })}
    </div>
  );
}
