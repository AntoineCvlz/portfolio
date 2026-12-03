import type { SkillGroup } from './types';

/**
 * Compétences : LinkedIn + technologies mises en œuvre dans les projets dont
 * Antoine est l'auteur ou le principal contributeur (voir content/projects).
 * Une icône s'affiche si la techno est déclarée dans components/tech-icon.tsx.
 * La page d'accueil affiche les 8 premières (hors langues) : garder l'essentiel en tête.
 */
export const skills: SkillGroup[] = [
  { label: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  {
    label: 'Backend',
    items: ['Laravel', 'PHP', { fr: 'API REST', en: 'REST API' }, 'NestJS', 'Kafka', 'Python', 'Django Ninja'],
  },
  { label: { fr: 'Bases de données', en: 'Databases' }, items: ['PostgreSQL', 'MySQL'] },
  { label: { fr: 'DevOps et infrastructure', en: 'DevOps and infrastructure' }, items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Grafana'] },
  {
    label: { fr: 'Langues', en: 'Languages' },
    languages: true,
    items: [
      { fr: 'Anglais (B2)', en: 'English (B2)' },
      { fr: 'Espagnol (B1)', en: 'Spanish (B1)' },
    ],
  },
];

/** Technos mises en avant (hors langues). */
export const techSkills = skills.filter((group) => !group.languages);
