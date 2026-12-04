// The visitor's privacy choices, kept in local storage (listed in the privacy
// policy). No Sentry import here, so the banner stays light.

export type PrivacyChoices = {
  /** Error and performance monitoring. Legitimate interest: on unless refused. */
  monitoring: boolean;
  /** Session replay. Consent: off until the visitor agrees. */
  replay: boolean;
};

export const STORAGE_KEY = 'privacy-choices';
export const defaultChoices: PrivacyChoices = {
  monitoring: true,
  replay: false,
};

const CHANGE_EVENT = 'privacy-choices:change';
const OPEN_EVENT = 'privacy-choices:open';

/** Raw stored value; null when the visitor hasn't chosen yet. */
export function readRawChoices(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

export function parseChoices(raw: string | null): PrivacyChoices | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<PrivacyChoices>;
    const monitoring = value.monitoring !== false;
    // Replay only counts with an explicit yes, and needs monitoring.
    return { monitoring, replay: monitoring && value.replay === true };
  } catch {
    return null;
  }
}

export function readChoices(): PrivacyChoices | null {
  return parseChoices(readRawChoices());
}

/** Returns false when the browser blocks storage (e.g. private mode). */
export function saveChoices(choices: PrivacyChoices): boolean {
  let saved = true;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(choices));
  } catch {
    saved = false;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
  return saved;
}

export function subscribeChoices(onChange: () => void) {
  window.addEventListener('storage', onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function openPrivacySettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenPrivacySettings(open: () => void) {
  window.addEventListener(OPEN_EVENT, open);
  return () => window.removeEventListener(OPEN_EVENT, open);
}
