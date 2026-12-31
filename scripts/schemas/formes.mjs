// Les 911 d'avant 1994 ont la même coque : seules la longueur et la largeur changent.
const classique = ({ longueur: l, large: w, empattement = 2.272 }) => ({
  moteur: "boxer", empattement, decale: 0.92 - l / 2 + empattement / 2, voie: 2 * w - 0.27, rayon: 0.315, siegeArriere: 0.46, camera: [5.9, 4.0, 6.6], vise: [0.03, 0.48, 0], angle: 14.2,
  carrosserie: {
    longueur: l, demiToit: 0.58, ceinture: 0.85, portes: [1.5, 2.6],
    haut: [[0, 0.4], [0.04, 0.5], [0.14, 0.55], [0.55, 0.65], [1.1, 0.79], [1.55, 0.87], [2.6, 0.89], [3.2, 0.86], [3.65, 0.79], [l - 0.2, 0.69], [l - 0.05, 0.58], [l, 0.46]],
    bas: [[0, 0.3], [0.08, 0.21], [0.4, 0.17], [3.65, 0.18], [l - 0.2, 0.27], [l, 0.38]],
    largeur: [[0, 0.58], [0.05, 0.68], [0.22, 0.75], [0.85, w - 0.02], [1.5, w - 0.03], [2.3, w - 0.03], [3.1, w], [3.55, w - 0.02], [l - 0.3, 0.72], [l - 0.06, 0.62], [l, 0.54]],
    ailes: [[0.62, 0.61, 0.2, 0.52], [3.0, 0.67, 0.07, 0.5]],
    toit: [[1.12, 0.79], [1.28, 0.97], [1.55, 1.19], [1.85, 1.3], [2.2, 1.31], [2.6, 1.25], [3.0, 1.12], [3.4, 0.96], [3.8, 0.78]],
    phareRond: true, phares: [0.24, 0.61, 0.61], feux: [l - 0.05, 0.53, 0.5],
    aileron: { becquet: [3.72, 0.97], fixe: [3.84, 1.0], haut: [3.88, 1.16] },
  },
});

// Prototypes de course : très bas, moteur au centre, pilote avancé. `ouvert` = spyder, `queue` = hauteur de la poupe.
const proto = ({ longueur: l, large: w, haut: h, empattement: e, avant = 0.9, ouvert, queue = 0.78, avance = -0.45, rayon = 0.31 }) => ({
  moteur: "central", empattement: e, decale: avant - l / 2 + e / 2, voie: 2 * w - 0.42, rayon, assise: -0.24, avance, camera: [6.0, 4.3, 6.8], vise: [0.03, 0.38, 0], angle: l > 4.5 ? 15 : 14,
  carrosserie: {
    longueur: l, demiToit: ouvert ? 0.5 : 0.55, ceinture: 0.62, carre: 0.42, portes: ouvert ? [] : [1.2, 1.95],
    haut: [[0, 0.2], [0.05, 0.3], [0.25, 0.42], [0.7, 0.52], [1.3, 0.56], [2.1, 0.6], [avant + e - 0.3, 0.66], [avant + e + 0.2, queue - 0.02], [l - 0.12, queue], [l - 0.03, queue - 0.1], [l, 0.42]],
    bas: [[0, 0.1], [0.1, 0.07], [0.5, 0.06], [avant + e, 0.08], [l - 0.2, 0.2], [l, 0.32]],
    largeur: [[0, 0.62], [0.05, 0.78], [0.25, w - 0.09], [0.8, w - 0.02], [1.5, w - 0.05], [2.4, w - 0.02], [avant + e, w], [l - 0.2, w - 0.05], [l, w - 0.12]],
    ailes: [[avant, w - 0.25, 0.14, 0.42], [avant + e, w - 0.25, 0.08, 0.5]],
    toit: ouvert
      ? [[1.05, 0.5], [1.2, 0.62], [1.35, h - 0.1], [1.45, h - 0.12], [1.6, 0.64], [1.8, 0.6], [2.0, 0.56]]
      : [[0.85, 0.5], [1.05, 0.62], [1.3, h - 0.06], [1.55, h], [1.9, h - 0.02], [2.3, h - 0.09], [2.8, h - 0.2], [3.3, 0.6]],
    phares: [0.32, 0.42, w - 0.27], feux: [l - 0.03, queue - 0.16, w - 0.2],
    aileron: { becquet: [l - 0.15, queue + 0.05], fixe: [l - 0.2, queue + 0.18], haut: [l - 0.12, queue + 0.24] },
  },
});

