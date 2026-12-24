import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** A home page section: a line above, a left-aligned title, then the content. */
export function HomeSection({
  id,
  title,
  className,
  children,
}: {
  /** Goes on the heading, and labels the section for screen readers. */
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn('reveal border-t border-border py-12 sm:py-16', className)}
    >
      <h2 id={id} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}
