@AGENTS.md

# Legends (dépôt the-legend)

Encyclopédie des voitures mythiques de 1950 à aujourd'hui : marque, modèle,
génération, motorisation, édition spéciale. Site affiché : « Legends ».
Référence d'architecture : max95chevallier-star/archive-sport-auto (lecture seule).

- Next.js (App Router), React, Tailwind 4, TypeScript. Export 100 % statique
  (`output: "export"`) : aucune fonction serveur, aucune optimisation d'image à la volée.
- Données en JSON dans data/, types dans lib/types.ts, adresses dans lib/liens.ts.
- Guide graphique en tête de app/globals.css. Couleurs uniquement par variables.
- /demo présente les composants (non indexée).
- Zéro invention : une donnée sans source reste vide (`verified: false`).
- Images : licence libre uniquement, avec auteur, licence et modifications affichés.
- Avant d'envoyer : `npm run types`, `npm run lint`, `npm run build`.
- Max n'est pas développeur : expliquer en français simple, en le tutoyant.
- Vitrine (components/vitrine/) : une voiture détourée en haut de chaque fiche modèle, effet « grandiose et
  futuriste » demandé par Max (inspirations : sites Porsche et Aston Martin). Fond clair conservé.
- Designers : ni onglet ni page. Leur nom est cliquable et mène à un petit chapitre
  dans la fiche du modèle (décision de Max).
- Photos : `node scripts/images.mjs <png détouré> <nom>`, puis crédit dans `images`
  du modèle (`edits: "détourée"` obligatoire si la photo a été détourée).
- Carte des marques (components/carte/) : fond dessiné par `node scripts/carte.mjs`
  (public/carte/monde.svg). Grand écran : logos écartés et reliés à leur ville ;
  téléphone et vue monde : grappes. Logos dans public/logos/, jamais modifiés :
  Simple Icons (CC0) ou Wikimedia ; sans logo libre, le nom dans la police du site.
- Fiche marque : app/marques/[marque]/(fiche)/ (cadre commun + un dossier par onglet).
  Un onglet sans contenu est caché (ongletsDe dans lib/donnees.ts). Porsche est le
  modèle à suivre pour les textes : récit rédigé, chaque date rattachée à une source.
- Fiche modèle : app/marques/[marque]/modeles/[modele]/ ; la 911 est le modèle à suivre.
  Chaque section (récit, générations, motorisations, éditions, chiffres) n'apparaît que si
  elle a du contenu. `posterEngine` = version affichée sous la vitrine. Une photo détourée
  par génération (`image`). Note « Plus de » sur une donnée = la source donne un minimum.
- Onglet Modèles : filtres dans components/modele/ExplorateurModeles.tsx, affichés dès
  que la marque a deux modèles.
- Décor de la vitrine (demande de Max) : pas de podium, un sol complet et brillant où la voiture est posée, avec un
  léger reflet. Pour chaque photo, remplir `neons` et `wheels` (points de contact des pneus, voir lib/types.ts).
- Fiches Porsche (étape 8) : 356, 550, 917, 959, Carrera GT, 918 sur le modèle de la 911. Une voiture
  sans générations garde `generations: []`. Note « Environ… » sur une donnée = affichée avec ≈.
- `node scripts/a-verifier.mjs` réécrit A_VERIFIER.md (toutes les données vides) : à relancer
  après chaque changement dans data/.
- Ferrari, Alpine et Aston Martin : fiches marque complètes. Alpine a deux modèles séparés, la
  Berlinette (1963-1977) et l'A110 (2017-2026).
- Mini-carte des usines : les numéros trop proches s'écartent tout seuls (CarteUsines.tsx).
- Site en ligne : https://the-legend-gamma.vercel.app (Vercel republie à chaque envoi sur la branche par défaut).
- Accueil (demande de Max : sobriété) : film, chiffres, histoire de l'automobile électrique et thermique
  (data/histoire.json, même frise que « Son histoire »), designers (un nom chacun). Ne pas remettre d'écran de
  voiture (décennies, 911, légende du jour) ni la liste des types : retirés à sa demande.
- Pas de doublon d'appellation (demande de Max) : le carrossier n'est pas répété s'il est déjà cité comme designer.
- Défilement (demande de Max) : sur toute page avec une image en haut, l'entourer de `<Passage image={…}>`
  (components/vitrine/Passage.tsx) : l'image reste fixe et s'efface, le texte glisse par-dessus. Ne pas mettre
  d'`overflow: hidden` autour. Désactivé si l'appareil demande moins d'animations ou si l'écran fait moins de 560 px de haut.
- Accueil : film en boucle (components/vitrine/FilmAccueil.tsx, fichiers dans public/accueil/) choisi par Max :
  quatre vidéos Pexels de Kelly en noir et blanc, seuls les feux en couleur (jaune à l'avant, rouge à l'arrière).
  Version large pour ordinateur, version haute pour téléphone.
  Scripts de montage : scripts/film/ (Python, à lancer à la main).
