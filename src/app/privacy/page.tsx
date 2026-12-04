import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Badge } from '@/components/ui/badge';
import { formattedAddress, org } from '@/lib/org';
import { enter } from '@/lib/motion';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Privacy policy — StegNet',
  description:
    'How Udruga za digitalne tehnologije StegNet handles personal data on stegnet.com and in email, and how to reach our Data Protection Officer.',
  alternates: {
    canonical: '/privacy',
  },
};

// Bump both when the policy changes; the date is shown at the top and bottom.
const version = '1.0';
const effective = '4 December 2026';

const sections = [
  { id: 'who-we-are', title: 'Who we are' },
  { id: 'scope', title: 'What this policy covers' },
  { id: 'what-we-collect', title: 'What we collect, why, and our legal basis' },
  { id: 'cookies', title: 'Cookies and browser storage' },
  { id: 'recipients', title: 'Who receives your data' },
  { id: 'transfers', title: 'Transfers outside the EU' },
  { id: 'retention', title: 'How long we keep data' },
  { id: 'rights', title: 'Your rights' },
  { id: 'complaints', title: 'Complaints' },
  { id: 'security', title: 'Security, external links and changes' },
] as const;

type SectionId = (typeof sections)[number]['id'];

const linkClass =
  'font-medium text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground';

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const index = sections.findIndex((s) => s.id === id);
  return (
    <section aria-labelledby={id} className="mt-12 scroll-mt-24">
      <h2 id={id} className="text-xl font-semibold tracking-tight sm:text-2xl">
        {index + 1}. {sections[index].title}
      </h2>
      <div className="mt-4 space-y-4 text-muted-foreground">{children}</div>
    </section>
  );
}

