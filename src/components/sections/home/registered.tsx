import Link from 'next/link';
import { registered } from '@/content/home';
import { org, terms } from '@/content/organisation';
import { HomeSection } from './home-section';

export function Registered() {
  return (
    // Beside Volunteers on wide screens it has no line above, and it reveals
    // a moment later.
    <HomeSection
      id="registry-title"
      title={registered.title}
      className="md:border-t-0"
      style={{ animationDelay: '100ms' }}
    >
      <p className="mt-2 text-muted-foreground">{registered.lead}</p>
      <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-3 text-sm">
        <dt className="text-muted-foreground">{terms.oib}</dt>
        <dd className="tabular-nums">{org.oib}</dd>
        <dt className="text-muted-foreground">{terms.registryNumber}</dt>
        <dd className="tabular-nums">{org.registryNumber}</dd>
        <dt className="text-muted-foreground">{terms.seat}</dt>
        <dd>
          {org.address.city}, {org.address.region}
        </dd>
      </dl>
      <Link href="/about#details" className="link mt-6 inline-block text-sm">
        {registered.more}
      </Link>
    </HomeSection>
  );
}
