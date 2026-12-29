"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const JOUR = 86_400_000;
const rien = () => () => {};

// Le même modèle pour tout le monde un jour donné (minuit UTC). Le site étant
// statique, c'est le navigateur qui connaît la date.
export default function LegendeDuJour({ legendes }: { legendes: ReactNode[] }) {
  const jour = useSyncExternalStore(rien, () => Math.floor(Date.now() / JOUR), () => 0);
  return legendes[jour % legendes.length];
}