// 935 : une 911 à nez plat et ailes très larges.
const plate = (o) => { const f = classique(o); return { ...f, carrosserie: { ...f.carrosserie, haut: [[0, 0.26], [0.05, 0.38], [0.3, 0.47], [0.8, 0.6], ...f.carrosserie.haut.slice(4)], ailes: [[0.62, 0.68, 0.06, 0.5], [3.0, 0.76, 0.1, 0.5]], phareRond: false, phares: [0.14, 0.38, 0.7], aileron: { ...f.carrosserie.aileron, haut: [o.longueur - 0.25, 1.12] } } }; };

// 356 : tout en rondeurs, quatre cylindres à plat derrière l'essieu arrière.
const goutte = ({ longueur: l, large: w, haut: h, phare = 0.6 }) => ({
  moteur: "boxer", empattement: 2.1, decale: 0.82 - l / 2 + 1.05, voie: 1.42, rayon: 0.33, siegeArriere: 0.46, camera: [5.9, 4.0, 6.6], vise: [0.03, 0.5, 0], angle: 13.8,
  carrosserie: {
    longueur: l, demiToit: 0.56, ceinture: 0.86, portes: [1.42, 2.4],
    haut: [[0, 0.38], [0.05, 0.5], [0.2, 0.61], [0.55, 0.74], [1.0, 0.83], [1.5, 0.88], [2.5, 0.89], [3.0, 0.85], [3.4, 0.75], [l - 0.22, 0.6], [l - 0.05, 0.46], [l, 0.38]],
    bas: [[0, 0.28], [0.08, 0.21], [0.4, 0.18], [3.4, 0.19], [l - 0.2, 0.26], [l, 0.33]],
    largeur: [[0, 0.42], [0.05, 0.56], [0.22, 0.7], [0.8, w - 0.03], [1.4, w - 0.02], [2.2, w], [2.9, w - 0.01], [3.35, w - 0.06], [l - 0.25, 0.64], [l - 0.06, 0.46], [l, 0.34]],
    ailes: [[0.55, 0.6, 0.09, 0.46], [2.9, 0.64, 0.05, 0.5]],
    toit: [[1.1, 0.82], [1.24, 0.98], [1.46, h - 0.13], [1.75, h - 0.02], [2.05, h], [2.45, h - 0.06], [2.85, h - 0.2], [3.25, h - 0.39], [3.6, h - 0.6]],
    phareRond: true, phares: [0.24, phare, 0.6], feux: [l - 0.12, 0.5, 0.52],
    aileron: { becquet: [3.5, 0.8], fixe: [3.6, 0.85], haut: [3.6, 1.0] },
  },
});

