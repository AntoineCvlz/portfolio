import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

import { Tech } from '@/components/tech-icon';
import { projectPath, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import type { Project } from '@/lib/content';

export function ProjectList({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const dict = getDictionary(locale).projects;
  if (projects.length === 0) {
    return <p className="text-muted-foreground">{dict.empty}</p>;
  }

  return (
    <ul className="divide-y border-y">
      {projects.map((project) => (
        <li key={project.slug}>
          <Link href={projectPath(project.slug, locale)} className="group block py-5">
            <span className="inline-flex items-center gap-1.5 font-medium">
              {project.title}
              <ArrowRight
                className="size-3.5 -translate-x-1 text-muted-foreground opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
            {project.context && <p className="mt-0.5 text-sm text-muted-foreground">{project.context}</p>}
            <p className="mt-2 text-muted-foreground text-pretty">{project.description}</p>
            {project.stack.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
                <span className="text-muted-foreground">{dict.tech}</span>
                <ul className="contents" aria-label={dict.techLabel}>
                  {project.stack.map((tech) => (
                    <li key={tech} className="flex">
                      <Tech name={tech} className="gap-1" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
