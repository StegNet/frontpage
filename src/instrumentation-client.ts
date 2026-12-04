// Runs in the browser before the page becomes interactive.
// Sentry follows the visitor's privacy choices: see src/lib/monitoring.ts.

import { configureSync, getConsoleSink, withFilter } from '@logtape/logtape';
import { isDevelopment } from '@/lib/environment';
import {
  applyChoices,
  captureRouterTransitionStart,
  sentrySink,
} from '@/lib/monitoring';
import { defaultChoices, readChoices } from '@/lib/privacy-choices';

// Downloads Sentry only if monitoring is allowed.
void applyChoices(readChoices() ?? defaultChoices);

export const onRouterTransitionStart = captureRouterTransitionStart;

configureSync({
  sinks: {
    console: withFilter(getConsoleSink(), isDevelopment ? 'debug' : 'info'),
    // Only problems go to Sentry, not a log line for every page view.
    sentry: withFilter(sentrySink, 'warning'),
  },
  loggers: [
    {
      category: 'frontpage',
      lowestLevel: 'debug',
      sinks: ['console', 'sentry'],
    },
  ],
});