/** A plain data table that scrolls sideways on narrow screens. */
function Table({
  caption,
  head,
  rows,
  minWidth,
}: {
  caption: string;
  head: string[];
  rows: ReactNode[][];
  minWidth?: string;
}) {
  return (
    // Focusable so keyboard users can scroll it; named after its caption.
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className="overflow-x-auto rounded-xl ring-1 ring-foreground/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <table className={cn('w-full text-left text-sm', minWidth)}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-muted/50 text-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, r) => (
            <tr key={r} className="align-top">
              {row.map((cell, c) =>
                c === 0 ? (
                  <th
                    key={c}
                    scope="row"
                    className="px-4 py-3 font-medium text-foreground"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={c} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Mail({ to }: { to: string }) {
  return (
    <a href={`mailto:${to}`} className={linkClass}>
      {to}
    </a>
  );
}

export default function Privacy() {
  return (
    <main className="flex flex-1 flex-col items-center px-6 py-24">
      <article className="w-full max-w-3xl">
        <header className="text-center">
          <Badge
            variant="outline"
            className={cn('mb-6 text-muted-foreground', enter)}
          >
            Privacy
          </Badge>
          <h1
            className={cn(
              'text-4xl font-semibold tracking-tight text-balance sm:text-5xl',
              enter,
              'motion-safe:delay-75',
            )}
          >
            Privacy policy
          </h1>
          <p
            className={cn(
              'mt-4 text-muted-foreground',
              enter,
              'motion-safe:delay-150',
            )}
          >
            Version {version} &middot; Effective {effective}
          </p>
        </header>

        <nav
          aria-label="Contents"
          className="mt-12 rounded-xl p-6 ring-1 ring-foreground/10"
        >
          <h2 className="text-sm font-medium">Contents</h2>
          <ol className="mt-3 grid list-none gap-1 text-sm sm:grid-cols-2">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="inline-flex min-h-6 items-center text-muted-foreground hover:text-foreground hover:underline"
                >
                  {i + 1}. {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Section id="who-we-are">
          <p>
            The controller of your personal data is {org.legalName} (
            {org.alternateName}), a non-profit association registered in
            Croatia.
          </p>
          <dl className="grid gap-x-6 gap-y-3 rounded-xl p-6 text-sm ring-1 ring-foreground/10 sm:grid-cols-[max-content_1fr]">
            <dt className="font-medium text-foreground">Registered office</dt>
            <dd>{formattedAddress}</dd>
            <dt className="font-medium text-foreground">OIB</dt>
            <dd className="font-mono">{org.oib}</dd>
            <dt className="font-medium text-foreground">Registry number</dt>
            <dd>
              <span className="font-mono">{org.registryNumber}</span> (Register
              of Associations)
            </dd>
            <dt className="font-medium text-foreground">General contact</dt>
            <dd>
              <Mail to={org.email} />
            </dd>
            <dt className="font-medium text-foreground">
              Data Protection Officer
            </dt>
            <dd>
              {org.dpo.name}, <Mail to={org.dpo.policyEmail} />
            </dd>
          </dl>
          <p>
            For anything about your personal data, write to our Data Protection
            Officer. You can also write to our registered office, marked
            &ldquo;For the Data Protection Officer&rdquo;.
          </p>
        </Section>

        <Section id="scope">
          <p>
            This policy explains how we handle personal data when you visit
            stegnet.com or write to us by email. It applies under the EU General
            Data Protection Regulation (GDPR), the Croatian Act on the
            Implementation of the GDPR (NN 42/18) and the Croatian Electronic
            Communications Act (ZEK, NN 76/22).
          </p>
          <p>
            The website has no accounts, no sign-up forms and no newsletter.
            Members of the association receive a separate notice about how we
            keep membership records.
          </p>
        </Section>

        <Section id="what-we-collect">
          <p>
            We collect only what we need to run the website and answer you. We
            do not sell data, show ads, build profiles or make automated
            decisions about you.
          </p>
          <Table
            caption="Purposes, personal data and legal bases"
            head={['Purpose', 'Personal data', 'Legal basis (GDPR)']}
            minWidth="min-w-[40rem]"
            rows={[
              [
                'Delivering the website and protecting it from attacks',
                'IP address, browser and device type, page requested, time, referring page',
                'Legitimate interest, art. 6(1)(f): a working, secure website',
              ],
              [
                'Finding and fixing errors and slow pages',
                'When an error occurs: page address, error message, browser, operating system, load timings, approximate location derived from the IP address',
                'Legitimate interest, art. 6(1)(f): a reliable website',
              ],
              [
                'Session replay, only if you agree',
                'Clicks, scrolls and page changes during your visit; all text is masked and images blocked in your browser before anything is sent',
                'Consent, art. 6(1)(a), and ZEK art. 43(4)',
              ],
              [
                'Answering your emails (membership, collaboration, general questions)',
                'Email address, name, message and anything you attach',
                'Legitimate interest, art. 6(1)(f); for membership enquiries, steps you asked for before joining, art. 6(1)(b)',
              ],
              [
                'Handling security reports',
                'Your contact details and the report',
                'Legitimate interest, art. 6(1)(f): keeping our systems secure',
              ],
              [
                'Invoices, donations and official correspondence',
                'Name, contact and billing details',
                'Legal obligation, art. 6(1)(c): Croatian accounting rules for non-profits',
              ],
            ]}
          />
          <p>
            Where we rely on legitimate interest, you can object at any time
            (see{' '}
            <a href="#rights" className={linkClass}>
              section 8
            </a>
            ). Sending us an email is voluntary; we only need your address to
            reply.
          </p>
        </Section>

        <Section id="cookies">
          <p>
            We use no advertising or tracking cookies. Only the items below are
            stored in your browser.
          </p>
          <Table
            caption="Items stored in your browser"
            head={[
              'Name',
              'Set by',
              'What it does',
              'How long',
              'Consent needed',
            ]}
            minWidth="min-w-[44rem]"
            rows={[
              [
                <>
                  <code className="font-mono">theme</code> (local storage)
                </>,
                'StegNet',
                'Remembers whether you chose light or dark mode. Never sent to us.',
                'Until you clear it',
                'No, it only does what you asked',
              ],
              [
                <>
                  <code className="font-mono">__cf_bm</code> and similar
                  (cookie)
                </>,
                'Cloudflare',
                'May be set to tell people from bots and block attacks',
                'Up to 30 minutes',
                'No, strictly necessary for security',
              ],
              [
                <>
                  <code className="font-mono">sentryReplaySession</code>{' '}
                  (session storage)
                </>,
                'Sentry',
                'Links the pages of one visit into a single replay',
                'Until you close the tab',
                'Yes, set only after you agree',
              ],
              [
                <>
                  <code className="font-mono">privacy-choices</code> (local
                  storage)
                </>,
                'StegNet',
                'Remembers your privacy choices, so we don’t ask again. Never sent to us.',
                'Until you clear it',
                'No, it only remembers your choice',
              ],
            ]}
          />
          <p>
            You can change your choices at any time with{' '}
            <strong className="text-foreground">Privacy settings</strong> at the
            bottom of every page.
          </p>
          <p>
            Fonts are served from our own server, so loading the site sends
            nothing to Google or other font services. You can delete stored
            items at any time in your browser settings.
          </p>
        </Section>

        <Section id="recipients">
          <p>
            These service providers process data for us under data processing
            agreements and only on our instructions.
          </p>
          <Table
            caption="Service providers"
            head={['Provider', 'Role', 'Where data is stored']}
            minWidth="min-w-[36rem]"
            rows={[
              [
                'Cloudflare, Inc.',
                'Network delivery, DDoS protection, email-address obfuscation',
                'Global network; company based in the USA',
              ],
              [
                'Functional Software, Inc. (Sentry)',
                'Error and performance monitoring and session replay',
                'EU data region (Germany); company based in the USA',
              ],
              ['Google', `Our mailbox (${org.email})`, 'Croatia'],
            ]}
          />
          <p>
            Inside the association, only board members who need it for their
            role see your messages. We disclose data to authorities only when
            the law requires it.
          </p>
        </Section>

        <Section id="transfers">
          <p>
            Cloudflare and Sentry are US companies, so data may be accessed from
            the USA even when it is stored in the EU. These transfers rely on
            the EU–US Data Privacy Framework where the provider is certified,
            and on the European Commission&apos;s Standard Contractual Clauses
            in their data processing agreements. You can ask our DPO for a copy
            of the relevant safeguards.
          </p>
        </Section>

        <Section id="retention">
          <p>
            We delete data once the purpose is met, unless the law requires us
            to keep it longer.
          </p>
          <Table
            caption="Retention periods"
            head={['Data', 'Kept for']}
            rows={[
              ['Server and security logs', '30 days'],
              ['Error and performance reports (Sentry)', '90 days'],
              ['Session replays, if you agreed', '30 days'],
              [
                'General emails and security reports',
                '12 months after the matter is closed',
              ],
              [
                'Invoices, donation and accounting records',
                '11 years after the end of the financial year for documents behind our main books, 7 years for invoice and cash records, and permanently for annual financial statements (Act on Financial Operations and Accounting of Non-profit Organisations, NN 121/14, 114/22, arts. 16, 18 and 30)',
              ],
            ]}
          />
        </Section>

        <Section id="rights">
          <p>
            You can exercise these rights free of charge by writing to{' '}
            <Mail to={org.dpo.policyEmail} />. We reply within one month, and
            may ask you to confirm your identity first.
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="text-foreground">Access (art. 15):</strong> get
              a copy of the data we hold about you.
            </li>
            <li>
              <strong className="text-foreground">
                Rectification (art. 16):
              </strong>{' '}
              have wrong data corrected.
            </li>
            <li>
              <strong className="text-foreground">Erasure (art. 17):</strong>{' '}
              have your data deleted when we no longer need it or you withdraw
              consent.
            </li>
            <li>
              <strong className="text-foreground">
                Restriction (art. 18):
              </strong>{' '}
              have us pause using your data while a dispute is resolved.
            </li>
            <li>
              <strong className="text-foreground">
                Portability (art. 20):
              </strong>{' '}
              receive data you gave us in a machine-readable format.
            </li>
            <li>
              <strong className="text-foreground">Objection (art. 21):</strong>{' '}
              object to processing based on our legitimate interest.
            </li>
            <li>
              <strong className="text-foreground">
                Withdraw consent (art. 7(3)):
              </strong>{' '}
              at any time, as easily as you gave it. Earlier processing stays
              lawful.
            </li>
          </ul>
        </Section>

        <Section id="complaints">
          <p>
            If you think we have mishandled your data, please contact our DPO
            first so we can fix it. You also have the right to complain to the
            Croatian supervisory authority:
          </p>
          <address className="rounded-xl p-6 text-sm not-italic ring-1 ring-foreground/10">
            <p className="font-medium text-foreground">
              Agencija za zaštitu osobnih podataka (AZOP)
            </p>
            <p>Ulica Metela Ožegovića 16, 10000 Zagreb, Croatia</p>
            <p className="mt-2">
              <Mail to="azop@azop.hr" /> &middot;{' '}
              <a href="tel:+38514609000" className={linkClass}>
                +385 1 4609 000
              </a>{' '}
              &middot;{' '}
              <a href="https://azop.hr" className={linkClass}>
                azop.hr
              </a>
            </p>
          </address>
        </Section>

        <Section id="security">
          <p>
            The site is served only over HTTPS, runs as a static site with no
            database, and sends security headers that block common attacks.
            Access to our accounts with providers is limited to the board.
          </p>
          <p>
            The site links to Google Maps and GitHub. Those services apply their
            own privacy policies once you open them.
          </p>
          <p>
            We will update this policy when our processing changes and show the
            new date at the top. Version {version}, effective {effective}.
          </p>
        </Section>
      </article>
    </main>
  );
}
