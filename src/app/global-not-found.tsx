import './globals.css';

import type { Metadata } from 'next';
import Link from 'next/link';
import Script from 'next/script';

import { profile } from '@/data/profile';
import { routes } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { themeScript } from '@/lib/theme-script';

/**
 * 404 des adresses qui ne correspondent à aucune page, dans les deux langues
 * (la langue du visiteur n'est pas connue à ce stade).
 */
export const metadata: Metadata = {
  title: `Page introuvable / Page not found — ${profile.name}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  const fr = getDictionary('fr').notFound;
  const en = getDictionary('en').notFound;

  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <main className="mx-auto w-full max-w-2xl flex-1 px-5 pt-24 pb-24 sm:px-6">
          <h1 className="text-3xl font-semibold tracking-tight">{fr.title}</h1>
          <p className="mt-3 text-muted-foreground">
            {fr.text}{' '}
            <Link href={routes.home.fr} className="link text-foreground">
              {fr.back}
            </Link>
            .
          </p>

          <div lang="en" className="mt-12 border-t pt-12">
            <h2 className="text-xl font-semibold tracking-tight">{en.title}</h2>
            <p className="mt-3 text-muted-foreground">
              {en.text}{' '}
              <Link href={routes.home.en} className="link text-foreground">
                {en.back}
              </Link>
              .
            </p>
          </div>
        </main>
      </body>
    </html>
  );
}