// Boxster et Cayman : moteur au centre, deux places. `coupe` = toit du Cayman, sinon capote fermée.
const centrale = ({ longueur: l, large: w, empattement: e, coupe }) => ({
  moteur: "central", empattement: e, decale: 0.9 - l / 2 + e / 2, voie: 2 * w - 0.27, rayon: 0.32, camera: [5.9, 4.0, 6.6], vise: [0.03, 0.48, 0], angle: 14.2,
  carrosserie: {
    longueur: l, demiToit: 0.61, ceinture: 0.86, portes: [1.55, 2.6],
    haut: [[0, 0.42], [0.06, 0.52], [0.25, 0.6], [0.65, 0.71], [1.25, 0.83], [1.65, 0.89], [2.6, 0.92], [3.3, 0.92], [3.8, 0.88], [l - 0.18, 0.79], [l - 0.04, 0.62], [l, 0.5]],
    bas: [[0, 0.3], [0.1, 0.19], [0.4, 0.15], [3.7, 0.16], [l - 0.25, 0.24], [l, 0.38]],
    largeur: [[0, 0.48], [0.06, 0.64], [0.26, 0.77], [0.85, w - 0.02], [1.55, w - 0.03], [2.4, w - 0.025], [3.2, w], [3.7, w - 0.02], [l - 0.25, 0.78], [l - 0.05, 0.62], [l, 0.5]],
    ailes: [[0.68, 0.67, 0.12, 0.52], [3.25, 0.74, 0.05, 0.5]],
    toit: coupe
      ? [[1.2, 0.82], [1.4, 0.98], [1.7, 1.18], [2.0, 1.27], [2.35, 1.29], [2.75, 1.24], [3.2, 1.12], [3.65, 0.98], [4.05, 0.84]]
      : [[1.2, 0.82], [1.4, 0.98], [1.68, 1.17], [1.95, 1.25], [2.3, 1.27], [2.65, 1.21], [2.95, 1.09], [3.2, 0.96], [3.4, 0.88]],
    phares: [0.3, 0.62, 0.6], feux: [l - 0.08, 0.7, 0.56],
    aileron: { becquet: [l - 0.3, 0.94], fixe: [l - 0.32, 1.02], haut: [l - 0.32, 1.24] },
  },
});

// SUV : moteur en long à l'avant, quatre roues motrices, assise haute. `moteur: null` = électrique.
const suv = ({ longueur: l, large: w, haut: h, empattement: e, avant = 0.91, moteur = "avant", coule = 0 }) => ({
  moteur, empattement: e, decale: avant - l / 2 + e / 2, voie: 2 * w - 0.27, rayon: 0.38, assise: 0.24, camera: [6.6, 4.5, 7.6], vise: [0.06, 0.68, 0], angle: 14.4,
  carrosserie: {
    longueur: l, demiToit: 0.74, ceinture: 1.12, carre: 0.42, hayon: 0.62, portes: [1.55, 2.6, 3.55],
    haut: [[0, 0.68], [0.04, 0.84], [0.18, 0.95], [0.6, 1.03], [1.1, 1.08], [1.6, 1.12], [2.6, 1.14], [3.8, 1.15], [l - 0.4, 1.15], [l - 0.1, 1.12], [l - 0.02, 0.96], [l, 0.72]],
    bas: [[0, 0.42], [0.1, 0.27], [0.5, 0.22], [3.9, 0.24], [l - 0.3, 0.32], [l, 0.48]],
    largeur: [[0, 0.6], [0.06, 0.76], [0.28, 0.88], [0.9, w - 0.01], [1.7, w - 0.025], [2.8, w - 0.025], [3.7, w], [4.2, w - 0.02], [l - 0.25, 0.92], [l - 0.04, 0.84], [l, 0.72]],
    ailes: [[0.8, 0.76, 0.05, 0.6], [3.8, 0.8, 0.03, 0.6]],
    toit: [[1.3, 1.05], [1.55, 1.24], [1.9, 1.5], [2.25, h - 0.06], [2.7, h], [3.3, h - 0.015], [3.9, h - 0.05 - coule], [l - 0.5, h - 0.11 - 1.4 * coule], [l - 0.22, 1.37 - coule], [l - 0.03, 1.04]],
    phares: [0.34, 0.82, 0.68], feux: [l - 0.04, 0.96, 0.64],
    aileron: { fixe: [l - 0.38, h - 0.13 - coule], haut: [l - 0.34, h - 0.1 - coule] },
  },
});

