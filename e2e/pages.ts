import fs from 'node:fs';
import path from 'node:path';

/** Toutes les pages du site, dans les deux langues (les projets sont lus depuis content/projects). */
const slugs = fs
  .readdirSync(path.join(process.cwd(), 'content', 'projects'))
  .filter((file) => file.endsWith('.mdx'))
  .map((file) => file.replace(/\.mdx$/, ''));

export const PAGES = [
  { path: '/', lang: 'fr' },
  { path: '/projets', lang: 'fr' },
  { path: '/parcours', lang: 'fr' },
  { path: '/a-propos', lang: 'fr' },
  ...slugs.map((slug) => ({ path: `/projets/${slug}`, lang: 'fr' })),
  { path: '/en', lang: 'en' },
  { path: '/en/projects', lang: 'en' },
  { path: '/en/background', lang: 'en' },
  { path: '/en/about', lang: 'en' },
  ...slugs.map((slug) => ({ path: `/en/projects/${slug}`, lang: 'en' })),
] as const;

/** Équivalences FR ↔ EN, pour le sélecteur de langue. */
export const TRANSLATIONS: [string, string][] = [
  ['/', '/en'],
  ['/projets', '/en/projects'],
  ['/parcours', '/en/background'],
  ['/a-propos', '/en/about'],
  ...slugs.map((slug): [string, string] => [`/projets/${slug}`, `/en/projects/${slug}`]),
];
