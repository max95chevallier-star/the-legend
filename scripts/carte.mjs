// Dessine le fond de carte du monde : public/carte/monde.svg, et les réglages
// de la projection : lib/carteMonde.ts. À relancer seulement pour changer la carte.
// Source : world-atlas (Natural Earth, domaine public). Usage : node scripts/carte.mjs
import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { geoArea, geoNaturalEarth1, geoPath } from "d3-geo";
import { feature, merge, mesh } from "topojson-client";

const monde = JSON.parse(readFileSync("node_modules/world-atlas/countries-50m.json", "utf-8"));
const LARGEUR = 960;
const HAUTEUR = 470;
const pays = {
  type: "GeometryCollection",
  geometries: monde.objects.countries.geometries.filter((g) => g.properties.name !== "Antarctica"),
};

const projection = geoNaturalEarth1()
  .precision(1)
  .fitExtent([[6, 6], [LARGEUR - 6, HAUTEUR - 6]], feature(monde, pays));

// Tracé compact : positions arrondies au dixième d'unité (coordonnées × 10,
// en nombres entiers), points presque confondus retirés.
function trace(forme) {
  let d = "";
  let ligne = [];
  const poser = (x, y) => {
    const p = [Math.round(x * 10), Math.round(y * 10)];
    const q = ligne.at(-1);
    if (!q || Math.hypot(p[0] - q[0], p[1] - q[1]) >= 2) ligne.push(p);
  };
  const finir = (ferme) => {
    if (ligne.length >= (ferme ? 4 : 2)) {
      d += `M${ligne[0].join(" ")}l`;
      d += ligne.slice(1).map(([x, y], i) => `${x - ligne[i][0]} ${y - ligne[i][1]}`).join(" ").replaceAll(" -", "-");
      if (ferme) d += "z";
    }
    ligne = [];
  };
  geoPath(projection, {
    beginPath() {},
    arc() {},
    moveTo(x, y) { finir(false); poser(x, y); },
    lineTo: poser,
    closePath() { finir(true); },
  })(forme);
  finir(false);
  return d;
}
// les îlots trop petits pour se voir sont retirés pour alléger le fichier
const MINI = 0.000008; // surface en stéradians, environ 300 km²
const tout = merge(monde, pays.geometries);
const terres = trace({ ...tout, coordinates: tout.coordinates.filter((p) => geoArea({ type: "Polygon", coordinates: p }) > MINI) });
const frontieres = trace(mesh(monde, pays, (a, b) => a !== b));

mkdirSync("public/carte", { recursive: true });
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${LARGEUR * 10} ${HAUTEUR * 10}"><path vector-effect="non-scaling-stroke" id="terres" d="${terres}"/><path vector-effect="non-scaling-stroke" id="frontieres" fill="none" d="${frontieres}"/></svg>\n`;
writeFileSync("public/carte/monde.svg", svg);
writeFileSync(
  "lib/carteMonde.ts",
  `// Fichier GÉNÉRÉ par scripts/carte.mjs : ne pas modifier à la main.
// Réglages de la projection Natural Earth, pour placer une ville sur la carte.
export const CARTE = { largeur: ${LARGEUR}, hauteur: ${HAUTEUR}, echelle: ${projection.scale()}, centre: ${JSON.stringify(projection.translate())} as const };
`,
);
console.log(`public/carte/monde.svg : ${(svg.length / 1024).toFixed(0)} Ko`);
