import Link from 'next/link';
import { registered } from '@/content/home';
import { org } from '@/content/organisation';

export function Registered() {
  return (
    // Its own markup, not HomeSection: beside Volunteers on wide screens it
    // has no line above and reveals a moment later.
    <section
      aria-labelledby="registry-title"
      className="reveal border-t border-border py-12 sm:py-16 md:border-t-0"
      style={{ animationDelay: '100ms' }}
    >
      <h2 id="registry-title" className="text-2xl font-semibold tracking-tight">
        {registered.title}
      </h2>
      <p className="mt-2 text-muted-foreground">{registered.lead}</p>
      <dl className="mt-6 grid grid-cols-[max-content_1fr] gap-x-6 gap-y-3 text-sm">
        <dt className="text-muted-foreground">OIB</dt>
        <dd className="tabular-nums">{org.oib}</dd>
        <dt className="text-muted-foreground">Registarski broj</dt>
        <dd className="tabular-nums">{org.registryNumber}</dd>
        <dt className="text-muted-foreground">Sjedište</dt>
        <dd>
          {org.address.city}, {org.address.region}
        </dd>
      </dl>
      <Link href="/about#details" className="link mt-6 inline-block text-sm">
        {registered.more}
      </Link>
    </section>
  );
}
