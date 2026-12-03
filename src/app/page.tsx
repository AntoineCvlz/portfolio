import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

import { JsonLd } from '@/components/json-ld';
import { ProjectList } from '@/components/project-list';
import { ResumeButton } from '@/components/resume-button';
import { Reveal } from '@/components/reveal';
import { Section } from '@/components/section';
import { SocialLinks } from '@/components/social-links';
import { Tech } from '@/components/tech-icon';
import { ExperienceTimeline } from '@/components/timeline';
import { Button } from '@/components/ui/button';
import { experiences } from '@/data/experiences';
import { profile, socials } from '@/data/profile';
import { skills } from '@/data/skills';
import { getProjects } from '@/lib/content';
import { personJsonLd } from '@/lib/resume';
import { SITE_URL } from '@/lib/site';

export default async function HomePage() {
  const projects = await getProjects();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const highlights = skills
    .filter((group) => group.label !== 'Langues')
    .flatMap((group) => group.items)
    .slice(0, 8);
  const linkedin = socials.find((s) => s.key === 'linkedin');

  return (
    <>
      {/* Page de profil : Google et les outils de sourcing y lisent le métier, les compétences et le parcours. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: SITE_URL,
          mainEntity: personJsonLd(),
        }}
      />
      <Reveal as="section" aria-labelledby="intro">
        {profile.available && (
          <p className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            Disponible pour de nouvelles opportunités
          </p>
        )}
        {profile.photo && (
          <Image
            src={profile.photo}
            alt={`Portrait de ${profile.name}`}
            width={80}
            height={80}
            priority
            className="mb-6 size-20 rounded-full border object-cover"
          />
        )}
        <h1 id="intro" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{profile.role}</p>
        <p className="mt-6 max-w-prose leading-relaxed text-pretty text-muted-foreground">{profile.tagline}</p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild>
            <a href={`mailto:${profile.email}`}>
              Me contacter <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <ResumeButton />
        </div>
        <SocialLinks className="mt-8" />
      </Reveal>

      <Section title="Compétences" id="competences" href="/parcours#competences" linkLabel="Toutes les compétences" index={1}>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {highlights.map((item, i) => (
            <li key={`${item}-${i}`}>
              <Tech name={item} />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Projets sélectionnés" id="projets" href="/projets" index={2}>
        <ProjectList projects={featured.length ? featured : projects.slice(0, 4)} />
      </Section>

      <Section title="Expérience" id="experience" href="/parcours" linkLabel="Parcours complet" index={3}>
        <ExperienceTimeline items={experiences.slice(0, 3)} compact />
      </Section>

      <Section title="Contact" id="contact" index={4}>
        <p className="max-w-prose text-muted-foreground">
          Un projet, une opportunité ou simplement une question ? Écrivez-moi à{' '}
          <a href={`mailto:${profile.email}`} className="link text-foreground">
            {profile.email}
          </a>
          {linkedin && (
            <>
              {' '}ou sur{' '}
              <a href={linkedin.href} target="_blank" rel="noopener noreferrer me" className="link text-foreground">
                LinkedIn
                <span className="sr-only"> (nouvel onglet)</span>
              </a>
            </>
          )}
          .
        </p>
      </Section>
    </>
  );
}
