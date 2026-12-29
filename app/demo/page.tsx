import type { Metadata } from "next";
import Apparition from "../../components/Apparition";
import Bouton from "../../components/Bouton";
import CarteChiffre from "../../components/CarteChiffre";
import Donnee from "../../components/Donnee";
import Onglets from "../../components/Onglets";
import PageHeader from "../../components/PageHeader";
import SceneDecennie from "../../components/SceneDecennie";
import Section from "../../components/Section";
import FriseHistoire from "../../components/marque/FriseHistoire";
import ThemeMarque from "../../components/marque/ThemeMarque";
import Affiche from "../../components/modele/Affiche";
import PanneauxObliques from "../../components/modele/PanneauxObliques";
import SilhouetteDemo from "../../components/modele/SilhouetteDemo";
import TableauMotorisations from "../../components/modele/TableauMotorisations";
import { themesMarques } from "../../lib/themesMarques";
import type { Engine, Fact } from "../../lib/types";
import GrilleDemo from "./GrilleDemo";

export const metadata: Metadata = { title: "Démo des composants", robots: { index: false, follow: false } };

// Valeurs volontairement fausses (« 000 ») : aucune donnée réelle dans cette page.
const ok = <T,>(value: T): Fact<T> => ({ value, verified: true, source: "exemple" });
const vide = { value: null, verified: false } as const;
const moteur: Engine = {
  id: "exemple",
  name: "Version A",
  layout: ok("Exemple"),
  energy: "essence",
  displacementCc: ok("0 000" as unknown as number),
  powerCh: ok("000" as unknown as number),
  torqueNm: ok("000" as unknown as number),
  gearbox: ok("Exemple"),
  zeroToHundredS: ok("0,0" as unknown as number),
  topSpeedKmh: ok("000" as unknown as number),
  weightKg: ok("0 000" as unknown as number),
  from: ok("0000" as unknown as number),
  to: ok("0000" as unknown as number),
};
const moteurVide: Engine = { ...moteur, id: "vide", name: "Version B", powerCh: vide, torqueNm: vide, zeroToHundredS: vide, from: vide };

const palette = [
  ["Fond", "--fond", "#FAFAF8"],
  ["Surface", "--surface", "#F2F2EF"],
  ["Filet", "--filet", "#E3E3DE"],
  ["Texte secondaire", "--discret", "#6B6B6B"],
  ["Texte", "--texte", "#141414"],
  ["Accent", "--accent", "#C8102E"],
];

