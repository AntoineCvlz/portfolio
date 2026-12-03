import { ImageResponse } from 'next/og';

import { profile } from '@/data/profile';
import { skills } from '@/data/skills';
import { SITE_URL } from '@/lib/site';

/** Aperçu affiché lors d'un partage (LinkedIn, Slack…), généré au build. */
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  const stack = skills
    .filter((group) => group.label !== 'Langues')
    .flatMap((group) => group.items)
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
          <div style={{ fontSize: 84, fontWeight: 600, letterSpacing: '-0.03em' }}>{profile.name}</div>
          <div style={{ marginTop: 12, fontSize: 40, color: '#5f5f68' }}>{profile.role}</div>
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
    size,
  );
}
