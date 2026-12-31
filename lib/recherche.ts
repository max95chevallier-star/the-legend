// Recherche dans tout le site, faite dans le navigateur : aucun serveur.
export type Genre = "marque" | "modele" | "generation" | "version" | "edition" | "designer";
export type Entree = {
  genre: Genre;
  nom: string;
  detail: string;
  href: string;
  contexte?: string; // aide à trouver (« Porsche 911 964 »), sans suffire à lui seul
  image?: { src: string; w: number; h: number };
};

/** « Aïello » et « aiello », « GT3 RS » et « gt3rs » : même chose. */
export const simplifier = (t: string) =>
  t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9.]+/g, " ").trim();

export type EntreePrete = { e: Entree; nom: string; tout: string; colle: string };
export const preparer = (index: Entree[]): EntreePrete[] =>
  index.map((e) => {
    const nom = simplifier(e.nom);
    const tout = ` ${simplifier(`${e.contexte ?? ""} ${e.nom}`)}`;
    return { e, nom: ` ${nom}`, tout, colle: tout.replace(/[ .]/g, "") };
  });

/** Chaque mot doit être trouvé, dont un au moins dans le nom ; les débuts de mot passent devant. */
export function chercher(index: EntreePrete[], texte: string): Entree[] {
  const mots = simplifier(texte).split(" ").filter(Boolean);
  if (mots.length === 0) return [];
  const colle = mots.join("").replace(/\./g, "");
  return index
    .map((p, ordre) => {
      let note = 0;
      let dansNom = false;
      for (const m of mots) {
        const debut = p.nom.includes(` ${m}`);
        if (debut || p.nom.includes(m)) dansNom = true;
        else if (!p.tout.includes(m)) return { p, ordre, note: colle.length > 2 && p.colle.includes(colle) ? 1 : -1 };
        note += debut ? 3 : 1;
      }
      if (!dansNom) return { p, ordre, note: -1 };
      const cherche = mots.join(" ");
      if (simplifier(p.e.nom) === cherche) note += 6;
      else if (p.tout.endsWith(` ${cherche}`)) note += 3;
      return { p, ordre, note };
    })
    .filter((r) => r.note > 0)
    .sort((a, b) => b.note - a.note || a.ordre - b.ordre)
    .map((r) => r.p.e);
}

/** Nombre de lettres à changer, ajouter, retirer ou intervertir. */
function ecart(a: string, b: string): number {
  let avant: number[] = [];
  let ligne = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const suivante = [i];
    for (let j = 1; j <= b.length; j++) {
      const pareil = a[i - 1] === b[j - 1] ? 0 : 1;
      suivante[j] = Math.min(ligne[j] + 1, suivante[j - 1] + 1, ligne[j - 1] + pareil);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) suivante[j] = Math.min(suivante[j], avant[j - 2] + 1);
    }
    avant = ligne;
    ligne = suivante;
  }
  return ligne[b.length];
}

/** Faute de frappe : « ferari » donne « ferrari ». null si rien ne ressemble. */
export function corriger(index: EntreePrete[], texte: string): string | null {
  const connus = [...new Set(index.flatMap((p) => p.tout.trim().split(" ")))];
  let change = false;
  const mots = simplifier(texte).split(" ").map((m) => {
    if (m.length < 4 || connus.some((c) => c.includes(m))) return m;
    const permis = m.length > 6 ? 2 : 1;
    let mieux = { mot: m, e: permis + 1 };
    for (const c of connus) {
      if (/\d/.test(c) || Math.abs(c.length - m.length) > permis) continue;
      const e = ecart(m, c);
      if (e < mieux.e) mieux = { mot: c, e };
    }
    change ||= mieux.mot !== m;
    return mieux.mot;
  });
  return change ? mots.join(" ") : null;
}
