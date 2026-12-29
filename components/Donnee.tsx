import { nombre } from "../lib/format";
import type { Fact } from "../lib/types";

// Affiche une donnée, ou « Non renseigné » si elle n'est pas prouvée.
// annee : pas d'espace dans le nombre (1964 et non 1 964).
export default function Donnee({ fait, unite, annee = false }: { fait: Fact<number> | Fact<string> | undefined; unite?: string; annee?: boolean }) {
  if (!fait?.verified) return <span className="font-sans text-sm font-normal tracking-normal text-discret [font-stretch:100%]">Non renseigné</span>;
  const v = typeof fait.value === "number" && !annee ? nombre(fait.value) : fait.value;
  return (
    <span className="chiffres whitespace-nowrap">
      {v}
      {unite && <span className="text-[0.7em] font-normal text-discret"> {unite}</span>}
    </span>
  );
}
