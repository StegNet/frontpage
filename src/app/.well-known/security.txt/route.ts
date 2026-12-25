import { emailTemplates } from '@/content/emails';
import { mailto } from '@/lib/mailto';
import { org } from '@/content/organisation';

// RFC 9116: tells security researchers where to report vulnerabilities.
// Generated at build time; every release pushes Expires a year ahead.
export const dynamic = 'force-static';

export function GET() {
  const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000);
  const body = [
    `Contact: ${mailto(emailTemplates.security.subject)}`,
    `Expires: ${expires.toISOString()}`,
    'Preferred-Languages: en, hr',
    `Canonical: ${org.url}/.well-known/security.txt`,
    `Policy: ${org.url}/contact`,
    '',
  ].join('\n');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
