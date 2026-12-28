'use client';

import { banner } from '@/content/privacy/choices';
import { openPrivacySettings } from '@/lib/privacy-choices';

/** Reopens the privacy choices, so consent is as easy to withdraw as to give. */
export function PrivacySettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openPrivacySettings} className={className}>
      {banner.settings}
    </button>
  );
}
