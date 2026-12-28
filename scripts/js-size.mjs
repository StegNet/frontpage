// Prints how much JavaScript each exported page loads on a first visit.
// Run after `bun run build`: node scripts/js-size.mjs
//
// Counts the <script src> files in each page's HTML. Code loaded later with
// import(), such as Sentry after consent, is not part of a first visit, and
// neither is the noModule polyfill file, which current browsers skip.

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const out = join(import.meta.dirname, '..', 'out');

function htmlFiles(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory())
      return entry.name === '_next' ? [] : htmlFiles(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

const kb = (bytes) => `${(bytes / 1024).toFixed(1)} kB`;

const rows = htmlFiles(out)
  .sort()
  .map((file) => {
    const html = readFileSync(file, 'utf8');
    const scripts = new Set(
      [...html.matchAll(/<script[^>]+src="(\/_next\/[^"]+\.js)"[^>]*>/g)]
        .filter((match) => !/nomodule/i.test(match[0]))
        .map((match) => match[1]),
    );
    let raw = 0;
    let gzip = 0;
    for (const src of scripts) {
      const code = readFileSync(join(out, src));
      raw += code.length;
      gzip += gzipSync(code).length;
    }
    return {
      page: '/' + relative(out, file).replaceAll('\\', '/'),
      scripts: scripts.size,
      raw: kb(raw),
      gzip: kb(gzip),
    };
  });

console.table(rows);
