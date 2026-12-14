// Starts, stops and adjusts Sentry to match the visitor's privacy choices.
// The SDK (src/lib/sentry.ts) is only downloaded once the visitor allows
// monitoring, and session replay only once they allow replays. A no takes
// effect at once, even while something is still downloading.

import type { LogRecord, Sink } from '@logtape/logtape';
import type { PrivacyChoices } from '@/lib/privacy-choices';
import type { HeldError } from '@/lib/sentry';

// Sentry keeps this in session storage while a replay runs.
const REPLAY_STORAGE_KEY = 'sentryReplaySession';

/** The SDK, once downloaded. After a withdrawal it stays, switched off. */
let sentry: typeof import('@/lib/sentry') | undefined;

// What goes wrong while the SDK downloads, reported once it starts. Only
// collected while monitoring is allowed, and dropped if it's withdrawn.
let held: { errors: HeldError[]; logs: LogRecord[] } | undefined;

function holdError(event: Event) {
  held?.errors.push(
    event instanceof PromiseRejectionEvent
      ? { error: event.reason, mechanism: 'onunhandledrejection' }
      : {
          error: (event as ErrorEvent).error ?? (event as ErrorEvent).message,
          mechanism: 'onerror',
        },
  );
}

function startHolding() {
  if (held) return;
  held = { errors: [], logs: [] };
  window.addEventListener('error', holdError);
  window.addEventListener('unhandledrejection', holdError);
}

function stopHolding() {
  window.removeEventListener('error', holdError);
  window.removeEventListener('unhandledrejection', holdError);
  const released = held;
  held = undefined;
  return released;
}

function clearReplayStorage() {
  try {
    sessionStorage.removeItem(REPLAY_STORAGE_KEY);
  } catch {
    // Storage blocked: nothing was stored either.
  }
}

// The latest choices.
let wanted: PrivacyChoices = { monitoring: false, replay: false };

// A yes may need a download, and the visitor may change their mind
// meanwhile: check `wanted` again once it lands.
async function grant() {
  if (!wanted.monitoring) return;
  if (!sentry) {
    const loaded = await import('@/lib/sentry').catch((error: unknown) => {
      stopHolding();
      throw error;
    });
    if (!wanted.monitoring) return;
    const released = stopHolding();
    loaded.start(released?.errors);
    sentry = loaded;
    released?.logs.forEach((record) => loaded.sentrySink(record));
  } else {
    sentry.start();
  }
  if (wanted.replay) {
    sentry.startReplay(() => wanted.monitoring && wanted.replay);
  }
}

// One download at a time, so quick changes of mind end in the last choice.
let queue = Promise.resolve();

export function applyChoices(choices: PrivacyChoices) {
  wanted = choices;
  if (choices.monitoring) {
    if (!sentry) startHolding();
  } else {
    // Withdrawn: drop what was held and switch Sentry off now, without
    // waiting for a download in the queue.
    stopHolding();
    sentry?.stop();
  }
  if (!choices.monitoring || !choices.replay) {
    sentry?.stopReplay();
    clearReplayStorage();
  }
  queue = queue
    .then(grant)
    .catch((error) => console.warn('Privacy choices not applied.', error));
  return queue;
}

/** For LogTape: sends records to Sentry once it runs. */
export const sentrySink: Sink = (record) => {
  if (!wanted.monitoring) return;
  if (sentry) sentry.sentrySink(record);
  else held?.logs.push(record);
};

export function captureException(error: unknown) {
  if (!wanted.monitoring) return;
  if (sentry) sentry.captureException(error);
  else held?.errors.push({ error });
}

export function captureRouterTransitionStart(
  href: string,
  navigationType: string,
) {
  if (wanted.monitoring) {
    sentry?.captureRouterTransitionStart(href, navigationType);
  }
}
