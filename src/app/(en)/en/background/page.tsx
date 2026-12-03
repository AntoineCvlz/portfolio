import { backgroundMetadata, BackgroundView } from '@/views/background';

export const metadata = backgroundMetadata('en');

export default function Page() {
  return <BackgroundView locale="en" />;
}
