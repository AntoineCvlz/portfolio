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
import { techSkills } from '@/data/skills';
import { routePath, routes, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { getProjects } from '@/lib/content';
import { personJsonLd } from '@/lib/resume';
import { SITE_URL } from '@/lib/site';

export async function HomeView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const projects = await getProjects(locale);
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const highlights = techSkills.flatMap((group) => group.items.map((item) => t(item, locale))).slice(0, 8);
  const linkedin = socials.find((s) => s.key === 'linkedin');
  const background = routePath('background', locale);

  return (
    <>
      {/* Page de profil : Google et les outils de sourcing y lisent le métier, les compétences et le parcours. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: `${SITE_URL}${locale === 'fr' ? '' : routes.home.en}`,
          inLanguage: locale === 'fr' ? 'fr-FR' : 'en-GB',
          mainEntity: personJsonLd(locale),
        }}
      />
      <Reveal as="section" aria-labelledby="intro">
        {profile.available && (
          <p className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {dict.home.available}
          </p>
        )}
        {profile.photo && (
          <Image
            src={profile.photo}
            alt={dict.home.portrait(profile.name)}
            width={80}
            height={80}
            priority
            className="mb-6 size-20 rounded-full border object-cover"
          />
        )}
        <h1 id="intro" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {profile.name}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">{t(profile.role, locale)}</p>
        <p className="mt-6 max-w-prose leading-relaxed text-pretty text-muted-foreground">
          {t(profile.tagline, locale)}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button asChild>
            <a href={`mailto:${profile.email}`}>
              {dict.home.contactButton} <ArrowUpRight aria-hidden="true" />
            </a>
          </Button>
          <ResumeButton locale={locale} />
        </div>
        <SocialLinks locale={locale} className="mt-8" />
      </Reveal>

      <Section
        title={dict.home.skills}
        id="competences"
        href={`${background}#competences`}
        linkLabel={dict.home.allSkills}
        index={1}
      >
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {highlights.map((item) => (
            <li key={item}>
              <Tech name={item} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title={dict.home.featured}
        id="projets"
        href={routePath('projects', locale)}
        linkLabel={dict.common.viewAll}
        index={2}
      >
        <ProjectList projects={featured.length ? featured : projects.slice(0, 4)} locale={locale} />
      </Section>

      <Section title={dict.home.experience} id="experience" href={background} linkLabel={dict.home.fullBackground} index={3}>
        <ExperienceTimeline items={experiences.slice(0, 3)} locale={locale} compact />
      </Section>

      <Section title={dict.home.contact} id="contact" index={4}>
        <p className="max-w-prose text-muted-foreground">
          {dict.home.contactIntro}{' '}
          <a href={`mailto:${profile.email}`} className="link text-foreground">
            {profile.email}
          </a>
          {linkedin && (
            <>
              {' '}
              {dict.home.contactOr}{' '}
              <a href={linkedin.href} target="_blank" rel="noopener noreferrer me" className="link text-foreground">
                LinkedIn
                <span className="sr-only"> {dict.common.newTab}</span>
              </a>
            </>
          )}
          .
        </p>
      </Section>
    </>
  );
}
