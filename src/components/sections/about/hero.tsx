import { PageHero } from '@/components/layout/page-hero';
import { JoinButtons } from '@/components/sections/about/join-buttons';
import { hero, jumpLinks } from '@/content/about';
import { org } from '@/content/organisation';

export function Hero() {
  return (
    <PageHero badge={hero.badge} title={hero.title} className="max-w-3xl">
      <p className="mt-4 max-w-2xl text-base text-balance text-muted-foreground sm:text-lg enter enter-delay-150">
        {hero.intro}
      </p>
      <p className="mt-3 text-xs text-balance text-muted-foreground sm:text-sm enter enter-delay-150">
        {org.legalName} &middot; {org.alternateName}
      </p>

      <JoinButtons
        contactLabel={hero.contact}
        className="w-full sm:w-auto enter enter-delay-200"
      />

      <nav aria-label="On this page" className="mt-8 enter enter-delay-300">
        <ul className="flex list-none flex-wrap justify-center gap-2">
          {jumpLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="inline-flex h-8 items-center rounded-full border border-border bg-background/60 px-3 text-sm text-muted-foreground backdrop-blur transition-colors outline-none hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </PageHero>
  );
}
