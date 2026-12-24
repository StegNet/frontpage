import { involved } from '@/content/home';
import { mailto } from '@/lib/mailto';
import { HomeSection } from './home-section';

export function GetInvolved() {
  return (
    <HomeSection id="involved-title" title={involved.title}>
      <p className="mt-2 max-w-2xl text-muted-foreground">{involved.lead}</p>
      <ul className="mt-6 grid list-none gap-x-12 gap-y-6 md:grid-cols-3">
        {involved.ways.map((way) => (
          <li key={way.title}>
            <a
              href={mailto(way.email.subject, way.email.body)}
              className="link"
            >
              {way.title}
            </a>
            <p className="mt-1 text-muted-foreground">{way.text}</p>
          </li>
        ))}
      </ul>
    </HomeSection>
  );
}
