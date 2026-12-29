import type { Metadata } from "next";
import PageHeader from "../../../components/PageHeader";
import CarteModele from "../../../components/modele/CarteModele";
import { marque as lireMarque, marques, modelesDe, PAYS } from "../../../lib/donnees";
import { liens } from "../../../lib/liens";

type Props = { params: Promise<{ marque: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marques.map((m) => ({ marque: m.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: lireMarque((await params).marque).name };
}

export default async function FicheMarque({ params }: Props) {
  const b = lireMarque((await params).marque);
  return (
    <>
      <PageHeader fil={[{ label: "Marques", href: liens.marques }]} titre={b.name}>
        <p>
          {b.city}, {PAYS[b.country]}. La fiche complète est en préparation.
        </p>
      </PageHeader>
      <div className="conteneur grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {modelesDe(b.slug).map((m) => (
          <CarteModele key={m.slug} marque={b} modele={m} />
        ))}
      </div>
    </>
  );
}
