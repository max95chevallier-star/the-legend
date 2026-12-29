@AGENTS.md

# Legends (dépôt the-legend)

Encyclopédie des voitures mythiques de 1950 à aujourd'hui : marque, modèle,
génération, motorisation, édition spéciale. Site affiché : « Legends ».
Référence d'architecture : max95chevallier-star/archive-sport-auto (lecture seule).

- Next.js (App Router), React, Tailwind 4, TypeScript. Export 100 % statique
  (`output: "export"`) : aucune fonction serveur, aucune optimisation d'image à la volée.
- Données en JSON dans data/, types dans lib/types.ts, adresses dans lib/liens.ts.
- Guide graphique en tête de app/globals.css. Couleurs uniquement par variables.
- /demo présente tous les composants (non indexée). SilhouetteDemo ne sert que là.
- Zéro invention : une donnée sans source reste vide (`verified: false`).
- Images : licence libre uniquement, avec auteur, licence et modifications affichés.
- Avant d'envoyer : `npm run types`, `npm run lint`, `npm run build`.
- Max n'est pas développeur : expliquer en français simple, en le tutoyant.
