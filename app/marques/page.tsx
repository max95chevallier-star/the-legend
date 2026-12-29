import type { Metadata } from "next";
import PageHeader from "../../components/PageHeader";

export const metadata: Metadata = { title: "Marques" };

export default function Marques() {
  return (
    <PageHeader titre="Marques">
      <p>La carte des marques est en construction.</p>
    </PageHeader>
  );
}
