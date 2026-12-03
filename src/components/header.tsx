'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ThemeToggle } from '@/components/theme-toggle';
import { profile } from '@/data/profile';
import { alternatePath, routePath, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dict = getDictionary(locale).nav;
  const other: Locale = locale === 'fr' ? 'en' : 'fr';
  const navigation = [
    { label: dict.projects, href: routePath('projects', locale) },
    { label: dict.background, href: routePath('background', locale) },
    { label: dict.about, href: routePath('about', locale) },
  ];

  return (
    <header className="mx-auto w-full max-w-2xl px-4 pt-6 sm:px-6 sm:pt-8">
      <nav aria-label={dict.label} className="flex items-center justify-between gap-3">
        <Link href={routePath('home', locale)} className="text-sm font-semibold tracking-tight whitespace-nowrap">
          {/* Initiales sur très petit écran pour garder la navigation sur une ligne ;
              le nom complet reste le nom accessible du lien (WCAG 2.5.3). */}
          <span className="min-[420px]:hidden" aria-hidden="true">
            {profile.name
              .split(' ')
              .map((part) => part[0])
              .join('')}
          </span>
          <span className="sr-only min-[420px]:not-sr-only">{profile.name}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="flex items-center gap-2.5 text-sm whitespace-nowrap min-[360px]:gap-3 sm:gap-5">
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
          {/* Lien vers la même page dans l'autre langue (changement de mise en page racine : rechargement complet). */}
          <a
            href={alternatePath(pathname, other)}
            hrefLang={other}
            lang={other}
            className="ml-1.5 inline-flex min-h-6 min-w-6 items-center justify-center text-xs font-medium tracking-wide text-muted-foreground transition-colors hover:text-foreground"
          >
            {/* Le texte visible (« EN ») fait partie du nom accessible (WCAG 2.5.3). */}
            {dict.switchLanguageShort}
            <span className="sr-only"> — {dict.switchLanguage}</span>
          </a>
          <ThemeToggle label={dict.theme} />
        </div>
      </nav>
    </header>
  );
}
