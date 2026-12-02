import { Download } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';

/** Bouton de téléchargement du CV (masqué tant que `profile.resume` est vide). */
export function ResumeButton({ variant = 'outline' }: { variant?: 'default' | 'outline' }) {
  if (!profile.resume) return null;

  return (
    <Button asChild variant={variant}>
      <a href={profile.resume} download>
        <Download aria-hidden="true" /> Télécharger mon CV
        <span className="sr-only"> (PDF)</span>
      </a>
    </Button>
  );
}
