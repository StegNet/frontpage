import type { ReactNode } from 'react';

// Bump both when the policy changes; the date is shown at the top and bottom.
// A change to what needs consent also needs a new VERSION in privacy-choices.
export const policyVersion = '1.0';
export const effective = { en: '4 December 2026', hr: '4. prosinca 2026.' };

// Where each language's policy lives.
export const policyRoutes = { en: '/privacy', hr: '/privacy/hr' } as const;

/** One language's policy. en.tsx and hr.tsx each export one. */
export type PolicyText = {
  lang: 'en' | 'hr';
  /** The browser tab title and the description search engines show. */
  page: { title: string; description: string };
  badge: string;
  title: string;
  meta: string;
  contents: string;
  /** Link to the same policy in the other language. */
  other: { href: string; label: string; lang: 'en' | 'hr' };
  sections: { id: string; title: string; body: ReactNode }[];
};
