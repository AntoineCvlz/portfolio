import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const badgeVariants = cva('inline-flex items-center rounded-md border px-2 py-0.5 text-xs whitespace-nowrap', {
  variants: {
    variant: {
      outline: 'text-muted-foreground',
      secondary: 'border-transparent bg-secondary text-secondary-foreground',
    },
  },
  defaultVariants: {
    variant: 'outline',
  },
});

function Badge({ className, variant, ...props }: React.ComponentProps<'span'> & VariantProps<typeof badgeVariants>) {
  return <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
