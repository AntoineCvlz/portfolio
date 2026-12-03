import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  /** Position dans la séquence, pour un léger décalage. */
  index?: number;
  className?: string;
  as?: 'div' | 'section' | 'header' | 'article';
  id?: string;
  'aria-labelledby'?: string;
}

/**
 * Apparition légère au chargement, en CSS pur (classe `.reveal` dans globals.css) :
 * le contenu reste visible sans JavaScript et pour les robots d'indexation,
 * et l'animation est désactivée si prefers-reduced-motion.
 */
export function Reveal({ children, index = 0, className, as: Component = 'div', ...rest }: RevealProps) {
  return (
    <Component
      // Le premier bloc (index 0 : en-tête de page, présentation) s'affiche sans animation :
      // c'est le contenu principal, il doit apparaître immédiatement (LCP).
      className={cn(index > 0 && 'reveal', className)}
      style={index ? ({ '--reveal-delay': `${index * 70}ms` } as React.CSSProperties) : undefined}
      {...rest}
    >
      {children}
    </Component>
  );
}
