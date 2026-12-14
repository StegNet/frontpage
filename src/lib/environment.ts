// Derive the environment at runtime from the browser hostname, since a single
// static build serves both staging and production.
const host = typeof window !== 'undefined' ? window.location.hostname : '';

export const environment = host.includes('staging')
  ? 'staging'
  : host === 'localhost' || host.startsWith('127.') || host === ''
    ? 'development'
    : 'production';

export const isDevelopment =
  process.env.NODE_ENV === 'development' || environment === 'development';
