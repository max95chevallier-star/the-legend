import { periode } from "../../lib/format";
import type { Engine } from "../../lib/types";
import Donnee from "../Donnee";

// Tableau des motorisations. Sur téléphone, il défile dans son cadre et le
// nom de la version reste visible à gauche.
export default function TableauMotorisations({ titre, moteurs }: { titre: string; moteurs: Engine[] }) {
  const th = "px-4 py-3 text-left font-medium text-discret whitespace-nowrap";
  const td = "px-4 py-4 whitespace-nowrap";
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={titre}>
      <table className="w-full border-collapse text-[15px]">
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
              <th scope="row" className={`${td} sticky left-0 bg-fond pl-0 text-left font-semibold`}>{m.name}</th>
              <td className={`${td} chiffres`}>{periode(m.from, m.to) ?? <Donnee fait={undefined} />}</td>
              <td className={td}><Donnee fait={m.layout} /></td>
              <td className={td}><Donnee fait={m.displacementCc} unite="cm³" /></td>
              <td className={td}><Donnee fait={m.powerCh} unite={m.powerStandard ? `ch ${m.powerStandard}` : "ch"} /></td>
              <td className={td}><Donnee fait={m.torqueNm} unite="Nm" /></td>
              <td className={td}><Donnee fait={m.gearbox} /></td>
              <td className={td}><Donnee fait={m.zeroToHundredS} unite="s" /></td>
              <td className={td}><Donnee fait={m.topSpeedKmh} unite="km/h" /></td>
              <td className={td}><Donnee fait={m.weightKg} unite="kg" /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
