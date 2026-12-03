import { OrgLogo } from '@/components/org-logo';
import { Tags } from '@/components/tags';
import { Badge } from '@/components/ui/badge';
import type { Education, Experience, Logo } from '@/data/types';
import { formatMonth, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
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

/** Période « Oct. 2024 — Oct. 2026 », un seul mois, ou « … — Aujourd’hui » (dates « AAAA-MM »). */
function formatRange(locale: Locale, start?: string, end?: string) {
  if (!start) return end ? formatMonth(end, locale) : '';
  if (start === end) return formatMonth(start, locale);
  return `${formatMonth(start, locale)} — ${end ? formatMonth(end, locale) : getDictionary(locale).common.today}`;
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

export function ExperienceTimeline({
  items,
  locale,
  compact = false,
}: {
  items: Experience[];
  locale: Locale;
  compact?: boolean;
}) {
  const dict = getDictionary(locale).background;
  const groups = groupBy(items, (exp) => ({ name: exp.company, location: exp.location, logo: exp.logo }));

  return (
    <TimelineList
      groups={groups}
      getKey={(exp) => `${t(exp.role, 'fr')}-${exp.start}`}
      renderItem={(exp) => (
        <>
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>{t(exp.role, locale)}</span>
            {exp.contract && <Badge variant="secondary">{dict.contracts[exp.contract]}</Badge>}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">{formatRange(locale, exp.start, exp.end)}</p>
          {exp.summary && <p className="mt-2 text-muted-foreground">{t(exp.summary, locale)}</p>}
          {!compact && exp.missions && exp.missions.length > 0 && (
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground marker:text-border">
              {exp.missions.map((m) => (
                <li key={t(m, 'fr')}>{t(m, locale)}</li>
              ))}
            </ul>
          )}
          {!compact && exp.stack && <Tags items={exp.stack} label={getDictionary(locale).projects.techLabel} className="mt-4" />}
        </>
      )}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Formation                                                           */
/* ------------------------------------------------------------------ */


export function EducationTimeline({ items, locale }: { items: Education[]; locale: Locale }) {
  const dict = getDictionary(locale).background;
  const groups = groupBy(items, (ed) => ({ name: ed.school, location: ed.location, logo: ed.logo }));

  return (
    <TimelineList
      groups={groups}
      getKey={(ed) => `${t(ed.title, 'fr')}-${ed.end}`}
      renderItem={(ed) => (
        <>
          {/* Intitulé officiel resté en français sur la version anglaise : langue signalée (WCAG 3.1.2). */}
          <p lang={typeof ed.title === 'string' && locale !== 'fr' ? 'fr' : undefined}>{t(ed.title, locale)}</p>
          <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            <span className="tabular-nums">{formatRange(locale, ed.start, ed.end)}</span>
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
                  <span className="sr-only"> {dict.rncpLink}</span>
                </a>
                <Badge variant="secondary">
                  {dict.level(ed.rncp.level, dict.levels[ed.rncp.level] ?? '')}
                </Badge>
              </>
            )}
          </p>
          {ed.description && <p className="mt-2 text-muted-foreground">{t(ed.description, locale)}</p>}
        </>
      )}
    />
  );
}
