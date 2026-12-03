import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

/**
 * Contenus éditoriaux en MDX, lus au build.
 * Ajouter un projet = ajouter un fichier dans content/projects.
 */
const CONTENT_DIR = path.join(process.cwd(), 'content');

export interface ProjectMeta {
  title: string;
  description: string;
  /** Mois de début, au format « AAAA-MM ». */
  start: string;
  /** Mois de fin, au format « AAAA-MM » (absent = projet en cours). */
  end?: string;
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

function toProject(slug: string, raw: string): Project {
  const { data, content } = matter(raw);
  const month = /^\d{4}-(0[1-9]|1[0-2])$/;
  if (typeof data.title !== 'string' || typeof data.description !== 'string' || !month.test(String(data.start))) {
    throw new Error(`Projet « ${slug} » : title, description et start (AAAA-MM) sont obligatoires.`);
  }
  if (data.end !== undefined && !month.test(String(data.end))) {
    throw new Error(`Projet « ${slug} » : end doit être au format AAAA-MM.`);
  }
  return {
    slug,
    body: content,
    title: data.title,
    description: data.description,
    start: String(data.start),
    end: data.end === undefined ? undefined : String(data.end),
    context: data.context,
    role: data.role,
    stack: Array.isArray(data.stack) ? data.stack : [],
    cover: data.cover,
    coverAlt: data.coverAlt,
    demo: data.demo,
    repo: data.repo,
    featured: data.featured === true,
    draft: data.draft === true,
    order: typeof data.order === 'number' ? data.order : 0,
  };
}

/** Projets publiés, triés par ordre manuel puis du plus récent au plus ancien. */
export async function getProjects(): Promise<Project[]> {
  const dir = path.join(CONTENT_DIR, 'projects');
  const files = (await fs.readdir(dir)).filter((f) => f.endsWith('.mdx') || f.endsWith('.md'));
  const projects = await Promise.all(
    files.map(async (file) => toProject(file.replace(/\.mdx?$/, ''), await fs.readFile(path.join(dir, file), 'utf8'))),
  );
  return projects.filter((p) => !p.draft).sort((a, b) => a.order - b.order || b.start.localeCompare(a.start));
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug);
}

/** Page éditoriale simple (ex. content/pages/a-propos.mdx). */
export async function getPage(name: string) {
  const raw = await fs.readFile(path.join(CONTENT_DIR, 'pages', `${name}.mdx`), 'utf8');
  const { data, content } = matter(raw);
  return { title: String(data.title), description: data.description as string | undefined, body: content };
}
