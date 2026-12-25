import Link from 'next/link';
import { PageHero } from '@/components/layout/page-hero';
import type { PolicyText } from '@/content/privacy/policy';

export function PrivacyPolicy({ text }: { text: PolicyText }) {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-24">
      {/* lang marks the Croatian text for screen readers and translators. */}
      <article lang={text.lang} className="w-full max-w-3xl">
        <PageHero badge={text.badge} title={text.title}>
          <p className="mt-4 text-muted-foreground enter enter-delay-150">
            {text.meta}
          </p>
          <p className="mt-2 text-sm enter enter-delay-150">
            <Link
              href={text.other.href}
              hrefLang={text.other.lang}
              lang={text.other.lang}
              className="inline-flex min-h-6 items-center link"
            >
              {text.other.label}
            </Link>
          </p>
        </PageHero>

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
