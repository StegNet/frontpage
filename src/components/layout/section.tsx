import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * A titled page section: a centred heading with an optional small label above
 * it and an optional sentence below, then the content.
 */
export function Section({
  id,
  eyebrow,
  title,
  lead,
  className,
  children,
}: {
  /** Links can jump here with `#id`. The heading gets `id-title`. */
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    // scroll-mt leaves room above the heading after a jump to this section.
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('w-full max-w-4xl scroll-mt-24', className)}
    >
      <div className="reveal text-center">
        {eyebrow && (
          <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {eyebrow}
          </p>
        )}
        <h2
          id={`${id}-title`}
          className={cn(
            'text-2xl font-semibold tracking-tight text-balance sm:text-3xl',
            eyebrow && 'mt-2',
          )}
        >
          {title}
        </h2>
        {lead && (
          <p className="mx-auto mt-2 max-w-xl text-sm text-balance text-muted-foreground sm:text-base">
            {lead}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}
