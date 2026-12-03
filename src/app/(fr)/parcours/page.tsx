import { backgroundMetadata, BackgroundView } from '@/views/background';

export const metadata = backgroundMetadata('fr');

export default function Page() {
  return <BackgroundView locale="fr" />;
}
