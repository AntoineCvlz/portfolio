import { Webhook, type LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';

/** Sprite SVG des logos (public/icons/tech.svg), téléchargé une fois puis mis en cache. */
const SPRITE = '/icons/tech.svg';

/**
 * Icône de chaque techno : identifiant d'un <symbol> du sprite (logos Simple Icons,
 * https://simpleicons.org, CC0) ou icône Lucide pour les concepts génériques.
 *
 * Ajouter une techno : copier son tracé depuis simpleicons.org dans un nouveau
 * <symbol id="…" viewBox="0 0 24 24"> de public/icons/tech.svg (couleur de la
 * marque, ou currentColor si le logo est noir), puis ajouter une entrée ici.
 */
const ICONS: Record<string, string | LucideIcon> = {
  'API REST': Webhook,
  'REST API': Webhook,
  Django: 'django',
  'Django Ninja': 'django',
  Docker: 'docker',
  Elixir: 'elixir',
  'GitHub Actions': 'githubactions',
  Grafana: 'grafana',
  Java: 'openjdk',
  Kafka: 'apachekafka',
  Kubernetes: 'kubernetes',
  Laravel: 'laravel',
  MySQL: 'mysql',
  NestJS: 'nestjs',
  'Next.js': 'nextdotjs',
  Phoenix: 'phoenixframework',
  PHP: 'php',
  PostgreSQL: 'postgresql',
  PWA: 'pwa',
  Python: 'python',
  'React Native': 'react',
  'React.js': 'react',
  'Spring Boot': 'springboot',
  Supabase: 'supabase',
  Svelte: 'svelte',
  SvelteKit: 'svelte',
  'Tailwind CSS': 'tailwindcss',
  TypeScript: 'typescript',
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const icon = ICONS[name];
  if (!icon) return null;

  if (typeof icon === 'string') {
    return (
      <svg className={cn('size-4 shrink-0 text-foreground', className)} aria-hidden="true">
        <use href={`${SPRITE}#${icon}`} />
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
