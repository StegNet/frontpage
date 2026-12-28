import type { Metadata } from 'next';
import { PrivacyPolicy } from '../policy';
import { hr } from '@/content/privacy/hr';

export const metadata: Metadata = {
  title: 'Politika privatnosti — StegNet',
  description:
    'Kako Udruga za digitalne tehnologije StegNet obrađuje osobne podatke na stegnet.com i u e-pošti te kako kontaktirati našeg službenika za zaštitu podataka.',
  alternates: {
    canonical: '/privacy/hr',
    languages: { en: '/privacy', hr: '/privacy/hr' },
  },
};

export default function PrivacyHr() {
  return <PrivacyPolicy text={hr} />;
}
