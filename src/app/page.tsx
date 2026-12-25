import { RevealOnScroll } from '@/components/layout/reveal-on-scroll';
import { GetInvolved } from '@/components/sections/home/get-involved';
import { Hero } from '@/components/sections/home/hero';
import { Network } from '@/components/sections/home/network';
import { Registered } from '@/components/sections/home/registered';
import { Volunteers } from '@/components/sections/home/volunteers';
import { WhatWeDo } from '@/components/sections/home/what-we-do';

export default function Home() {
  return (
    // overflow-x-clip (not overflow-hidden): stops the network causing sideways
    // scroll without making <main> a scroll container.
    <main className="relative w-full flex-1 overflow-x-clip px-4 pb-16 sm:px-6">
      {/* Width cap lives here, not on <main>, so the network is clipped by the viewport, not the column. */}
      <div className="relative mx-auto max-w-5xl">
        <RevealOnScroll />
        <Network className="-top-16 -right-28 w-[22rem] sm:-top-20 sm:-right-24 sm:w-[30rem] lg:top-4 lg:-right-32 lg:w-[36rem] xl:-right-48 xl:w-[44rem]" />
        <Hero />
        <WhatWeDo />
        <GetInvolved />
        <div className="grid gap-x-12 border-t border-border md:grid-cols-2">
          <Volunteers />
          <Registered />
        </div>
      </div>
    </main>
  );
}
