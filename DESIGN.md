---
name: "Nicolas Devaux, psychologue"
description: "Deux plats de noyer tiennent des pages de papier : un site calme, composé comme un livre."
world: "craft-making-coptic-exposed-binding"
colors:
  brand: "#4a3420"
  brand-hover: "#2f2013"
  brand-ink-on: "#f6ecda"
  board: "#684a30"
  on-board: "#f6ecda"
  oak: "#d9b987"
  oak-hover: "#e8cda2"
  surface-page: "#f1ebdf"
  surface-raised: "#faf6ee"
  surface-muted: "#e9e0cf"
  surface-accent: "#e4d8c3"
  ink-primary: "#3d3022"
  ink-secondary: "#4d3f2f"
  ink-tertiary: "#6b5a45"
  border-subtle: "#ddd0ba"
  border-strong: "#bda98a"
  border-control: "#86704f"
  warning-surface: "#fef3c7"
  warning-border: "#b45309"
  warning-ink: "#92400e"
  danger: "#93000a"
  danger-surface: "#ffdad6"
typography:
  phrase:
    fontFamily: "Castoro, ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.5rem, 6vw, 5.375rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  h1:
    fontFamily: "Castoro, ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2.25rem, 2.4vw + 1.25rem, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  h2-section:
    fontFamily: "Castoro, ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(1.875rem, 1.4vw + 1.35rem, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  row-title:
    fontFamily: "Castoro, ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "1.625rem"
    fontWeight: 400
    lineHeight: 1.25
  h3:
    fontFamily: "Castoro, ui-serif, Georgia, 'Times New Roman', serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body-lg:
    fontFamily: "Gentium Book Plus, ui-serif, Georgia, serif"
    fontSize: "1.3125rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Gentium Book Plus, ui-serif, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "'kern', 'lnum'"
  label:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.3
  button-lg:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.375
  button-md:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.375
rounded:
  sm: "2px"
  md: "2px"
  lg: "3px"
  xl: "3px"
  2xl: "3px"
spacing:
  gutter-mobile: "1rem"
  gutter-sm: "1.5rem"
  gutter-lg: "2rem"
  column-gap: "4rem"
  row: "2rem"
  section-mobile: "4rem"
  section: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.brand-ink-on}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.lg}"
    padding: "16px 32px"
    height: "60px"
  button-primary-hover:
    backgroundColor: "{colors.brand-hover}"
  button-board:
    backgroundColor: "{colors.oak}"
    textColor: "{colors.ink-primary}"
    typography: "{typography.button-lg}"
    rounded: "{rounded.lg}"
    padding: "16px 32px"
    height: "60px"
  button-board-hover:
    backgroundColor: "{colors.oak-hover}"
  button-secondary:
    textColor: "{colors.ink-primary}"
    typography: "{typography.button-md}"
    rounded: "{rounded.lg}"
    padding: "12px 20px"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.surface-muted}"
  walnut:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
  portrait-vignette:
    width: "144px"
    rounded: "2px"
  menu-panel:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.xl}"
    width: "16rem"
---

# Design System: Nicolas Devaux, psychologue

## Overview

**Creative North Star: "Le livre relié en noyer"**

Deux plats de noyer veiné, l'en-tête et le pied de page, tiennent des pages de papier. Sur le bois, un titre et le menu ; sur le papier, tout ce qui se lit. Le matériau donne le caractère, le texte fait le reste.

Le site est calme et contient peu d'éléments. Chaque section dit une chose, avec un titre, un texte et au plus un bouton de réservation. Les contenus répétés sont des lignes séparées par des filets, comme une table des matières, et le visage de Nicolas Devaux reste une petite vignette à côté de son nom.

Le système refuse le grand portrait et les cartes à icônes habituels chez les psychologues en ligne. Il n'a qu'un thème, clair.

**Key Characteristics:**

- Noyer aux deux extrémités de la page, papier et lin entre les deux.
- Un veinage discret, horizontal, qui se raccorde de l'en-tête au bandeau.
- Trois voix : Castoro pour les titres, Gentium Book Plus pour lire, Alegreya Sans pour agir et pour les repères pratiques.
- Des lignes réglées plutôt que des cartes.
- Des angles presque vifs (2 à 3 px) et des surfaces à plat.

## Colors

Une palette de matériaux, bois, papier, lin et encre brune, sans couleur vive en dehors des états d'alerte.

### Primary

