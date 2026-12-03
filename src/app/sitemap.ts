import type { MetadataRoute } from 'next';

import { getProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages = ['', '/projets', '/parcours', '/a-propos'];
  // Date du build : le site est statique, chaque déploiement correspond à une mise à jour.
  const lastModified = new Date();

  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}`, lastModified, priority: path ? 0.8 : 1 })),
    ...projects.map((p) => ({ url: `${SITE_URL}/projets/${p.slug}`, lastModified, priority: 0.6 })),
  ];
}
