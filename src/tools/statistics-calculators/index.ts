import { createTextTool, STATISTICS_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { statisticsDepth } from '../calculator-depth/specs.ts';
import { statisticsDepth3 } from '../calculator-depth/specs3.ts';
import { statisticsDepth4 } from '../calculator-depth/specs4.ts';
import { statisticsDepth5 } from '../calculator-depth/specs5.ts';
import { statisticsDepth6 } from '../calculator-depth/specs6.ts';

// Step 66 mega expansion — 25 Statistics calculators from verified CSV.
// Exact formulas; population vs sample stated; browser-only.
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Statistics)`, summaryEn,
    summaryUr: 'براؤزر میں مفت شماریات کیلکولیٹر — فارمولا نتیجے کے ساتھ لکھا ہے۔',
    methodText, keywords, fields, compute };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const listField = (name = 'data', def = '4, 8, 15, 16, 23, 42'): Field =>
  ({ name, labelEn: 'Numbers (comma or space separated)', labelUr: 'اعداد (کوما یا جگہ سے الگ)', kind: 'textarea', defaultValue: def });
function nums(v: string | number, label = 'Numbers'): number[] {
  const parts = String(v).split(/[\s,;]+/).filter(Boolean);
  const arr = parts.map(Number);
  if (arr.length === 0 || arr.some((x) => !Number.isFinite(x))) throw new Error(`${label}: enter numbers separated by commas or spaces.`);
  if (arr.length > 10000) throw new Error('Too many numbers (max 10,000).');
  return arr;
}
function num(v: string | number, label: string, min = -1e12, max = 1e12): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${label} must be between ${min} and ${max}.`);
  return n;
}
const r = (x: number) => Number(x.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const mean = (a: number[]) => a.reduce((s, x) => s + x, 0) / a.length;
const sorted = (a: number[]) => [...a].sort((x, y) => x - y);
function quantile(a: number[], q: number): number {
  const s = sorted(a), pos = (s.length - 1) * q, base = Math.floor(pos), rest = pos - base;
  return s[base + 1] !== undefined ? s[base] + rest * (s[base + 1] - s[base]) : s[base];
}
function variance(a: number[], sample: boolean): number {
  if (sample && a.length < 2) throw new Error('Sample variance needs at least 2 numbers.');
  const m = mean(a);
  return a.reduce((s, x) => s + (x - m) ** 2, 0) / (sample ? a.length - 1 : a.length);
}
/** Abramowitz–Stegun erf approximation (|error| < 1.5e-7). */
function normCdf(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const poly = t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  const p = 1 - Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI) * poly;
  return z >= 0 ? p : 1 - p;
}
function lnGamma(z: number): number {
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
  z -= 1;
  let x = c[0];
  for (let i = 1; i < 9; i++) x += c[i] / (z + i);
  const t = z + 7.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}
const lnFact = (n: number) => lnGamma(n + 1);

