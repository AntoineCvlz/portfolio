/**
 * Langues du site. Le français est servi à la racine (/), l'anglais sous /en,
 * avec des URL traduites. Tout est généré en statique (aucun middleware).
 */
export const locales = ['fr', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'fr';

/** Texte traduisible dans les données : chaîne identique dans les deux langues, ou une valeur par langue. */
export type Text = string | Record<Locale, string>;

export function t(text: Text, locale: Locale): string {
  return typeof text === 'string' ? text : text[locale];
}

/** Pages du site et leur chemin dans chaque langue. */
export const routes = {
  home: { fr: '/', en: '/en' },
  projects: { fr: '/projets', en: '/en/projects' },
  background: { fr: '/parcours', en: '/en/background' },
  about: { fr: '/a-propos', en: '/en/about' },
} satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export function routePath(key: RouteKey, locale: Locale) {
  return routes[key][locale];
}

export function projectPath(slug: string, locale: Locale) {
  return `${routes.projects[locale]}/${slug}`;
}

/** Chemin équivalent dans l'autre langue (sélecteur de langue). */
export function alternatePath(pathname: string, target: Locale): string {
  const path = pathname.replace(/\/$/, '') || '/';
  for (const key of Object.keys(routes) as RouteKey[]) {
    for (const locale of locales) {
      const base = routes[key][locale];
      if (path === base) return routes[key][target];
      if (key === 'projects' && path.startsWith(`${base}/`)) {
        return `${routes.projects[target]}${path.slice(base.length)}`;
      }
    }
  }
  return routes.home[target];
}

/** Liens hreflang d'une page, pour les métadonnées Next (alternates.languages). */
export function languageAlternates(paths: Record<Locale, string>) {
  return { fr: paths.fr, en: paths.en, 'x-default': paths.fr };
}

/** Mois ISO « 2024-01 » → « Janv. 2024 » / « Jan 2024 ». */
export function formatMonth(iso: string, locale: Locale) {
  const [year, month] = iso.split('-').map(Number);
  const label = new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-GB', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)));
  return label.charAt(0).toUpperCase() + label.slice(1);
}
