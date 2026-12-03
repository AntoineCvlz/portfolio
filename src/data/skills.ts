import type { SkillGroup } from './types';

/**
 * Compétences confirmées uniquement (LinkedIn).
 * Une icône s'affiche si la techno est déclarée dans components/tech-icon.tsx.
 */
export const skills: SkillGroup[] = [
  { label: 'Frontend', items: ['React.js'] },
  { label: 'Backend', items: ['Laravel', 'API REST'] },
  { label: 'Langues', items: ['Anglais (B2)', 'Espagnol (B1)'] },
];
