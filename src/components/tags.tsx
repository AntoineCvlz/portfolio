import { TechIcon } from '@/components/tech-icon';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function Tags({ items, className }: { items: string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={cn('flex flex-wrap gap-1.5', className)} aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>
          <Badge className="gap-1">
            <TechIcon name={item} className="size-3" />
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
