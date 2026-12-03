import { projectMetadata, projectStaticParams, ProjectView } from '@/views/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = projectStaticParams;

export async function generateMetadata({ params }: Props) {
  return projectMetadata((await params).slug, 'en');
}

export default async function Page({ params }: Props) {
  return <ProjectView slug={(await params).slug} locale="en" />;
}
