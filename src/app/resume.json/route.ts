import { getProjects } from '@/lib/content';
import { jsonResume } from '@/lib/resume';

export const dynamic = 'force-static';

/** CV lisible par les machines (JSON Resume), généré au build. */
export async function GET() {
  return Response.json(jsonResume(await getProjects()));
}
