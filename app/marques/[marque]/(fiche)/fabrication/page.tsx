import type { Metadata } from "next";
import CarteUsines from "../../../../../components/marque/CarteUsines";
import { marque as lireMarque, marquesAvec, PAYS } from "../../../../../lib/donnees";
import { periode } from "../../../../../lib/format";

type Props = { params: Promise<{ marque: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marquesAvec("fabrication");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `Usines ${lireMarque((await params).marque).name}` };
}

export default async function Fabrication({ params }: Props) {
  const b = lireMarque((await params).marque);
  const { factories } = b;
  return (
    <div className="grid gap-10 lg:grid-cols-[7fr_6fr] lg:gap-14">
      <h2 className="sr-only">Sites de production</h2>
      <div className="lg:sticky lg:top-8 lg:self-start">
        <CarteUsines usines={factories} />
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-discret">
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-full bg-texte" /> en activité
          </span>
          <span className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="size-3 rounded-full border-2 border-texte" /> production {b.name} arrêtée
          </span>
        </p>
      </div>
      <ol>
        {factories.map((u, i) => (
          <li key={u.id} className="grid grid-cols-[2.5rem_1fr] border-t border-filet py-6 first:border-texte first:pt-4 last:pb-0">
            <span className="titre chiffres text-xl" aria-hidden="true">{i + 1}</span>
            <div>
              <h3 className="text-xl font-semibold">{u.name}</h3>
              <p className="mt-1 text-discret">
                {u.city}, {PAYS[u.country]} {(u.from.verified || u.to?.verified) && <span className="chiffres whitespace-nowrap">({periode(u.from, u.to) ?? `jusqu’en ${u.to?.value}`})</span>}
              </p>
              {u.note && <p className="mt-3 leading-relaxed">{u.note}</p>}
              <p className="mt-2 leading-relaxed">Modèles : {u.models.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
