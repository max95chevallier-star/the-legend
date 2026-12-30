import type { Metadata } from "next";
import ExplorateurMarques from "../../components/carte/ExplorateurMarques";
import PageHeader from "../../components/PageHeader";
import { cadres, projeter } from "../../lib/carte";
import { marques, PAYS } from "../../lib/donnees";
import { valeur } from "../../lib/format";
import { liens } from "../../lib/liens";

export const metadata: Metadata = { title: "Marques" };

export default function Marques() {
  const points = marques
    .map((m) => ({
      slug: m.slug, nom: m.name, href: liens.marque(m.slug), logo: m.logo?.src,
      pays: m.country, paysNom: PAYS[m.country], ville: m.city, fondation: valeur(m.founded),
      continent: m.continent, ...projeter(m.coords.lng, m.coords.lat),
    }))
    .sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
  return (
    <>
      <PageHeader titre="Marques" />
      <ExplorateurMarques marques={points} cadres={cadres} />
      <p className="conteneur pt-14 text-sm text-discret">
        Les logos sont des marques déposées de leurs propriétaires. Ils servent ici à identifier chaque constructeur ; ce site n’est affilié à aucun d’eux. Fond de carte : Natural Earth.
      </p>
    </>
  );
}