- **Noyer foncé** (`brand`, #4a3420) : bouton de réservation sur le papier, liens, contour de focus sur le papier. Au survol, `brand-hover` (#2f2013). Son texte est crème (`brand-ink-on`, #f6ecda ; contraste 9,9:1).
- **Noyer** (`board`, #684a30) : fond des plats de bois, sous la texture. Son texte est crème (`on-board`, #f6ecda ; contraste 6,9:1).

### Secondary

- **Chêne** (`oak`, #d9b987) : bouton posé sur le noyer, avec une encre foncée (contraste 6,8:1). Au survol, `oak-hover` (#e8cda2). C'est aussi la couleur de la sélection de texte.

### Neutral

- **Papier** (`surface-page`, #f1ebdf) : fond de toutes les pages.
- **Papier clair** (`surface-raised`, #faf6ee) : panneaux de menu et encadrés posés au-dessus de la page.
- **Papier ombré** (`surface-muted`, #e9e0cf) : survols, citations bibliographiques, état répondu des questionnaires.
- **Lin** (`surface-accent`, #e4d8c3) : aplats de section, comme « Horaires et tarifs ». `surface-footer` et `info-surface` portent la même valeur ; malgré son nom, `surface-footer` n'est pas le fond du pied de page.
- **Encre** (`ink-primary`, #3d3022) : titres et données importantes. `ink-secondary` (#4d3f2f) pour le texte courant, `ink-tertiary` (#6b5a45) pour les précisions (5,6:1 sur le papier, 4,7:1 sur le lin).
- **Filet** (`border-strong`, #bda98a) : lignes réglées et séparations de section. `border-subtle` (#ddd0ba) à l'intérieur des panneaux.
- **Contour de commande** (`border-control`, #86704f) : champs, cercles de réponse, filtres et boutons secondaires. Au moins 3:1 sur papier et sur lin.

### États

- **Ambre** (`warning-surface` #fef3c7, `warning-border` #b45309, `warning-ink` #92400e) : cabinet complet, réponse manquante ou durée hors limite. C'est un rappel, pas une erreur.
- **Rouge** (`danger` #93000a sur `danger-surface` #ffdad6) : bouton qui efface les réponses d'un outil.

### Valeurs hors jetons

Ces valeurs sont volontairement écrites à part. Elles ne servent pas ailleurs.

- **Image de partage** : dégradé de papier `rgba(241,235,223,…)`, de 0,98 à 0,04, dans `opengraph-image.tsx`. Les autres couleurs de ces images sont recopiées des jetons dans `src/utils/og/theme.ts`, et doivent les suivre.
- **Exercice de respiration** : blancs translucides, `rgb(217 185 135 / …)`, `rgb(74 52 32 / …)`, vert d'eau `rgb(118 162 148 / 0.95)` et ombres `rgb(39 48 43 / …)`, dans `content.css`.
- **Impression des outils** : fond `#fff`, pour ne pas encrer la feuille.

### Named Rules

**La règle du bois et du papier.** Le bouton de chêne se pose uniquement sur le noyer, le bouton noyer foncé uniquement sur le papier ou le lin. Inversés, les deux disparaissent dans leur fond (1,5:1 et 1,6:1).

**La règle des deux plats.** Le noyer habille l'en-tête, le bandeau de titre qui le prolonge et le pied de page. Entre les deux, tout est papier ou lin.

## Typography

**Display Font:** Castoro (repli ui-serif, Georgia, Times New Roman)
**Body Font:** Gentium Book Plus (repli ui-serif, Georgia)
**Label Font:** Alegreya Sans (repli ui-sans-serif, system-ui)

**Character:** Deux serifs de livre, l'une pour les titres et l'autre pour la lecture, et une sans humaniste pour tout ce qui se clique ou se consulte. Castoro n'existe ici qu'en graisse 400 et le faux gras est désactivé (`font-synthesis-weight: none`).

### Hierarchy

- **Phrase** (400, 40 à 86 px, 1.08) : le titre du bandeau de l'accueil, « Nicolas Devaux, psychologue clinicien », sur 14em au plus. Pas d'accroche.
- **H1** (400, 36 à 60 px, 1.1) : titre des pages intérieures, en crème sur le noyer ; en encre sur le papier pour les articles. Sur l'accueil, le h1 est le nom et la profession, dans le bandeau (style Phrase).
- **H2 de section** (400, 30 à 44 px, 1.2) : un par section.
- **Titre de ligne** (400, 26 px, 1.25) : approches, outils, articles. Les questions de la FAQ descendent à 22 px.
- **H3** (400, 24 px, 1.3) : titres de second rang dans une page.
- **Texte d'introduction** (400, 21 px, 1.65) : un paragraphe par section, sur 36rem au plus.
- **Texte courant** (400, 18 px, 1.6) : le reste. Dans les pages intérieures, 19 px sur 42rem au plus.
- **Libellé** (Alegreya Sans, 500 ou 700, 16 à 20 px) : menu, boutons, liens d'action, horaires, tarifs, dates. Les prix passent en Castoro, à 36 px.

### Named Rules

**La règle du titre seul.** Un titre se présente sans rien au-dessus : ni numéro, ni petit libellé, ni petites capitales. Les chiffres servent uniquement à ordonner de vraies étapes, comme les trois temps de la première séance.

**La règle des chiffres alignés.** Prix, horaires et dates utilisent les chiffres alignés (`lnum`), et des chiffres tabulaires (`tabular-nums`) dans les colonnes.

**La règle de l'espace fine.** Une espace fine insécable précède « : ; ? ! » et borde l'intérieur des guillemets français. `src/middleware.ts` la pose dans le texte de toutes les pages ; il suffit d'écrire une espace ordinaire. Les îlots React sont exclus : l'espace insécable s'y écrit à la main.

## Layout

La page tient dans une largeur commune de 80rem, avec des marges latérales de 1rem, 1.5rem dès 640 px et 2rem dès 1024 px. En-tête, sections et pied de page partagent ces bords. Les articles se limitent à 1120 px.

À partir de 1024 px, la composition courante est une grille d'un tiers et deux tiers : titre à gauche, contenu à droite, séparés par 4rem. Le texte des pages intérieures reprend cette colonne de droite. Le haut de l'accueil, les tarifs et l'introduction des outils utilisent deux moitiés. Dessous, tout passe sur une colonne, dans l'ordre de lecture.

Les sections respirent : 4rem en haut et en bas sur mobile, 7rem dès 768 px. Elles se distinguent par un filet de pleine largeur ou par un aplat de lin. Les lignes d'une liste ont 2rem de part et d'autre du filet.

Les points de rupture sont 640, 768, 1024, 1280 et 1440 px. Le menu complet apparaît à 1280 px ; avant, un bouton ouvre un panneau latéral. Sur mobile, les grands boutons prennent toute la largeur et chaque cible tactile fait au moins 44 px de haut.

**La règle du peu.** Chaque section porte une idée et au plus un bouton de réservation. Avant d'ajouter un élément, chercher celui qu'il remplace.

## Elevation & Depth

Les surfaces sont à plat. La profondeur vient des matières : le noyer, le papier, le lin et le papier clair des panneaux. Les ombres signalent seulement ce qui passe réellement au-dessus de la page.

### Shadow Vocabulary

- **Bouton** (`0 1px 2px rgb(0 0 0 / 0.06)`) : relief minimal du bouton noyer foncé. Le bouton de chêne n'a pas d'ombre.
- **Panneau de menu** (`0 1px 0 rgb(0 0 0 / 0.03), 0 20px 40px -20px rgb(0 0 0 / 0.08)`) : menu « Approches ».
- **En-tête défilé** (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`) : en-tête collant après 50 px de défilement.
- **Bouton flottant** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`) : réservation sur mobile, une fois le haut de page dépassé.

## Shapes

Les angles sont presque vifs, comme un plat de bois ou une page coupée : 2 px pour les images, 3 px pour les boutons et les panneaux. Les échelons `lg`, `xl` et `2xl` valent tous 3 px, pour qu'aucun composant ne s'arrondisse davantage.

Le filet d'un pixel est la forme récurrente. Il sépare les lignes et les sections. Les photos sont rectangulaires : portrait entier, jamais recadré, 3:2 pour le cabinet et les bandeaux. Le cercle est réservé aux réponses des questionnaires.

Les icônes sont fonctionnelles, au trait de 1,5 px, en 16, 20 ou 24 px : un chevron pour ouvrir, trois barres pour le menu. Elles n'illustrent jamais une idée.

## Components

### Plat de noyer (`.walnut`)

Le signe distinctif du site. Fond #684a30 sous la texture `src/assets/textures/noyer.webp`, affichée en 1920 × 900 px, veinage horizontal, texte crème. L'en-tête mesure 5rem de haut ; le bandeau posé dessous décale la texture d'autant (`--walnut-shift: -5rem`) pour que le veinage se raccorde. Le focus y devient crème.

La texture est procédurale : `.impeccable/build/noyer.mjs` la génère sans image source. Le veinage reste discret, il doit se sentir avant de se voir.

### Buttons

Francs et rares. Alegreya Sans gras, angles de 3 px, transition de 160 ms en `cubic-bezier(0.16, 1, 0.3, 1)`, léger appui à l'activation (échelle 0,99) si les animations sont permises.

- **Tailles** : 60 px de haut et texte de 20 px pour l'action principale d'une section ; 48 px et 18 px dans les menus ; 44 px et 16 px dans l'en-tête.
- **Sur papier ou lin** (`primary`) : noyer foncé, texte crème ; #2f2013 au survol.
- **Sur noyer** (`board`) : chêne, encre foncée ; #e8cda2 au survol.
- **Secondaire** (`secondary`) : fond transparent, filet `border-control` ; filet noyer foncé et fond papier ombré au survol. Il remplace le bouton principal sur papier quand la réservation est réservée aux patients déjà suivis.
- **Discret** (`ghost`) : sans filet, papier ombré au survol. Pour les commandes d'interface.
- **Focus** : contour de 2 px à 3 px de distance, noyer foncé sur papier, crème sur noyer.
- **Désactivé** : opacité de 50 %.

À côté du bouton principal, une ligne donne la durée, le prix et le lieu : « 45 min · 80 € · au cabinet ou en visio ».

### Liens

Noyer foncé, toujours soulignés dans le texte. Les liens d'action (« En savoir plus ») sont en Alegreya Sans gras de 18 px. Sur le noyer, les liens de menu sont crème et se soulignent au survol.

### Lignes réglées

La forme de toute liste : approches, outils, horaires, tarifs, articles. Un filet `border-strong` d'un pixel sépare les lignes, sans fond ni cadre. Pour les approches et les outils, le lien du titre couvre toute la ligne, le titre se souligne au survol et le focus entoure la ligne entière.

Les horaires et les tarifs mettent le libellé à gauche et la valeur à droite. Les articles récents se placent en trois colonnes, avec le filet au-dessus de chacun.

### FAQ

Des lignes réglées qui s'ouvrent. Question en Castoro de 22 px, chevron de 20 px à droite qui pivote, une seule réponse ouverte à la fois. La réponse apparaît en fondu (200 ms).

### Navigation

L'en-tête de noyer reste collé en haut de page. Sur l'accueil, il ne montre d'abord que le menu ; le nom et le bouton de chêne apparaissent une fois le haut de page dépassé. Le menu « Approches » ouvre un panneau de papier clair de 16rem. Sous 1280 px, un panneau de 20rem au plus glisse depuis la droite en 300 ms, sur un voile d'encre à 50 %.

Le pied de page est le second plat : nom, présentation, numéros d'urgence, trois colonnes de liens, bouton de chêne et mentions légales.

### Vignette du portrait

La photo entière, jamais recadrée : 112 px de large sur mobile et 144 px dès 768 px sur l'accueil. Le plus grand usage est de 160 px, sur la page « À propos ».

### Champs et réponses

Les champs de saisie ont un fond transparent, un filet et des angles de 3 px ; le filet passe au noyer foncé au focus, une valeur hors limite se signale en ambre, sous le champ. Les réponses des questionnaires sont des cercles de 40 px (36 px dès 640 px), pleins en noyer foncé une fois choisis. Une question oubliée se signale en ambre.

## Do's and Don'ts

### Do:

- **Garder le calme.** Peu d'éléments par écran, de grands espaces (7rem par section), une idée à la fois.
- **Poser le bouton de chêne (#d9b987) sur le noyer** et le bouton noyer foncé (#4a3420) sur le papier ou le lin.
- **Présenter toute liste en lignes réglées**, séparées par un filet d'un pixel (#bda98a).
- **Garder le portrait en petite vignette** : 144 px sur l'accueil, 160 px au plus ailleurs, photo entière.
- **Garder le veinage discret**, horizontal et raccordé entre l'en-tête et le bandeau.
- **Passer par les jetons** de `src/styles/global.css` pour toute couleur, hors des trois exceptions listées dans Colors.
- **Respecter la réduction des animations** : ni déplacement, ni défilement animé quand elle est demandée.

### Don't:

- **Ne pas représenter de couture en chaîne**, ni fil, ni points, ni ligne qui l'évoque. Refus du propriétaire, sans exception.
- **Ne pas charger les pages** pour les rendre plus riches.
- **Ne pas agrandir le portrait**, ni en faire l'image principale d'une page.
- **Ne pas placer de numéro, de petit libellé ou de petites capitales au-dessus d'un titre.**
- **Ne pas ajouter d'icône décorative.** Une icône commande quelque chose ou n'existe pas.
- **Ne pas enfermer une liste dans des cartes.**
- **Ne pas poser le chêne sur le papier, ni le noyer foncé sur le noyer.**
- **Ne pas mettre Castoro en gras** : la graisse n'existe pas dans le site.
