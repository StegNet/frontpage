import type { Metadata } from 'next';
import { PrivacyPolicy } from '@/components/privacy/privacy-policy';
import { hr } from '@/content/privacy/hr';
import { policyRoutes } from '@/content/privacy/policy';

export const metadata: Metadata = {
  ...hr.page,
  alternates: { canonical: policyRoutes.hr, languages: policyRoutes },
};

export default function PrivacyHr() {
  return <PrivacyPolicy text={hr} />;
}
