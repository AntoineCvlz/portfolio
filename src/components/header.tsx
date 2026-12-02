'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ThemeToggle } from '@/components/theme-toggle';
import { navigation, profile } from '@/data/profile';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="mx-auto w-full max-w-2xl px-5 pt-6 sm:px-6 sm:pt-8">
      <nav aria-label="Navigation principale" className="flex items-center justify-between gap-4">
        <Link href="/" className="text-sm font-semibold tracking-tight whitespace-nowrap" aria-label={`${profile.name}, accueil`}>
          {/* Initiales sur très petit écran pour garder la navigation sur une ligne. */}
          <span className="min-[420px]:hidden" aria-hidden="true">
            {profile.name
              .split(' ')
              .map((part) => part[0])
              .join('')}
          </span>
          <span className="hidden min-[420px]:inline">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center gap-4 text-sm whitespace-nowrap sm:gap-5">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname.startsWith(item.href) ? 'page' : undefined}
                  className="text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
