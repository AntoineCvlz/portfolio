/** Types des données du portfolio (voir les autres fichiers de src/data). */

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
