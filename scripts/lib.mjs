// What the scripts in this folder share.

import { readdirSync } from 'node:fs';
import { extname, join } from 'node:path';

/** The folder `bun run build` writes the site to. */
export const out = join(import.meta.dirname, '..', 'out');

/** Paths, relative to `out`, of the files with one of these extensions. */
export function outFiles(...extensions) {
  return readdirSync(out, { recursive: true }).filter((name) =>
    extensions.includes(extname(name)),
  );
}

export const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;
