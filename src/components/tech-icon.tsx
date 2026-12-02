import { Webhook, type LucideIcon } from 'lucide-react';
import { siLaravel, siReact, type SimpleIcon } from 'simple-icons';

import { cn } from '@/lib/utils';

/**
 * Icônes des technologies : logos de marque via Simple Icons (CC0),
 * concepts génériques via Lucide. Ajouter une entrée ici suffit.
 */
const ICONS: Record<string, SimpleIcon | LucideIcon> = {
  'React.js': siReact,
  Laravel: siLaravel,
  'API REST': Webhook,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const icon = ICONS[name];
  if (!icon) return null;

  if ('path' in icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        className={cn('size-4 shrink-0', className)}
        fill={`#${icon.hex}`}
        aria-hidden="true"
      >
        <path d={icon.path} />
      </svg>
    );
  }

  const Icon = icon;
  return <Icon className={cn('size-4 shrink-0 text-muted-foreground', className)} aria-hidden="true" />;
}

/** Nom de techno précédé de son icône (si connue). */
export function Tech({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5', className)}>
      <TechIcon name={name} />
      {name}
    </span>
  );
}
