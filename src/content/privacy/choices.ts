// The privacy choices banner's text. Visitors give their consent on the
// strength of these words, so they have to agree with the privacy policy.

export const banner = {
  title: 'Privacy choices',
  close: 'Close privacy choices',
  question:
    'May we use Sentry to find and fix bugs? It would receive error and performance reports and replays of your visit, with all text masked and images blocked. Nothing is sent unless you agree.',
  allowAll: 'Allow all',
  rejectAll: 'Reject all',
  more: 'More choices',
  save: 'Save choices',
  policy: 'Privacy policy',
  /** The footer button that opens the banner again. */
  settings: 'Privacy settings',
};

export const choices = {
  necessary: {
    label: 'Strictly necessary',
    description:
      'Security, your light or dark theme, and these choices. Always on.',
  },
  monitoring: {
    label: 'Error and performance monitoring',
    description:
      'Sends Sentry a report when a page breaks, and how long pages take to load. Only with your consent.',
  },
  replay: {
    label: 'Session replay',
    description:
      'Records clicks, scrolls and page changes, with all text masked and images blocked. Only with your consent.',
    /** Shown in place of the description while monitoring is off. */
    needsMonitoring: 'Needs error and performance monitoring to be on.',
  },
};
