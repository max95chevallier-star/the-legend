import type { Metadata } from "next";
import PageHeader from "../../../components/PageHeader";
import CarteModele from "../../../components/modele/CarteModele";
import { marque, modeles, TYPES } from "../../../lib/donnees";
import type { BodyType } from "../../../lib/types";

type Props = { params: Promise<{ type: string }> };
const de = (t: string) => modeles.filter((m) => m.types.includes(t as BodyType));

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(TYPES).filter((t) => de(t).length > 0).map((type) => ({ type }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: TYPES[(await params).type as BodyType] };
}

export default async function ParType({ params }: Props) {
  const { type } = await params;
  const liste = de(type);
  return (
    <>
      <PageHeader titre={TYPES[type as BodyType]}>
        <p>
          {liste.length} modèle{liste.length > 1 ? "s" : ""}, toutes marques confondues.
        </p>
      </PageHeader>
      <div className="conteneur grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {liste.map((m) => (
          <CarteModele key={`${m.brand}-${m.slug}`} marque={marque(m.brand)} modele={m} />
        ))}
      </div>
    </>
  );
}
