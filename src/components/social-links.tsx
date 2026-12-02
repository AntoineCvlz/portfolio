import { SocialIcon } from '@/components/social-icon';
import { socials } from '@/data/profile';
import { cn } from '@/lib/utils';

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-x-5 gap-y-2 text-sm', className)}>
      {socials.map((social) => {
        const external = social.href.startsWith('http');
        return (
          <li key={social.key}>
            <a
              href={social.href}
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer me' } : {})}
            >
              <SocialIcon name={social.key} />
              {social.label}
              {external && <span className="sr-only">(nouvel onglet)</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
