import type { Metadata } from 'next';

import { ProjectList } from '@/components/project-list';
import { Reveal } from '@/components/reveal';
import { getProjects } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Projets',
  description: 'Sélection de projets réalisés : contexte, solutions et technologies.',
  alternates: { canonical: '/projets' },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <Reveal as="header" className="mb-12">
        <h1 className="text-3xl font-semibold tracking-tight">Projets</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">
          Une sélection de projets, avec pour chacun le contexte, la problématique et ma contribution.
        </p>
      </Reveal>
      <Reveal index={1}>
        <ProjectList projects={projects} />
      </Reveal>
    </>
  );
}
