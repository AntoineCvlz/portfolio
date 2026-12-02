import Link from 'next/link';

import { Reveal } from '@/components/reveal';

interface SectionProps {
  title: string;
  id: string;
  href?: string;
  linkLabel?: string;
  index?: number;
  children: React.ReactNode;
}

export function Section({ title, id, href, linkLabel = 'Tout voir', index = 0, children }: SectionProps) {
  const headingId = `${id}-titre`;
  return (
    <Reveal as="section" id={id} aria-labelledby={headingId} index={index} className="mt-20 first:mt-0">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="text-sm font-medium text-muted-foreground">
          {title}
        </h2>
        {href && (
          <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {linkLabel} <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      {children}
    </Reveal>
  );
}
