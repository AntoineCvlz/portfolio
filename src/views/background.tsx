import type { Metadata } from 'next';

import { ResumeButton } from '@/components/resume-button';
import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { Tech } from '@/components/tech-icon';
import { EducationTimeline, ExperienceTimeline } from '@/components/timeline';
import { certifications, education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { skills } from '@/data/skills';
import { languageAlternates, routes, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';

export function backgroundMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale).meta;
  return {
    title: dict.backgroundTitle,
    description: dict.backgroundDescription,
    alternates: { canonical: routes.background[locale], languages: languageAlternates(routes.background) },
  };
}

/** Page Parcours : expériences, compétences, formation et certifications. */
export function BackgroundView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale).background;

  return (
    <>
      <Reveal as="header" className="mb-16">
        <h1 className="text-3xl font-semibold tracking-tight">{dict.title}</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">{dict.intro}</p>
        <div className="mt-6 empty:hidden">
          <ResumeButton locale={locale} />
        </div>
      </Reveal>

      <Section title={dict.experience} id="experiences" index={1}>
        <ExperienceTimeline items={experiences} locale={locale} />
      </Section>

      <Section title={dict.skills} id="competences" index={2}>
        <dl className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={t(group.label, 'fr')}>
              <dt className="font-medium">{t(group.label, locale)}</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={t(item, 'fr')}>
                      <Tech name={t(item, locale)} />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title={dict.education} id="formation" index={3}>
        <EducationTimeline items={education} locale={locale} />
      </Section>

      <Section title={dict.certifications} id="certifications" index={4}>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {certifications.map((item) => (
            <li key={t(item, 'fr')}>{t(item, locale)}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
