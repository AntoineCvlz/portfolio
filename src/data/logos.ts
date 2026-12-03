import type { Logo } from './types';

/** Logos des entreprises et écoles, partagés par experiences.ts et education.ts. */
export const LOGOS = {
  comlink: { src: '/logos/comlink.webp' },
  bilsDeroo: { src: '/logos/bils-deroo.webp', full: true },
  cesi: { src: '/logos/cesi.webp', full: true },
  saintLuc: { src: '/logos/saint-luc.webp' },
  oskab: { src: '/logos/oskab.webp', full: true },
  // Lettres « SET » seules (le logo complet, flèche et nom compris, est illisible en petit).
  set: { src: '/logos/set.webp' },
  // Emblème seul (le logo complet est trop horizontal pour un cadre carré).
  arthurRimbaud: { src: '/logos/arthur-rimbaud.webp', full: true },
} satisfies Record<string, Logo>;
