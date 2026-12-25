// Prints how much JavaScript each exported page loads on a first visit, and
// fails if a page is over the budget.
// Run after `bun run build`: node scripts/js-size.mjs
//
// Counts the <script src> files in each page's HTML. Code loaded later with
// import(), such as Sentry after consent, is not part of a first visit, and
// neither is the noModule polyfill file, which current browsers skip.

import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';
import { kb, out, outFiles } from './lib.mjs';

// Gzip kB per page. Pages loaded 221 to 223 kB before the 2026 rework and about
// 147 kB after it. The budget keeps that from creeping back: raise it on
// purpose, in a pull request that says what the extra JavaScript is for.
// A jump of about 9 kB usually means a client component imports cn() from
// lib/utils, which brings tailwind-merge with it.
const BUDGET_KB = 153;

const rows = outFiles('.html')
  .sort()
  .map((name) => {
    const html = readFileSync(join(out, name), 'utf8');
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
      page: '/' + name.replaceAll('\\', '/'),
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
