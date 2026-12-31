// Dessine les vues transparentes de data/comparaisons/<marque>-<modele>.json dans
// public/schemas/ et y note l'emplacement des flèches.
// Usage : node scripts/schemas/dessiner.mjs porsche-taycan <chemin de three.min.js> [débuts d’identifiants, séparés par des virgules]
// (three et playwright ne servent qu'ici : ils ne sont pas dans le site)
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { createRequire } from "module";
import sharp from "sharp";
import { formes } from "./formes.mjs";

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT ?? "playwright");
const [nom, three, debut = ""] = process.argv.slice(2);
const fichier = `data/comparaisons/${nom}.json`;
const donnees = JSON.parse(readFileSync(fichier, "utf8"));
const W = 720, H = 340;
mkdirSync("public/schemas", { recursive: true });
const nav = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
const page = await nav.newPage();
page.on("pageerror", (e) => { console.error(e.message); process.exitCode = 1; });
await page.setContent("<body></body>");
await page.addScriptTag({ path: three });
await page.addScriptTag({ path: "scripts/schemas/scene.js" });
for (const g of donnees.generations)
  for (const [id, v] of Object.entries(g.versions)) {
    if (!debut.split(",").some((d) => id.startsWith(d))) continue;
    const { image, points } = await page.evaluate(([W, H, f, o]) => {
      const c = document.createElement("canvas");
      const points = window.dessiner(c, W, H, f, o);
      return { image: c.toDataURL("image/png"), points };
    }, [W, H, formes[v.schema.forme ?? g.forme ?? nom], v.schema]);
    v.points = points;
    await sharp(Buffer.from(image.split(",")[1], "base64")).webp({ quality: 84, alphaQuality: 90 }).toFile(`public/schemas/${nom}-${id}.webp`);
    console.log(id);
  }
await nav.close();
writeFileSync(fichier, JSON.stringify(donnees, null, 1) + "\n");
