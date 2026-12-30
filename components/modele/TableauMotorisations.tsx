import { periode } from "../../lib/format";
import type { Engine, Generation } from "../../lib/types";
import Donnee from "../Donnee";

// Tableau des motorisations. Sur téléphone, il défile dans son cadre et le
// nom de la version reste visible à gauche.
export default function TableauMotorisations({ titre, moteurs, generations = [] }: { titre: string; moteurs: Engine[]; generations?: Generation[] }) {
  const th = "px-2.5 py-3 text-left font-medium text-discret whitespace-nowrap";
  const td = "px-2.5 py-3 whitespace-nowrap";
  return (
    <div className="relative overflow-x-auto" tabIndex={0} role="region" aria-label={titre}>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{titre}</caption>
        <thead>
          <tr className="border-b border-texte text-sm">
            <th scope="col" className={`${th} sticky left-0 bg-fond pl-0`}>Version</th>
            {["Années", "Architecture", "Cylindrée", "Puissance", "Couple", "Boîte", "0-100 km/h", "Vitesse max", "Poids"].map((c) => (
              <th key={c} scope="col" className={th}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {moteurs.map((m) => (
            <tr key={m.id} className="border-b border-filet">
              <th scope="row" className={`${td} sticky left-0 bg-fond pl-0 text-left font-semibold`}>
                {m.name}
                {generations.length > 0 && <span className="block text-sm font-normal text-discret">{generations.find((g) => g.slug === m.generation)?.name}</span>}
              </th>
              <td className={`${td} chiffres`}>{periode(m.from, m.to) ?? <Donnee court fait={undefined} />}</td>
              <td className={td}><Donnee court fait={m.layout} /></td>
              <td className={td}><Donnee court fait={m.displacementCc} unite="cm³" /></td>
              <td className={td}><Donnee court fait={m.powerCh} unite={m.powerStandard ? `ch ${m.powerStandard}` : "ch"} /></td>
              <td className={td}><Donnee court fait={m.torqueNm} unite="Nm" /></td>
              <td className={td}><Donnee court fait={m.gearbox} /></td>
              <td className={td}><Donnee court fait={m.zeroToHundredS} unite="s" /></td>
              <td className={td}><Donnee court fait={m.topSpeedKmh} unite="km/h" /></td>
              <td className={td}><Donnee court fait={m.weightKg} unite="kg" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
