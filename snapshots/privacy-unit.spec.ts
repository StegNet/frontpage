import { expect, test } from '@playwright/test';
import { GET } from '../src/app/.well-known/security.txt/route';
import sitemap from '../src/app/sitemap';
import { mailto } from '../src/lib/mailto';
import { org } from '../src/lib/org';
import { parseChoices } from '../src/lib/privacy-choices';

test.describe('stored privacy choices', () => {
  const invalid = [
    { label: 'missing storage', raw: null },
    { label: 'malformed JSON', raw: '{"v":2,' },
    { label: 'JSON null', raw: 'null' },
    {
      label: 'an older version',
      raw: '{"v":1,"monitoring":true,"replay":true}',
    },
    {
      label: 'a newer version',
      raw: '{"v":3,"monitoring":true,"replay":true}',
    },
    { label: 'a string version', raw: '{"v":"2","monitoring":true}' },
  ];

  for (const { label, raw } of invalid) {
    test(`asks again for ${label}`, () => {
      expect(parseChoices(raw)).toBeNull();
    });
  }

  const current = [
    {
      label: 'explicit refusal is a saved choice',
      fields: { monitoring: false, replay: false },
      expected: { monitoring: false, replay: false },
    },
    {
      label: 'consent to both enables both',
      fields: { monitoring: true, replay: true },
      expected: { monitoring: true, replay: true },
    },
    {
      label: 'replay alone cannot enable either feature',
      fields: { replay: true },
      expected: { monitoring: false, replay: false },
    },
    {
      label: 'a truthy monitoring value does not grant consent',
      fields: { monitoring: 'true', replay: true },
      expected: { monitoring: false, replay: false },
    },
    {
      label: 'a truthy replay value does not grant replay consent',
      fields: { monitoring: true, replay: 1 },
      expected: { monitoring: true, replay: false },
    },
  ];

  for (const { label, fields, expected } of current) {
    test(label, () => {
      expect(parseChoices(JSON.stringify({ v: 2, ...fields }))).toEqual(
        expected,
      );
    });
  }
});

test('an explicit mail recipient preserves Unicode and query delimiters', () => {
  const subject = 'Pristup osobnim podacima & ispravak?';
  const body = 'Poštovani,\n\nReferenca: #123 + 2%';
  const url = new URL(mailto(subject, body, org.dpo.email));

  expect(url.protocol).toBe('mailto:');
  expect(url.pathname).toBe(org.dpo.email);
  expect([...url.searchParams]).toEqual([
    ['subject', subject],
    ['body', body],
  ]);
});

test('security.txt advertises its canonical URL, supported languages and reporting channel', async () => {
  const before = Date.now();
  const response = GET();
  const after = Date.now();
  expect(response.status).toBe(200);
  expect(response.headers.get('content-type')).toBe(
    'text/plain; charset=utf-8',
  );

  const lines = (await response.text()).trimEnd().split('\n');
  expect(lines).toEqual(
    expect.arrayContaining([
      'Preferred-Languages: en, hr',
      `Canonical: ${org.url}/.well-known/security.txt`,
      `Policy: ${org.url}/contact`,
    ]),
  );

  const contact = lines.find((line) => line.startsWith('Contact: '));
  expect(contact).toBeDefined();
  const url = new URL(contact!.slice('Contact: '.length));
  expect(url.protocol).toBe('mailto:');
  expect(url.pathname).toBe(org.email);
  expect([...url.searchParams]).toEqual([['subject', 'Security report']]);

  const expires = lines.find((line) => line.startsWith('Expires: '));
  const expiration = Date.parse(expires?.slice('Expires: '.length) ?? '');
  const year = 365 * 24 * 60 * 60 * 1000;
  expect(expiration).toBeGreaterThanOrEqual(before + year);
  expect(expiration).toBeLessThanOrEqual(after + year);
});

test('the sitemap lists both policy URLs once', () => {
  const privacyUrls = sitemap()
    .map(({ url }) => url)
    .filter((url) => url.startsWith(`${org.url}/privacy`));
  expect(privacyUrls.sort()).toEqual([
    `${org.url}/privacy`,
    `${org.url}/privacy/hr`,
  ]);
});