- Bas des vitrines : textes dans `.bas-vitrine` (deux colonnes), le milieu reste libre pour le nom du modèle.
- Vitrine d'un modèle : le titre et le grand logo ne se touchent jamais (`--titre` et `--place-logo` dans globals.css).
  Logo Alpine : Alpine_logo.png de Commons, choisi par Max (Alpine_Logo.svg est celui d'Alpine Electronics).
- Logo Jaguar : le félin bondissant demandé par Max, tiré de Simple Icons 13 (absent des versions récentes). Ne pas remettre celui de 2024.
- Logo trop caché par la voiture : `"whole": true` dans `logo` (marque.json) le montre en entier au-dessus (demandé par Max pour Lamborghini).
- Accueil d'une marque (demande de Max) : le logo seul, sans voiture ni néons, devant un mur d'éclats blancs en 3D qui s'ouvre et
  laisse passer une lumière aux couleurs de la marque (components/marque/FondCouleurs.tsx, WebGL ; couleurs dans `glow` de
  marque.json : principale, claire, profonde). Inspiré d'une vidéo Pinterest envoyée par Max, recréé, jamais copié.
- Fiches modèle (idée de Max) : plus de néons. Haut de page, générations et éditions montrent la voiture sur un sol brillant, avec
  derrière elle le logo en noir (LogoNoir.tsx, SceneVoiture.tsx) et, sur la ligne d'horizon, une lumière mobile à la couleur de la
  voiture (`.horizon`). Sur téléphone, le logo remplit la place entre le titre et la voiture (`.vitrine-place`). Plus aucun néon sur le site.
  Toute photo détourée doit donc avoir `neons` (teintes de la voiture) et `wheels`.
- Photos de générations et d'éditions (`.photo-large`, choix de Max, « variante B ») : décor sur toute la largeur de l'écran, titre
  agrandi au-dessus de l'horizon, récit en dessous, voiture vers le bord, grand logo derrière elle côté milieu (en miroir pour les
  éditions). Vaut sur ordinateur (dès 1024 px) et sur téléphone à l'horizontale ; sinon la photo reste dans son cadre.
- Téléphone à l'horizontale = au moins 560 px de large et au plus 500 px de haut : il suit la mise en page d'ordinateur. `md:` et
  `max-md:` sont redéfinis pour cela en tête de globals.css ; y reprendre les mêmes conditions dans toute nouvelle règle @media.
- FondCouleurs : sans carte graphique, le dégradé fixe de `.fond-couleurs` reste affiché (volontaire, vitesse). Lighthouse mesure donc ce cas-là.
- Versions d'un modèle (components/modele/Versions.tsx, souhait de Max : lecture claire malgré les variantes) : une ligne par
  version, fiche technique au clic, filtres par génération et par `family` (ordre dans ORDRE). Ne pas créer une ligne par
  carrosserie ou transmission au même moteur : les citer dans `also`. Les deux colonnes de chiffres s'adaptent : 0-100 et vitesse, ou vitesse et poids pour la course. Lien « Voir ses N versions » : `#versions-<génération>`.
- Porsche (décision de Max : la finir en entier avant une autre marque) : 32 modèles. La page Modèles est découpée en familles par `lines` dans
  marque.json (ordre d'affichage, une phrase chacune) ; tout nouveau modèle doit y être ajouté, sinon la construction s'arrête. Les autres
  filtres sont repliés. Une marque sans `lines` garde la grille simple.
- Générations : nom court (« 9PA », « 971 »), la bande de choix doit tenir sur téléphone. Chapitre d'une seule année : `to` = `from`,
  sinon la frise affiche « depuis ».
- Voitures de course : chiffres des fiches officielles Porsche (presskit.porsche.de, mediakit « 40 years Group C ») d'abord ; leurs « hp » sont des ch.
- Sources (demande de Max) : toutes dans « À propos » (repliées par marque), aucune liste sur les autres pages, seulement `<LienSources groupe="porsche-911" />`
  en bas. Elles restent saisies dans chaque fichier de data/. Le crédit des photos (auteur, licence) reste sous chaque photo : les licences l'exigent.
- Menu (demande de Max) : « Recherche » et « À propos ». « Marques » n'y est plus (bouton de l'accueil et pied de page).
- Recherche : /recherche, tout se passe dans le navigateur (lib/recherche.ts, index dressé à la construction, corrige les fautes de frappe).
- Vidéos (idée de Max) : `data/videos.json`, clé `marque/modele`, section « En vidéo » de la fiche modèle (cachée si vide). En français seulement,
  chaîne reconnue ou passionné sérieux, jamais une réplique, un jeu ou une vidéo remise en ligne par un tiers. Titre et chaîne vérifiés sur YouTube.
  Un lien vers YouTube, pas de lecteur intégré. `about` = génération ou version, avec le nom employé sur le site.
