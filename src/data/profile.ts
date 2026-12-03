/**
 * Informations générales du portfolio.
 *
 * Données réparties dans src/data :
 * - profile.ts      → identité, contact, réseaux, navigation (ce fichier)
 * - experiences.ts  → expériences professionnelles
 * - education.ts    → formations et certifications
 * - skills.ts       → compétences
 * - logos.ts        → logos des entreprises et écoles
 * - types.ts        → types communs
 *
 * Contenu repris du profil LinkedIn (export PDF, décembre 2026).
 * Ne rien ajouter qui ne soit pas confirmé.
 */

import type { SocialLink } from './types';

export const profile = {
  name: 'Antoine Cuvilliez',
  role: 'Développeur web',
  location: 'Douai, Hauts-de-France',
  /** Accroche courte affichée sous le titre de l'accueil. */
  tagline:
    'Je développe des applications web qui simplifient le quotidien des équipes qui les utilisent, du front en React.js au back-end en Laravel.',
  /** Titre de la page d'accueil dans Google (nom + métier + mots-clés recherchés par les recruteurs). */
  seoTitle: 'Antoine Cuvilliez — Développeur web full-stack React & Laravel',
  /** Description de la page d'accueil dans Google (environ 150 caractères). */
  description:
    'Développeur web full-stack (React.js, Laravel, API REST) chez COMLINK à Carvin, formé au CESI de Lille (Bac +5). Projets, parcours et contact.',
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

export const navigation = [
  { label: 'Projets', href: '/projets' },
  { label: 'Parcours', href: '/parcours' },
  { label: 'À propos', href: '/a-propos' },
];
