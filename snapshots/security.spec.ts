import { expect, test } from '@playwright/test';
import { org } from '../src/content/organisation';

test('security.txt points researchers to the security contact', async ({
  request,
}) => {
  const res = await request.get('/.well-known/security.txt');
  expect(res.ok()).toBe(true);
  const text = await res.text();
  expect(text).toMatch(new RegExp(`^Contact: mailto:${org.email}\\?`, 'm'));
  const expires = new Date(/^Expires: (.+)$/m.exec(text)![1]);
  expect(expires.getTime()).toBeGreaterThan(Date.now());
});
