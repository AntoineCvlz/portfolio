import { LOGOS } from './logos';
import type { Experience } from './types';

/**
 * Du plus récent au plus ancien. Dates au format « AAAA-MM ».
 * Les postes consécutifs d'une même entreprise sont regroupés dans la timeline.
 * Ne rien ajouter qui ne soit pas confirmé.
 */
export const experiences: Experience[] = [
  {
    company: 'COMLINK',
    role: { fr: 'Développeur web', en: 'Web developer' },
    contract: 'CDI',
    logo: LOGOS.comlink,
    location: 'Carvin',
    start: '2026-10',
  },
  {
    company: 'COMLINK',
    role: { fr: 'Développeur web', en: 'Web developer' },
    contract: 'Alternance',
    logo: LOGOS.comlink,
    location: 'Carvin',
    start: '2023-08',
    end: '2026-10',
  },
  {
    company: 'Groupe Bils-Deroo',
    role: { fr: 'Développeur d’applications web', en: 'Web application developer' },
    contract: 'Stage',
    logo: LOGOS.bilsDeroo,
    location: 'Sin-le-Noble',
    start: '2023-01',
    end: '2023-01',
  },
  {
    company: 'SET',
    role: { fr: 'Développeur web', en: 'Web developer' },
    contract: 'Stage',
    logo: LOGOS.set,
    location: 'Cambrai',
    start: '2022-06',
    end: '2022-06',
  },
  {
    company: 'OSKAB',
    role: { fr: 'Responsable web', en: 'Web manager' },
    contract: 'Stage',
    logo: LOGOS.oskab,
    location: 'Wasquehal',
    start: '2019-06',
    end: '2019-06',
    summary: {
      fr: 'Stage facultatif pour comprendre le fonctionnement de la partie web de l’entreprise.',
      en: 'Optional internship to understand how the company’s web activity works.',
    },
  },
];
