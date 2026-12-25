import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** A home page section: a line above, a left-aligned title, then the content. */
export function HomeSection({
  id,
  title,
  className,
  style,
  children,
}: {
  /** Goes on the heading, and labels the section for screen readers. */
  id: string;
  title: string;
  className?: string;
  /** For a delay on the section's reveal. */
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className={cn('reveal border-t border-border py-12 sm:py-16', className)}
      style={style}
    >
      <h2 id={id} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}
