import type { ReactNode } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { enter } from '@/lib/motion';
import { cn } from '@/lib/utils';

// Bump both when the policy changes; the date is shown at the top and bottom.
// A change to what needs consent also needs a new VERSION in privacy-choices.
export const policyVersion = '1.0';
export const effective = { en: '4 December 2026', hr: '4. prosinca 2026.' };

export type PolicyText = {
  lang: 'en' | 'hr';
  badge: string;
  title: string;
  meta: string;
  contents: string;
  /** Link to the same policy in the other language. */
  other: { href: string; label: string; lang: 'en' | 'hr' };
  sections: { id: string; title: string; body: ReactNode }[];
};

export function PrivacyPolicy({ text }: { text: PolicyText }) {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-24">
      {/* lang marks the Croatian text for screen readers and translators. */}
      <article lang={text.lang} className="w-full max-w-3xl">
        <header className="text-center">
          <Badge
            variant="outline"
            className={cn('mb-6 text-muted-foreground', enter)}
          >
            {text.badge}
          </Badge>
          <h1
            className={cn(
              'text-4xl font-semibold tracking-tight text-balance sm:text-5xl',
              enter,
              'motion-safe:delay-75',
            )}
          >
            {text.title}
          </h1>
          <p
            className={cn(
              'mt-4 text-muted-foreground',
              enter,
              'motion-safe:delay-150',
            )}
          >
            {text.meta}
          </p>
          <p className={cn('mt-2 text-sm', enter, 'motion-safe:delay-150')}>
            <Link
              href={text.other.href}
              hrefLang={text.other.lang}
              lang={text.other.lang}
              className="inline-flex min-h-6 items-center font-medium underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground"
            >
              {text.other.label}
            </Link>
          </p>
        </header>

        <nav
          aria-label={text.contents}
          className="mt-12 rounded-xl p-6 ring-1 ring-foreground/10"
        >
          <h2 className="text-sm font-medium">{text.contents}</h2>
          <ol className="mt-3 grid list-none gap-1 text-sm sm:grid-cols-2">
            {text.sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-6 items-center text-muted-foreground hover:text-foreground hover:underline"
                >
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {text.sections.map((s, i) => (
          <section key={s.id} aria-labelledby={s.id} className="mt-12">
            {/* The contents links target the heading, so it carries the room
                for the fixed nav. */}
            <h2
              id={s.id}
              className="scroll-mt-24 text-xl font-semibold tracking-tight sm:text-2xl"
            >
              {i + 1}. {s.title}
            </h2>
            <div className="mt-4 space-y-4 text-muted-foreground">{s.body}</div>
          </section>
        ))}
      </article>
    </main>
  );
}
