import type { Metadata } from 'next';
import { Glow } from '@/components/layout/glow';
import { PageHero } from '@/components/layout/page-hero';
import { RevealOnScroll } from '@/components/layout/reveal-on-scroll';
import { Section } from '@/components/layout/section';
import { Channels } from '@/components/sections/contact/channels';
import { DataProtection } from '@/components/sections/contact/data-protection';
import { Topics } from '@/components/sections/contact/topics';
import { OfficialDetails } from '@/components/sections/official-details';
import { Divider } from '@/components/ui/divider';
import { details, hero, meta } from '@/content/contact';
import { registrationDetails } from '@/content/organisation';

export const metadata: Metadata = {
  ...meta,
  alternates: {
    canonical: '/contact',
  },
};

export default function Contact() {
  return (
    <main className="relative flex flex-1 flex-col items-center overflow-hidden px-6 py-24">
      <RevealOnScroll />
      <Glow className="top-1/3 left-1/2 size-[40rem]" />

      <PageHero badge={hero.badge} title={hero.title}>
        <p className="mt-4 max-w-xl text-balance text-base text-muted-foreground sm:text-lg enter enter-delay-150">
          {hero.intro}
        </p>
      </PageHero>

      <Channels />
      <Divider />
      <Topics />
      <Divider />
      <DataProtection />
      <Divider />
      <Section id="details" title={details.title} lead={details.lead}>
        <OfficialDetails rows={registrationDetails} className="max-w-xl" />
      </Section>
    </main>
  );
}
