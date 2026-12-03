import { ImageResponse } from 'next/og';

import { profile } from '@/data/profile';
import { techSkills } from '@/data/skills';
import { t, type Locale } from '@/i18n/config';
import { SITE_URL } from '@/lib/site';

/** Aperçu affiché lors d'un partage (LinkedIn, Slack…), généré au build pour chaque langue. */
export const ogSize = { width: 1200, height: 630 };

export function ogAlt(locale: Locale) {
  return `${profile.name} — ${t(profile.role, locale)}`;
}

/** Contenu d'une image de projet (sinon : le profil). */
export interface OgContent {
  title: string;
  subtitle: string;
  stack: string[];
}

export function renderOgImage(locale: Locale, content?: OgContent) {
  const title = content?.title ?? profile.name;
  const subtitle = content?.subtitle ?? t(profile.role, locale);
  // Les 6 premières technos tiennent sur une ligne.
  const stack = (content?.stack ?? techSkills.flatMap((group) => group.items.map((item) => t(item, locale))))
    .slice(0, 6)
    .join('  ·  ');

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '80px 96px',
          background: '#fbfbfa',
          color: '#18181b',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#5f5f68' }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: '#2f5d50' }} />
          {new URL(SITE_URL).host}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: '-0.03em' }}>{title}</div>
          <div style={{ marginTop: 12, fontSize: 40, color: '#5f5f68' }}>{subtitle}</div>
        </div>

        <div
          style={{
            display: 'flex',
            paddingTop: 32,
            borderTop: '2px solid #e6e6e3',
            fontSize: 28,
            color: '#5f5f68',
          }}
        >
          {stack}
        </div>
      </div>
    ),
    ogSize,
  );
}
