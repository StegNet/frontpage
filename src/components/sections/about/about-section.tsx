import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/layout/section-heading';

/** An about page section: a centred heading, then the content. */
export function AboutSection({
  id,
  eyebrow,
  title,
  lead,
  children,
}: {
  /** The "On this page" links jump to this id. */
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
}) {
  return (
    // scroll-mt keeps the heading clear of the fixed nav after a jump.
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mt-16 w-full max-w-4xl scroll-mt-24 sm:mt-24"
    >
      <SectionHeading id={`${id}-title`} eyebrow={eyebrow} title={title}>
        {lead}
      </SectionHeading>
      {children}
    </section>
  );
}
