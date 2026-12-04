// Starts, stops and adjusts Sentry to match the visitor's privacy choices.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from '@sentry/nextjs';
import type { PrivacyChoices } from '@/lib/privacy-choices';

// Derive the Sentry environment at runtime from the browser hostname, since a
// single static build serves both staging and production.
const host = typeof window !== 'undefined' ? window.location.hostname : '';
const environment = host.includes('staging')
  ? 'staging'
  : host === 'localhost' || host.startsWith('127.') || host === ''
    ? 'development'
    : 'production';

export const isDevelopment =
  process.env.NODE_ENV === 'development' || environment === 'development';

// Sentry keeps this in session storage while a replay runs.
const REPLAY_STORAGE_KEY = 'sentryReplaySession';

function isRunning() {
  const client = Sentry.getClient();
  return client != null && client.getOptions().enabled !== false;
}

function startSentry() {
  if (isRunning()) return;
  if (!process.env.NEXT_PUBLIC_SENTRY_DSN) {
    console.warn('No Sentry DSN detected. Telemetry may fail.');
  }

  Sentry.init({
    dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
    release: process.env.NEXT_PUBLIC_SENTRY_RELEASE
      ? `frontpage@${process.env.NEXT_PUBLIC_SENTRY_RELEASE.replace(/^v/, '')}`
      : undefined,
    environment,

    // Session replay is added later, and only with consent (see applyChoices).
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.browserProfilingIntegration(),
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

function clearReplayStorage() {
  try {
    sessionStorage.removeItem(REPLAY_STORAGE_KEY);
  } catch {
    // Storage blocked: nothing was stored either.
  }
}

async function stopReplay() {
  await Sentry.getReplay()?.stop();
  clearReplayStorage();
}

function startReplay() {
  const replay = Sentry.getReplay();
  if (replay) {
    // Added earlier and stopped since: start a fresh recording.
    replay.start();
    return;
  }
  try {
    Sentry.addIntegration(
      // Masked and blocked in the browser, before anything is sent.
      Sentry.replayIntegration({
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

export async function applyChoices({ monitoring, replay }: PrivacyChoices) {
  if (!monitoring) {
    await stopReplay();
    if (isRunning()) await Sentry.close();
    return;
  }
  startSentry();
  if (replay) startReplay();
  else await stopReplay();
}
