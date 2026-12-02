import { OrgLogo } from '@/components/org-logo';
import { Tags } from '@/components/tags';
import { Badge } from '@/components/ui/badge';
import type { Education, Experience, Logo } from '@/data/profile';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */

interface Group<T> {
  name: string;
  location?: string;
  logo?: Logo;
  items: T[];
}

/** Regroupe les entrées consécutives d'un même organisme (comme LinkedIn). */
function groupBy<T>(items: T[], get: (item: T) => Omit<Group<T>, 'items'>): Group<T>[] {
  return items.reduce<Group<T>[]>((groups, item) => {
    const meta = get(item);
    const last = groups.at(-1);
    if (last && last.name === meta.name) last.items.push(item);
    else groups.push({ ...meta, items: [item] });
    return groups;
  }, []);
}

function formatRange(start?: string, end?: string) {
  if (!start) return end ?? '';
  if (start === end) return start;
  return `${start} — ${end ?? 'Aujourd’hui'}`;
}

/**
 * Timeline verticale : le logo de chaque organisme sert de jalon,
 * une ligne fine relie les jalons ; les postes/diplômes d'un même
 * organisme sont listés sous son nom, chacun marqué d'un point.
 */
function TimelineList<T>({
  groups,
  renderItem,
  getKey,
}: {
  groups: Group<T>[];
  renderItem: (item: T) => React.ReactNode;
  getKey: (item: T) => string;
}) {
  return (
    <ol className="relative">
      {groups.map((group, index) => {
        const isLast = index === groups.length - 1;
        const nested = group.items.length > 1;
        return (
          <li key={`${group.name}-${getKey(group.items[0])}`} className={cn('relative pl-14', !isLast && 'pb-10')}>
            {/* Ligne vers le jalon suivant */}
            {!isLast && <span className="absolute top-12 bottom-2 left-5 w-px bg-border" aria-hidden="true" />}
            <OrgLogo name={group.name} logo={group.logo} className="absolute top-0 left-0 bg-background" />

            <div className="flex min-h-10 flex-col justify-center">
              <h3 className="font-medium">{group.name}</h3>
              {group.location && <p className="text-sm text-muted-foreground">{group.location}</p>}
            </div>

            <ul className={cn('mt-3 flex flex-col gap-6', nested && 'border-l pl-5')}>
              {group.items.map((item) => (
                <li key={getKey(item)} className="relative">
                  {nested && (
                    <span
                      className="absolute top-2 -left-6 size-[9px] rounded-full border-2 border-background bg-muted-foreground/60"
                      aria-hidden="true"
                    />
                  )}
                  {renderItem(item)}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* Expériences                                                         */
/* ------------------------------------------------------------------ */

export function ExperienceTimeline({ items, compact = false }: { items: Experience[]; compact?: boolean }) {
  const groups = groupBy(items, (exp) => ({ name: exp.company, location: exp.location, logo: exp.logo }));

  return (
    <TimelineList
      groups={groups}
      getKey={(exp) => `${exp.role}-${exp.start}`}
      renderItem={(exp) => (
        <>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{exp.role}</span>
            {exp.contract && <Badge variant="secondary">{exp.contract}</Badge>}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">{formatRange(exp.start, exp.end)}</p>
          {exp.summary && <p className="mt-2 text-muted-foreground">{exp.summary}</p>}
          {!compact && exp.missions && exp.missions.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground marker:text-border">
              {exp.missions.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          )}
          {!compact && exp.stack && <Tags items={exp.stack} className="mt-4" />}
        </>
      )}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Formation                                                           */
/* ------------------------------------------------------------------ */

/** Équivalence usuelle des niveaux du cadre national des certifications. */
const LEVEL_LABEL: Record<number, string> = {
  4: 'Bac',
  5: 'Bac +2',
  6: 'Bac +3',
  7: 'Bac +5',
  8: 'Bac +8',
};

export function EducationTimeline({ items }: { items: Education[] }) {
  const groups = groupBy(items, (ed) => ({ name: ed.school, location: ed.location, logo: ed.logo }));

  return (
    <TimelineList
      groups={groups}
      getKey={(ed) => `${ed.title}-${ed.end}`}
      renderItem={(ed) => (
        <>
          <p>{ed.title}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <span className="tabular-nums">{formatRange(ed.start, ed.end)}</span>
            {ed.rncp && (
              <>
                <span aria-hidden="true">·</span>
                <a
                  href={`https://www.francecompetences.fr/recherche/rncp/${ed.rncp.code.replace(/\D/g, '')}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link"
                >
                  {ed.rncp.code}
                  <span className="sr-only"> (fiche France Compétences, nouvel onglet)</span>
                </a>
                <Badge variant="secondary">
                  Niveau {ed.rncp.level} · {LEVEL_LABEL[ed.rncp.level] ?? ''}
                </Badge>
              </>
            )}
          </p>
          {ed.description && <p className="mt-2 text-muted-foreground">{ed.description}</p>}
        </>
      )}
    />
  );
}
