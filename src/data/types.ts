/** Types des données du portfolio (voir les autres fichiers de src/data). */

import type { Text } from '@/i18n/config';

export type { Text };

export type SocialKey = 'github' | 'linkedin' | 'email';

export interface SocialLink {
  key: SocialKey;
  label: Text;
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

/** Dates au format « AAAA-MM », affichées selon la langue (« Oct. 2026 » / « Oct 2026 »). */
export interface Experience {
  company: string;
  role: Text;
  /** Type de contrat (masqué si non renseigné), traduit à l'affichage. */
  contract?: Contract;
  logo?: Logo;
  location?: string;
  start: string;
  end?: string; // vide = « Aujourd'hui »
  summary?: Text;
  missions?: Text[];
  stack?: string[];
}

/** Certification enregistrée au RNCP (France Compétences). */
export interface Rncp {
  code: string; // ex. « RNCP38778 »
  level: number; // niveau de qualification (5 = Bac +2, 6 = Bac +3/4, 7 = Bac +5)
}

export interface Education {
  /** Intitulé officiel (titre RNCP lorsqu'il existe), avec sa traduction anglaise. */
  title: Text;
  school: string;
  rncp?: Rncp;
  location?: string;
  logo?: Logo;
  start?: string;
  end: string;
  description?: Text;
}

export interface SkillGroup {
  label: Text;
  /** `true` pour le groupe des langues parlées (exclu des technos mises en avant). */
  languages?: boolean;
  items: Text[];
}
