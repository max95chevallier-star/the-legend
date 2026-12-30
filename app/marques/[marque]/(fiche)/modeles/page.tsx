import type { Metadata } from "next";
import CarteModele from "../../../../../components/modele/CarteModele";
import { marque as lireMarque, marquesAvec, modelesDe } from "../../../../../lib/donnees";

type Props = { params: Promise<{ marque: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marquesAvec("modeles");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Modèles ${lireMarque((await params).marque).name}` };
}

export default async function Modeles({ params }: Props) {
  const b = lireMarque((await params).marque);
  return (
    <>
      <h2 className="sr-only">Modèles</h2>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {modelesDe(b.slug).map((m) => (
          <CarteModele key={m.slug} marque={b} modele={m} />
        ))}
      </div>
    </>
  );
}
