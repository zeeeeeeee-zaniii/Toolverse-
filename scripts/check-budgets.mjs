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

// DEC-148: a missing entry bundle/catalog/homepage is a FAIL, never a
// false pass at 0 bytes.
let failed = false;
if (!largest.name || largest.raw === 0) { console.error('[budgets] FAIL entry JS bundle missing'); failed = true; }
for (const rel of ['catalog.json', 'en/index.html']) {
  if (!fs.existsSync(path.join(dist, rel))) { console.error(`[budgets] FAIL ${rel} missing`); failed = true; }
}
const allJs = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir).filter((f) => f.endsWith('.js')) : [];
const totalJs = allJs.reduce((n, f) => n + fs.statSync(path.join(assetsDir, f)).size, 0);
console.log(`[budgets] total JS assets: ${totalJs.toLocaleString()} B across ${allJs.length} files (lazy chunks included, report-only)`);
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
