import { nombre } from "../lib/format";
import type { Fact } from "../lib/types";

// Affiche une donnée, ou « Non renseigné » si elle n'est pas prouvée.
// Note « Plus de » : la source ne donne qu'un minimum (« plus de 250 km/h »).
// Note « Environ… » : valeur approchée, signalée par ≈.
// court : un simple tiret, pour les tableaux.
// annee : pas d'espace dans le nombre (1964 et non 1 964).
export default function Donnee({ fait, unite, annee = false, court = false }: { fait: Fact<number> | Fact<string> | undefined; unite?: string; annee?: boolean; court?: boolean }) {
  if (!fait?.verified && court)
    return (
      <span className="text-discret">
        <span aria-hidden="true">–</span>
        <span className="sr-only">Non renseigné</span>
      </span>
    );
  if (!fait?.verified) return <span className="font-sans text-sm font-normal tracking-normal text-discret [font-stretch:100%]">Non renseigné</span>;
  const v = typeof fait.value === "number" && !annee ? nombre(fait.value) : fait.value;
  return (
    <span className={`chiffres ${court || typeof fait.value === "number" ? "whitespace-nowrap" : "text-balance"}`}>
      {fait.note === "Plus de" && ">\u00a0"}
      {fait.note?.startsWith("Environ") && "≈\u00a0"}
      {v}
      {unite && <span className="text-[0.7em] font-normal text-discret"> {unite}</span>}
    </span>
  );
}
