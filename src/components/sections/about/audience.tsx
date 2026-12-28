import { AboutSection } from '@/components/sections/about/about-section';
import { IconCard } from '@/components/ui/icon-card';
import { audience, audiences } from '@/content/about';

export function Audience() {
  return (
    <AboutSection id="audience" {...audience}>
      <ul className="mt-8 grid list-none gap-4 sm:grid-cols-3">
        {audiences.map((item, i) => (
          <li
            key={item.title}
            className="reveal"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <IconCard {...item} />
          </li>
        ))}
      </ul>
    </AboutSection>
  );
}
