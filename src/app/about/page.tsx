import type { Metadata } from 'next';
import { Glow } from '@/components/layout/glow';
import { RevealOnScroll } from '@/components/layout/reveal-on-scroll';
import { AboutSection } from '@/components/sections/about/about-section';
import { AtAGlance } from '@/components/sections/about/at-a-glance';
import { Audience } from '@/components/sections/about/audience';
import { CallToAction } from '@/components/sections/about/call-to-action';
import { Hero } from '@/components/sections/about/hero';
import { Mission } from '@/components/sections/about/mission';
import { OfficialDetails } from '@/components/sections/official-details';
import { PeopleList } from '@/components/sections/people-list';
import { details, leadershipSection, meta, teamSection } from '@/content/about';
import { officialDetails } from '@/content/organisation';
import { leadership, team } from '@/content/people';

export const metadata: Metadata = {
  ...meta,
  alternates: {
    canonical: '/about',
  },
};

export default function About() {
  return (
    // overflow-x-clip (not overflow-hidden): stops the glow causing sideways
    // scroll without making <main> a scroll container.
    <main className="relative flex flex-1 flex-col items-center overflow-x-clip px-4 py-24 sm:px-6">
      <RevealOnScroll />
      <Glow className="top-72 left-1/2 size-[28rem] sm:top-[22rem] sm:size-[40rem]" />

      <Hero />
      <AtAGlance />
      <Mission />
      <Audience />
      <AboutSection id="leadership" {...leadershipSection}>
        <PeopleList people={leadership} />
      </AboutSection>
      <AboutSection id="team" {...teamSection}>
        <PeopleList people={team} />
      </AboutSection>
      <AboutSection id="details" {...details}>
        <OfficialDetails
          rows={officialDetails}
          showEmail
          className="max-w-2xl"
        />
      </AboutSection>
      <CallToAction />
    </main>
  );
}
