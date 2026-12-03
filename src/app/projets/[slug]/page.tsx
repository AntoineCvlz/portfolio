import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { JsonLd } from '@/components/json-ld';
import { Mdx } from '@/components/mdx';
import { Reveal } from '@/components/reveal';
import { Tags } from '@/components/tags';
import { profile } from '@/data/profile';
import { getProject, getProjects } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projets/${project.slug}` },
    openGraph: { type: 'article', images: project.cover ? [project.cover] : undefined },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject((await params).slug);
  if (!project) notFound();

  const { title, description, context, role, stack, cover, coverAlt, demo, repo, body } = project;
  const links = [
    demo && { label: 'Démo', href: demo },
    repo && { label: 'Code source', href: repo },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  const url = `${SITE_URL}/projets/${project.slug}`;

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
              inLanguage: 'fr-FR',
              keywords: stack.join(', '),
              author: { '@id': `${SITE_URL}/#person`, '@type': 'Person', name: profile.name },
              ...(repo && { codeRepository: repo }),
              ...(cover && { image: `${SITE_URL}${cover}` }),
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
                { '@type': 'ListItem', position: 2, name: 'Projets', item: `${SITE_URL}/projets` },
                { '@type': 'ListItem', position: 3, name: title, item: url },
              ],
            },
          ],
        }}
      />
      <Link
        href="/projets"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Projets
      </Link>

      <article className="mt-8">
        <Reveal as="header">
          <h1 className="text-3xl font-semibold tracking-tight text-balance">{title}</h1>
          <p className="mt-3 text-lg text-muted-foreground">{description}</p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-y py-5 text-sm sm:grid-cols-3">
            {context && (
              <div>
                <dt className="text-muted-foreground">Cadre</dt>
                <dd className="mt-1">{context}</dd>
              </div>
            )}
            {role && (
              <div>
                <dt className="text-muted-foreground">Rôle</dt>
                <dd className="mt-1">{role}</dd>
              </div>
            )}
            {links.length > 0 && (
              <div>
                <dt className="text-muted-foreground">Liens</dt>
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
                      <span className="sr-only">(nouvel onglet)</span>
                    </a>
                  ))}
                </dd>
              </div>
            )}
          </dl>
          <Tags items={stack} className="mt-5" />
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
