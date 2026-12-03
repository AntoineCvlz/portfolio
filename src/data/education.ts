import { LOGOS } from './logos';
import type { Education, Text } from './types';

/**
 * Formations, du plus récent au plus ancien. Dates au format « AAAA-MM ».
 * Les intitulés français sont les titres officiels ; l'anglais en donne la traduction.
 */
export const education: Education[] = [
  {
    title: {
      fr: 'Manager en architecture et applications logicielles des systèmes d’information',
      en: 'Information Systems Software Architecture and Applications Manager',
    },
    school: 'CESI',
    rncp: { code: 'RNCP38778', level: 7 },
    location: 'Lille',
    logo: LOGOS.cesi,
    start: '2024-10',
    end: '2026-10',
  },
  {
    // Parcours débuté en août 2023 : fiche RNCP31678 (remplacée par RNCP37873
    // pour les parcours débutés à partir du 18/12/2023). À vérifier sur le diplôme.
    title: {
      fr: 'Concepteur développeur d’applications (Bachelor)',
      en: 'Application Designer and Developer (Bachelor)',
    },
    school: 'CESI',
    rncp: { code: 'RNCP31678', level: 6 },
    location: 'Lille',
    logo: LOGOS.cesi,
    start: '2023-08',
    end: '2024-10',
  },
  {
    title: {
      fr: 'BTS Services informatiques aux organisations, option B « Solutions logicielles et applications métiers » (SLAM)',
      en: 'BTS (two-year higher national diploma) in IT Services for Organisations, software solutions and business applications track (SLAM)',
    },
    school: 'Ensemble Saint Luc',
    rncp: { code: 'RNCP35340', level: 5 },
    location: 'Cambrai',
    logo: LOGOS.saintLuc,
    start: '2021-09',
    end: '2023-06',
  },
  {
    title: { fr: 'Baccalauréat général', en: 'French general baccalaureate (high school diploma)' },
    school: 'Lycée Arthur Rimbaud',
    location: 'Sin-le-Noble',
    logo: LOGOS.arthurRimbaud,
    start: '2018-09',
    end: '2021-07',
    // Intitulés officiels de la réforme du bac 2021 (spécialités, option facultative, section).
    description: {
      fr: 'Spécialités Mathématiques et Physique-chimie (Numérique et sciences informatiques en première). Option Mathématiques expertes, section européenne anglais.',
      en: 'Majors in Mathematics and Physics-Chemistry (plus Computer Science in the penultimate year). Advanced Mathematics option, English European section.',
    },
  },
];

export const certifications: Text[] = [
  'MOOC ANSSI',
  { fr: 'Atelier RGPD', en: 'GDPR workshop' },
  'Certification Voltaire',
  'PIX',
  'Cambridge English Certificate',
];
