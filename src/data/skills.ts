import type { SkillGroup } from './types';

/**
 * Compétences : LinkedIn + technologies mises en œuvre dans les projets dont
 * Antoine est l'auteur ou le principal contributeur (voir content/projects).
 * Une icône s'affiche si la techno est déclarée dans components/tech-icon.tsx.
 * La page d'accueil affiche les 8 premières (hors langues) : garder l'essentiel en tête.
 */
export const skills: SkillGroup[] = [
  { label: 'Frontend', items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { label: 'Backend', items: ['Laravel', 'PHP', 'API REST', 'NestJS', 'Kafka', 'Python', 'Django Ninja'] },
  { label: 'Bases de données', items: ['PostgreSQL', 'MySQL'] },
  { label: 'DevOps et infrastructure', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'Grafana'] },
  { label: 'Langues', items: ['Anglais (B2)', 'Espagnol (B1)'] },
];
