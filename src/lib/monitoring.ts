// Starts, stops and adjusts Sentry to match the visitor's privacy choices.
// The SDK (src/lib/sentry.ts) is only downloaded once the visitor allows
// monitoring, and session replay only once they allow replays.

import type { LogRecord, Sink } from '@logtape/logtape';
import type { PrivacyChoices } from '@/lib/privacy-choices';
import type { HeldError } from '@/lib/sentry';

// Sentry keeps this in session storage while a replay runs.
const REPLAY_STORAGE_KEY = 'sentryReplaySession';

/** The loaded SDK, only while monitoring is on. */
let sentry: typeof import('@/lib/sentry') | undefined;

// What goes wrong while the SDK downloads, reported once it starts.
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

// The latest choices. Downloads take a moment, and the visitor may change
// their mind meanwhile: nothing starts that is no longer wanted.
let wanted: PrivacyChoices = { monitoring: false, replay: false };

async function apply() {
  if (wanted.monitoring && !sentry) {
    startHolding();
    const loaded = await import('@/lib/sentry').catch((error: unknown) => {
      stopHolding();
      throw error;
    });
    const released = stopHolding();
    if (wanted.monitoring) {
      loaded.start(released?.errors);
      sentry = loaded;
      released?.logs.forEach((record) => loaded.sentrySink(record));
    }
  }
  if (!wanted.monitoring || !sentry) {
    stopHolding();
    const running = sentry;
    sentry = undefined;
    await running?.stop();
    clearReplayStorage();
    return;
  }
  if (wanted.replay) {
    await sentry.startReplay(() => wanted.monitoring && wanted.replay);
  } else {
    await sentry.stopReplay();
    clearReplayStorage();
  }
}

// One change at a time, so quick changes of mind end in the last choice.
let queue = Promise.resolve();

export function applyChoices(choices: PrivacyChoices) {
  wanted = choices;
  queue = queue
    .then(apply)
    .catch((error) => console.warn('Privacy choices not applied.', error));
  return queue;
}

/** For LogTape: sends records to Sentry once it runs. */
export const sentrySink: Sink = (record) => {
  if (sentry) sentry.sentrySink(record);
  else held?.logs.push(record);
};

export function captureException(error: unknown) {
  if (sentry) sentry.captureException(error);
  else held?.errors.push({ error });
}

export function captureRouterTransitionStart(
  href: string,
  navigationType: string,
) {
  sentry?.captureRouterTransitionStart(href, navigationType);
}
