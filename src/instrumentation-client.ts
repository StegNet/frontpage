// Runs in the browser before the page becomes interactive.
// Sentry follows the visitor's privacy choices: see src/lib/monitoring.ts.

import * as Sentry from '@sentry/nextjs';
import { configure, getConsoleSink, withFilter } from '@logtape/logtape';
import { getSentrySink } from '@logtape/sentry';
import { applyChoices, isDevelopment } from '@/lib/monitoring';
import { defaultChoices, readChoices } from '@/lib/privacy-choices';

// Before the visitor chooses: monitoring on, no replay.
void applyChoices(readChoices() ?? defaultChoices);

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;

await configure({
  sinks: {
    console: withFilter(getConsoleSink(), isDevelopment ? 'debug' : 'info'),
    // Only problems go to Sentry, not a log line for every page view.
    sentry: withFilter(getSentrySink({ sentry: Sentry }), 'warning'),
  },
  loggers: [
    {
      category: 'frontpage',
      lowestLevel: 'debug',
      sinks: ['console', 'sentry'],
    },
  ],
});
