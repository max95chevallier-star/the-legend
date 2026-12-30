// Prépare une voiture détourée pour le site : cadrage au plus juste, puis
// trois largeurs en AVIF et WebP dans public/voitures/.
// Usage : node scripts/images.mjs <photo-detouree.png> <nom> [--miroir]
import { mkdirSync } from "fs";
import sharp from "sharp";

const [source, nom, ...options] = process.argv.slice(2);
if (!source || !nom) {
  console.error("Usage : node scripts/images.mjs <photo-detouree.png> <nom> [--miroir]");
  process.exit(1);
}
mkdirSync("public/voitures", { recursive: true });
let image = sharp(source).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 8 });
if (options.includes("--miroir")) image = image.flop();
const { data, info } = await image.png().toBuffer({ resolveWithObject: true });
if (info.width < 1280) {
  console.error(`Photo trop petite : ${info.width} px de large, 1280 au minimum.`);
  process.exit(1);
}
const largeur = Math.min(info.width, 1920);
for (const t of [640, 1280, 1920]) {
  if (t > info.width) continue;
  const base = sharp(data).resize({ width: t });
  await base.clone().webp({ quality: 80, alphaQuality: 90 }).toFile(`public/voitures/${nom}-${t}.webp`);
  await base.clone().avif({ quality: 58 }).toFile(`public/voitures/${nom}-${t}.avif`);
}
console.log(JSON.stringify({ src: `/voitures/${nom}`, width: largeur, height: Math.round((info.height * largeur) / info.width) }));
