import type { ComponentProps } from 'react';
import { cn } from '@/lib/cn';

/** A round frame for a person's initials. */
export function Avatar({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      // The tests find avatars by data-slot.
      data-slot="avatar"
      className={cn(
        // ::after draws the edge, blended so it shows on any background.
        'relative flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-sm text-muted-foreground select-none after:absolute after:inset-0 after:rounded-full after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten',
        className,
      )}
      {...props}
    />
  );
}
