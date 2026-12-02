import type { Metadata } from 'next';

import { Mdx } from '@/components/mdx';
import { Reveal } from '@/components/reveal';
import { getPage } from '@/lib/content';

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage('a-propos');
  return { title: page.title, description: page.description, alternates: { canonical: '/a-propos' } };
}

export default async function AboutPage() {
  const page = await getPage('a-propos');

  return (
    <>
      <Reveal>
        <h1 className="text-3xl font-semibold tracking-tight">{page.title}</h1>
      </Reveal>
      <Reveal index={1} className="mt-10">
        <Mdx source={page.body} />
      </Reveal>
    </>
  );
}
