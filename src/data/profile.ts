/**
 * Source de données centralisée du portfolio.
 *
 * Contenu repris du profil LinkedIn (export PDF, décembre 2026).
 * Ne rien ajouter qui ne soit pas confirmé.
 */

export type SocialKey = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  key: SocialKey;
  label: string;
  href: string;
}

export type Contract = 'CDI' | 'CDD' | 'Alternance' | 'Stage' | 'Freelance';

/**
 * Logo dans /public/logos (sinon, initiales), en WebP 80×80 px (2× l'affichage) pour limiter le poids.
 * `full: true` pour une icône carrée à fond plein (remplit le cadre sans marge).
 */
export interface Logo {
  src: string;
  full?: boolean;
}

export interface Experience {
  company: string;
  role: string;
  /** Type de contrat (masqué si non renseigné). */
  contract?: Contract;
  logo?: Logo;
  location?: string;
  start: string;
  end?: string; // vide = « Aujourd'hui »
  summary?: string;
  missions?: string[];
  stack?: string[];
}

/** Certification enregistrée au RNCP (France Compétences). */
export interface Rncp {
  code: string; // ex. « RNCP38778 »
  level: number; // niveau de qualification (5 = Bac +2, 6 = Bac +3/4, 7 = Bac +5)
}

export interface Education {
  /** Intitulé officiel (titre RNCP lorsqu'il existe). */
  title: string;
  school: string;
  rncp?: Rncp;
  location?: string;
  logo?: Logo;
  start?: string;
  end: string;
  description?: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const profile = {
  name: 'Antoine Cuvilliez',
  role: 'Développeur web',
  location: 'Douai, Hauts-de-France',
  /** Accroche courte affichée sous le titre de l'accueil. */
  tagline:
    'Je développe des applications web qui simplifient le quotidien des équipes qui les utilisent, du front en React.js au back-end en Laravel.',
  /** Description utilisée pour le SEO par défaut. */
  description:
    'Portfolio d’Antoine Cuvilliez, développeur web chez COMLINK : parcours, compétences (React.js, Laravel, API REST) et projets.',
  email: 'antoine.cuvilliez@outlook.fr',
  /** Photo de profil dans /public, carrée de préférence (laisser vide pour la masquer). */
  photo: '',
  /** Chemin du CV dans /public (laisser vide pour masquer le lien). */
  resume: '/cv-antoine-cuvilliez.pdf',
  /** Affiche le badge « Disponible pour de nouvelles opportunités ». */
  available: false,
};

export const socials: SocialLink[] = [
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/antoine-cuvilliez/' },
  { key: 'github', label: 'GitHub', href: 'https://github.com/AntoineCvlz' },
  { key: 'email', label: 'E-mail', href: `mailto:${profile.email}` },
];

/** Compétences confirmées uniquement (LinkedIn). */
export const skills: SkillGroup[] = [
  { label: 'Frontend', items: ['React.js'] },
  { label: 'Backend', items: ['Laravel', 'API REST'] },
  { label: 'Langues', items: ['Anglais (B2)', 'Espagnol (B1)'] },
];

const LOGOS = {
  comlink: { src: '/logos/comlink.webp' },
  bilsDeroo: { src: '/logos/bils-deroo.webp', full: true },
  cesi: { src: '/logos/cesi.webp', full: true },
  saintLuc: { src: '/logos/saint-luc.webp' },
  oskab: { src: '/logos/oskab.webp', full: true },
  // Emblème seul (le logo complet est trop horizontal pour un cadre carré).
  arthurRimbaud: { src: '/logos/arthur-rimbaud.webp', full: true },
} satisfies Record<string, Logo>;

/**
 * Du plus récent au plus ancien.
 * Les postes consécutifs d'une même entreprise sont regroupés dans la timeline.
 */
export const experiences: Experience[] = [
  {
    company: 'COMLINK',
    role: 'Développeur web',
    contract: 'CDI',
    logo: LOGOS.comlink,
    location: 'Carvin',
    start: 'Oct. 2026',
  },
  {
    company: 'COMLINK',
    role: 'Développeur web',
    contract: 'Alternance',
    logo: LOGOS.comlink,
    location: 'Carvin',
    start: 'Août 2023',
    end: 'Oct. 2026',
  },
  {
    company: 'Groupe Bils-Deroo',
    role: 'Développeur d’applications web',
    contract: 'Stage',
    logo: LOGOS.bilsDeroo,
    location: 'Sin-le-Noble',
    start: 'Janv. 2023',
    end: 'Janv. 2023',
  },
  {
    company: 'SET',
    role: 'Développeur web',
    contract: 'Stage',
    location: 'Cambrai',
    start: 'Juin 2022',
    end: 'Juin 2022',
  },
  {
    company: 'OSKAB',
    role: 'Responsable web',
    contract: 'Stage',
    logo: LOGOS.oskab,
    location: 'Wasquehal',
    start: 'Juin 2019',
    end: 'Juin 2019',
    summary:
      'Stage facultatif pour comprendre le fonctionnement de la partie web de l’entreprise.',
  },
];

/** Du plus récent au plus ancien. */
export const education: Education[] = [
  {
    title: 'Manager en architecture et applications logicielles des systèmes d’information',
    school: 'CESI',
    rncp: { code: 'RNCP38778', level: 7 },
    location: 'Lille',
    logo: LOGOS.cesi,
    start: 'Oct. 2024',
    end: 'Oct. 2026',
  },
  {
    // Parcours débuté en août 2023 : fiche RNCP31678 (remplacée par RNCP37873
    // pour les parcours débutés à partir du 18/12/2023). À vérifier sur le diplôme.
    title: 'Concepteur développeur d’applications (Bachelor)',
    school: 'CESI',
    rncp: { code: 'RNCP31678', level: 6 },
    location: 'Lille',
    logo: LOGOS.cesi,
    start: 'Août 2023',
    end: 'Oct. 2024',
  },
  {
    title: 'BTS Services informatiques aux organisations, option B « Solutions logicielles et applications métiers » (SLAM)',
    school: 'Ensemble Saint Luc',
    rncp: { code: 'RNCP35340', level: 5 },
    location: 'Cambrai',
    logo: LOGOS.saintLuc,
    start: 'Sept. 2021',
    end: 'Juin 2023',
  },
  {
    title: 'Baccalauréat général',
    school: 'Lycée Arthur Rimbaud',
    location: 'Sin-le-Noble',
    logo: LOGOS.arthurRimbaud,
    start: 'Sept. 2018',
    end: 'Juil. 2021',
  },
];

export const certifications: string[] = [
  'MOOC ANSSI',
  'Atelier RGPD',
  'Certification Voltaire',
  'PIX',
  'Cambridge English Certificate',
];

export const navigation = [
  { label: 'Projets', href: '/projets' },
  { label: 'Parcours', href: '/parcours' },
  { label: 'À propos', href: '/a-propos' },
];
