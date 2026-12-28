import { Glow } from '@/components/layout/glow';
import { RevealOnScroll } from '@/components/layout/reveal-on-scroll';
import { GetInvolved } from '@/components/sections/home/get-involved';
import { Hero } from '@/components/sections/home/hero';
import { Registered } from '@/components/sections/home/registered';
import { Volunteers } from '@/components/sections/home/volunteers';
import { WhatWeDo } from '@/components/sections/home/what-we-do';

export default function Home() {
  return (
    // overflow-x-clip (not overflow-hidden): stops the glow causing sideways
    // scroll without making <main> a scroll container.
    <main className="relative w-full flex-1 overflow-x-clip px-4 pb-16 sm:px-6">
      {/* Width cap lives here, not on <main>, so the glow is clipped by the viewport, not the column. */}
      <div className="relative mx-auto max-w-5xl">
        <RevealOnScroll />
        <Glow className="top-64 left-1/3 size-[28rem] sm:top-72 sm:size-[40rem]" />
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