// Grande berline à moteur avant (Panamera) : `fuite` = pavillon plus fuyant vers l'arrière.
const berline = ({ longueur: l, large: w, haut: h, empattement: e, avant = 0.93, fuite = 0 }) => ({
  moteur: "avant", empattement: e, decale: avant - l / 2 + e / 2, voie: 2 * w - 0.25, rayon: 0.35, assise: 0.03, camera: [6.4, 4.1, 7.5], vise: [0.06, 0.55, 0], angle: 14.4,
  carrosserie: {
    longueur: l, demiToit: 0.69, ceinture: 0.94, portes: [1.72, 2.86, 3.72],
    haut: [[0, 0.5], [0.07, 0.63], [0.3, 0.74], [0.8, 0.84], [1.4, 0.91], [2.0, 0.95], [3.2, 1.0], [4.0, 1.03], [l - 0.4, 1.03], [l - 0.12, 0.97], [l - 0.03, 0.8], [l, 0.6]],
    bas: [[0, 0.33], [0.1, 0.2], [0.5, 0.15], [4.1, 0.16], [l - 0.3, 0.26], [l, 0.42]],
    largeur: [[0, 0.6], [0.07, 0.75], [0.3, 0.87], [0.93, w - 0.01], [1.7, w - 0.03], [2.7, w - 0.03], [3.6, w], [4.1, w], [l - 0.35, 0.92], [l - 0.08, 0.78], [l, 0.64]],
    ailes: [[0.9, 0.76, 0.08, 0.6], [3.85, 0.83, 0.05, 0.6]],
    toit: [[1.5, 0.9], [1.78, 1.08], [2.15, 1.29], [2.5, h - 0.025], [2.85, h], [3.3, h - 0.03 - fuite], [3.8, h - 0.13 - fuite], [4.3, h - 0.29 - fuite / 2], [l - 0.35, 1.01]],
    phares: [0.34, 0.64, 0.62], feux: [l - 0.06, 0.86, 0.58],
  },
});

// Coupé à moteur avant et boîte arrière (924, 944, 968, 928) : nez plongeant, grande lunette. `rond` = nez plus bombé.
const transaxle = ({ longueur: l, large: w, haut: h, empattement: e, avant = 0.86, rayon = 0.31, nez = 0, rond = 0 }) => ({
  moteur: "avant", transaxle: true, empattement: e, decale: avant - l / 2 + e / 2, voie: 2 * w - 0.27, rayon, siegeArriere: 0.44, camera: [5.9, 4.0, 6.6], vise: [0.04, 0.46, 0], angle: 14.2,
  carrosserie: {
    longueur: l, demiToit: 0.6, ceinture: 0.86, portes: [1.62, 2.7],
    haut: [[0, 0.44], [0.05, 0.54 + rond], [0.25, 0.62 + rond], [0.7, 0.72 + rond], [1.25, 0.82], [1.7, 0.87], [2.7, 0.9], [3.3, 0.91], [l - 0.35, 0.89], [l - 0.12, 0.85], [l - 0.03, 0.7], [l, 0.52]],
    bas: [[0, 0.3], [0.1, 0.2], [0.45, 0.15], [l - 0.7, 0.16], [l - 0.2, 0.26], [l, 0.38]],
    largeur: [[0, 0.56 + nez], [0.06, 0.68 + nez], [0.28, 0.79], [avant, w - 0.01], [1.6, w - 0.035], [2.5, w - 0.03], [avant + e, w], [l - 0.4, w - 0.05], [l - 0.08, 0.72], [l, 0.6]],
    ailes: [[avant - 0.1, 0.68, 0.07, 0.55], [avant + e - 0.05, 0.74, 0.05, 0.55]],
    toit: [[1.3, 0.83], [1.52, 0.98], [1.85, 1.17], [2.12, h - 0.02], [2.4, h], [2.75, h - 0.04], [3.2, h - 0.14], [3.65, h - 0.27], [l - 0.32, 0.92]],
    phares: [0.42, 0.66 + rond, 0.6], feux: [l - 0.05, 0.72, 0.56],
  },
});

