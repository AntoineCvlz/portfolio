import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

import type { Locale } from '@/i18n/config';

/**
 * Contenus éditoriaux en MDX, lus au build.
 * Ajouter un projet = ajouter un fichier dans content/projects (français).
 * Sa version anglaise, facultative, va dans content/projects/en/ avec le même nom :
 * elle ne contient que ce qui se traduit (title, description, context, role, coverAlt et le texte).
 * Sans fichier anglais, la version française est utilisée.
 */
const CONTENT_DIR = path.join(process.cwd(), 'content');

/** Champs du frontmatter qu'une version traduite peut remplacer. */
const TRANSLATABLE = ['title', 'description', 'context', 'role', 'coverAlt'] as const;

export interface ProjectMeta {
  title: string;
  description: string;
  /** Cadre du projet (ex. « Projet d’école, CESI »). */
  context?: string;
  role?: string;
  stack: string[];
  cover?: string; // chemin dans /public
  coverAlt?: string;
  demo?: string;
  repo?: string;
  featured: boolean;
  draft: boolean;
  order: number;
}

export interface Project extends ProjectMeta {
  slug: string;
  body: string;
}

async function readIfExists(file: string) {
  try {
    return await fs.readFile(file, 'utf8');
  } catch {
    return undefined;
  }
}

/** Lit content/<dir>/<name>.mdx, fusionné avec sa traduction content/<dir>/en/<name>.mdx si elle existe. */
async function readLocalized(dir: string, name: string, locale: Locale) {
  const base = matter(await fs.readFile(path.join(CONTENT_DIR, dir, `${name}.mdx`), 'utf8'));
  if (locale === 'fr') return { data: base.data, body: base.content };

  const raw = await readIfExists(path.join(CONTENT_DIR, dir, locale, `${name}.mdx`));
  if (!raw) return { data: base.data, body: base.content };

  const translated = matter(raw);
  const data = { ...base.data };
  for (const key of TRANSLATABLE) {
    if (translated.data[key] !== undefined) data[key] = translated.data[key];
  }
  return { data, body: translated.content };
}

function toProject(slug: string, data: Record<string, unknown>, body: string): Project {
  if (typeof data.title !== 'string' || typeof data.description !== 'string') {
    throw new Error(`Projet « ${slug} » : title et description sont obligatoires.`);
  }
  const optional = (value: unknown) => (typeof value === 'string' ? value : undefined);
  return {
    slug,
    body,
    title: data.title,
    description: data.description,
    context: optional(data.context),
    role: optional(data.role),
    stack: Array.isArray(data.stack) ? data.stack : [],
    cover: optional(data.cover),
    coverAlt: optional(data.coverAlt),
    demo: optional(data.demo),
    repo: optional(data.repo),
    featured: data.featured === true,
    draft: data.draft === true,
    order: typeof data.order === 'number' ? data.order : 0,
  };
}

/** Projets publiés dans la langue demandée, triés selon leur champ `order`. */
export async function getProjects(locale: Locale = 'fr'): Promise<Project[]> {
  const dir = path.join(CONTENT_DIR, 'projects');
  const slugs = (await fs.readdir(dir)).filter((f) => f.endsWith('.mdx')).map((f) => f.replace(/\.mdx$/, ''));
  const projects = await Promise.all(
    slugs.map(async (slug) => {
      const { data, body } = await readLocalized('projects', slug, locale);
      return toProject(slug, data, body);
    }),
  );
  return projects.filter((p) => !p.draft).sort((a, b) => a.order - b.order);
}

export async function getProject(slug: string, locale: Locale = 'fr'): Promise<Project | undefined> {
  return (await getProjects(locale)).find((p) => p.slug === slug);
}

/** Page éditoriale simple (ex. content/pages/a-propos.mdx), dans la langue demandée. */
export async function getPage(name: string, locale: Locale = 'fr') {
  const { data, body } = await readLocalized('pages', name, locale);
  return { title: String(data.title), description: data.description as string | undefined, body };
}
