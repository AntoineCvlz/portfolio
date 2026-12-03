import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionary';

/** Bouton de téléchargement du CV (masqué tant que `profile.resume` est vide). */
export function ResumeButton({ locale, variant = 'outline' }: { locale: Locale; variant?: 'default' | 'outline' }) {
  if (!profile.resume) return null;
  const dict = getDictionary(locale).resume;

  return (
    <Button asChild variant={variant}>
      <a href={profile.resume} download>
        <Download aria-hidden="true" /> {dict.download}
        <span className="sr-only"> {dict.format}</span>
      </a>
    </Button>
  );
}
