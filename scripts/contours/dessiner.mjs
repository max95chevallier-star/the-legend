// Étape 1 : dessine chaque logo en noir sur transparent, 1000 px de large.
// node scripts/contours/dessiner.mjs <dossier> ; puis contours.py <dossier>
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import sharp from "sharp";
const dossier = process.argv[2];
const boites = {};
for (const slug of readdirSync("data/marques")) {
  const { logo } = JSON.parse(readFileSync(`data/marques/${slug}/marque.json`, "utf8"));
  if (!logo?.box) continue;
  await sharp(`public${logo.src}`, { density: 600 }).resize({ width: 1000 }).png().toFile(`${dossier}/${slug}.png`);
  boites[slug] = logo.box;
}
writeFileSync(`${dossier}/boites.json`, JSON.stringify(boites));
