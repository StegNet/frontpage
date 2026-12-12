// The visitor's privacy choices, kept in local storage (listed in the privacy
// policy). No Sentry import here, so the banner stays light.

// Both need consent: Sentry's script reads details from the visitor's device
// (ePrivacy art. 5(3), in Croatia the ZEK), so both stay off until a yes.
export type PrivacyChoices = {
  /** Error and performance monitoring (Sentry). */
  monitoring: boolean;
  /** Session replay (Sentry). Needs monitoring. */
  replay: boolean;
};

export const STORAGE_KEY = 'privacy-choices';
// Bump when the choices or their purposes change, so everyone is asked again.
const VERSION = 2;
export const defaultChoices: PrivacyChoices = {
  monitoring: false,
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
    const value = JSON.parse(raw) as Partial<PrivacyChoices> & { v?: number };
    // A choice made for older purposes doesn't count: ask again.
    if (value.v !== VERSION) return null;
    // Only an explicit yes counts, and replay needs monitoring.
    const monitoring = value.monitoring === true;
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
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: VERSION, ...choices }),
    );
  } catch {
    saved = false;
    // Don't leave an earlier choice behind: a no that can't be saved must not
    // let an older yes start Sentry again on reload or in another tab. With
    // nothing stored, monitoring stays off and the banner asks again.
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage blocked: nothing was stored either.
    }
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

/** Calls back when the choices change in another tab (or storage is cleared). */
export function onChoicesChangedElsewhere(onChange: () => void) {
  const listener = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) onChange();
  };
  window.addEventListener('storage', listener);
  return () => window.removeEventListener('storage', listener);
}

export function openPrivacySettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenPrivacySettings(open: () => void) {
  window.addEventListener(OPEN_EVENT, open);
  return () => window.removeEventListener(OPEN_EVENT, open);
}
