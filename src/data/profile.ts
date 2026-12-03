/**
 * Informations générales du portfolio.
 *
 * Données réparties dans src/data :
 * - profile.ts      → identité, contact, réseaux (ce fichier)
 * - experiences.ts  → expériences professionnelles
 * - education.ts    → formations et certifications
 * - skills.ts       → compétences
 * - logos.ts        → logos des entreprises et écoles
 * - types.ts        → types communs
 *
 * Les textes traduisibles s'écrivent { fr: '…', en: '…' } (version anglaise sous /en).
 * Contenu repris du profil LinkedIn (export PDF, décembre 2026).
 * Ne rien ajouter qui ne soit pas confirmé.
 */

import type { SocialLink } from './types';

export const profile = {
  name: 'Antoine Cuvilliez',
  role: { fr: 'Développeur web', en: 'Web developer' },
  location: { fr: 'Douai, Hauts-de-France', en: 'Douai, Hauts-de-France, France' },
  /** Accroche courte affichée sous le titre de l'accueil. */
  tagline: {
    fr: 'Je développe des applications web qui simplifient le quotidien des équipes qui les utilisent, du front en React.js au back-end en Laravel.',
    en: 'I build web applications that make everyday work easier for the teams who use them, from React.js front ends to Laravel back ends.',
  },
  /** Titre de la page d'accueil dans Google (nom + métier + mots-clés recherchés par les recruteurs). */
  seoTitle: {
    fr: 'Antoine Cuvilliez — Développeur web full-stack React & Laravel',
    en: 'Antoine Cuvilliez — Full-stack web developer, React & Laravel',
  },
  /** Description de la page d'accueil dans Google (environ 150 caractères). */
  description: {
    fr: 'Développeur web full-stack (React.js, Laravel, API REST) chez COMLINK à Carvin, formé au CESI de Lille (Bac +5). Projets, parcours et contact.',
    en: 'Full-stack web developer (React.js, Laravel, REST APIs) at COMLINK in northern France, with a master’s-level degree from CESI Lille. Projects and background.',
  },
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
  { key: 'email', label: { fr: 'E-mail', en: 'Email' }, href: `mailto:${profile.email}` },
];
