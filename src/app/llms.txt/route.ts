import { getProjects } from '@/lib/content';
import { llmsTxt } from '@/lib/resume';

export const dynamic = 'force-static';

/** Résumé du profil pour les agents IA (https://llmstxt.org), généré au build. */
export async function GET() {
  return new Response(llmsTxt(await getProjects()), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
