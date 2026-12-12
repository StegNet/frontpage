// The Sentry SDK. Only loaded, with import(), once the visitor allows
// monitoring: use it through src/lib/monitoring.ts.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import { getSentrySink } from '@logtape/sentry';
import {
  addIntegration,
  browserProfilingIntegration,
  browserTracingIntegration,
  captureException,
  captureMessage,
  captureRouterTransitionStart,
  getActiveSpan,
  getClient,
  getIsolationScope,
  init,
  logger,
  type replayIntegration,
} from '@sentry/nextjs';
import { environment } from '@/lib/environment';

export { captureException, captureRouterTransitionStart };

// Named imports, not the whole namespace, so session replay stays out of
// this chunk.
export const sentrySink = getSentrySink({
  sentry: {
    captureException,
    captureMessage,
    getActiveSpan,
    getClient,
    getIsolationScope,
    logger,
  },
});

export type HeldError = { error: unknown; mechanism?: string };

function isRunning() {
  const client = getClient();
  return client != null && client.getOptions().enabled !== false;
}

/**
 * Starts Sentry, or switches it back on after stop(), then reports what went
 * wrong while it was downloading.
 */
export function start(held: HeldError[] = []) {
  const client = getClient();
  if (client) {
    // One client per page load, switched off and on again rather than
    // closed: Sentry allows only one session replay per page.
    client.getOptions().enabled = true;
  } else {
    if (!process.env.NEXT_PUBLIC_SENTRY_DSN) {
      console.warn('No Sentry DSN detected. Telemetry may fail.');
    }

    init({
      dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
      release: process.env.NEXT_PUBLIC_SENTRY_RELEASE
        ? `frontpage@${process.env.NEXT_PUBLIC_SENTRY_RELEASE.replace(/^v/, '')}`
        : undefined,
      environment,

      // Session replay is added later, and only with consent (see startReplay).
      integrations: [
        browserTracingIntegration(),
        browserProfilingIntegration(),
      ],
      tracePropagationTargets: [
        'localhost',
        /^\/api/,
        /^https:\/\/stegnet\.com\/api/,
      ],

      tracesSampleRate: 1.0,
      profileSessionSampleRate: 1.0,
      // Only used once the visitor has agreed to replays.
      replaysSessionSampleRate: 1.0,
      replaysOnErrorSampleRate: 1.0,

      dataCollection: {
        // Don't store visitors' IP addresses (the privacy policy doesn't list them).
        userInfo: false,
      },
    });
  }
  for (const { error, mechanism } of held) {
    captureException(
      error,
      mechanism
        ? { mechanism: { handled: false, type: `auto.browser.${mechanism}` } }
        : undefined,
    );
  }
}

/**
 * Consent withdrawn: from this moment nothing is collected or sent. The
 * client stays, switched off (as close() would leave it), so start() can
 * switch it on again.
 */
export function stop() {
  const client = getClient();
  if (client) client.getOptions().enabled = false;
  stopReplay();
}

function getReplay() {
  return getClient()?.getIntegrationByName<
    ReturnType<typeof replayIntegration>
  >('Replay');
}

export function stopReplay() {
  // flush: false drops the segment not yet sent, so nothing leaves the
  // browser after a no. Replay is the one part of Sentry that sends without
  // checking `enabled`.
  void getReplay()?.stop({ flush: false });
}

// Set while the replay code downloads, so only one Replay is ever created.
let replayLoading = false;

export function startReplay(stillWanted: () => boolean) {
  const replay = getReplay();
  if (replay) {
    // Added earlier and stopped since: start a fresh recording.
    if (!replay.getRecordingMode()) replay.start();
    return;
  }
  if (replayLoading) return;
  replayLoading = true;
  // A chunk of its own: only visitors who agree to replays download it. Not
  // awaited, so a withdrawal never waits for this download.
  import('@/lib/sentry-replay')
    .then(({ replayIntegration }) => {
      // The visitor may have changed their mind while it downloaded.
      if (!stillWanted() || !isRunning() || getReplay()) return;
      addIntegration(
        // Masked and blocked in the browser, before anything is sent.
        replayIntegration({
          maskAllText: true,
          maskAllInputs: true,
          blockAllMedia: true,
        }),
      );
    })
    .catch((error: unknown) => {
      console.warn('Session replay could not start.', error);
    })
    .finally(() => {
      replayLoading = false;
    });
}
