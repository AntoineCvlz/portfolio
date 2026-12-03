import { profile } from '@/data/profile';
import { getProject } from '@/lib/content';
import { ogSize, renderOgImage } from '@/views/og-image';

export const alt = `Projet — ${profile.name}`;
export const size = ogSize;
export const contentType = 'image/png';

/** Image de partage propre à chaque projet : titre, auteur et technos. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug, 'fr');
  return renderOgImage('fr', {
    title: project?.title ?? profile.name,
    subtitle: `Projet · ${profile.name}`,
    stack: project?.stack ?? [],
  });
}