// Silhouettes et cadrage : une par modèle (cotes en mètres, x = 0 à l'avant).
export const formes = {
  "porsche-taycan": {
    empattement: 2.9, decale: -0.06, voie: 1.68, rayon: 0.355, camera: [6.3, 4.0, 7.4], vise: [0.06, 0.56, 0], angle: 14.2,
    carrosserie: {
      longueur: 4.96, demiToit: 0.68, ceinture: 0.92, portes: [1.62, 2.78, 3.62],
      haut: [[0, 0.5], [0.08, 0.6], [0.35, 0.69], [0.9, 0.78], [1.5, 0.87], [2.2, 0.93], [3.4, 0.98], [4.2, 1.0], [4.6, 0.99], [4.85, 0.93], [4.93, 0.78], [4.96, 0.6]],
      bas: [[0, 0.32], [0.1, 0.2], [0.5, 0.15], [4.2, 0.16], [4.7, 0.24], [4.96, 0.4]],
      largeur: [[0, 0.6], [0.08, 0.74], [0.35, 0.86], [0.95, 0.955], [1.7, 0.945], [2.6, 0.94], [3.5, 0.965], [4.1, 0.975], [4.6, 0.9], [4.88, 0.76], [4.96, 0.62]],
      ailes: [[0.85, 0.78, 0.09, 0.6], [3.85, 0.83, 0.06, 0.6]],
      toit: [[1.35, 0.84], [1.62, 1.02], [2.0, 1.24], [2.4, 1.36], [2.75, 1.38], [3.2, 1.34], [3.7, 1.22], [4.2, 1.08], [4.62, 0.97]],
      phares: [0.36, 0.6, 0.6], feux: [4.9, 0.82, 0.55],
    },
  },
  // 911 type 992 : base commune aux 911 récentes
  "porsche-911": {
    moteur: "boxer", empattement: 2.45, decale: -0.16, voie: 1.57, rayon: 0.345, camera: [5.9, 4.0, 6.6], vise: [0.08, 0.5, 0], angle: 15,
    carrosserie: {
      longueur: 4.52, demiToit: 0.64, ceinture: 0.86, portes: [1.62, 2.86],
      haut: [[0, 0.46], [0.07, 0.56], [0.25, 0.64], [0.65, 0.75], [1.3, 0.86], [1.8, 0.9], [2.8, 0.92], [3.5, 0.89], [3.95, 0.82], [4.3, 0.72], [4.46, 0.6], [4.52, 0.5]],
      bas: [[0, 0.34], [0.1, 0.2], [0.45, 0.14], [3.85, 0.15], [4.3, 0.26], [4.52, 0.4]],
      largeur: [[0, 0.5], [0.07, 0.66], [0.28, 0.8], [0.85, 0.9], [1.6, 0.875], [2.5, 0.885], [3.3, 0.925], [3.75, 0.915], [4.2, 0.82], [4.44, 0.66], [4.52, 0.52]],
      ailes: [[0.7, 0.7, 0.13, 0.55], [3.25, 0.78, 0.06, 0.55]],
      toit: [[1.22, 0.84], [1.42, 1.0], [1.72, 1.19], [2.05, 1.285], [2.4, 1.3], [2.8, 1.25], [3.25, 1.12], [3.7, 0.95], [4.1, 0.79]],
      phares: [0.3, 0.66, 0.6], feux: [4.44, 0.76, 0.6],
      aileron: { becquet: [4.02, 0.93], fixe: [4.12, 1.1], haut: [4.16, 1.34] },
    },
  },
  // 911 type 993 : dernière refroidie par air, phares inclinés
  "porsche-911-993": {
    moteur: "boxer", empattement: 2.272, decale: -0.087, voie: 1.43, rayon: 0.317, siegeArriere: 0.46, camera: [5.9, 4.0, 6.6], vise: [0.03, 0.48, 0], angle: 14.2,
    carrosserie: {
      longueur: 4.245, demiToit: 0.6, ceinture: 0.84, portes: [1.5, 2.62],
      haut: [[0, 0.42], [0.06, 0.52], [0.25, 0.6], [0.6, 0.7], [1.15, 0.82], [1.6, 0.88], [2.6, 0.9], [3.25, 0.87], [3.7, 0.8], [4.05, 0.7], [4.2, 0.58], [4.245, 0.48]],
      bas: [[0, 0.3], [0.1, 0.2], [0.4, 0.16], [3.7, 0.17], [4.05, 0.26], [4.245, 0.38]],
      largeur: [[0, 0.45], [0.06, 0.62], [0.25, 0.74], [0.85, 0.83], [1.5, 0.815], [2.3, 0.82], [3.1, 0.865], [3.55, 0.85], [3.95, 0.75], [4.17, 0.6], [4.245, 0.47]],
      ailes: [[0.68, 0.64, 0.13, 0.5], [3.0, 0.7, 0.07, 0.5]],
      toit: [[1.12, 0.8], [1.3, 0.98], [1.58, 1.18], [1.88, 1.28], [2.2, 1.29], [2.6, 1.23], [3.0, 1.1], [3.4, 0.95], [3.8, 0.79]],
      phares: [0.3, 0.63, 0.6], feux: [4.16, 0.56, 0.48],
      aileron: { becquet: [3.78, 0.9], fixe: [3.86, 1.0], haut: [3.9, 1.18] },
    },
  },
  // 911 type 964 : ailes hautes, phares ronds et droits
  "porsche-911-964": classique({ longueur: 4.25, large: 0.826 }),
  // 911 série G : pare-chocs à soufflets
  "porsche-911-g": classique({ longueur: 4.291, large: 0.815 }),
  // 911 d'origine : plus courte et plus étroite
  "porsche-911-f": classique({ longueur: 4.163, large: 0.805, empattement: 2.24 }),
  // Boxster et Cayman, une silhouette par génération
  "porsche-boxster-986": centrale({ longueur: 4.315, large: 0.89, empattement: 2.415 }),
  "porsche-boxster-987": centrale({ longueur: 4.329, large: 0.9, empattement: 2.415 }),
  "porsche-boxster-981": centrale({ longueur: 4.374, large: 0.9, empattement: 2.475 }),
  "porsche-cayman-987": centrale({ longueur: 4.341, large: 0.9, empattement: 2.415, coupe: true }),
  "porsche-cayman-981": centrale({ longueur: 4.38, large: 0.9, empattement: 2.475, coupe: true }),
  // Cayenne
  "porsche-cayenne-9pa": suv({ longueur: 4.79, large: 0.965, haut: 1.7, empattement: 2.855 }),
  "porsche-cayenne-92a": suv({ longueur: 4.846, large: 0.97, haut: 1.7, empattement: 2.895, coule: 0.03 }),
  "porsche-cayenne-9ya": suv({ longueur: 4.918, large: 0.99, haut: 1.69, empattement: 2.895, coule: 0.04 }),
  "porsche-cayenne-9ya-coupe": suv({ longueur: 4.94, large: 0.995, haut: 1.64, empattement: 2.895, coule: 0.12 }),
  "porsche-cayenne-e4": suv({ longueur: 4.985, large: 0.99, haut: 1.67, empattement: 3.023, avant: 0.89, moteur: null, coule: 0.06 }),
  "porsche-macan-95b": suv({ longueur: 4.69, large: 0.96, haut: 1.624, empattement: 2.807, avant: 0.9, coule: 0.06 }),
  "porsche-macan-xab": suv({ longueur: 4.784, large: 0.969, haut: 1.622, empattement: 2.893, avant: 0.89, moteur: null, coule: 0.13 }),
  "porsche-panamera-970": berline({ longueur: 4.97, large: 0.965, haut: 1.418, empattement: 2.92 }),
  "porsche-panamera-971": berline({ longueur: 5.049, large: 0.968, haut: 1.423, empattement: 2.95, fuite: 0.03 }),
  "porsche-959": classique({ longueur: 4.26, large: 0.92 }),
  // voitures de course
  "porsche-911-gt1": centrale({ longueur: 4.683, large: 0.975, empattement: 2.5, coupe: true }),
  "porsche-935": plate({ longueur: 4.68, large: 0.97 }),
  "porsche-935-78": plate({ longueur: 4.89, large: 0.99, empattement: 2.279 }),
  "porsche-908-lh": proto({ longueur: 4.84, large: 0.92, haut: 0.93, empattement: 2.3 }),
  "porsche-908-02": proto({ longueur: 4.02, large: 0.92, haut: 0.85, empattement: 2.3, avant: 0.8, ouvert: true, queue: 0.7 }),
  "porsche-908-03": proto({ longueur: 3.54, large: 0.975, haut: 0.8, empattement: 2.3, avant: 0.55, ouvert: true, queue: 0.66, avance: -0.6 }),
  "porsche-917-k": proto({ longueur: 4.29, large: 0.99, haut: 0.92, empattement: 2.3, queue: 0.86 }),
  "porsche-917-30": proto({ longueur: 4.56, large: 1.04, haut: 0.9, empattement: 2.5, ouvert: true, queue: 0.72 }),
  "porsche-962": proto({ longueur: 4.77, large: 1.0, haut: 1.05, empattement: 2.65, avant: 0.95, queue: 0.76 }),
  "porsche-919": proto({ longueur: 4.65, large: 0.95, haut: 1.05, empattement: 2.88, avant: 0.95, queue: 0.72, rayon: 0.355 }),
  "porsche-356-a": goutte({ longueur: 3.95, large: 0.835, haut: 1.295 }),
  "porsche-356-b": goutte({ longueur: 4.01, large: 0.835, haut: 1.32, phare: 0.65 }),
  // 914 : moteur central, capots plats, arceau et toit amovible
  "porsche-914": {
    moteur: "central", empattement: 2.45, decale: 0.8 - 3.985 / 2 + 2.45 / 2, voie: 1.4, rayon: 0.315, camera: [5.9, 4.0, 6.6], vise: [0.03, 0.46, 0], angle: 13.8,
    carrosserie: {
      longueur: 3.985, demiToit: 0.6, ceinture: 0.82, carre: 0.4, hayon: 0.62, portes: [1.45, 2.4],
      haut: [[0, 0.42], [0.04, 0.54], [0.18, 0.61], [0.6, 0.69], [1.1, 0.77], [1.5, 0.82], [2.4, 0.84], [3.1, 0.83], [3.6, 0.8], [3.85, 0.76], [3.95, 0.64], [3.985, 0.5]],
      bas: [[0, 0.32], [0.06, 0.22], [0.35, 0.16], [3.4, 0.17], [3.85, 0.26], [3.985, 0.36]],
      largeur: [[0, 0.62], [0.05, 0.7], [0.22, 0.77], [0.8, 0.815], [1.5, 0.81], [2.4, 0.815], [3.1, 0.825], [3.6, 0.8], [3.85, 0.76], [3.95, 0.7], [3.985, 0.62]],
      ailes: [[0.55, 0.68, 0.07, 0.5], [3.1, 0.72, 0.03, 0.5]],
      toit: [[1.12, 0.77], [1.3, 0.97], [1.52, 1.15], [1.72, 1.22], [2.1, 1.23], [2.4, 1.22], [2.62, 1.18], [2.74, 1.04], [2.84, 0.82]],
      phares: [0.22, 0.6, 0.6], feux: [3.95, 0.66, 0.68],
      aileron: { becquet: [3.7, 0.85], fixe: [3.7, 0.95], haut: [3.7, 1.1] },
    },
  },
  // les quatre Porsche à boîte arrière
  "porsche-924": transaxle({ longueur: 4.213, large: 0.843, haut: 1.27, empattement: 2.4 }),
  "porsche-944": transaxle({ longueur: 4.2, large: 0.868, haut: 1.275, empattement: 2.4 }),
  "porsche-968": transaxle({ longueur: 4.32, large: 0.868, haut: 1.275, empattement: 2.4, avant: 0.9, rond: 0.03 }),
  "porsche-928": transaxle({ longueur: 4.447, large: 0.918, haut: 1.3, empattement: 2.5, avant: 0.93, rayon: 0.33, rond: 0.05 }),
  "porsche-928-s4": transaxle({ longueur: 4.52, large: 0.918, haut: 1.282, empattement: 2.5, avant: 0.98, rayon: 0.325, rond: 0.05, nez: 0.05 }),
};
