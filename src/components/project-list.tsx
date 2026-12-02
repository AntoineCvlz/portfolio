import Link from 'next/link';

import type { Project } from '@/lib/content';

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="text-muted-foreground">Les projets arrivent bientôt.</p>;
  }

  return (
    <ul className="-mx-3 flex flex-col">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link
            href={`/projets/${project.slug}`}
            className="flex flex-col gap-1 rounded-lg px-3 py-3 transition-colors hover:bg-accent sm:flex-row sm:items-baseline sm:gap-4"
          >
            <span className="font-medium">{project.title}</span>
            <span className="flex-1 text-sm text-muted-foreground">{project.description}</span>
            <span className="hidden text-sm text-muted-foreground tabular-nums sm:block">{project.year}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
