import { withSentryConfig } from '@sentry/nextjs/config';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Emit a fully static site into `out/` — served by Caddy, no Node server.
  output: 'export',

  // No image optimizer without a server; serve the original assets as-is.
  images: {
    unoptimized: true,
  },
};

// Build-time Sentry options:
// https://docs.sentry.io/platforms/javascript/guides/nextjs/configuration/build/
export default withSentryConfig(nextConfig, {
  org: 'stegnet',
  project: 'stegnet-frontpage',
  // Only the release build has a token. Without one nothing is uploaded.
  authToken: process.env.SENTRY_AUTH_TOKEN,
  silent: !process.env.CI,

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  release: {
    name: process.env.SENTRY_RELEASE
      ? `frontpage@${process.env.SENTRY_RELEASE.replace(/^v/, '')}`
      : undefined,
    // Deploy is recorded at deploy time (in the workflow's environment-scoped
    // job), not here — the build produces one env-agnostic image.
  },

  // Leaves the SDK's own debug logging out of the Sentry code, which makes
  // it about 2 kB smaller to download.
  bundleSizeOptimizations: {
    excludeDebugStatements: true,
  },
});
