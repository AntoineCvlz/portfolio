import '../globals.css';

import { RootLayout, rootMetadata, viewport as sharedViewport } from '@/views/root-layout';

export const metadata = rootMetadata('fr');
export const viewport = sharedViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout locale="fr">{children}</RootLayout>;
}
