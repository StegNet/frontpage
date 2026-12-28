import { IconCard } from '@/components/ui/icon-card';
import { whatWeDo } from '@/content/home';
import { HomeSection } from './home-section';

export function WhatWeDo() {
  return (
    <HomeSection id="what-title" title={whatWeDo.title}>
      <ul className="mt-6 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {whatWeDo.items.map((item) => (
          <li key={item.title}>
            <IconCard {...item} />
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
