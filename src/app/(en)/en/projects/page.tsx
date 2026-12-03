import { projectsMetadata, ProjectsView } from '@/views/projects';

export const metadata = projectsMetadata('en');

export default function Page() {
  return <ProjectsView locale="en" />;
}
