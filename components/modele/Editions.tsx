import type { Brand, Edition } from "../../lib/types";
import Donnee from "../Donnee";
import Credit from "../vitrine/Credit";
import SceneVoiture from "../vitrine/SceneVoiture";

const GENRES: Record<Edition["kind"], string> = {
  "serie-limitee": "Série limitée",
  "version-sportive": "Version sportive",
  course: "Voiture de course",
  "one-off": "Exemplaire unique",
};

// Éditions spéciales : la première qui a une photo s'étale sur toute la largeur.
export default function Editions({ marque, editions }: { marque: Brand; editions: Edition[] }) {
  return (
    <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
      {editions.map((e) => (
        <article
          key={e.slug}
          id={`edition-${e.slug}`}
          className={e.image ? "photo-large photo-a-gauche grid items-end gap-8 md:col-span-2" : ""}
        >
          {e.image && (
            <div>
              <SceneVoiture marque={marque} image={e.image} sizes="(min-width: 1024px) 620px, 92vw" />
              <Credit image={e.image} className="mt-2" />
            </div>
          )}
          <div className={`border-t border-texte pt-4 ${e.image ? "photo-texte" : ""}`}>
            <div className={e.image ? "photo-titre" : ""}>
              <p className="chiffres flex justify-between gap-4 text-sm text-discret">
                <span>{GENRES[e.kind]}</span>
                <Donnee fait={e.year} annee />
              </p>
              <h3 className="titre mt-3 text-2xl md:text-3xl">{e.name}</h3>
            </div>
            <div className={e.image ? "photo-recit" : ""}>
              <p className="mt-3 max-w-[55ch] leading-relaxed">{e.summary}</p>
              {e.units && (
                <p className="titre mt-5 text-3xl md:text-4xl">
                  <Donnee fait={e.units} unite={e.units?.value === 1 ? "exemplaire" : "exemplaires"} />
                </p>
              )}
              {e.units?.note && <p className="mt-2 text-sm text-discret">{e.units.note}</p>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
