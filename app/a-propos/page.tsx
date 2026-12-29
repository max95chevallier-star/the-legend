import type { Metadata } from "next";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = { title: "À propos" };

export default function APropos() {
  return (
    <PageHeader titre="À propos">
      <p>Legends rassemble les voitures mythiques de 1950 à aujourd’hui. Chaque chiffre affiché s’appuie sur une source ; sans source, il reste vide.</p>
    </PageHeader>
  );
}
