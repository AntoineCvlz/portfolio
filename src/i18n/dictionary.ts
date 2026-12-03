import type { Contract } from '@/data/types';

import type { Locale } from './config';

/** Textes de l'interface, par langue. Les contenus (profil, parcours, projets) sont dans src/data et content/. */
const fr = {
  meta: {
    projectsTitle: 'Projets',
    projectsDescription: 'Sélection de projets réalisés : contexte, solutions et technologies.',
    backgroundTitle: 'Parcours',
    backgroundDescription: 'Expériences professionnelles, compétences techniques, formation et certifications.',
  },
  nav: {
    label: 'Navigation principale',
    projects: 'Projets',
    background: 'Parcours',
    about: 'À propos',
    home: (name: string) => `${name}, accueil`,
    switchLanguage: 'Read in English',
    switchLanguageShort: 'EN',
    theme: 'Basculer le thème clair / sombre',
    skip: 'Aller au contenu',
  },
  common: {
    newTab: '(nouvel onglet)',
    viewAll: 'Tout voir',
    today: 'Aujourd’hui',
  },
  home: {
    available: 'Disponible pour de nouvelles opportunités',
    portrait: (name: string) => `Portrait de ${name}`,
    contactButton: 'Me contacter',
    skills: 'Compétences',
    allSkills: 'Toutes les compétences',
    featured: 'Projets sélectionnés',
    experience: 'Expérience',
    fullBackground: 'Parcours complet',
    contact: 'Contact',
    contactIntro: 'Un projet, une opportunité ou simplement une question ? Écrivez-moi à',
    contactOr: 'ou sur',
  },
  resume: { download: 'Télécharger mon CV', format: '(PDF)' },
  projects: {
    title: 'Projets',
    intro: 'Une sélection de projets, avec pour chacun le contexte, la problématique et ma contribution.',
    empty: 'Les projets arrivent bientôt.',
    tech: 'Technos :',
    techLabel: 'Technologies',
    back: 'Projets',
    context: 'Cadre',
    role: 'Rôle',
    links: 'Liens',
    demo: 'Démo',
    source: 'Code source',
  },
  background: {
    title: 'Parcours',
    intro: 'Expériences, compétences, formation et certifications.',
    experience: 'Expériences',
    skills: 'Compétences',
    education: 'Formation',
    certifications: 'Certifications',
    rncpLink: '(fiche France Compétences, nouvel onglet)',
    level: (level: number, equivalent: string) => `Niveau ${level} · ${equivalent}`,
    levels: { 4: 'Bac', 5: 'Bac +2', 6: 'Bac +3', 7: 'Bac +5', 8: 'Bac +8' } as Record<number, string>,
    contracts: {
      CDI: 'CDI',
      CDD: 'CDD',
      Alternance: 'Alternance',
      Stage: 'Stage',
      Freelance: 'Freelance',
    } satisfies Record<Contract, string>,
  },
  notFound: {
    title: 'Page introuvable',
    text: 'Cette page n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  meta: {
    projectsTitle: 'Projects',
    projectsDescription: 'A selection of projects: context, solutions and technologies.',
    backgroundTitle: 'Background',
    backgroundDescription: 'Work experience, technical skills, education and certifications.',
  },
  nav: {
    label: 'Main navigation',
    projects: 'Projects',
    background: 'Background',
    about: 'About',
    home: (name) => `${name}, home`,
    switchLanguage: 'Lire en français',
    switchLanguageShort: 'FR',
    theme: 'Toggle light / dark theme',
    skip: 'Skip to content',
  },
  common: {
    newTab: '(opens in a new tab)',
    viewAll: 'View all',
    today: 'Present',
  },
  home: {
    available: 'Open to new opportunities',
    portrait: (name) => `Portrait of ${name}`,
    contactButton: 'Get in touch',
    skills: 'Skills',
    allSkills: 'All skills',
    featured: 'Selected projects',
    experience: 'Experience',
    fullBackground: 'Full background',
    contact: 'Contact',
    contactIntro: 'A project, an opportunity or just a question? Email me at',
    contactOr: 'or reach out on',
  },
  resume: { download: 'Download my résumé', format: '(PDF, in French)' },
  projects: {
    title: 'Projects',
    intro: 'A selection of projects, each with its context, the problem it solves and my contribution.',
    empty: 'Projects coming soon.',
    tech: 'Tech:',
    techLabel: 'Technologies',
    back: 'Projects',
    context: 'Context',
    role: 'Role',
    links: 'Links',
    demo: 'Demo',
    source: 'Source code',
  },
  background: {
    title: 'Background',
    intro: 'Experience, skills, education and certifications.',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    certifications: 'Certifications',
    rncpLink: '(France Compétences record, opens in a new tab)',
    level: (level, equivalent) => `Level ${level} · ${equivalent}`,
    // Équivalences usuelles du cadre européen des certifications (CEC/EQF).
    levels: { 4: 'High school diploma', 5: 'Associate degree', 6: 'Bachelor’s level', 7: 'Master’s level', 8: 'Doctorate' },
    contracts: {
      CDI: 'Permanent',
      CDD: 'Fixed-term',
      Alternance: 'Work-study',
      Stage: 'Internship',
      Freelance: 'Freelance',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'This page doesn’t exist or has been moved.',
    back: 'Back to home',
  },
};

const dictionaries: Record<Locale, Dictionary> = { fr, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
