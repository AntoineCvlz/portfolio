import type { MetadataRoute } from 'next';

import { locales, projectPath, routes, type Locale } from '@/i18n/config';
import { getProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

/** Toutes les pages, dans les deux langues, chacune reliée à sa traduction (hreflang). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  // Date du build : le site est statique, chaque déploiement correspond à une mise à jour.
  const lastModified = new Date();

  const entries = (paths: Record<Locale, string>, priority: number) =>
    locales.map((locale) => ({
      url: `${SITE_URL}${paths[locale] === '/' ? '' : paths[locale]}`,
      lastModified,
      priority: locale === 'fr' ? priority : priority - 0.1,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, `${SITE_URL}${paths[l] === '/' ? '' : paths[l]}`]),
        ),
      },
    }));

  return [
    ...entries(routes.home, 1),
    ...entries(routes.projects, 0.8),
    ...entries(routes.background, 0.8),
    ...entries(routes.about, 0.7),
    ...projects.flatMap((p) => entries({ fr: projectPath(p.slug, 'fr'), en: projectPath(p.slug, 'en') }, 0.6)),
  ];
}
