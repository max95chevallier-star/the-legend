import type { Metadata } from "next";
import Recherche from "../../components/recherche/Recherche";
import { designers, designersCites, marques, modeles, marque, PAYS } from "../../lib/donnees";
import { periode, valeur } from "../../lib/format";
import { liens } from "../../lib/liens";
import type { Entree } from "../../lib/recherche";

export const metadata: Metadata = { title: "Recherche" };

export default function PageRecherche() {
  const parNom = [...marques].sort((a, b) => a.name.localeCompare(b.name, "fr"));
  const index: Entree[] = [
    ...parNom.map((b): Entree => ({ genre: "marque", nom: b.name, detail: `${b.city}, ${PAYS[b.country]}`, href: liens.marque(b.slug) })),
    ...modeles.map((m): Entree => {
      const image = m.images.find((i) => i.kind === "detouree");
      return {
        genre: "modele", nom: `${marque(m.brand).name} ${m.name}`, detail: periode(m.yearStart, m.yearEnd) ?? "", href: liens.modele(m.brand, m.slug),
        image: image && { src: image.src, w: image.width, h: image.height },
      };
    }),
    ...modeles.flatMap((m) =>
      m.generations.map((g): Entree => ({
        genre: "generation", nom: g.name, contexte: `${marque(m.brand).name} ${m.name}`,
        detail: [`${marque(m.brand).name} ${m.name}`, periode(g.from, g.to)].filter(Boolean).join(", "),
        href: `${liens.modele(m.brand, m.slug)}#generation-${g.slug}`,
        image: g.image && { src: g.image.src, w: g.image.width, h: g.image.height },
      })),
    ),
    ...modeles.flatMap((m) =>
      m.engines.map((e): Entree => {
        const gen = m.generations.find((g) => g.slug === e.generation);
        const ch = valeur(e.powerCh);
        return {
          genre: "version", nom: e.name, contexte: `${marque(m.brand).name} ${m.name} ${gen?.name ?? ""}`.trim(),
          detail: [`${marque(m.brand).name} ${m.name}`, gen?.name, valeur(e.from), ch && `${ch} ch`].filter(Boolean).join(", "),
          href: `${liens.modele(m.brand, m.slug)}#${gen ? `versions-${gen.slug}` : "motorisations"}`,
        };
      }),
    ),
    ...modeles.flatMap((m) =>
      m.specialEditions.map((e): Entree => ({
        genre: "edition", nom: e.name, contexte: `${marque(m.brand).name} ${m.name}`,
        detail: [`${marque(m.brand).name} ${m.name}`, valeur(e.year)].filter(Boolean).join(", "),
        href: `${liens.modele(m.brand, m.slug)}#edition-${e.slug}`,
      })),
    ),
    ...designers.flatMap((d): Entree[] => {
      const siens = modeles.filter((m) => designersCites(m).includes(d));
      return siens.length === 0 ? [] : [{ genre: "designer", nom: d.name, detail: siens.map((m) => m.name).join(", "), href: liens.designer(siens[0].brand, siens[0].slug, d.slug) }];
    }),
  ];
  return <Recherche index={index} />;
}