const specs: TextToolSpec[] = [
  mk('mean-calculator', 'Mean Calculator', 'Arithmetic mean (average) of a list of numbers.', ['mean calculator', 'average calculator', 'ausat calculator'],
    [listField()], ({ data }) => { const a = nums(data);
      return out(`Mean = ${r(mean(a))}\nSum = ${r(a.reduce((s,x)=>s+x,0))} · Count = ${a.length}`, 'Sum divided by count'); }, 'Mean = Σx / n'),
  mk('median-calculator', 'Median Calculator', 'Median (middle value) of a list of numbers.', ['median calculator'],
    [listField()], ({ data }) => { const a = nums(data);
      return out(`Median = ${r(quantile(a, 0.5))}\nSorted: ${sorted(a).slice(0, 50).join(', ')}${a.length > 50 ? ' …' : ''}`, 'Middle value; average of two middles for even count'); }, 'Middle of sorted data'),
  mk('mode-calculator', 'Mode Calculator', 'Most frequent value(s) in a list.', ['mode calculator'],
    [listField('data', '2, 4, 4, 6, 6, 6, 9')], ({ data }) => { const a = nums(data);
      const freq = new Map<number, number>();
      a.forEach((x) => freq.set(x, (freq.get(x) ?? 0) + 1));
      const max = Math.max(...freq.values());
      const modes = [...freq.entries()].filter(([, c]) => c === max).map(([x]) => x);
      return out(max === 1 ? 'No mode — every value appears once' : `Mode = ${modes.join(', ')} (appears ${max} times)`,
        `${a.length} values, ${freq.size} distinct`); }, 'Most frequent value'),
  mk('range-calculator', 'Range Calculator', 'Range, minimum and maximum of a list.', ['range calculator statistics'],
    [listField()], ({ data }) => { const a = nums(data), mn = Math.min(...a), mx = Math.max(...a);
      return out(`Range = ${r(mx - mn)}\nMinimum = ${r(mn)} · Maximum = ${r(mx)}`, 'Maximum minus minimum'); }, 'Range = max − min'),
  mk('variance-calculator', 'Variance Calculator', 'Population and sample variance of a list.', ['variance calculator'],
    [listField()], ({ data }) => { const a = nums(data);
      return out(`Population variance σ² = ${r(variance(a, false))}\nSample variance s² = ${r(variance(a, true))}\nMean = ${r(mean(a))} · n = ${a.length}`,
        'Population divides by n, sample by n−1'); }, 'σ² = Σ(x−μ)²/n'),
  mk('population-standard-deviation-calculator', 'Population Standard Deviation Calculator', 'Population standard deviation (σ) of a list.', ['population standard deviation calculator'],
    [listField()], ({ data }) => { const a = nums(data);
      return out(`σ = ${r(Math.sqrt(variance(a, false)))}\nVariance = ${r(variance(a, false))} · Mean = ${r(mean(a))}`,
        'Use when data is the whole population'); }, 'σ = √(Σ(x−μ)²/n)'),
  mk('sample-standard-deviation-calculator', 'Sample Standard Deviation Calculator', 'Sample standard deviation (s) of a list.', ['sample standard deviation calculator', 'standard deviation calculator'],
    [listField()], ({ data }) => { const a = nums(data);
      return out(`s = ${r(Math.sqrt(variance(a, true)))}\nVariance = ${r(variance(a, true))} · Mean = ${r(mean(a))}`,
        'Use when data is a sample (divides by n−1)'); }, 's = √(Σ(x−x̄)²/(n−1))'),
  mk('quartile-calculator', 'Quartile Calculator', 'Q1, median and Q3 quartiles of a list.', ['quartile calculator'],
    [listField('data', '3, 7, 8, 12, 14, 18, 21, 25')], ({ data }) => { const a = nums(data);
      return out(`Q1 (25th percentile) = ${r(quantile(a, 0.25))}\nMedian Q2 = ${r(quantile(a, 0.5))}\nQ3 (75th percentile) = ${r(quantile(a, 0.75))}`,
        'Linear interpolation method (same as Excel QUARTILE.INC)'); }, 'Percentile interpolation'),
  mk('interquartile-range-calculator', 'Interquartile Range Calculator', 'IQR and outlier fences of a list.', ['iqr calculator', 'interquartile range calculator'],
    [listField('data', '3, 7, 8, 12, 14, 18, 21, 25')], ({ data }) => { const a = nums(data);
      const q1 = quantile(a, 0.25), q3 = quantile(a, 0.75), iqr = q3 - q1;
      return out(`IQR = Q3 − Q1 = ${r(iqr)}\nQ1 = ${r(q1)} · Q3 = ${r(q3)}\nOutlier fences: below ${r(q1 - 1.5*iqr)} or above ${r(q3 + 1.5*iqr)}`,
        '1.5×IQR rule for outliers'); }, 'IQR = Q3 − Q1'),
  mk('z-score-calculator', 'Z-Score Calculator', 'Z-score and percentile for a value.', ['z score calculator'],
    [f('x', 'Value x', 85), f('mean', 'Mean μ', 70), f('sd', 'Standard deviation σ', 10)], ({ x, mean: m, sd }) => {
      const s = num(sd, 'Standard deviation', 1e-9), z = (num(x,'Value') - num(m,'Mean')) / s;
      return out(`z = (x−μ)/σ = ${r(z)}\nPercentile ≈ ${(normCdf(z) * 100).toFixed(2)}% of values are below x`,
        'Assumes a normal distribution for the percentile'); }, 'z = (x−μ)/σ'),
  mk('percentile-calculator', 'Percentile Calculator', 'Percentile value of a list at any percent.', ['percentile calculator'],
    [listField('data', '55, 62, 68, 71, 74, 79, 83, 88, 92, 97'), f('p', 'Percentile (0–100)', 90)], ({ data, p }) => {
      const a = nums(data), pct = num(p, 'Percentile', 0, 100);
      return out(`${r(pct)}th percentile = ${r(quantile(a, pct / 100))}`, 'Linear interpolation (Excel PERCENTILE.INC method)'); }, 'Percentile interpolation'),
  mk('correlation-calculator', 'Correlation Calculator', 'Pearson correlation between two lists.', ['correlation calculator', 'pearson correlation'],
    [listField('x', '1, 2, 3, 4, 5'), listField('y', '2, 4, 5, 4, 6')], ({ x, y }) => {
      const a = nums(x, 'X values'), b = nums(y, 'Y values');
      if (a.length !== b.length || a.length < 2) throw new Error('X and Y need the same count, at least 2 pairs.');
      const ma = mean(a), mb = mean(b);
      const cov = a.reduce((s, v, i) => s + (v - ma) * (b[i] - mb), 0);
      const den = Math.sqrt(a.reduce((s, v) => s + (v - ma) ** 2, 0) * b.reduce((s, v) => s + (v - mb) ** 2, 0));
      if (den === 0) throw new Error('Correlation is undefined when a list has no variation.');
      const corr = cov / den;
      return out(`Pearson r = ${r(corr)}\nR² = ${r(corr * corr)} (${r(corr*corr*100)}% of variance explained)`,
        Math.abs(corr) > 0.7 ? 'Strong linear relationship' : Math.abs(corr) > 0.3 ? 'Moderate linear relationship' : 'Weak linear relationship'); }, 'Pearson r'),
  mk('linear-regression-calculator', 'Linear Regression Calculator', 'Best-fit line y = mx + c from paired data.', ['linear regression calculator', 'best fit line calculator'],
    [listField('x', '1, 2, 3, 4, 5'), listField('y', '2, 4, 5, 4, 6')], ({ x, y }) => {
      const a = nums(x, 'X values'), b = nums(y, 'Y values');
      if (a.length !== b.length || a.length < 2) throw new Error('X and Y need the same count, at least 2 pairs.');
      const ma = mean(a), mb = mean(b);
      const den = a.reduce((s, v) => s + (v - ma) ** 2, 0);
      if (den === 0) throw new Error('Regression is undefined when all X values are equal.');
      const slope = a.reduce((s, v, i) => s + (v - ma) * (b[i] - mb), 0) / den;
      const intercept = mb - slope * ma;
      return out(`y = ${r(slope)}x ${intercept < 0 ? '−' : '+'} ${r(Math.abs(intercept))}\nSlope = ${r(slope)} · Intercept = ${r(intercept)}`,
        'Least-squares best-fit line'); }, 'Least squares regression'),
  mk('combinations-calculator', 'Combinations Calculator', 'nCr combinations, exact for large n.', ['combinations calculator', 'ncr calculator'],
    [f('n', 'n (total items)', 10), f('k', 'r (choose)', 3)], ({ n, k }) => {
      const N = num(n,'n',0,100000), K = num(k,'r',0,100000);
      if (!Number.isInteger(N) || !Number.isInteger(K) || K > N) throw new Error('Need whole numbers with 0 ≤ r ≤ n.');
      const val = Math.exp(lnFact(N) - lnFact(K) - lnFact(N - K));
      return out(`${N}C${K} = ${r(val)}`, 'Order does not matter'); }, 'nCr = n!/(r!(n−r)!)'),
  mk('permutations-calculator', 'Permutations Calculator', 'nPr permutations, exact for large n.', ['permutations calculator', 'npr calculator'],
    [f('n', 'n (total items)', 10), f('k', 'r (arrange)', 3)], ({ n, k }) => {
      const N = num(n,'n',0,100000), K = num(k,'r',0,100000);
      if (!Number.isInteger(N) || !Number.isInteger(K) || K > N) throw new Error('Need whole numbers with 0 ≤ r ≤ n.');
      return out(`${N}P${K} = ${r(Math.exp(lnFact(N) - lnFact(N - K)))}`, 'Order matters'); }, 'nPr = n!/(n−r)!'),
  mk('binomial-distribution-calculator', 'Binomial Distribution Calculator', 'Binomial probability P(X=k), mean and variance.', ['binomial distribution calculator'],
    [f('n', 'Trials n', 10), f('k', 'Successes k', 3), f('p', 'Success probability p (0–1)', 0.5)], ({ n, k, p }) => {
      const N = num(n,'Trials',0,100000), K = num(k,'Successes',0,100000), P = num(p,'Probability',0,1);
      if (!Number.isInteger(N) || !Number.isInteger(K) || K > N) throw new Error('Need whole numbers with 0 ≤ k ≤ n.');
      const prob = (P === 0 || P === 1)
        ? ((P === 1 && K === N) || (P === 0 && K === 0) ? 1 : 0)
        : Math.exp(lnFact(N) - lnFact(K) - lnFact(N - K) + K * Math.log(P) + (N - K) * Math.log(1 - P));
      return out(`P(X = ${K}) = ${r(prob)} (${r(prob*100)}%)\nMean = np = ${r(N*P)} · Variance = np(1−p) = ${r(N*P*(1-P))}`,
        'Independent trials, fixed success probability'); }, 'P(X=k) = nCk·p^k·(1−p)^(n−k)'),
  mk('normal-distribution-calculator', 'Normal Distribution Calculator', 'Normal probability below/above a value.', ['normal distribution calculator'],
    [f('x', 'Value x', 85), f('mean', 'Mean μ', 70), f('sd', 'Standard deviation σ', 10)], ({ x, mean: m, sd }) => {
      const s = num(sd,'Standard deviation',1e-9), z = (num(x,'Value') - num(m,'Mean')) / s, below = normCdf(z);
      return out(`P(X ≤ x) = ${r(below)} (${r(below*100)}%)\nP(X > x) = ${r(1-below)} (${r((1-below)*100)}%)\nz = ${r(z)}`,
        'Standard normal CDF approximation, accurate to about 1e-7'); }, 'Normal CDF via z-score'),
  mk('poisson-distribution-calculator', 'Poisson Distribution Calculator', 'Poisson probability P(X=k) for rate λ.', ['poisson distribution calculator'],
    [f('lambda', 'Average rate λ', 4), f('k', 'Events k', 2)], ({ lambda, k }) => {
      const lam = num(lambda,'Rate',0,10000), K = num(k,'Events',0,100000);
      if (!Number.isInteger(K)) throw new Error('Events k must be a whole number.');
      const prob = lam === 0 ? (K === 0 ? 1 : 0) : Math.exp(K * Math.log(lam) - lam - lnFact(K));
      return out(`P(X = ${K}) = ${r(prob)} (${r(prob*100)}%)\nMean = variance = λ = ${r(lam)}`, 'Events in a fixed interval, independent'); }, 'P(X=k) = λ^k·e^(−λ)/k!'),
  mk('confidence-interval-calculator', 'Confidence Interval Calculator', 'Confidence interval for a mean (z-based).', ['confidence interval calculator'],
    [f('mean', 'Sample mean', 72), f('sd', 'Standard deviation', 12), f('n', 'Sample size n', 36), f('conf', 'Confidence % (90/95/99)', 95)], ({ mean: m, sd, n, conf }) => {
      const zMap: Record<number, number> = { 90: 1.644854, 95: 1.959964, 99: 2.575829 };
      const z = zMap[num(conf,'Confidence')];
      if (!z) throw new Error('Confidence must be 90, 95 or 99.');
      const N = num(n,'Sample size',1,1e9), margin = z * num(sd,'Standard deviation',0) / Math.sqrt(N), M = num(m,'Mean');
      return out(`${conf}% confidence interval: ${r(M-margin)} to ${r(M+margin)}\nMargin of error = ±${r(margin)} (z = ${z})`,
        'z-interval; best for large samples or known σ'); }, 'x̄ ± z·σ/√n'),
  mk('sample-size-calculator', 'Sample Size Calculator', 'Sample size for a survey proportion.', ['sample size calculator', 'survey sample size'],
    [f('margin', 'Margin of error %', 5), f('conf', 'Confidence % (90/95/99)', 95), f('p', 'Expected proportion % (50 = safest)', 50)], ({ margin, conf, p }) => {
      const zMap: Record<number, number> = { 90: 1.644854, 95: 1.959964, 99: 2.575829 };
      const z = zMap[num(conf,'Confidence')];
      if (!z) throw new Error('Confidence must be 90, 95 or 99.');
      const e = num(margin,'Margin of error',0.01,50) / 100, prop = num(p,'Proportion',1,99) / 100;
      const n = Math.ceil(z*z*prop*(1-prop) / (e*e));
      return out(`Required sample size = ${n.toLocaleString('en-US')} people`, 'Large/unknown population; 50% proportion is the safest assumption'); }, 'n = z²p(1−p)/e²'),
  mk('standard-error-calculator', 'Standard Error Calculator', 'Standard error of the mean from data or summary.', ['standard error calculator'],
    [listField()], ({ data }) => { const a = nums(data);
      const se = Math.sqrt(variance(a, true)) / Math.sqrt(a.length);
      return out(`Standard error = s/√n = ${r(se)}\nMean = ${r(mean(a))} · s = ${r(Math.sqrt(variance(a,true)))} · n = ${a.length}`,
        'Sample standard deviation used'); }, 'SE = s/√n'),
  mk('geometric-mean-calculator', 'Geometric Mean Calculator', 'Geometric mean for growth rates and ratios.', ['geometric mean calculator'],
    [listField('data', '2, 8, 32')], ({ data }) => { const a = nums(data);
      if (a.some((x) => x <= 0)) throw new Error('Geometric mean needs all numbers above 0.');
      const g = Math.exp(mean(a.map(Math.log)));
      return out(`Geometric mean = ${r(g)}\nArithmetic mean = ${r(mean(a))} (for comparison)`, 'Best for growth rates and ratios'); }, 'GM = (x₁x₂…xₙ)^(1/n)'),
  mk('harmonic-mean-calculator', 'Harmonic Mean Calculator', 'Harmonic mean for rates like speed.', ['harmonic mean calculator'],
    [listField('data', '30, 60')], ({ data }) => { const a = nums(data);
      if (a.some((x) => x <= 0)) throw new Error('Harmonic mean needs all numbers above 0.');
      const h = a.length / a.reduce((s, x) => s + 1/x, 0);
      return out(`Harmonic mean = ${r(h)}\nExample: equal distances at these speeds average to this speed`, 'Best for rates and ratios'); }, 'HM = n/Σ(1/x)'),
  mk('weighted-average-calculator', 'Weighted Average Calculator', 'Weighted average from value, weight pairs.', ['weighted average calculator'],
    [{ name: 'pairs', labelEn: 'One per line: value, weight', labelUr: 'ہر لائن: قدر، وزن', kind: 'textarea', defaultValue: '80, 3\n90, 2\n70, 5' }],
    ({ pairs }) => {
      const lines = String(pairs).split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length === 0) throw new Error('Enter at least one value, weight line.');
      let sum = 0, weights = 0;
      for (const line of lines) {
        const parts = line.split(/[\s,;]+/).filter(Boolean).map(Number);
        if (parts.length !== 2 || parts.some((x) => !Number.isFinite(x)) || parts[1] < 0) throw new Error(`Bad line: "${line}" — use value, weight with weight 0 or more.`);
        sum += parts[0] * parts[1]; weights += parts[1];
      }
      if (weights === 0) throw new Error('Total weight cannot be 0.');
      return out(`Weighted average = ${r(sum / weights)}\nTotal weight = ${r(weights)}`, 'Σ(value×weight) / Σweights'); }, 'Σwx/Σw'),
  mk('five-number-summary-calculator', 'Five Number Summary Calculator', 'Min, Q1, median, Q3, max summary.', ['five number summary calculator'],
    [listField('data', '3, 7, 8, 12, 14, 18, 21, 25')], ({ data }) => { const a = nums(data);
      return out(`Minimum = ${r(Math.min(...a))}\nQ1 = ${r(quantile(a,0.25))}\nMedian = ${r(quantile(a,0.5))}\nQ3 = ${r(quantile(a,0.75))}\nMaximum = ${r(Math.max(...a))}`,
        'Box-plot summary, linear interpolation quartiles'); }, 'Min, Q1, median, Q3, max'),
];

export const tools = [...specs, ...statisticsDepth, ...statisticsDepth3, ...statisticsDepth4, ...statisticsDepth5, ...statisticsDepth6].map((spec) => createTextTool(spec, {
  slug: 'statistics-calculators', categoryId: 'cat-statistics-calculators',
  filterGroup: 'statistics-calculators', categoryName: STATISTICS_CALCULATORS_CATEGORY,
}));
export default tools;
