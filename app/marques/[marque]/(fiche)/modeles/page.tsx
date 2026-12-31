import type { Metadata } from "next";
import CarteModele from "../../../../../components/modele/CarteModele";
import ExplorateurModeles from "../../../../../components/modele/ExplorateurModeles";
import { marque as lireMarque, marquesAvec, modelesDe, TYPES } from "../../../../../lib/donnees";
import { valeur } from "../../../../../lib/format";
import type { BodyType } from "../../../../../lib/types";

type Props = { params: Promise<{ marque: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marquesAvec("modeles");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Modèles ${lireMarque((await params).marque).name}` };
}

export default async function Modeles({ params }: Props) {
  const b = lireMarque((await params).marque);
  const liste = modelesDe(b.slug);
  const types = (Object.keys(TYPES) as BodyType[]).filter((t) => liste.some((m) => m.types.includes(t)));
  const familles = b.lines ?? [];
  const familleDe = (slug: string) => familles.find((l) => l.models.includes(slug))?.id ?? null;
  const oublies = familles.length > 0 ? liste.filter((m) => familleDe(m.slug) === null) : [];
  if (oublies.length > 0) throw new Error(`${b.slug} : modèles sans famille dans « lines » : ${oublies.map((m) => m.slug).join(", ")}`);
  return (
    <>
      <h2 className="sr-only">Modèles</h2>
      {liste.length > 1 ? (
        <ExplorateurModeles
          types={types.map((cle) => ({ cle, label: TYPES[cle] }))}
          familles={familles.map((l) => ({ cle: l.id, label: l.name, texte: l.text }))}
          fiches={liste.map((m) => ({
            slug: m.slug,
            nom: m.name,
            types: m.types,
            famille: familleDe(m.slug),
            statut: m.status,
            debut: valeur(m.yearStart),
            fin: valeur(m.yearEnd),
            carte: <CarteModele marque={b} modele={m} court />,
          }))}
        />
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {liste.map((m) => (
            <CarteModele key={m.slug} marque={b} modele={m} />
          ))}
        </div>
      )}
    </>
  );
}