- Fiche modèle en onglets (demande de Max) : components/modele/OngletsFiche.tsx, liste `onglets` dans la page. Une seule section affichée à la fois, barre
  collée en haut, « Suite » en bas (fond noir, texte blanc : choix de Max). Tout lien `#…` ouvre l'onglet qui contient sa cible. Une section d'onglet = `<Section onglet …>` (titre lu, non affiché).
- Comparaison des versions (demande de Max, essai sur la Taycan) : components/modele/Comparateur.tsx, données dans data/comparaisons/<marque>-<modele>.json
  (absent = pas de comparaison). Toujours face à la version de base de la MÊME génération, jamais à une voiture d'une autre époque. Différences en rouge
  (`--rouge`, qui ne suit pas la couleur de la marque). Valeur sans source = null. Puissance, couple, 0-100, vitesse et poids viennent de `engines`.
  Vues transparentes : `node scripts/schemas/dessiner.mjs <marque>-<modele> <three.min.js>` (réglages `schema` par version, silhouettes dans formes.mjs) ;
  à relancer après tout changement de `schema`, le script écrit aussi `points`.
- Comparaison de la 911 : une génération à la fois, `nom` et `slug` propres quand un restylage change la version de base (« 992, avant 2024 » / « 992, depuis 2024 »),
  `forme` = silhouette du dessin. Couple, cylindrée, boîte : à remplir dans `engines`. Les numéros du dessin s'écartent tout seuls (`ecarter`).
  Les huit générations y sont. Avant 1998 : silhouettes `porsche-911-993`, `-964`, `-g`, `-f`, options `refroidiAir` et `torsion`. `dessiner.mjs` accepte en 3e
  argument des débuts d'identifiants (« 993,964 ») pour ne redessiner que ceux-là.
- Comparaison Boxster et Cayman : groupes 986-1, 986-2, 987-1, 987-2, 981, 718. Silhouettes à moteur central par `centrale()` dans formes.mjs (la 718 reprend
  celles de la 981), option `cylindres` (4 pour les 718 turbo, 6 sinon). La 718 GTS 2.5 fait 269 kW : 365 ch partout (la brochure), pas 366.
- Comparaison du Cayenne : groupes 9pa-1, 9pa-2, 92a, 9ya-1, 9ya-2, e4. Silhouettes de SUV par `suv()` dans formes.mjs (`moteur: "avant"`, `cylindres` 6 ou 8, `hybride` = batterie
  sous le coffre). `schema.forme` change la silhouette d'une seule version (Turbo GT : `porsche-cayenne-9ya-coupe`). La S de 2023 fait 349 kW : 474 ch (fiche officielle), pas 475.
- Comparaison de la Panamera : groupes 970-1, 970-2, 971, 976. Silhouettes par `berline()` dans formes.mjs ; `integrale: false` dans `schema` dessine une voiture à roues arrière motrices.
- Comparaison du Macan : groupes 95b-1, 95b-2, 95b-3 (essence), xab (électrique, avec `reperes` propres : moteurs, batterie). `cylindres: 4` avec un moteur avant dessine un quatre-cylindres en ligne.
  La base de 2018 fait 180 kW en Europe : 245 ch (lancement européen de Porsche), pas 253.
- Comparaison des 924, 944, 968 et 928 : une période par modèle, sauf la 928 (« 928 et 928 S » / « S4, GT et GTS »). Silhouettes par `transaxle()` dans formes.mjs : moteur à l'avant,
  boîte devant l'essieu arrière. Les fiches de Philip Raby recopient des freins de 282 / 289 mm partout : pour les S2, Turbo et 928, suivre les tableaux EBC, Design 911 et Excellence.
- Comparaison de la 356 (groupes a, b, c ; base = la 1600, la 1300 n'ayant duré que deux ans) et de la 914 (une seule période). Silhouettes `goutte()` et `porsche-914` dans formes.mjs ;
  options `tambours` (freins à tambour), `torsion: "travers"` (356) ou `"avant"` (914). La photo `356-b` est une Carrera 2. Sans tableau fiable, une case reste vide : ne pas la remplir par déduction.
- Comparaison des 912, 959 et voitures de course (911 GT1, 917, 908, 935, 962, 919) : silhouettes `proto()` (prototypes, `ouvert` = spyder) et `plate()` (935) dans formes.mjs, options `refroidiAir: "dessus"`
  (ventilateur couché), `enV` (V4 de la 919), `cylindres` jusqu'à 12. Ligne « Structure » (`structure`) pour le châssis. Les 550, 718, 804, 904, 906, 936, 956, 963, RS Spyder, 918 et Carrera GT n'ont pas de comparaison :
  une seule version, ou trop peu de chiffres sûrs.
