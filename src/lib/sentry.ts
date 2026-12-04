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
  close,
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

/** Starts Sentry, then reports what went wrong while it was downloading. */
export function start(held: HeldError[] = []) {
  if (!isRunning()) {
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

export async function stop() {
  await stopReplay();
  if (isRunning()) await close();
}

function getReplay() {
  return getClient()?.getIntegrationByName<
    ReturnType<typeof replayIntegration>
  >('Replay');
}

export async function stopReplay() {
  await getReplay()?.stop();
}

export async function startReplay(stillWanted: () => boolean) {
  const replay = getReplay();
  if (replay) {
    // Added earlier and stopped since: start a fresh recording.
    replay.start();
    return;
  }
  // A chunk of its own: only visitors who agree to replays download it.
  const { replayIntegration } = await import('@/lib/sentry-replay');
  if (!stillWanted()) return;
  try {
    addIntegration(
      // Masked and blocked in the browser, before anything is sent.
      replayIntegration({
        maskAllText: true,
        maskAllInputs: true,
        blockAllMedia: true,
      }),
    );
  } catch (error) {
    // Sentry allows one replay per page load (e.g. after a restart).
    console.warn('Session replay could not start.', error);
  }
}
