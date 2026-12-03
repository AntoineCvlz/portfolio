import '../globals.css';

import { RootLayout, rootMetadata, viewport as sharedViewport } from '@/views/root-layout';

export const metadata = rootMetadata('en');
export const viewport = sharedViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout locale="en">{children}</RootLayout>;
}
