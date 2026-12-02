import type { MetadataRoute } from 'next';

import { getProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const pages = ['', '/projets', '/parcours', '/a-propos'];

  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...projects.map((p) => ({ url: `${SITE_URL}/projets/${p.slug}` })),
  ];
}
