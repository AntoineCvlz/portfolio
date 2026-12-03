import { aboutMetadata, AboutView } from '@/views/about';

export function generateMetadata() {
  return aboutMetadata('en');
}

export default function Page() {
  return <AboutView locale="en" />;
}
