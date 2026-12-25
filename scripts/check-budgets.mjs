// DEC-142 (report F-39): performance budgets checked against dist/
// after a build, so bundle regressions are caught before deploy.
// No account/RUM service needed; run: npm run build && npm run budgets
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const dist = path.resolve('dist');
if (!fs.existsSync(dist)) {
  console.error('[budgets] dist/ missing — run npm run build first');
  process.exit(1);
}

const BUDGETS = [
  // Largest single JS asset (main bundle after lazy registry split).
  { label: 'entry JS bundle (raw)', max: 900_000, unit: 'B' },
  { label: 'entry JS bundle (gzip)', max: 320_000, unit: 'B' },
  { label: 'catalog.json', max: 4_000_000, unit: 'B' },
  { label: 'homepage HTML (en)', max: 120_000, unit: 'B' },
];

const assetsDir = path.join(dist, 'assets');
// Entry bundle only: lazy tool chunks (registry, heic, pdf) load on
// demand on their tool pages and are not part of first load.
const jsFiles = fs.existsSync(assetsDir)
  ? fs.readdirSync(assetsDir).filter((f) => /^main-.*\.js$/.test(f))
  : [];
let largest = { name: '', raw: 0, gzip: 0 };
for (const f of jsFiles) {
  const buf = fs.readFileSync(path.join(assetsDir, f));
  const gz = zlib.gzipSync(buf).length;
  if (buf.length > largest.raw) largest = { name: f, raw: buf.length, gzip: gz };
}

const sizeOf = (p) => (fs.existsSync(p) ? fs.statSync(p).size : 0);
const values = [
  largest.raw,
  largest.gzip,
  sizeOf(path.join(dist, 'catalog.json')),
  sizeOf(path.join(dist, 'en', 'index.html')),
];

let failed = false;
BUDGETS.forEach((b, i) => {
  const v = values[i];
  const ok = v <= b.max;
  if (!ok) failed = true;
  console.log(
    `[budgets] ${ok ? 'OK  ' : 'FAIL'} ${b.label}: ${v.toLocaleString()} B (max ${b.max.toLocaleString()} B)`,
  );
});
console.log(`[budgets] entry JS: ${largest.name || 'none'}`);
process.exit(failed ? 1 : 0);
