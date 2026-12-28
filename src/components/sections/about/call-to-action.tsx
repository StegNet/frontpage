import { JoinButtons } from '@/components/sections/about/join-buttons';
import { join } from '@/content/about';

/** The closing card that asks the reader to join. */
export function CallToAction() {
  return (
    <section
      aria-labelledby="join"
      className="reveal relative mt-16 w-full sm:mt-24 max-w-4xl overflow-hidden rounded-2xl bg-card px-6 py-12 text-center ring-1 ring-foreground/10 sm:px-12"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-gradient-to-tr from-glow-warm/20 via-glow-pink/15 to-transparent blur-3xl"
      />
      <div className="relative">
        <h2
          id="join"
          className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
        >
          {join.title}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-balance text-muted-foreground sm:text-base">
          {join.lead}
        </p>
        <JoinButtons contactLabel={join.contact} />
      </div>
    </section>
  );
}
