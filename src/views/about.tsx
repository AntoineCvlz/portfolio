import type { Metadata } from 'next';
import Link from 'next/link';

import { Mdx } from '@/components/mdx';
import { Reveal } from '@/components/reveal';
import { languageAlternates, routes, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { getPage } from '@/lib/content';

export async function aboutMetadata(locale: Locale): Promise<Metadata> {
  const page = await getPage('a-propos', locale);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: routes.about[locale], languages: languageAlternates(routes.about) },
  };
}

export async function AboutView({ locale }: { locale: Locale }) {
  const page = await getPage('a-propos', locale);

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

/** Page 404 d'une langue (route inexistante sous cette langue, ou notFound()). */
export function NotFoundView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).notFound;
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{dict.title}</h1>
      <p className="mt-3 text-muted-foreground">
        {dict.text}{' '}
        <Link href={routes.home[locale]} className="link text-foreground">
          {dict.back}
        </Link>
        .
      </p>
    </>
  );
}
