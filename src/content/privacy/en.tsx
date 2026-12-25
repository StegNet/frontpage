import { formattedAddress, org } from '@/content/organisation';
import { effective, policyVersion, type PolicyText } from './policy';
import {
  Box,
  Code,
  Facts,
  linkClass,
  List,
  Mail,
  Strong,
  Table,
} from '@/components/privacy/policy-parts';

const date = effective.en;

export const en: PolicyText = {
  lang: 'en',
  page: {
    title: 'Privacy policy — StegNet',
    description:
      'How Udruga za digitalne tehnologije StegNet handles personal data on stegnet.com and in email, and how to reach our Data Protection Officer.',
  },
  badge: 'Privacy',
  title: 'Privacy policy',
  meta: `Version ${policyVersion} · Effective ${date}`,
  contents: 'Contents',
  other: { href: '/privacy/hr', label: 'Hrvatska verzija', lang: 'hr' },
  sections: [
    {
      id: 'who-we-are',
      title: 'Who we are',
      body: (
        <>
          <p>
            The controller of your personal data is {org.legalName} (
            {org.alternateName}), a non-profit association registered in
            Croatia.
          </p>
          <Facts
            rows={[
              { label: 'Registered office', value: formattedAddress },
              {
                label: 'OIB',
                value: <span className="font-mono">{org.oib}</span>,
              },
              {
                label: 'Registry number',
                value: (
                  <>
                    <span className="font-mono">{org.registryNumber}</span>{' '}
                    (Register of Associations of the Republic of Croatia)
                  </>
                ),
              },
              {
                label: 'General contact',
                value: <Mail to={org.policyEmail} />,
              },
              {
                label: 'Data Protection Officer',
                value: (
                  <>
                    {org.dpo.name}, <Mail to={org.dpo.policyEmail} />
                  </>
                ),
              },
            ]}
          />
          <p>
            For anything about your personal data, write to our Data Protection
            Officer. You can also write to our registered office, marked
            &ldquo;For the Data Protection Officer&rdquo;.
          </p>
        </>
      ),
    },
    {
      id: 'scope',
      title: 'What this policy covers',
      body: (
        <>
          <p>
            This policy explains how we handle personal data when you visit
            stegnet.com or write to us by email. It applies under the EU General
            Data Protection Regulation (Regulation (EU) 2016/679, GDPR), the
            Croatian Act on the Implementation of the GDPR (NN 42/18) and the
            Croatian Electronic Communications Act (ZEK, NN 76/22, 14/24,
            45/26).
          </p>
          <p>
            The website has no accounts, no sign-up forms and no newsletter.
            Members of the association receive a separate notice about how we
            keep membership records.
          </p>
          <p>
            This policy is published in Croatian and English. If the two
            versions differ, the Croatian version applies.
          </p>
        </>
      ),
    },
    {
      id: 'what-we-collect',
      title: 'What we collect, why, and our legal basis',
      body: (
        <>
          <p>
            We collect only what we need to run the website and answer you. We
            do not sell data, show ads, build profiles or make automated
            decisions about you.
          </p>
          <Table
            caption="Purposes, personal data and legal bases"
            head={['Purpose', 'Personal data', 'Legal basis']}
            minWidth="min-w-[40rem]"
            rows={[
              [
                'Delivering the website and protecting it from attacks',
                'IP address, browser and device type, page requested, time, referring page; reports when a page fails to load',
                'Legitimate interest, art. 6(1)(f) GDPR: a working, secure website',
              ],
              [
                'Finding and fixing errors and slow pages, only if you agree',
                'Page address, error messages, browser, operating system, how long pages take to load, and approximate location (country and city) derived from your IP address. The IP address itself is not stored.',
                'Consent, art. 6(1)(a) GDPR and art. 43(4) ZEK',
              ],
              [
                'Session replay, only if you agree',
                'Clicks, scrolls and page changes during your visit; all text is masked and images blocked in your browser before anything is sent',
                'Consent, art. 6(1)(a) GDPR and art. 43(4) ZEK',
              ],
              [
                'Answering your emails (membership, collaboration, general questions)',
                'Email address, name, message and anything you attach',
                'Legitimate interest, art. 6(1)(f) GDPR; for membership enquiries, steps you asked for before joining, art. 6(1)(b) GDPR',
              ],
              [
                'Handling security reports',
                'Your contact details and the report',
                'Legitimate interest, art. 6(1)(f) GDPR: keeping our systems secure',
              ],
              [
                'Invoices, donations and official correspondence',
                'Name, contact and billing details',
                'Legal obligation, art. 6(1)(c) GDPR: Croatian accounting rules for non-profits',
              ],
            ]}
          />
          <p>
            Nothing optional runs until you agree, and saying no does not limit
            how you can use the site. Where we rely on legitimate interest, you
            can object at any time (see{' '}
            <a href="#rights" className={linkClass}>
              section 8
            </a>
            ). Sending us an email is voluntary; we only need your address to
            reply.
          </p>
          <p>
            If you are under 16, please ask a parent or guardian before agreeing
            to the optional items: in Croatia, a child&apos;s consent to online
            services counts only from age 16 (art. 8 GDPR and art. 19 of NN
            42/18).
          </p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: 'Cookies and browser storage',
      body: (
        <>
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
                  <Code>theme</Code> (local storage)
                </>,
                'StegNet',
                'Remembers whether you chose light or dark mode. Never sent to us.',
                'Until you clear it',
                'No, it only does what you asked',
              ],
              [
                <>
                  <Code>privacy-choices</Code> (local storage)
                </>,
                'StegNet',
                'Remembers your privacy choices, so we don’t ask again. Never sent to us.',
                'Until you clear or change it',
                'No, it only remembers your choice',
              ],
              [
                <>
                  <Code>__cf_bm</Code>, <Code>cf_clearance</Code> (cookies)
                </>,
                'Cloudflare',
                'Set with a short check in your browser to tell people from bots and block attacks',
                '30 minutes after your last activity (default)',
                'No, strictly necessary for security',
              ],
              [
                <>
                  <Code>sentryReplaySession</Code> (session storage)
                </>,
                'Sentry',
                'Links the pages of one visit into a single replay',
                'Until you close the tab',
                'Yes, set only after you agree',
              ],
            ]}
          />
          <p>
            Sentry&apos;s error and performance monitoring stores nothing in
            your browser, but its script reads details about your browser and
            device, so it too runs only with your consent. You can change your
            choices at any time with <Strong>Privacy settings</Strong> at the
            bottom of every page.
          </p>
          <p>
            Fonts are served from our own server, so loading the site sends
            nothing to Google or other font services. You can delete stored
            items at any time in your browser settings.
          </p>
        </>
      ),
    },
    {
      id: 'recipients',
      title: 'Who receives your data',
      body: (
        <>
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
                'Network delivery, DDoS and bot protection, email-address obfuscation',
                'Global network; company based in the USA',
              ],
              [
                'Functional Software, Inc. (Sentry)',
                'Error and performance monitoring and session replay, only if you agree',
                'EU data region (Germany); company based in the USA',
              ],
              [
                'Google Cloud EMEA Limited (Google Workspace)',
                'Email for all @stegnet.com addresses',
                'Google data centres in the EU and elsewhere; parent company Google LLC is based in the USA',
              ],
            ]}
          />
          <p>
            Inside the association, only board members who need it for their
            role see your messages. We disclose data to authorities only when
            the law requires it.
          </p>
        </>
      ),
    },
    {
      id: 'transfers',
      title: 'Transfers outside the EU',
      body: (
        <p>
          Cloudflare and Sentry are US companies, and Google Cloud EMEA belongs
          to the US group Google LLC, so data may be accessed from the USA even
          when it is stored in the EU. All three are certified under the EU–US
          Data Privacy Framework, which these transfers rely on (art. 45 GDPR).
          Their data processing agreements also contain the European
          Commission&apos;s Standard Contractual Clauses (art. 46(2)(c) GDPR) as
          a fallback. You can ask our DPO for a copy of the relevant safeguards.
        </p>
      ),
    },
    {
      id: 'retention',
      title: 'How long we keep data',
      body: (
        <>
          <p>
            We delete data once the purpose is met, unless the law requires us
            to keep it longer.
          </p>
          <Table
            caption="Retention periods"
            head={['Data', 'Kept for']}
            rows={[
              ['Server and security logs', '30 days'],
              ['Error and performance reports (Sentry)', 'Up to 90 days'],
              [
                'Session replays, if you agreed',
                'Up to 90 days (Sentry does not allow a shorter period)',
              ],
              [
                'General emails and security reports',
                '12 months after the matter is closed',
              ],
              [
                'Invoices, donation and accounting records',
                'At least 11 years for documents entered in the journal, general ledger or book of receipts and expenditure; at least 7 years for documents entered only in auxiliary books and for the cash book, invoice books and fixed-asset list; annual financial statements permanently. Periods run from the end of the financial year (Act on Financial Operations and Accounting of Non-profit Organisations, NN 121/14, 114/22, arts. 16, 18 and 30)',
              ],
            ]}
          />
        </>
      ),
    },
    {
      id: 'rights',
      title: 'Your rights',
      body: (
        <>
          <p>
            You can exercise these rights free of charge by writing to{' '}
            <Mail to={org.dpo.email} />. We reply within one month. For complex
            or numerous requests we may take up to two more months, and we will
            tell you why within the first month (art. 12(3) GDPR). We may ask
            you to confirm your identity first.
          </p>
          <List
            items={[
              <>
                <Strong>Access (art. 15):</Strong> get a copy of the data we
                hold about you.
              </>,
              <>
                <Strong>Rectification (art. 16):</Strong> have wrong data
                corrected.
              </>,
              <>
                <Strong>Erasure (art. 17):</Strong> have your data deleted when
                we no longer need it or you withdraw consent.
              </>,
              <>
                <Strong>Restriction (art. 18):</Strong> have us pause using your
                data while a dispute is resolved.
              </>,
              <>
                <Strong>Portability (art. 20):</Strong> receive data you gave us
                in a machine-readable format.
              </>,
              <>
                <Strong>Objection (art. 21):</Strong> object to processing based
                on our legitimate interest.
              </>,
              <>
                <Strong>Withdraw consent (art. 7(3)):</Strong> at any time, as
                easily as you gave it, with <Strong>Privacy settings</Strong> at
                the bottom of every page. Earlier processing stays lawful.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: 'complaints',
      title: 'Complaints',
      body: (
        <>
          <p>
            If you think we have mishandled your data, please contact our DPO
            first so we can fix it. You also have the right to complain to a
            supervisory authority, in particular in the EU country where you
            live or work or where the problem happened (art. 77 GDPR). In
            Croatia, that is:
          </p>
          <Box>
            <address className="not-italic">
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
          </Box>
        </>
      ),
    },
    {
      id: 'security',
      title: 'Security, external links and changes',
      body: (
        <>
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
            new date at the top. If a change affects what you agreed to, we will
            ask you again. Version {policyVersion}, effective {date}.
          </p>
        </>
      ),
    },
  ],
};
