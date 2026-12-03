import { profile } from '@/data/profile';
import { getProject } from '@/lib/content';
import { ogSize, renderOgImage } from '@/views/og-image';

export const alt = `Project — ${profile.name}`;
export const size = ogSize;
export const contentType = 'image/png';

/** Project-specific share image: title, author and tech stack. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = await getProject((await params).slug, 'en');
  return renderOgImage('en', {
    title: project?.title ?? profile.name,
    subtitle: `Project · ${profile.name}`,
    stack: project?.stack ?? [],
  });
}
