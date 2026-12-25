// Writes a .br and a .gz copy next to each file in out/ that compresses well.
// Caddy sends those copies as they are (`precompressed` in the Caddyfile)
// instead of compressing on every request. Caddy can't make Brotli itself, and
// the strongest settings are too slow per request but fine once per build.
// Run after `bun run build`: node scripts/precompress.mjs

import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { brotliCompressSync, constants, gzipSync } from 'node:zlib';
import { kb, out, outFiles } from './lib.mjs';

// Not fonts: .woff2 is already compressed.
const COMPRESSIBLE = [
  '.html',
  '.js',
  '.css',
  '.txt',
  '.xml',
  '.json',
  '.svg',
  '.ico',
];

const total = { files: 0, raw: 0, br: 0, gz: 0 };

for (const name of outFiles(...COMPRESSIBLE)) {
  const file = join(out, name);
  const raw = readFileSync(file);
  const copies = {
    br: brotliCompressSync(raw, {
      params: {
        [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY,
        [constants.BROTLI_PARAM_SIZE_HINT]: raw.length,
      },
    }),
    gz: gzipSync(raw, { level: constants.Z_BEST_COMPRESSION }),
  };
  total.files += 1;
  total.raw += raw.length;
  for (const [ext, copy] of Object.entries(copies)) {
    // A very small file can come out larger. Without a copy Caddy sends the
    // original.
    if (copy.length < raw.length) writeFileSync(`${file}.${ext}`, copy);
    total[ext] += Math.min(copy.length, raw.length);
  }
}

console.log(
  `Compressed ${total.files} files: ${kb(total.raw)} as built, ${kb(total.gz)} with gzip, ${kb(total.br)} with Brotli.`,
);
