import { org } from '@/content/organisation';

/** Builds a mailto: link with a pre-filled subject and body. */
export function mailto(subject: string, body?: string, to: string = org.email) {
  const params = [`subject=${encodeURIComponent(subject)}`];
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${to}?${params.join('&')}`;
}
