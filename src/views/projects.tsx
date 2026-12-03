import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { JsonLd } from '@/components/json-ld';
import { Mdx } from '@/components/mdx';
import { ProjectList } from '@/components/project-list';
import { Reveal } from '@/components/reveal';
import { Tags } from '@/components/tags';
import { profile } from '@/data/profile';
import { languageAlternates, projectPath, routes, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { getProject, getProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

/* ------------------------------------------------------------------ */
/* Liste des projets                                                   */
/* ------------------------------------------------------------------ */

export function projectsMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale).meta;
  return {
    title: dict.projectsTitle,
    description: dict.projectsDescription,
    alternates: { canonical: routes.projects[locale], languages: languageAlternates(routes.projects) },
  };
}

export async function ProjectsView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).projects;
  const projects = await getProjects(locale);

  return (
    <>
      <Reveal as="header" className="mb-12">
        <h1 className="text-3xl font-semibold tracking-tight">{dict.title}</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">{dict.intro}</p>
      </Reveal>
      <Reveal index={1}>
        <ProjectList projects={projects} locale={locale} />
      </Reveal>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Fiche projet                                                        */
/* ------------------------------------------------------------------ */

export async function projectStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function projectMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const project = await getProject(slug, locale);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: projectPath(slug, locale),
      languages: languageAlternates({ fr: projectPath(slug, 'fr'), en: projectPath(slug, 'en') }),
    },
    openGraph: {
      type: 'article',
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      siteName: profile.name,
      ...(project.cover && { images: [project.cover] }),
    },
  };
}

export async function ProjectView({ slug, locale }: { slug: string; locale: Locale }) {
  const project = await getProject(slug, locale);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const { title, description, context, role, stack, cover, coverAlt, demo, repo, body } = project;
  const links = [
    demo && { label: dict.projects.demo, href: demo },
    repo && { label: dict.projects.source, href: repo },
  ].filter((l): l is { label: string; href: string } => Boolean(l));
  const url = `${SITE_URL}${projectPath(slug, locale)}`;
  const home = locale === 'fr' ? SITE_URL : `${SITE_URL}${routes.home.en}`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': repo ? 'SoftwareSourceCode' : 'CreativeWork',
              name: title,
              description,
              url,
              inLanguage: locale === 'fr' ? 'fr-FR' : 'en-GB',
              keywords: stack.join(', '),
              author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: profile.name },
              ...(repo && { codeRepository: repo }),
              ...(cover && { image: `${SITE_URL}${cover}` }),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: profile.name, item: home },
                { '@type': 'ListItem', position: 2, name: dict.projects.title, item: `${SITE_URL}${routes.projects[locale]}` },
                { '@type': 'ListItem', position: 3, name: title, item: url },
              ],
            },
          ],
        }}
      />
      <Link
        href={routes.projects[locale]}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> {dict.projects.back}
      </Link>

      <article className="mt-8">
        <Reveal as="header">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{description}</p>

          {(context || role || links.length > 0) && (
            <dl className="mt-8 grid grid-cols-2 gap-4 border-y py-5 text-sm sm:grid-cols-3">
              {context && (
                <div>
                  <dt className="text-muted-foreground">{dict.projects.context}</dt>
                  <dd className="mt-1">{context}</dd>
                </div>
              )}
              {role && (
                <div>
                  <dt className="text-muted-foreground">{dict.projects.role}</dt>
                  <dd className="mt-1">{role}</dd>
                </div>
              )}
              {links.length > 0 && (
                <div>
                  <dt className="text-muted-foreground">{dict.projects.links}</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-3">
                    {links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link inline-flex items-center gap-0.5"
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        <span className="sr-only"> {dict.common.newTab}</span>
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          )}
          <Tags items={stack} label={dict.projects.techLabel} className="mt-5" />
        </Reveal>

        {cover && (
          <Reveal index={1} className="mt-10">
            <Image
              src={cover}
              alt={coverAlt ?? ''}
              width={1280}
              height={800}
              sizes="(min-width: 672px) 672px, 100vw"
              className="h-auto w-full rounded-lg border"
              priority
            />
          </Reveal>
        )}

        <Reveal index={2} className="mt-10">
          <Mdx source={body} />
        </Reveal>
      </article>
    </>
  );
}
