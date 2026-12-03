import { LOGOS } from './logos';
import type { Experience } from './types';

/**
 * Du plus récent au plus ancien.
 * Les postes consécutifs d'une même entreprise sont regroupés dans la timeline.
 * Ne rien ajouter qui ne soit pas confirmé.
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
    logo: LOGOS.set,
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
