import Image from 'next/image';

import type { Logo } from '@/data/profile';
import { cn } from '@/lib/utils';

/** Logo d'entreprise ou d'école ; à défaut, ses initiales. */
export function OrgLogo({ name, logo, className }: { name: string; logo?: Logo; className?: string }) {
  const base = 'flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border';

  if (logo) {
    return (
      <span className={cn(base, logo.full ? 'bg-muted' : 'bg-white p-1.5', className)}>
        <Image
          src={logo.src}
          alt=""
          width={40}
          height={40}
          // Fichiers déjà optimisés (WebP 80 px) : pas de transformation à la volée côté serveur.
          unoptimized
          loading="lazy"
          className={cn('size-full', logo.full ? 'object-cover' : 'object-contain')}
        />
      </span>
    );
  }

  const initials = name
    .split(/[\s-]+/)
    .filter((word) => /^[A-Za-zÀ-ÿ]/.test(word) && !['groupe', 'lycée', 'ensemble'].includes(word.toLowerCase()))
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className={cn(base, 'bg-muted text-xs font-semibold text-muted-foreground', className)} aria-hidden="true">
      {initials}
    </span>
  );
}
