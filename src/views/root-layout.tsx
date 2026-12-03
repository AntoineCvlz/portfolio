import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { JsonLd } from '@/components/json-ld';
import { profile } from '@/data/profile';
import { languageAlternates, routes, t, type Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';
import { SITE_URL } from '@/lib/site';
import { themeScript } from '@/lib/theme-script';

// Police variable auto-hébergée par Next (un seul fichier, sous-ensemble latin).
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

/** Métadonnées communes d'une langue (chaque page complète titre, description et URL). */
export function rootMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t(profile.seoTitle, locale),
      template: `%s — ${profile.name}`,
    },
    description: t(profile.description, locale),
    authors: [{ name: profile.name, url: SITE_URL }],
    creator: profile.name,
    alternates: {
      canonical: routes.home[locale],
      languages: languageAlternates(routes.home),
      // CV lisible par les machines (outils de recrutement, agents IA).
      types: { 'application/json': '/resume.json' },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'fr' ? 'fr_FR' : 'en_GB',
      alternateLocale: locale === 'fr' ? 'en_GB' : 'fr_FR',
      siteName: profile.name,
    },
    twitter: { card: 'summary_large_image' },
    icons: { icon: '/favicon.svg' },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfa' },
    { media: '(prefers-color-scheme: dark)', color: '#111113' },
  ],
};

/** Mise en page racine d'une langue : <html lang>, en-tête, contenu, pied de page. */
export function RootLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const dict = getDictionary(locale);
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: profile.name,
    inLanguage: ['fr-FR', 'en-GB'],
    author: { '@id': `${SITE_URL}/#person` },
  };

  return (
    <html lang={locale} className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Thème clair/sombre appliqué avant l’affichage, sans dépendance. */}
        <Script id="theme" strategy="beforeInteractive">
          {themeScript}
        </Script>
      </head>
      <body className="flex min-h-dvh flex-col font-sans">
        <JsonLd data={websiteSchema} />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded focus:bg-foreground focus:px-3 focus:py-2 focus:text-background"
        >
          {dict.nav.skip}
        </a>
        <Header locale={locale} />
        <main id="contenu" className="mx-auto w-full max-w-2xl flex-1 px-4 pt-12 pb-24 sm:px-6 sm:pt-20">
          {children}
        </main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
