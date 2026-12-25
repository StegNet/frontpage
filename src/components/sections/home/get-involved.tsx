import { LinkCard } from '@/components/ui/link-card';
import { involved } from '@/content/home';
import { mailto } from '@/lib/mailto';
import { HomeSection } from './home-section';

export function GetInvolved() {
  return (
    <HomeSection id="involved-title" title={involved.title}>
      <p className="mt-2 max-w-2xl text-muted-foreground">{involved.lead}</p>
      <ul className="mt-6 grid list-none gap-4 md:grid-cols-3">
        {involved.ways.map((way) => (
          <li key={way.title}>
            <LinkCard
              href={mailto(way.email.subject, way.email.body)}
              icon={way.icon}
              title={way.title}
              text={way.text}
            />
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
