"use client";

import { usePathname } from "next/navigation";
import Onglets from "../Onglets";

// Onglets d'une fiche marque : l'onglet actif se lit dans l'adresse.
export default function OngletsMarque({ nom, onglets }: { nom: string; onglets: { href: string; label: string }[] }) {
  return <Onglets label={`Rubriques de ${nom}`} onglets={onglets} actif={usePathname()} surPlace />;
}