export default function Demo() {
  const porsche = themesMarques[0];
  return (
    <>
      <PageHeader titre="Démo des composants">
        <p>
          Les briques visuelles de Legends. Les voitures sont des silhouettes imaginaires et les chiffres « 000 » sont des exemples : aucune donnée réelle sur cette page.
        </p>
      </PageHeader>

      <Section id="couleurs" titre="Couleurs" aide="Un seul accent par section, en touches : filet, onglet actif ou chiffre clé.">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {palette.map(([nom, variable, code]) => (
            <li key={nom}>
              <span className="block h-24 border border-filet" style={{ background: `var(${variable})` }} />
              <span className="mt-2 block text-sm font-medium">{nom}</span>
              <span className="chiffres text-sm text-discret">{code}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="polices" titre="Polices">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm text-discret">Archivo élargie, pour les titres</p>
            <p className="titre mt-2 text-5xl md:text-7xl">911 Turbo</p>
          </div>
          <div>
            <p className="text-sm text-discret">Marcellus, pour les noms de gammes</p>
            <p className="titre-gamme mt-2 text-5xl md:text-7xl">Carrera GT</p>
          </div>
          <div>
            <p className="text-sm text-discret">Inter, pour les textes</p>
            <p className="mt-2 max-w-[60ch] text-lg leading-relaxed">
              Une fiche se lit comme un cartel de musée : une phrase claire, une date, une source. Le reste de la page laisse la place à la voiture.
            </p>
          </div>
          <div>
            <p className="text-sm text-discret">Chiffres alignés, pour les fiches techniques</p>
            <p className="chiffres mt-2 text-lg leading-relaxed">
              0 123 456 789
              <br />
              1 111 111 111
            </p>
          </div>
        </div>
      </Section>

      <Section id="boutons" titre="Boutons et onglets" aide="Chaque onglet est une vraie page, avec sa propre adresse.">
        <div className="flex flex-wrap gap-3">
          <Bouton href="#boutons" plein>
            Explorer les marques
          </Bouton>
          <Bouton href="#boutons">Voir les sources</Bouton>
        </div>
        <div className="mt-10 grid gap-10">
          {themesMarques.map((m) => (
            <ThemeMarque key={m.slug} marque={m}>
              <p className="titre mb-2 text-xl">{m.nom}</p>
              <Onglets
                label={`Fiche ${m.nom}`}
                actif={`#${m.slug}`}
                onglets={[
                  { href: `#${m.slug}`, label: "Histoire" },
                  { href: "#modeles", label: "Modèles" },
                  { href: "#sport", label: "Sport" },
                  { href: "#fabrication", label: "Fabrication" },
                  { href: "#designers", label: "Designers" },
                ]}
              />
            </ThemeMarque>
          ))}
        </div>
      </Section>

      <Section id="affiche" titre="Mode affiche" aide="L’ouverture de chaque fiche modèle : nom géant, bande aux couleurs de la marque et chiffres clés." >
        <div className="grid gap-10">
          <ThemeMarque marque={porsche}>
            <Affiche niveau="h3" marque="Porsche" nom="911" annees="0000 – 0000" signature="Nom du designer" numero="01" pays={<span className="text-sm">Allemagne</span>} accroche="Phrase d’accroche du modèle" bandes={porsche.livery} moteur={moteur}>
              <SilhouetteDemo couleur="#b9bcc0" />
            </Affiche>
          </ThemeMarque>
          <ThemeMarque marque={themesMarques[2]}>
            <Affiche niveau="h3" contour marque="Alpine" nom="A110" annees="0000 – 0000" signature="Nom du designer" numero="02" pays={<span className="text-sm">France</span>} bandes={themesMarques[2].livery} moteur={moteurVide}>
              <SilhouetteDemo trait />
            </Affiche>
          </ThemeMarque>
        </div>
      </Section>

      <Section id="generations" titre="Générations" aide="Survolez une bande ou atteignez-la au clavier : elle s’élargit et prend sa couleur. Sur téléphone, les bandes deviennent des cartes.">
        <PanneauxObliques
          label="Générations (exemple)"
          panneaux={(["coupe", "spider", "berline", "coupe"] as const).map((forme, i) => ({
            href: "#generations",
            nom: `Série ${i + 1}`,
            detail: "0000 – 0000",
            image: (
              <span className="absolute inset-x-0 bottom-[8%] mx-auto block w-[92%] max-w-[560px] md:bottom-[24%] md:w-[560px] md:max-w-none md:left-1/2 md:-translate-x-1/2">
                <SilhouetteDemo forme={forme} couleur={themesMarques[i].accentColor} />
              </span>
            ),
          }))}
        />
      </Section>

      <Section id="decennies" titre="Frise par décennie" aide="Une scène par décennie. La flèche mène à la suivante.">
        <div className="-mx-5 md:mx-0">
          <SceneDecennie id="d1950" decennie={1950} modele="Modèle marquant" legende="Deux lignes de légende pour dire pourquoi cette voiture a marqué sa décennie." href="#d1950" suivante="d1960">
            <SilhouetteDemo forme="spider" couleur="#aeb2b6" />
          </SceneDecennie>
          <SceneDecennie id="d1960" decennie={1960} modele="Modèle marquant" legende="Deux lignes de légende pour dire pourquoi cette voiture a marqué sa décennie." href="#d1960">
            <SilhouetteDemo forme="coupe" couleur="#aeb2b6" />
          </SceneDecennie>
        </div>
      </Section>

      <Section id="grille" titre="Grille de modèles et filtres">
        <GrilleDemo />
      </Section>

      <Section id="chiffres" titre="Chiffres clés et données à vérifier" aide="Une donnée sans source reste vide et s’affiche « Non renseigné ».">
        <dl className="grid gap-8 sm:grid-cols-3">
          <CarteChiffre libelle="Exemplaires produits" accent>
            <Donnee fait={ok("000 000")} />
          </CarteChiffre>
          <CarteChiffre libelle="Prix de lancement">
            <Donnee fait={ok("00 000")} unite="€" />
          </CarteChiffre>
          <CarteChiffre libelle="Exemple de donnée à vérifier">
            <Donnee fait={vide} />
          </CarteChiffre>
        </dl>
        <div className="mt-14">
          <TableauMotorisations titre="Motorisations (exemple)" moteurs={[moteur, moteurVide]} />
        </div>
      </Section>

      <Section id="histoire" titre="Histoire en chapitres">
        <Apparition>
          <FriseHistoire
            chapitres={[
              { id: "a", title: "Titre du premier chapitre", from: ok("0000" as unknown as number), to: ok("0000" as unknown as number), paragraphs: ["Le récit se lit dans une colonne étroite, avec sa date à gauche. Chaque chapitre peut porter une photo créditée."], sources: [] },
              { id: "b", title: "Titre du deuxième chapitre", from: vide, paragraphs: ["Quand une date n’est pas prouvée, elle est signalée ici et ajoutée à la liste des points à vérifier."], sources: [] },
            ]}
          />
        </Apparition>
      </Section>
    </>
  );
}
