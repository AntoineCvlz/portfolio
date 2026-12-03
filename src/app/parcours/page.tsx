import type { Metadata } from 'next';

import { ResumeButton } from '@/components/resume-button';
import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { Tech } from '@/components/tech-icon';
import { EducationTimeline, ExperienceTimeline } from '@/components/timeline';
import { certifications, education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { skills } from '@/data/skills';

export const metadata: Metadata = {
  title: 'Parcours',
  description: 'Expériences professionnelles, compétences techniques, formation et certifications.',
  alternates: { canonical: '/parcours' },
};

export default function ParcoursPage() {
  return (
    <>
      <Reveal as="header" className="mb-16">
        <h1 className="text-3xl font-semibold tracking-tight">Parcours</h1>
        <p className="mt-3 max-w-prose text-muted-foreground">Expériences, compétences, formation et certifications.</p>
        <div className="mt-6 empty:hidden">
          <ResumeButton />
        </div>
      </Reveal>

      <Section title="Expériences" id="experiences" index={1}>
        <ExperienceTimeline items={experiences} />
      </Section>

      <Section title="Compétences" id="competences" index={2}>
        <dl className="grid gap-6 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.label}>
              <dt className="font-medium">{group.label}</dt>
              <dd className="mt-2">
                <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Tech name={item} />
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Formation" id="formation" index={3}>
        <EducationTimeline items={education} />
      </Section>

      <Section title="Certifications" id="certifications" index={4}>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {certifications.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
