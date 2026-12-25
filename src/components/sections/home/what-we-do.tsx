import { whatWeDo } from '@/content/home';
import { HomeSection } from './home-section';

export function WhatWeDo() {
  return (
    <HomeSection id="what-title" title={whatWeDo.title}>
      <ul className="mt-6 grid list-none gap-x-12 gap-y-6 sm:grid-cols-2">
        {whatWeDo.items.map((item) => (
          <li key={item.title}>
            <h3 className="font-semibold">{item.title}</h3>
            <p className="mt-1 max-w-prose text-muted-foreground">
              {item.text}
            </p>
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
