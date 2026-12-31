# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personnes qui cherchent un psychologue, à Sceaux et dans les communes voisines ou en visio, et qui veulent savoir à qui elles s'adressent, comment le travail se passe, combien il coûte, puis réserver. Beaucoup arrivent par une recherche, sur mobile, directement sur une page de thérapie ou un article.

Public secondaire : lecteurs du blog et utilisateurs des outils (questionnaires, calcul du sommeil).

Ne pas préciser davantage qui est reçu, ni pour quels motifs, dans la présentation du praticien.

## Product Purpose

Site du cabinet de Nicolas Devaux, psychologue clinicien. Il présente sa pratique et mène à la prise de rendez-vous en ligne sur Perfactive. Réussite : une personne comprend la psychothérapie intégrative et prend rendez-vous.

## Positioning

Une psychothérapie intégrative : plusieurs approches, que le psychologue mobilise selon les besoins de la personne. Elle inclut les avancées de divers champs de la psychologie ; les TCC et l'ACT en font partie, elles n'en sont pas le socle. C'est ce que l'accueil doit faire comprendre en premier (confirmé le 31/12/2026).

## Operating Context

- Cabinet au 63 rue Houdan, 92330 Sceaux (RER B), et consultations en visio.
- Première séance : la personne explique ses difficultés, les pistes possibles sont analysées ensemble, un travail adapté est proposé.
- Réservation : https://perfactive.fr/nicolas-devaux/book, aussi intégrée à `/consulter/`. Ne jamais mentionner Doctolib.

## Capabilities and Constraints

- Astro 7, Tailwind 4, Alpine et React ; hébergement Cloudflare.
- Tarifs, horaires, adresse et identifiants : une seule source, `src/consts.ts`. État du cabinet : `src/data/consultation-availability.ts` ; l'état « cabinet complet » doit rester géré.
- Conserver les URL, balises, données structurées et le suivi Umami (`data-track-*`).
- Les réponses aux outils ne quittent pas le navigateur.
- Mon Soutien Psy est fermé aux nouveaux patients.

## Brand Commitments

- Nom : Nicolas Devaux, psychologue clinicien.
- Voix : première personne, vouvoiement, phrases simples, ton posé, aucune promesse de résultat.
- Textes de l'accueil conservés mot pour mot (décision du 31/12/2026).
- Univers visuel demandé par le propriétaire : `craft-making-coptic-exposed-binding`, pour tout le site, page par page après l'accueil.
- Sujets exclus : motifs de consultation dans la présentation, cheminement personnel, techniques d'activation de la conscience.

## Evidence on Hand

- Portrait : `src/assets/nicolas-devaux-portrait.webp` (seul portrait disponible).
- Cabinet : `src/assets/cabinet-salon.webp`, `cabinet-1.webp`, `cabinet-2.webp`.
- Diplômes et parcours : `src/pages/nicolas-devaux-psychologue.astro`.
- Aucun témoignage ni chiffre de résultat : ne pas en inventer.

## Product Principles

1. Le lien entre les approches compte plus que leur liste.
2. Prix, durée et lieu sont visibles avant de réserver.
3. Rien n'est caché : ce que le site affirme est vérifiable.
4. Une page se lit sans connaître les sigles.

## Accessibility & Inclusion

WCAG 2.2 AA : contraste, focus visible, clavier, libellés, mouvement réduit. Orientation vers le 3114 et le 15 dans le pied de page.
