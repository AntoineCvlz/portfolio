import { certifications, education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { profile, socials } from '@/data/profile';
import { skills, techSkills } from '@/data/skills';
import { formatMonth, projectPath, routes, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import type { Project } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

/**
 * Formats lisibles par les machines (Google, ATS, agents IA), générés
 * à partir de src/data : rien à maintenir en double.
 */

const [givenName, ...rest] = profile.name.split(' ');
const familyName = rest.join(' ');
const languages = skills.find((g) => g.languages)?.items ?? [];
const profileUrls = socials.filter((s) => s.key !== 'email');
const location = (locale: Locale) => t(profile.location, locale).split(',').map((part) => part.trim());

/** Données structurées schema.org de la personne (page d'accueil, type ProfilePage). */
export function personJsonLd(locale: Locale) {
  const [city, region] = location(locale);
  const dict = getDictionary(locale).background;
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    givenName,
    familyName,
    jobTitle: t(profile.role, locale),
    description: t(profile.tagline, locale),
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    ...(profile.photo && { image: `${SITE_URL}${profile.photo}` }),
    address: { '@type': 'PostalAddress', addressLocality: city, addressRegion: region, addressCountry: 'FR' },
    worksFor: experiences
      .filter((e) => !e.end)
      .map((e) => ({ '@type': 'Organization', name: e.company, address: e.location })),
    alumniOf: [...new Set(education.map((e) => e.school))].map((name) => ({
      '@type': 'EducationalOrganization',
      name,
    })),
    hasCredential: education.map((e) => ({
      '@type': 'EducationalOccupationalCredential',
      name: t(e.title, locale),
      ...(e.rncp && { credentialCategory: `RNCP ${e.rncp.code} · ${dict.level(e.rncp.level, dict.levels[e.rncp.level] ?? '')}` }),
      recognizedBy: { '@type': 'EducationalOrganization', name: e.school },
    })),
    knowsAbout: techSkills.flatMap((g) => g.items.map((item) => t(item, locale))),
    knowsLanguage: [locale === 'fr' ? 'Français' : 'French', ...languages.map((item) => t(item, locale))],
    sameAs: profileUrls.map((s) => s.href),
  };
}

/** CV au format JSON Resume (https://jsonresume.org/schema), lu par certains ATS et outils de sourcing. */
export function jsonResume(projects: Project[], locale: Locale = 'fr') {
  const [city, region] = location(locale);
  const dict = getDictionary(locale).background;
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: t(profile.role, locale),
      email: profile.email,
      url: SITE_URL,
      summary: t(profile.tagline, locale),
      ...(profile.photo && { image: `${SITE_URL}${profile.photo}` }),
      location: { city, region, countryCode: 'FR' },
      profiles: profileUrls.map((s) => ({
        network: t(s.label, locale),
        url: s.href,
        username: s.href.replace(/\/$/, '').split('/').pop(),
      })),
    },
    work: experiences.map((e) => ({
      name: e.company,
      position: e.contract ? `${t(e.role, locale)} (${dict.contracts[e.contract]})` : t(e.role, locale),
      location: e.location,
      startDate: e.start,
      endDate: e.end,
      summary: e.summary && t(e.summary, locale),
      highlights: e.missions?.map((m) => t(m, locale)),
    })),
    education: education.map((e) => ({
      institution: e.school,
      studyType: e.rncp ? `RNCP ${e.rncp.code} · ${dict.level(e.rncp.level, dict.levels[e.rncp.level] ?? '')}` : undefined,
      area: t(e.title, locale),
      startDate: e.start,
      endDate: e.end,
      courses: e.description ? [t(e.description, locale)] : undefined,
    })),
    certificates: certifications.map((name) => ({ name: t(name, locale) })),
    skills: techSkills.map((g) => ({ name: t(g.label, locale), keywords: g.items.map((item) => t(item, locale)) })),
    languages: languages.map((item) => {
      const [language, level] = t(item, locale).replace(')', '').split(' (');
      return { language, fluency: level };
    }),
    projects: projects.map((p) => ({
      name: p.title,
      description: p.description,
      url: `${SITE_URL}${projectPath(p.slug, locale)}`,
      keywords: p.stack,
      roles: p.role ? [p.role] : undefined,
      type: p.context,
    })),
    meta: { canonical: `${SITE_URL}/resume.json`, lastModified: new Date().toISOString() },
  };
}

/** Résumé en Markdown pour les agents IA (convention /llms.txt, https://llmstxt.org). */
export function llmsTxt(projects: Project[], locale: Locale = 'fr') {
  const dict = getDictionary(locale);
  const period = (start?: string, end?: string) =>
    !start
      ? end && formatMonth(end, locale)
      : start === end
        ? formatMonth(start, locale)
        : `${formatMonth(start, locale)} – ${end ? formatMonth(end, locale) : dict.common.today}`;
  const other: Locale = locale === 'fr' ? 'en' : 'fr';

  const lines = [
    `# ${profile.name}`,
    '',
    `> ${t(profile.role, locale)} — ${t(profile.location, locale)}. ${t(profile.tagline, locale)}`,
    '',
    `${profile.available ? `${dict.home.available}. ` : ''}Contact : ${profile.email}.`,
    '',
    `## ${dict.background.skills}`,
    '',
    ...skills.map((g) => `- ${t(g.label, locale)} : ${g.items.map((item) => t(item, locale)).join(', ')}`),
    '',
    `## ${dict.background.experience}`,
    '',
    ...experiences.map(
      (e) =>
        `- ${t(e.role, locale)}${e.contract ? ` (${dict.background.contracts[e.contract]})` : ''}, ${e.company}${e.location ? `, ${e.location}` : ''} : ${period(e.start, e.end)}`,
    ),
    '',
    `## ${dict.background.education}`,
    '',
    ...education.map(
      (e) =>
        `- ${t(e.title, locale)}, ${e.school}${e.rncp ? ` (${e.rncp.code}, ${dict.background.level(e.rncp.level, dict.background.levels[e.rncp.level] ?? '')})` : ''} : ${period(e.start, e.end)}`,
    ),
    ...(certifications.length
      ? ['', `${dict.background.certifications} : ${certifications.map((c) => t(c, locale)).join(', ')}.`]
      : []),
    '',
    `## ${dict.projects.title}`,
    '',
    ...projects.map(
      (p) =>
        `- [${p.title}](${SITE_URL}${projectPath(p.slug, locale)})${p.context ? ` — ${p.context}` : ''} : ${p.description} ${dict.projects.tech} ${p.stack.join(', ')}.`,
    ),
    '',
    '## Liens / Links',
    '',
    `- [${dict.background.title}](${SITE_URL}${routes.background[locale]})`,
    `- [${dict.nav.about}](${SITE_URL}${routes.about[locale]})`,
    `- [${other === 'en' ? 'English version' : 'Version française'}](${SITE_URL}${routes.home[other]})`,
    `- [JSON Resume](${SITE_URL}/resume.json)`,
    ...profileUrls.map((s) => `- [${t(s.label, locale)}](${s.href})`),
    '',
  ];
  return lines.join('\n');
}
