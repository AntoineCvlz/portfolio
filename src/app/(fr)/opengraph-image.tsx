import { ogAlt, ogSize, renderOgImage } from '@/views/og-image';

export const alt = ogAlt('fr');
export const size = ogSize;
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage('fr');
}
