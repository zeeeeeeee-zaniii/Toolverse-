// Smoke tests for priority tool logic (node:test via tsx: `npm test`).
// Deterministic and offline: currency uses a mocked open.er-api payload,
// never live network or invented production rates.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  computeLiveCurrencyPairRate,
  parseOpenErApiRates,
  CURRENCY_CODES,
} from '../src/tools/unit-converter/currencyUnits.ts';
import { financeResearch } from '../src/tools/mega-depth/specs5.ts';

const tool = (slug: string) => {
  const found = financeResearch.find((t) => t.slug === slug);
  assert.ok(found, `tool ${slug} exists`);
  return found;
};
// These calculators are synchronous; narrow the spec's union return type.
const run = (slug: string, values: Record<string, string | number>) =>
  tool(slug).compute(values) as { formattedResult: string; detailText: string };

test('currency: mocked open.er-api payload parses and converts', () => {
  const rates: Record<string, number> = {};
  for (const code of CURRENCY_CODES) rates[code] = 2;
  rates.USD = 1;
  rates.PKR = 280;
  rates.EUR = 0.9;
  const snap = parseOpenErApiRates(
    {
      result: 'success',
      base_code: 'USD',
      time_last_update_unix: Date.UTC(2026, 11, 27) / 1000,
      rates,
    },
    '2026-12-27T10:00:00.000Z',
  );
  assert.ok(snap);
  assert.equal(snap.rateDate, '2026-12-27');
  assert.equal(snap.providerKind, 'open-er-api');
  assert.equal(computeLiveCurrencyPairRate('usd', 'pkr', snap.rates), 280);
  assert.ok(Math.abs(computeLiveCurrencyPairRate('pkr', 'usd', snap.rates) - 1 / 280) < 1e-12);
  assert.ok(Math.abs(computeLiveCurrencyPairRate('eur', 'pkr', snap.rates) - 280 / 0.9) < 1e-9);
  assert.equal(computeLiveCurrencyPairRate('usd', 'usd', snap.rates), 1);
});

test('currency: invalid payloads are rejected, never partially filled', () => {
  assert.equal(parseOpenErApiRates(null), null);
  assert.equal(parseOpenErApiRates({ result: 'error', base_code: 'USD', rates: {} }), null);
  assert.equal(
    parseOpenErApiRates({ result: 'success', base_code: 'USD', rates: { USD: 1, PKR: 280 } }),
    null,
  );
});

test('zakat: 2.5% above nisab, zero below nisab', () => {
  const zakat = tool('zakat-calculator-pakistan');
  const above = run('zakat-calculator-pakistan', {
    cash: 500000, goldTola: 3, goldRate: 386136, silverTola: 0, silverRate: 4752, debts: 0,
  });
  assert.match(above.formattedResult, /Zakatable wealth: Rs 1,658,408/);
  assert.match(above.formattedResult, /Nisab \(lower of gold\/silver\): Rs 249,480/);
  assert.match(above.formattedResult, /Zakat due \(2\.5%\): Rs 41,460/);
  assert.match(above.detailText, /last verified 2026-12-27/);
  const below = run('zakat-calculator-pakistan', {
    cash: 100000, goldTola: 0, goldRate: 386136, silverTola: 0, silverRate: 4752, debts: 0,
  });
  assert.match(below.formattedResult, /Zakat due \(2\.5%\): Rs 0 — below nisab/);
});

test('bijli: protected 200 vs unprotected 201 slab jump (S.R.O. 279(I)/2026)', () => {
  const bijli = tool('bijli-bill-calculator-pakistan');
  const base = { fixed: 500, taxPct: 18, adjustments: 0 };
  const protected200 = run('bijli-bill-calculator-pakistan', { units: 200, consumer: 'protected', ...base });
  // energy = 100x10.54 + 100x13.01 = 2,355; (2,355+500) x 1.18 = 3,368.9
  assert.match(protected200.formattedResult, /Energy charges: Rs 2,355/);
  assert.match(protected200.formattedResult, /Estimated bill: Rs 3,369/);
  const unprotected201 = run('bijli-bill-calculator-pakistan', { units: 201, consumer: 'unprotected', ...base });
  // every unit at slab rate reached: 201 x 33.10 = 6,653.1; +500, x1.18
  assert.match(unprotected201.formattedResult, /Estimated bill: Rs 8,441/);
  assert.match(unprotected201.detailText, /S\.R\.O\. 279\(I\)\/2026/);
});

test('salary tax: FY 2026-27 Finance Act 2026 slabs', () => {
  const salary = tool('pakistan-salary-tax-calculator');
  const mid = run('pakistan-salary-tax-calculator', { monthly: 150000, exemptPct: 0 });
  // annual 1,800,000 -> 6,000 + 11% x 600,000 = 72,000/yr = 6,000/mo
  assert.match(mid.formattedResult, /Estimated annual tax: Rs 72,000/);
  assert.match(mid.formattedResult, /Monthly tax: Rs 6,000/);
  const upper = run('pakistan-salary-tax-calculator', { monthly: 250000, exemptPct: 0 });
  // annual 3,000,000 -> 116,000 + 20% x 800,000 = 276,000
  assert.match(upper.formattedResult, /Estimated annual tax: Rs 276,000/);
  const top = run('pakistan-salary-tax-calculator', { monthly: 700000, exemptPct: 0 });
  // annual 8,400,000 -> 1,424,000 + 35% x 1,400,000 = 1,914,000
  assert.match(top.formattedResult, /Estimated annual tax: Rs 1,914,000/);
  assert.doesNotMatch(salary.summaryEn, /you can edit/);
});

test('pta: editable-rate estimate is labelled an example', () => {
  const pta = tool('pta-mobile-tax-calculator');
  const res = run('pta-mobile-tax-calculator', { value: 150000, ratePct: 25 });
  assert.match(res.formattedResult, /Estimated PTA tax: Rs 37,500/);
  assert.match(res.detailText, /example only/);
});

import { canonicalRedirect } from '../functions/_middleware.ts';

test('middleware: www and uppercase locale canonicalise, apex untouched', () => {
  assert.equal(
    canonicalRedirect(new URL('https://www.toolkorahub.app/en/word-counter/?x=1')),
    'https://toolkorahub.app/en/word-counter/?x=1',
  );
  assert.equal(
    canonicalRedirect(new URL('https://toolkorahub.app/EN/word-counter/')),
    'https://toolkorahub.app/en/word-counter/',
  );
  assert.equal(canonicalRedirect(new URL('https://toolkorahub.app/en/')), null);
  assert.equal(canonicalRedirect(new URL('https://toolkorahub.app/About')), null);
});

import { buildSearchablePdf } from '../src/lib/searchablePdf.ts';

test('searchable PDF: OCR words become an extractable invisible text layer', async () => {
  const png = Uint8Array.from(
    atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII='),
    (c) => c.charCodeAt(0),
  );
  const out = await buildSearchablePdf([{
    png, widthPt: 612, heightPt: 792, imageWidthPx: 1224,
    words: [
      { text: 'Hello', x0: 100, y0: 100, x1: 300, y1: 140 },
      { text: 'Zakat', x0: 320, y0: 100, x1: 500, y1: 140 },
    ],
  }]);
  assert.ok(out.length > 500);
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const doc = await pdfjs.getDocument({ data: out.slice() }).promise;
  const page = await doc.getPage(1);
  const tc = await page.getTextContent();
  const text = tc.items.map((i) => ('str' in i ? i.str : '')).join(' ');
  assert.match(text, /Hello/);
  assert.match(text, /Zakat/);
});
