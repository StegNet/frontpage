import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/** A small outlined pill, used as the label above page titles. */
export function Badge({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      className={cn(
        'inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-border px-2 py-0.5 text-xs font-medium whitespace-nowrap text-foreground',
        className,
      )}
      {...props}
    />
  );
}
