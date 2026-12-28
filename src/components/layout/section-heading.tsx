import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * A centred section title with an optional small label above it and an
 * optional sentence below. `id` goes on the heading so the section can point
 * to it with aria-labelledby.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="reveal text-center">
      {eyebrow && (
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'text-2xl font-semibold tracking-tight text-balance sm:text-3xl',
          eyebrow && 'mt-2',
        )}
      >
        {title}
      </h2>
      {children && (
        <p className="mx-auto mt-2 max-w-xl text-sm text-balance text-muted-foreground sm:text-base">
          {children}
        </p>
      )}
    </div>
  );
}
