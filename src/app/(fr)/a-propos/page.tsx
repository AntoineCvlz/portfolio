import { aboutMetadata, AboutView } from '@/views/about';

export function generateMetadata() {
  return aboutMetadata('fr');
}

export default function Page() {
  return <AboutView locale="fr" />;
}
