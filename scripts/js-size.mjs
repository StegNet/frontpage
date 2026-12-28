// Prints how much JavaScript each exported page loads on a first visit, and
// fails if a page is over the budget.
// Run after `bun run build`: node scripts/js-size.mjs
//
// Counts the <script src> files in each page's HTML. Code loaded later with
// import(), such as Sentry after consent, is not part of a first visit, and
// neither is the noModule polyfill file, which current browsers skip.

import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { gzipSync } from 'node:zlib';

const out = join(import.meta.dirname, '..', 'out');

// Gzip kB per page. Pages loaded 221 to 223 kB before the 2026 rework and 156 to
// 157 kB after it. The budget keeps that from creeping back: raise it on
// purpose, in a pull request that says what the extra JavaScript is for.
const BUDGET_KB = 165;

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
      budget: gzip > BUDGET_KB * 1024 ? 'over' : 'ok',
    };
  });

console.table(rows);

const over = rows.filter((row) => row.budget === 'over');
if (over.length > 0) {
  console.error(
    `Over the ${BUDGET_KB} kB budget: ${over.map((row) => row.page).join(', ')}`,
  );
  process.exitCode = 1;
}
