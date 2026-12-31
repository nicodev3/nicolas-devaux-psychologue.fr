// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.

export const SITE_NAME = "Nicolas Devaux, psychologue clinicien";
export const SITE_TITLE =
  "Nicolas Devaux | Psychologue clinicien, TCC et ACT";

/** Adresse complète du cabinet (une ligne). */
export const CABINET_ADDRESS_LINE = "63 rue Houdan, 92330 Sceaux";

/**
 * Lien Google Maps (itinéraire / fiche lieu).
 * Doublon figé dans `BaseHead.astro` (`hasMap`, script `is:inline`) : garder la même URL.
 */
export const GOOGLE_MAPS_CABINET_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(CABINET_ADDRESS_LINE);

/** URL d'intégration carte (iframe Google Maps, sans clé API). */
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(`${CABINET_ADDRESS_LINE}, France`) +
  "&hl=fr&z=17&output=embed";

/** Villes voisines du cabinet (formulations courtes sur le site). */
export const NEARBY_CITIES =
  "Antony, Bourg-la-Reine, Châtenay-Malabry et Fontenay-aux-Roses";

/** Communes desservies — page locale et maillage SEO (psychologue Sceaux et alentours). */
export const SERVED_CITIES_LABEL =
  "Sceaux, Le Plessis-Robinson, Antony, Bourg-la-Reine, Châtenay-Malabry, Fontenay-aux-Roses, Bagneux, Cachan et L'Haÿ-les-Roses";

/** Meta homepage — marque + approches (le local SEO est sur /psychologue-sceaux/). */
export const SITE_DESCRIPTION =
  "Nicolas Devaux, psychologue clinicien : psychothérapie intégrative (dont TCC et ACT), au cabinet à Sceaux ou en visioconférence.";

/** URL unique « Prendre rendez-vous » (réservation en ligne Perfactive). */
export const BOOKING_URL = "https://perfactive.fr/nicolas-devaux/book";

/** Durée et prix d'une consultation individuelle, au cabinet comme en visio. */
export const SESSION_DURATION = "45 min";
export const SESSION_PRICE = "80\u00a0€";

/** Raison sociale (entreprise individuelle). */
export const LEGAL_ENTITY_NAME = "Nicolas Devaux — EI";

/** Numéro SIRET de l'entreprise individuelle. */
export const SIRET_NUMBER = "75103269900033";

/** Identifiants professionnels (site & pied de page). */
export const RPPS_NUMBER = "10008482910";

/** Numéro ADELI — renseigner une fois connu pour affichage automatique au pied de page. */
export const ADELI_NUMBER: string | null = null;

/** Email de contact du cabinet (schema.org, mentions légales). */
export const CONTACT_EMAIL = "ndevaux@gmail.com";

/**
 * Numéro WhatsApp Business, format international sans « + » ni espaces (ex. "33600000000").
 * Tant qu'il vaut null, le formulaire WhatsApp n'est pas affiché.
 */
export const WHATSAPP_NUMBER: string | null = "33629341367";

/** Jours d'ouverture en semaine (affichage). */
export const OPENING_WEEKDAYS_LABEL = "Lundi et mardi";

/** Plage horaire en semaine (affichage). */
export const OPENING_WEEKDAYS_HOURS = "8h00 – 19h00";

/** Vendredi : après-midi seulement (affichage). */
export const OPENING_FRIDAY_LABEL = "Vendredi";

/** Plage horaire du vendredi (affichage). */
export const OPENING_FRIDAY_HOURS = "14h00 – 18h00";

/** Samedi alterné (affichage). */
export const OPENING_SATURDAY_LABEL = "Samedi";

/** Plage horaire samedi (affichage). */
export const OPENING_SATURDAY_HOURS = "Un matin sur deux";

/** Rappel commun à toutes les plages horaires. */
export const OPENING_APPOINTMENT_NOTE = "Toutes les consultations ont lieu sur rendez-vous.";

/** Texte récapitulatif pour FAQ et contenus. */
export const OPENING_HOURS_TEXT =
  "le lundi et le mardi de 8h à 19h, le vendredi de 14h à 18h, et un samedi matin sur deux";

/** Tags du blog — valeurs autorisées et libellés français. */
export const BLOG_TAGS = [
  "sommeil",
  "act",
  "compassion",
  "etudiants",
  "therapies",
  "pleine-conscience",
  "couple",
  "consulter",
  "outils",
] as const;

export type BlogTag = (typeof BLOG_TAGS)[number];

export const BLOG_TAG_LABELS: Record<BlogTag, string> = {
  sommeil: "Sommeil",
  act: "ACT et ruminations",
  compassion: "Compassion",
  etudiants: "Étudiants et attention",
  therapies: "Thérapies",
  "pleine-conscience": "Pleine conscience",
  couple: "Thérapie de couple",
  consulter: "Consulter un psy",
  outils: "Outils pratiques",
};

/**
 * Schema.org — horaires d'ouverture du cabinet.
 * Pas de propriété non standard (`description`) : invalide pour OpeningHoursSpecification.
 * Le samedi est ouvert un matin sur deux et sur rendez-vous : il n'est pas
 * déclaré comme horaire hebdomadaire récurrent pour éviter de le présenter
 * comme ouvert tous les samedis dans les données structurées.
 */
export const OPENING_HOURS_SCHEMA = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday"],
    opens: "08:00",
    closes: "19:00",
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: "Friday",
    opens: "14:00",
    closes: "18:00",
  },
] as const;
