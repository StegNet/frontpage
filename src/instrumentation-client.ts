// Runs in the browser before the page becomes interactive.
// Sentry follows the visitor's privacy choices: see src/lib/monitoring.ts.

import { applyChoices, captureRouterTransitionStart } from '@/lib/monitoring';
import {
  defaultChoices,
  onChoicesChangedElsewhere,
  readChoices,
} from '@/lib/privacy-choices';

// Downloads Sentry only if monitoring is allowed.
const applyStored = () => void applyChoices(readChoices() ?? defaultChoices);
applyStored();
// A choice made in another tab applies here too, so a withdrawal stops
// Sentry in every open tab, not just the one where it was made.
onChoicesChangedElsewhere(applyStored);

export const onRouterTransitionStart = captureRouterTransitionStart;
