import { LOGOS } from './logos';
import type { Education } from './types';

/** Formations, du plus récent au plus ancien. */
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
    // Intitulés officiels de la réforme du bac 2021 (spécialités, option facultative, section).
    description:
      'Spécialités Mathématiques et Physique-chimie (Numérique et sciences informatiques en première). Option Mathématiques expertes, section européenne anglais.',
  },
];

export const certifications: string[] = [
  'MOOC ANSSI',
  'Atelier RGPD',
  'Certification Voltaire',
  'PIX',
  'Cambridge English Certificate',
];
