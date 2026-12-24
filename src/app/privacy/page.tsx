import type { Metadata } from 'next';
import { PrivacyPolicy } from './policy';
import { en } from '@/content/privacy/en';

export const metadata: Metadata = {
  title: 'Privacy policy — StegNet',
  description:
    'How Udruga za digitalne tehnologije StegNet handles personal data on stegnet.com and in email, and how to reach our Data Protection Officer.',
  alternates: {
    canonical: '/privacy',
    languages: { en: '/privacy', hr: '/privacy/hr' },
  },
};

export default function Privacy() {
  return <PrivacyPolicy text={en} />;
}
