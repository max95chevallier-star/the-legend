import type { Metadata } from "next";
import RecitSportif from "../../../../../components/marque/RecitSportif";
import { marque as lireMarque, marquesAvec } from "../../../../../lib/donnees";

type Props = { params: Promise<{ marque: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => marquesAvec("sport");
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: `${lireMarque((await params).marque).name} en course` };
}

export default async function Sport({ params }: Props) {
  return <RecitSportif chapitres={lireMarque((await params).marque).sportStory} />;
}
