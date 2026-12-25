import Link from 'next/link';
import type { ReactNode } from 'react';
import { PrivacySettingsButton } from '@/components/privacy/privacy-settings-button';
import { footerLinks } from '@/content/navigation';
import { formattedAddress, org, terms } from '@/content/organisation';
import { cn } from '@/lib/cn';

const version = process.env.NEXT_PUBLIC_APP_VERSION || 'dev';
const commit = process.env.NEXT_PUBLIC_COMMIT_SHA || 'local';
const shortCommit = commit.slice(0, 7);
const hasRealCommit = commit !== 'local';

// min-h-6: at least 24px tall, an easy tap target on phones.
const navLink =
  'inline-flex min-h-6 items-center px-1 hover:text-foreground hover:underline';

/** "Label: value", with the value in the stronger colour. */
function Fact({
  label,
  mono = false,
  children,
}: {
  label: string;
  mono?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      {/* One piece of text: split in two, the browser spaces it differently. */}
      {`${label}: `}
      <span className={cn('text-foreground', mono && 'font-mono')}>
        {children}
      </span>
    </>
  );
}

function EmailLink({ address }: { address: string }) {
  return (
    <a href={`mailto:${address}`} className="text-foreground hover:underline">
      {address}
    </a>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
      <nav
        aria-label="Footer"
        className="mb-4 flex flex-wrap justify-center gap-x-2 gap-y-1"
      >
        {footerLinks.map((link) => (
          <Link key={link.href} href={link.href} className={navLink}>
            {link.label}
          </Link>
        ))}
        <PrivacySettingsButton className={navLink} />
      </nav>

      <address className="not-italic">
        <p className="font-medium text-foreground">{org.legalName}</p>
        <p>{org.alternateName}</p>
        <p className="mt-2">
          <Fact label={terms.seat}>{formattedAddress}</Fact>
        </p>
        <p>
          Email: <EmailLink address={org.email} />
        </p>
        <p>
          Data protection: <EmailLink address={org.dpo.email} />
        </p>
        <p className="mt-2">
          <Fact label={terms.oib} mono>
            {org.oib}
          </Fact>
          {' · '}
          <Fact label={terms.registryNumber} mono>
            {org.registryNumber}
          </Fact>
        </p>
      </address>

      <p className="mt-6">
        v{version} &middot;{' '}
        {hasRealCommit ? (
          <a
            href={`https://github.com/StegNet/frontpage/commit/${commit}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground hover:underline"
          >
            {shortCommit}
          </a>
        ) : (
          <span>{shortCommit}</span>
        )}
      </p>
    </footer>
  );
}
