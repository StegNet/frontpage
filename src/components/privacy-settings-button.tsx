'use client';

import { openPrivacySettings } from '@/lib/privacy-choices';

/** Reopens the privacy choices, so consent is as easy to withdraw as to give. */
export function PrivacySettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openPrivacySettings} className={className}>
      Privacy settings
    </button>
  );
}
