import { certifications, education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { profile, socials } from '@/data/profile';
import { skills } from '@/data/skills';
import type { Project } from '@/lib/content';
import { SITE_URL } from '@/lib/site';

/**
 * Formats lisibles par les machines (Google, ATS, agents IA), générés
 * à partir de src/data : rien à maintenir en double.
 */

const MONTHS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];

/** « Oct. 2026 » → « 2026-10 » (format ISO attendu par JSON Resume et schema.org). */
export function toIsoMonth(value?: string) {
  if (!value) return undefined;
  const [month, year] = value.toLowerCase().replace('.', '').split(' ');
  const index = MONTHS.indexOf(month);
  return index === -1 || !year ? undefined : `${year}-${String(index + 1).padStart(2, '0')}`;
}

const [givenName, ...rest] = profile.name.split(' ');
const familyName = rest.join(' ');

export const technicalSkills = skills.filter((g) => g.label !== 'Langues');
const languages = skills.find((g) => g.label === 'Langues')?.items ?? [];
const profileUrls = socials.filter((s) => s.key !== 'email');

/** Données structurées schema.org de la personne (page d'accueil, type ProfilePage). */
export function personJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: profile.name,
    givenName,
    familyName,
    jobTitle: profile.role,
    description: profile.tagline,
    url: SITE_URL,
    email: `mailto:${profile.email}`,
    ...(profile.photo && { image: `${SITE_URL}${profile.photo}` }),
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.split(',')[0],
      addressRegion: profile.location.split(',')[1]?.trim(),
      addressCountry: 'FR',
    },
    worksFor: experiences
      .filter((e) => !e.end)
      .map((e) => ({ '@type': 'Organization', name: e.company, address: e.location })),
    alumniOf: [...new Set(education.map((e) => e.school))].map((name) => ({
      '@type': 'EducationalOrganization',
      name,
    })),
    hasCredential: education.map((e) => ({
      '@type': 'EducationalOccupationalCredential',
      name: e.title,
      ...(e.rncp && { credentialCategory: `Titre RNCP de niveau ${e.rncp.level} (${e.rncp.code})` }),
      recognizedBy: { '@type': 'EducationalOrganization', name: e.school },
    })),
    knowsAbout: technicalSkills.flatMap((g) => g.items),
    knowsLanguage: ['Français', ...languages],
    sameAs: profileUrls.map((s) => s.href),
  };
}

/** CV au format JSON Resume (https://jsonresume.org/schema), lu par certains ATS et outils de sourcing. */
export function jsonResume(projects: Project[]) {
  return {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: profile.name,
      label: profile.role,
      email: profile.email,
      url: SITE_URL,
      summary: profile.tagline,
      ...(profile.photo && { image: `${SITE_URL}${profile.photo}` }),
      location: {
        city: profile.location.split(',')[0],
        region: profile.location.split(',')[1]?.trim(),
        countryCode: 'FR',
      },
      profiles: profileUrls.map((s) => ({
        network: s.label,
        url: s.href,
        username: s.href.replace(/\/$/, '').split('/').pop(),
      })),
    },
    work: experiences.map((e) => ({
      name: e.company,
      position: e.contract ? `${e.role} (${e.contract})` : e.role,
      location: e.location,
      startDate: toIsoMonth(e.start),
      endDate: toIsoMonth(e.end),
      summary: e.summary,
      highlights: e.missions,
    })),
    education: education.map((e) => ({
      institution: e.school,
      studyType: e.rncp ? `Titre RNCP niveau ${e.rncp.level} (${e.rncp.code})` : undefined,
      area: e.title,
      startDate: toIsoMonth(e.start),
      endDate: toIsoMonth(e.end),
      courses: e.description ? [e.description] : undefined,
    })),
    certificates: certifications.map((name) => ({ name })),
    skills: technicalSkills.map((g) => ({ name: g.label, keywords: g.items })),
    languages: languages.map((item) => {
      const [language, level] = item.replace(')', '').split(' (');
      return { language, fluency: level };
    }),
    projects: projects.map((p) => ({
      name: p.title,
      description: p.description,
      url: `${SITE_URL}/projets/${p.slug}`,
      keywords: p.stack,
      roles: p.role ? [p.role] : undefined,
      type: p.context,
    })),
    meta: { canonical: `${SITE_URL}/resume.json`, lastModified: new Date().toISOString() },
  };
}

/** Résumé en Markdown pour les agents IA (convention /llms.txt, https://llmstxt.org). */
export function llmsTxt(projects: Project[]) {
  const lines = [
    `# ${profile.name}`,
    '',
    `> ${profile.role} basé à ${profile.location}. ${profile.tagline}`,
    '',
    `${profile.available ? 'Ouvert à de nouvelles opportunités. ' : ''}Contact : ${profile.email}.`,
    '',
    '## Compétences',
    '',
    ...technicalSkills.map((g) => `- ${g.label} : ${g.items.join(', ')}`),
    ...(languages.length ? [`- Langues : ${languages.join(', ')}`] : []),
    '',
    '## Expériences',
    '',
    ...experiences.map(
      (e) =>
        `- ${e.role}${e.contract ? ` (${e.contract})` : ''}, ${e.company}${e.location ? `, ${e.location}` : ''} : ${e.start}${e.end && e.end !== e.start ? ` – ${e.end}` : e.end ? '' : ' – aujourd’hui'}`,
    ),
    '',
    '## Formation',
    '',
    ...education.map(
      (e) => `- ${e.title}, ${e.school}${e.rncp ? ` (${e.rncp.code}, niveau ${e.rncp.level})` : ''} : ${e.start ? `${e.start} – ` : ''}${e.end}`,
    ),
    ...(certifications.length ? ['', `Certifications : ${certifications.join(', ')}.`] : []),
    '',
    '## Projets',
    '',
    ...projects.map(
      (p) =>
        `- [${p.title}](${SITE_URL}/projets/${p.slug})${p.context ? ` — ${p.context}` : ''} : ${p.description} Technos : ${p.stack.join(', ')}.`,
    ),
    '',
    '## Liens',
    '',
    `- [Parcours complet](${SITE_URL}/parcours)`,
    `- [À propos](${SITE_URL}/a-propos)`,
    `- [CV au format JSON Resume](${SITE_URL}/resume.json)`,
    ...profileUrls.map((s) => `- [${s.label}](${s.href})`),
    '',
  ];
  return lines.join('\n');
}
