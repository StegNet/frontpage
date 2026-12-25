import type { Metadata } from 'next';
import { PrivacyPolicy } from '@/components/privacy/privacy-policy';
import { en } from '@/content/privacy/en';
import { policyRoutes } from '@/content/privacy/policy';

export const metadata: Metadata = {
  ...en.page,
  alternates: { canonical: policyRoutes.en, languages: policyRoutes },
};

export default function Privacy() {
  return <PrivacyPolicy text={en} />;
}
