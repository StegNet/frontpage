import Link from 'next/link';
import { buttonClasses } from '@/components/ui/button';
import { emailTemplates } from '@/content/emails';
import { hero } from '@/content/home';
import { org } from '@/content/organisation';
import { mailto } from '@/lib/mailto';
import { cn } from '@/lib/utils';

const { membership } = emailTemplates;

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pt-32 pb-16 sm:pt-40">
      <h1
        id="hero-title"
        className="enter enter-delay-75 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
      >
        {org.legalName}
      </h1>
      <p className="enter enter-delay-100 mt-4 text-lg font-medium text-muted-foreground">
        {org.alternateName}
      </p>
      <p className="enter enter-delay-150 mt-6 max-w-2xl text-base text-pretty sm:text-lg">
        {hero.intro}
      </p>
      <div className="enter enter-delay-200 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={mailto(membership.subject, membership.body)}
          className={cn(buttonClasses({ size: 'lg' }), 'px-4')}
        >
          {hero.join}
        </a>
        <Link href="/about" className="link">
          {hero.about}
        </Link>
      </div>
    </section>
  );
}
