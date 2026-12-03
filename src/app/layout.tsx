import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import Script from 'next/script';

import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { JsonLd } from '@/components/json-ld';
import { profile } from '@/data/profile';
import { SITE_URL } from '@/lib/site';
import { themeScript } from '@/lib/theme-script';
import './globals.css';

// Police variable auto-hébergée par Next (un seul fichier, sous-ensemble latin).
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: profile.seoTitle,
    template: `%s — ${profile.name}`,
  },
  description: profile.description,
  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  alternates: {
    canonical: '/',
    // CV lisible par les machines (outils de recrutement, agents IA).
    types: { 'application/json': '/resume.json' },
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: profile.name,
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.svg' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fbfbfa' },
    { media: '(prefers-color-scheme: dark)', color: '#111113' },
  ],
};

/** Site web, relié à la personne décrite sur la page d'accueil. */
const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: profile.name,
  inLanguage: 'fr-FR',
  author: { '@id': `${SITE_URL}/#person` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable} suppressHydrationWarning>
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
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="mx-auto w-full max-w-2xl flex-1 px-5 pt-12 pb-24 sm:px-6 sm:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
