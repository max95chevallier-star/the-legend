// Écrit A_VERIFIER.md : toutes les données encore sans source fiable.
// Usage : node scripts/a-verifier.mjs
import { existsSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { join } from "path";

const lire = (f) => JSON.parse(readFileSync(f, "utf8"));
const NOMS = {
  designers: "designers", yearStart: "début de production", yearEnd: "fin de production", production: "exemplaires produits",
  launchPrice: "prix de lancement", powerCh: "puissance", torqueNm: "couple", gearbox: "boîte", zeroToHundredS: "0 à 100 km/h",
  topSpeedKmh: "vitesse maximale", weightKg: "poids", displacementCc: "cylindrée", layout: "architecture", from: "début", to: "fin",
  year: "année", units: "exemplaires", code: "code moteur", founded: "fondation", founders: "fondateurs", defunct: "disparition",
  motto: "devise", nationality: "nationalité", born: "naissance", died: "décès", coachbuilder: "carrossier",
};
const manquants = (o) =>
  Object.entries(o ?? {})
    .filter(([, v]) => v && v.verified === false)
    .map(([k, v]) => (NOMS[k] ?? k) + (v.note ? ` (${v.note})` : ""));
const ligne = (nom, o) => {
  const m = manquants(o);
  return m.length ? [`- ${nom} : ${m.join(", ")}`] : [];
};

const sortie = ["# À vérifier", "", "Fichier écrit par `node scripts/a-verifier.mjs`. Chaque ligne est une donnée laissée vide sur le site, faute de source fiable.", ""];
const base = "data/marques";
for (const slug of readdirSync(base).sort()) {
  const b = lire(join(base, slug, "marque.json"));
  const bloc = [...ligne("Marque", b), ...b.factories.flatMap((f) => ligne(`Usine ${f.name}`, f))];
  for (const f of readdirSync(join(base, slug, "modeles")).filter((x) => x.endsWith(".json")).sort()) {
    const m = lire(join(base, slug, "modeles", f));
    const l = [
      ...ligne("Général", m),
      ...(m.production ? [] : ["- Général : exemplaires produits"]),
      ...(m.launchPrice ? [] : ["- Général : prix de lancement"]),
      ...m.generations.flatMap((g) => [...ligne(`Génération ${g.name}`, g), ...(g.image ? [] : [`- Génération ${g.name} : photo libre`])]),
      ...m.engines.flatMap((e) => ligne(`Moteur ${e.name}`, e)),
      ...m.specialEditions.flatMap((e) => ligne(`Édition ${e.name}`, e)),
    ];
    const c = join("data/comparaisons", `${slug}-${m.slug}.json`);
    if (existsSync(c))
      for (const g of lire(c).generations)
        for (const [id, v] of Object.entries(g.versions)) {
          const vides = [...Object.entries(v.valeurs).filter(([, x]) => x === null).map(([k]) => k), ...(v.image ? [] : ["photo libre"])];
          if (vides.length) l.push(`- Comparaison ${m.engines.find((e) => e.id === id).name} (${g.slug}) : ${vides.join(", ")}`);
        }
    if (l.length) bloc.push("", `### ${m.name}`, "", ...l);
  }
  if (bloc.length) sortie.push(`## ${b.name}`, "", ...bloc, "");
}
const d = lire("data/designers.json").flatMap((x) => ligne(x.name, x));
if (d.length) sortie.push("## Designers", "", ...d, "");
writeFileSync("A_VERIFIER.md", sortie.join("\n").replace(/\n{3,}/g, "\n\n"));
console.log(sortie.filter((l) => l.startsWith("- ")).length, "lignes à vérifier");
