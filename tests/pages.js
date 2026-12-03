// @ts-check
import fs from 'node:fs';
import path from 'node:path';

/** Toutes les pages du site, dans les deux langues (un dossier par projet dans site/projets/). */
const slugs = fs
  .readdirSync(path.join(process.cwd(), 'site', 'projets'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

export const PAGES = /** @type {const} */ ([
  { path: '/', lang: 'fr' },
  { path: '/projets', lang: 'fr' },
  { path: '/parcours', lang: 'fr' },
  { path: '/a-propos', lang: 'fr' },
  { path: '/a-propos-du-site', lang: 'fr' },
  { path: '/mentions-legales', lang: 'fr' },
  ...slugs.map((slug) => ({ path: `/projets/${slug}`, lang: 'fr' })),
  { path: '/en', lang: 'en' },
  { path: '/en/projects', lang: 'en' },
  { path: '/en/background', lang: 'en' },
  { path: '/en/about', lang: 'en' },
  { path: '/en/about-this-site', lang: 'en' },
  { path: '/en/legal-notice', lang: 'en' },
  ...slugs.map((slug) => ({ path: `/en/projects/${slug}`, lang: 'en' })),
]);

/** Équivalences FR ↔ EN, pour le sélecteur de langue. */
/** @type {[string, string][]} */
export const TRANSLATIONS = [
  ['/', '/en'],
  ['/projets', '/en/projects'],
  ['/parcours', '/en/background'],
  ['/a-propos', '/en/about'],
  ['/a-propos-du-site', '/en/about-this-site'],
  ['/mentions-legales', '/en/legal-notice'],
  ...slugs.map((slug) => /** @type {[string, string]} */ ([`/projets/${slug}`, `/en/projects/${slug}`])),
];
