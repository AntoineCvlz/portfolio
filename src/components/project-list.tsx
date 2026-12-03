import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import type { Project } from '@/lib/content';
import { formatPeriod } from '@/lib/date';

export function ProjectList({ projects }: { projects: Project[] }) {
  if (projects.length === 0) {
    return <p className="text-muted-foreground">Les projets arrivent bientôt.</p>;
  }

  return (
    <ul className="divide-y border-y">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={`/projets/${project.slug}`} className="group block py-5">
            <div className="flex flex-col gap-x-4 gap-y-0.5 sm:flex-row sm:items-baseline sm:justify-between">
              <span className="inline-flex items-center gap-1.5 font-medium">
                {project.title}
                <ArrowRight
                  className="size-3.5 -translate-x-1 text-muted-foreground opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </span>
              <span className="shrink-0 text-sm text-muted-foreground tabular-nums">
                {formatPeriod(project.start, project.end)}
              </span>
            </div>
            {project.context && <p className="mt-0.5 text-sm text-muted-foreground">{project.context}</p>}
            <p className="mt-2 text-muted-foreground text-pretty">{project.description}</p>
            {project.stack.length > 0 && (
              <p className="mt-3 text-sm">
                <span className="text-muted-foreground">Technos : </span>
                {project.stack.join(' · ')}
              </p>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
