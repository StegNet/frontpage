import type { ComponentProps } from 'react';
import { Section } from '@/components/layout/section';

/** A page section with the space the about page leaves between sections. */
export function AboutSection(
  props: Omit<ComponentProps<typeof Section>, 'className'>,
) {
  return <Section className="mt-16 sm:mt-24" {...props} />;
}
