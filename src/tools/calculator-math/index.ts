import {
  createCalculatorTool,
  createMixedCalculatorTool,
  fmt,
  requireInteger,
  type CalculatorSpec,
} from './template.ts';
import { specsBatch3Mixed, specsBatch3Numeric } from './batch3.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Calculator family, Math Calculators batches 1–2 — 50 exact-formula tools from the
// verified 10,000-tool CSV list (TV-T-7009–TV-T-7025 subset, TV-T-7048–7050,
// TV-T-7062, TV-T-7067–7068, TV-T-7075–7077). Every tool computes a real
// formula in the browser — no placeholder/filler tools.

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function isPrime(n: number): boolean {
  if (n < 2) return false;
  if (n % 2 === 0) return n === 2;
  for (let i = 3; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

const specs: CalculatorSpec[] = [
  {
    slug: 'percentage-calculator',
    titleEn: 'Percentage Calculator',
    titleUr: 'فیصد کیلکولیٹر (Percentage Calculator)',
    summaryEn: 'Find what percentage one number is of another, free in your browser.',
    summaryUr: 'معلوم کریں کہ ایک عدد دوسرے کا کتنے فیصد ہے، مفت براؤزر میں۔',
    formulaText: 'Percentage = (Part ÷ Whole) × 100',
    keywords: ['percentage calculator', 'percent calculator', 'feesad calculator', 'percentage nikalo', 'فیصد'],
    fields: [
      { name: 'part', labelEn: 'Part', labelUr: 'حصہ (Part)', defaultValue: 45 },
      { name: 'whole', labelEn: 'Whole', labelUr: 'کل (Whole)', defaultValue: 60 },
    ],
    compute: ({ part, whole }) => {
      if (whole === 0) throw new Error('Whole cannot be zero.');
      const r = (part / whole) * 100;
      return { formattedResult: `${fmt(r)}%`, detailText: `${fmt(part)} ÷ ${fmt(whole)} × 100 = ${fmt(r)}%` };
    },
  },
  {
    slug: 'percentage-increase-calculator',
    titleEn: 'Percentage Increase Calculator',
    titleUr: 'فیصد اضافہ کیلکولیٹر (Percentage Increase)',
    summaryEn: 'Calculate the percentage increase from an old value to a new value.',
    summaryUr: 'پرانی قدر سے نئی قدر تک فیصد اضافہ معلوم کریں۔',
    formulaText: 'Increase % = ((New − Old) ÷ |Old|) × 100',
    keywords: ['percentage increase', 'percent increase calculator', 'feesad izafa', 'percentage barhna'],
    fields: [
      { name: 'oldValue', labelEn: 'Old value', labelUr: 'پرانی قدر', defaultValue: 80 },
      { name: 'newValue', labelEn: 'New value', labelUr: 'نئی قدر', defaultValue: 100 },
    ],
    compute: ({ oldValue, newValue }) => {
      if (oldValue === 0) throw new Error('Old value cannot be zero.');
      const r = ((newValue - oldValue) / Math.abs(oldValue)) * 100;
      return { formattedResult: `${fmt(r)}%`, detailText: `(${fmt(newValue)} − ${fmt(oldValue)}) ÷ ${fmt(Math.abs(oldValue))} × 100 = ${fmt(r)}%` };
    },
  },
  {
    slug: 'percentage-decrease-calculator',
    titleEn: 'Percentage Decrease Calculator',
    titleUr: 'فیصد کمی کیلکولیٹر (Percentage Decrease)',
    summaryEn: 'Calculate the percentage decrease from an old value to a new value.',
    summaryUr: 'پرانی قدر سے نئی قدر تک فیصد کمی معلوم کریں۔',
    formulaText: 'Decrease % = ((Old − New) ÷ |Old|) × 100',
    keywords: ['percentage decrease', 'percent decrease calculator', 'feesad kami', 'percentage ghatna'],
    fields: [
      { name: 'oldValue', labelEn: 'Old value', labelUr: 'پرانی قدر', defaultValue: 100 },
      { name: 'newValue', labelEn: 'New value', labelUr: 'نئی قدر', defaultValue: 80 },
    ],
    compute: ({ oldValue, newValue }) => {
      if (oldValue === 0) throw new Error('Old value cannot be zero.');
      const r = ((oldValue - newValue) / Math.abs(oldValue)) * 100;
      return { formattedResult: `${fmt(r)}%`, detailText: `(${fmt(oldValue)} − ${fmt(newValue)}) ÷ ${fmt(Math.abs(oldValue))} × 100 = ${fmt(r)}%` };
    },
  },
  {
    slug: 'reverse-percentage-calculator',
    titleEn: 'Reverse Percentage Calculator',
    titleUr: 'الٹا فیصد کیلکولیٹر (Reverse Percentage)',
    summaryEn: 'Find the original amount when you know a value and what percentage it is of the original.',
    summaryUr: 'اصل رقم معلوم کریں جب قدر اور اس کا فیصد معلوم ہو۔',
    formulaText: 'Original = Value ÷ (Percentage ÷ 100)',
    keywords: ['reverse percentage', 'original amount calculator', 'ulta feesad', 'asal raqam'],
    fields: [
      { name: 'value', labelEn: 'Value after percentage', labelUr: 'فیصد کے بعد کی قدر', defaultValue: 90 },
      { name: 'percentage', labelEn: 'Percentage (%)', labelUr: 'فیصد (%)', defaultValue: 75 },
    ],
    compute: ({ value, percentage }) => {
      if (percentage === 0) throw new Error('Percentage cannot be zero.');
      const r = value / (percentage / 100);
      return { formattedResult: fmt(r), detailText: `${fmt(value)} ÷ (${fmt(percentage)} ÷ 100) = ${fmt(r)}` };
    },
  },
  {
    slug: 'exponent-calculator',
    titleEn: 'Exponent Calculator',
    titleUr: 'طاقت کیلکولیٹر (Exponent Calculator)',
    summaryEn: 'Raise a base number to any power (exponent), free in your browser.',
    summaryUr: 'کسی عدد کو کسی بھی طاقت (exponent) تک بڑھائیں۔',
    formulaText: 'Result = Base ^ Exponent',
    keywords: ['exponent calculator', 'power calculator', 'base power', 'taqat calculator'],
    fields: [
      { name: 'base', labelEn: 'Base', labelUr: 'بنیاد (Base)', defaultValue: 2 },
      { name: 'exponent', labelEn: 'Exponent', labelUr: 'طاقت (Exponent)', defaultValue: 10 },
    ],
    compute: ({ base, exponent }) => {
      const r = Math.pow(base, exponent);
      if (!Number.isFinite(r)) throw new Error('Result is not a finite real number for these inputs.');
      return { formattedResult: fmt(r), detailText: `${fmt(base)} ^ ${fmt(exponent)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'logarithm-calculator',
    titleEn: 'Logarithm Calculator',
    titleUr: 'لوگارتم کیلکولیٹر (Logarithm Calculator)',
    summaryEn: 'Calculate the logarithm of a number to any base.',
    summaryUr: 'کسی بھی بنیاد (base) پر عدد کا لوگارتم معلوم کریں۔',
    formulaText: 'log_base(Value) = ln(Value) ÷ ln(Base)',
    keywords: ['logarithm calculator', 'log calculator', 'log base', 'logarithm nikalo'],
    fields: [
      { name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 1000 },
      { name: 'base', labelEn: 'Base', labelUr: 'بنیاد (Base)', defaultValue: 10 },
    ],
    compute: ({ value, base }) => {
      if (value <= 0) throw new Error('Value must be greater than zero.');
      if (base <= 0 || base === 1) throw new Error('Base must be greater than zero and not equal to 1.');
      const r = Math.log(value) / Math.log(base);
      return { formattedResult: fmt(r), detailText: `log${fmt(base)}(${fmt(value)}) = ${fmt(r)}` };
    },
  },
  {
    slug: 'square-root-calculator',
    titleEn: 'Square Root Calculator',
    titleUr: 'جذر کیلکولیٹر (Square Root Calculator)',
    summaryEn: 'Find the square root of any non-negative number.',
    summaryUr: 'کسی بھی غیر منفی عدد کا جذر (square root) معلوم کریں۔',
    formulaText: 'Result = √Value',
    keywords: ['square root calculator', 'sqrt calculator', 'jazar calculator', 'square root nikalo'],
    fields: [{ name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 144 }],
    compute: ({ value }) => {
      if (value < 0) throw new Error('Square root of a negative number is not a real number.');
      const r = Math.sqrt(value);
      return { formattedResult: fmt(r), detailText: `√${fmt(value)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'cube-root-calculator',
    titleEn: 'Cube Root Calculator',
    titleUr: 'مکعب جذر کیلکولیٹر (Cube Root)',
    summaryEn: 'Find the cube root of any number, including negatives.',
    summaryUr: 'کسی بھی عدد کا مکعب جذر (cube root) معلوم کریں۔',
    formulaText: 'Result = ∛Value',
    keywords: ['cube root calculator', 'cbrt calculator', 'mukab jazar'],
    fields: [{ name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 27 }],
    compute: ({ value }) => {
      const r = Math.cbrt(value);
      return { formattedResult: fmt(r), detailText: `∛${fmt(value)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'nth-root-calculator',
    titleEn: 'Nth Root Calculator',
    titleUr: 'این واں جذر کیلکولیٹر (Nth Root)',
    summaryEn: 'Find the nth root of a number for any root index n.',
    summaryUr: 'کسی بھی درجے (n) پر عدد کا جذر معلوم کریں۔',
    formulaText: 'Result = Value ^ (1 ÷ n)',
    keywords: ['nth root calculator', 'root calculator', 'nth jazar'],
    fields: [
      { name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 81 },
      { name: 'n', labelEn: 'Root index (n)', labelUr: 'جذر کا درجہ (n)', defaultValue: 4 },
    ],
    compute: ({ value, n }) => {
      if (n === 0) throw new Error('Root index n cannot be zero.');
      if (value < 0 && Number.isInteger(n) && n % 2 === 0) {
        throw new Error('Even root of a negative number is not a real number.');
      }
      const r = value < 0 ? -Math.pow(-value, 1 / n) : Math.pow(value, 1 / n);
      if (!Number.isFinite(r)) throw new Error('Result is not a finite real number for these inputs.');
      return { formattedResult: fmt(r), detailText: `${fmt(value)} ^ (1 ÷ ${fmt(n)}) = ${fmt(r)}` };
    },
  },
  {
    slug: 'factorial-calculator',
    titleEn: 'Factorial Calculator',
    titleUr: 'فیکٹوریل کیلکولیٹر (Factorial Calculator)',
    summaryEn: 'Calculate n! (factorial) exactly for whole numbers up to 1000.',
    summaryUr: '1000 تک کے پورے اعداد کا فیکٹوریل (n!) درست معلوم کریں۔',
    formulaText: 'n! = n × (n−1) × … × 2 × 1, with 0! = 1',
    keywords: ['factorial calculator', 'n factorial', 'factorial nikalo'],
    fields: [{ name: 'n', labelEn: 'n (whole number, 0–1000)', labelUr: 'n (پورا عدد، 0–1000)', defaultValue: 5 }],
    compute: ({ n }) => {
      requireInteger(n, 'n');
      if (n < 0 || n > 1000) throw new Error('n must be a whole number between 0 and 1000.');
      let r = 1n;
      for (let i = 2n; i <= BigInt(n); i += 1n) r *= i;
      return { formattedResult: r.toString(), detailText: `${n}! = ${r.toString()}` };
    },
  },
  {
    slug: 'gcd-calculator',
    titleEn: 'GCD Calculator',
    titleUr: 'عادِ اعظم کیلکولیٹر (GCD Calculator)',
    summaryEn: 'Find the greatest common divisor (GCD/HCF) of two whole numbers.',
    summaryUr: 'دو پورے اعداد کا عادِ اعظم (GCD/HCF) معلوم کریں۔',
    formulaText: 'GCD via the Euclidean algorithm',
    keywords: ['gcd calculator', 'hcf calculator', 'greatest common divisor', 'aad e azam'],
    fields: [
      { name: 'a', labelEn: 'First number', labelUr: 'پہلا عدد', defaultValue: 48 },
      { name: 'b', labelEn: 'Second number', labelUr: 'دوسرا عدد', defaultValue: 36 },
    ],
    compute: ({ a, b }) => {
      requireInteger(a, 'First number');
      requireInteger(b, 'Second number');
      if (a === 0 && b === 0) throw new Error('GCD of 0 and 0 is undefined.');
      const r = gcd(a, b);
      return { formattedResult: fmt(r), detailText: `GCD(${fmt(a)}, ${fmt(b)}) = ${fmt(r)}` };
    },
  },
  {
    slug: 'lcm-calculator',
    titleEn: 'LCM Calculator',
    titleUr: 'ذواضعافِ اقل کیلکولیٹر (LCM Calculator)',
    summaryEn: 'Find the least common multiple (LCM) of two whole numbers.',
    summaryUr: 'دو پورے اعداد کا ذواضعافِ اقل (LCM) معلوم کریں۔',
    formulaText: 'LCM(a, b) = |a × b| ÷ GCD(a, b)',
    keywords: ['lcm calculator', 'least common multiple', 'zoazaf e aqal'],
    fields: [
      { name: 'a', labelEn: 'First number', labelUr: 'پہلا عدد', defaultValue: 12 },
      { name: 'b', labelEn: 'Second number', labelUr: 'دوسرا عدد', defaultValue: 18 },
    ],
    compute: ({ a, b }) => {
      requireInteger(a, 'First number');
      requireInteger(b, 'Second number');
      if (a === 0 || b === 0) throw new Error('LCM with zero is undefined here — enter non-zero whole numbers.');
      const r = Math.abs(a * b) / gcd(a, b);
      return { formattedResult: fmt(r), detailText: `LCM(${fmt(a)}, ${fmt(b)}) = ${fmt(Math.abs(a * b))} ÷ ${fmt(gcd(a, b))} = ${fmt(r)}` };
    },
  },
  {
    slug: 'prime-number-checker',
    titleEn: 'Prime Number Checker',
    titleUr: 'مفرد عدد چیکر (Prime Number Checker)',
    summaryEn: 'Check whether a whole number is prime.',
    summaryUr: 'چیک کریں کہ پورا عدد مفرد (prime) ہے یا نہیں۔',
    formulaText: 'Prime = divisible only by 1 and itself',
    keywords: ['prime number checker', 'is prime', 'mufrad adad check'],
    fields: [{ name: 'n', labelEn: 'Number (whole)', labelUr: 'عدد (پورا)', defaultValue: 97 }],
    compute: ({ n }) => {
      requireInteger(n, 'Number');
      if (Math.abs(n) > 1e12) throw new Error('Enter a whole number up to 1,000,000,000,000.');
      const prime = isPrime(n);
      return {
        formattedResult: prime ? `${fmt(n)} is prime` : `${fmt(n)} is not prime`,
        detailText: prime
          ? `${fmt(n)} has no divisors other than 1 and ${fmt(n)}.`
          : `${fmt(n)} is not a prime number.`,
      };
    },
  },
  {
    slug: 'prime-factorisation-calculator',
    titleEn: 'Prime Factorisation Calculator',
    titleUr: 'مفرد اجزائے ضربی کیلکولیٹر (Prime Factorisation)',
    summaryEn: 'Break a whole number into its prime factors with powers.',
    summaryUr: 'پورے عدد کو اس کے مفرد اجزائے ضربی میں توڑیں۔',
    formulaText: 'n = p₁^a × p₂^b × … (prime factors)',
    keywords: ['prime factorisation', 'prime factorization calculator', 'ajza e zarbi'],
    fields: [{ name: 'n', labelEn: 'Number (whole, ≥ 2)', labelUr: 'عدد (پورا، ≥ 2)', defaultValue: 360 }],
    compute: ({ n }) => {
      requireInteger(n, 'Number');
      if (n < 2 || n > 1e12) throw new Error('Enter a whole number between 2 and 1,000,000,000,000.');
      let rest = n;
      const parts: string[] = [];
      for (let p = 2; p * p <= rest; p += p === 2 ? 1 : 2) {
        if (rest % p !== 0) continue;
        let count = 0;
        while (rest % p === 0) {
          rest /= p;
          count += 1;
        }
        parts.push(count > 1 ? `${p}^${count}` : `${p}`);
      }
      if (rest > 1) parts.push(`${rest}`);
      const text = parts.join(' × ');
      return { formattedResult: text, detailText: `${fmt(n)} = ${text}` };
    },
  },
  {
    slug: 'quadratic-equation-solver',
    titleEn: 'Quadratic Equation Solver',
    titleUr: 'دو درجی مساوات حل کنندہ (Quadratic Solver)',
    summaryEn: 'Solve ax² + bx + c = 0 and get both roots (real or complex).',
    summaryUr: 'ax² + bx + c = 0 حل کریں اور دونوں جڑیں حاصل کریں۔',
    formulaText: 'x = (−b ± √(b² − 4ac)) ÷ (2a)',
    keywords: ['quadratic equation solver', 'quadratic formula', 'do darji masawat'],
    fields: [
      { name: 'a', labelEn: 'a (x² coefficient)', labelUr: 'a (x² کا عدد)', defaultValue: 1 },
      { name: 'b', labelEn: 'b (x coefficient)', labelUr: 'b (x کا عدد)', defaultValue: -5 },
      { name: 'c', labelEn: 'c (constant)', labelUr: 'c (مستقل)', defaultValue: 6 },
    ],
    compute: ({ a, b, c }) => {
      if (a === 0) throw new Error('a cannot be zero — that is a linear equation, not quadratic.');
      const disc = b * b - 4 * a * c;
      if (disc >= 0) {
        const s = Math.sqrt(disc);
        const x1 = (-b + s) / (2 * a);
        const x2 = (-b - s) / (2 * a);
        return {
          formattedResult: `x₁ = ${fmt(x1)}, x₂ = ${fmt(x2)}`,
          detailText: `Discriminant b² − 4ac = ${fmt(disc)}; roots via (−b ± √${fmt(disc)}) ÷ ${fmt(2 * a)}.`,
        };
      }
      const real = -b / (2 * a);
      const imag = Math.sqrt(-disc) / (2 * a);
      return {
        formattedResult: `x₁ = ${fmt(real)} + ${fmt(Math.abs(imag))}i, x₂ = ${fmt(real)} − ${fmt(Math.abs(imag))}i`,
        detailText: `Discriminant b² − 4ac = ${fmt(disc)} (negative), so the roots are complex conjugates.`,
      };
    },
  },
  {
    slug: 'linear-equation-solver',
    titleEn: 'Linear Equation Solver',
    titleUr: 'خطی مساوات حل کنندہ (Linear Solver)',
    summaryEn: 'Solve a linear equation ax + b = 0 for x.',
    summaryUr: 'خطی مساوات ax + b = 0 میں x معلوم کریں۔',
    formulaText: 'x = −b ÷ a',
    keywords: ['linear equation solver', 'solve ax+b=0', 'khati masawat'],
    fields: [
      { name: 'a', labelEn: 'a (x coefficient)', labelUr: 'a (x کا عدد)', defaultValue: 2 },
      { name: 'b', labelEn: 'b (constant)', labelUr: 'b (مستقل)', defaultValue: -8 },
    ],
    compute: ({ a, b }) => {
      if (a === 0) throw new Error('a cannot be zero.');
      const r = -b / a;
      return { formattedResult: `x = ${fmt(r)}`, detailText: `${fmt(a)}x + ${fmt(b)} = 0 → x = ${fmt(-b)} ÷ ${fmt(a)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'arithmetic-sequence-calculator',
    titleEn: 'Arithmetic Sequence Calculator',
    titleUr: 'حسابی سلسلہ کیلکولیٹر (Arithmetic Sequence)',
    summaryEn: 'Find the nth term and sum of an arithmetic sequence.',
    summaryUr: 'حسابی سلسلے کی n ویں رقم اور مجموعہ معلوم کریں۔',
    formulaText: 'aₙ = a + (n−1)d · Sₙ = n/2 × (2a + (n−1)d)',
    keywords: ['arithmetic sequence calculator', 'nth term calculator', 'hisabi silsila'],
    fields: [
      { name: 'a', labelEn: 'First term (a)', labelUr: 'پہلی رقم (a)', defaultValue: 3 },
      { name: 'd', labelEn: 'Common difference (d)', labelUr: 'مشترک فرق (d)', defaultValue: 4 },
      { name: 'n', labelEn: 'Term number (n)', labelUr: 'رقم کا نمبر (n)', defaultValue: 10 },
    ],
    compute: ({ a, d, n }) => {
      requireInteger(n, 'Term number n');
      if (n < 1) throw new Error('Term number n must be at least 1.');
      const term = a + (n - 1) * d;
      const sum = (n / 2) * (2 * a + (n - 1) * d);
      return {
        formattedResult: `a${n} = ${fmt(term)}, sum = ${fmt(sum)}`,
        detailText: `a${n} = ${fmt(a)} + ${n - 1} × ${fmt(d)} = ${fmt(term)}; S${n} = ${fmt(sum)}.`,
      };
    },
  },
  {
    slug: 'geometric-sequence-calculator',
    titleEn: 'Geometric Sequence Calculator',
    titleUr: 'ہندسی سلسلہ کیلکولیٹر (Geometric Sequence)',
    summaryEn: 'Find the nth term and sum of a geometric sequence.',
    summaryUr: 'ہندسی سلسلے کی n ویں رقم اور مجموعہ معلوم کریں۔',
    formulaText: 'aₙ = a × r^(n−1) · Sₙ = a × (rⁿ − 1) ÷ (r − 1)',
    keywords: ['geometric sequence calculator', 'geometric series', 'handsi silsila'],
    fields: [
      { name: 'a', labelEn: 'First term (a)', labelUr: 'پہلی رقم (a)', defaultValue: 2 },
      { name: 'r', labelEn: 'Common ratio (r)', labelUr: 'مشترک نسبت (r)', defaultValue: 3 },
      { name: 'n', labelEn: 'Term number (n)', labelUr: 'رقم کا نمبر (n)', defaultValue: 5 },
    ],
    compute: ({ a, r, n }) => {
      requireInteger(n, 'Term number n');
      if (n < 1) throw new Error('Term number n must be at least 1.');
      const term = a * Math.pow(r, n - 1);
      const sum = r === 1 ? a * n : (a * (Math.pow(r, n) - 1)) / (r - 1);
      if (!Number.isFinite(term) || !Number.isFinite(sum)) throw new Error('Result is too large to display.');
      return {
        formattedResult: `a${n} = ${fmt(term)}, sum = ${fmt(sum)}`,
        detailText: `a${n} = ${fmt(a)} × ${fmt(r)}^${n - 1} = ${fmt(term)}; S${n} = ${fmt(sum)}.`,
      };
    },
  },
  {
    slug: 'fibonacci-calculator',
    titleEn: 'Fibonacci Calculator',
    titleUr: 'فبوناچی کیلکولیٹر (Fibonacci Calculator)',
    summaryEn: 'Find the nth Fibonacci number exactly (F₀ = 0, F₁ = 1) up to n = 1000.',
    summaryUr: 'n واں فبوناچی عدد درست معلوم کریں (F₀ = 0، F₁ = 1)۔',
    formulaText: 'Fₙ = Fₙ₋₁ + Fₙ₋₂, F₀ = 0, F₁ = 1',
    keywords: ['fibonacci calculator', 'fibonacci number', 'fibonacci adad'],
    fields: [{ name: 'n', labelEn: 'n (whole number, 0–1000)', labelUr: 'n (پورا عدد، 0–1000)', defaultValue: 20 }],
    compute: ({ n }) => {
      requireInteger(n, 'n');
      if (n < 0 || n > 1000) throw new Error('n must be a whole number between 0 and 1000.');
      let a = 0n;
      let b = 1n;
      for (let i = 0; i < n; i += 1) {
        const t = a + b;
        a = b;
        b = t;
      }
      return { formattedResult: a.toString(), detailText: `F${n} = ${a.toString()}` };
    },
  },
  {
    slug: 'modular-arithmetic-calculator',
    titleEn: 'Modular Arithmetic Calculator',
    titleUr: 'ماڈیولر حساب کیلکولیٹر (Modular Arithmetic)',
    summaryEn: 'Calculate a mod m — the remainder when a is divided by m (always non-negative).',
    summaryUr: 'a mod m معلوم کریں — a کو m سے تقسیم کرنے پر باقی (ہمیشہ غیر منفی)۔',
    formulaText: 'a mod m = a − m × floor(a ÷ m)',
    keywords: ['modular arithmetic calculator', 'mod calculator', 'remainder calculator', 'baqi calculator'],
    fields: [
      { name: 'a', labelEn: 'a (number)', labelUr: 'a (عدد)', defaultValue: 17 },
      { name: 'm', labelEn: 'm (modulus)', labelUr: 'm (ماڈیولس)', defaultValue: 5 },
    ],
    compute: ({ a, m }) => {
      if (m === 0) throw new Error('Modulus m cannot be zero.');
      const r = a - m * Math.floor(a / m);
      return { formattedResult: fmt(r), detailText: `${fmt(a)} mod ${fmt(m)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'natural-logarithm-calculator',
    titleEn: 'Natural Logarithm Calculator',
    titleUr: 'قدرتی لوگارتم کیلکولیٹر (Natural Logarithm)',
    summaryEn: 'Calculate ln(x), the natural logarithm (base e) of a number.',
    summaryUr: 'ln(x) یعنی قدرتی لوگارتم (بنیاد e) معلوم کریں۔',
    formulaText: 'ln(Value) = log_e(Value)',
    keywords: ['natural logarithm calculator', 'ln calculator', 'ln x'],
    fields: [{ name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 10 }],
    compute: ({ value }) => {
      if (value <= 0) throw new Error('Value must be greater than zero.');
      const r = Math.log(value);
      return { formattedResult: fmt(r), detailText: `ln(${fmt(value)}) = ${fmt(r)}` };
    },
  },
  {
    slug: 'antilog-calculator',
    titleEn: 'Antilog Calculator',
    titleUr: 'اینٹی لاگ کیلکولیٹر (Antilog Calculator)',
    summaryEn: 'Calculate the antilog (10 raised to a power), the inverse of log₁₀.',
    summaryUr: 'اینٹی لاگ (10 کی طاقت) معلوم کریں، جو log₁₀ کا الٹ ہے۔',
    formulaText: 'Antilog(x) = 10 ^ x',
    keywords: ['antilog calculator', '10 power x', 'antilog nikalo'],
    fields: [{ name: 'x', labelEn: 'x (log value)', labelUr: 'x (لاگ قدر)', defaultValue: 3 }],
    compute: ({ x }) => {
      const r = Math.pow(10, x);
      if (!Number.isFinite(r)) throw new Error('Result is too large to display.');
      return { formattedResult: fmt(r), detailText: `10 ^ ${fmt(x)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'rounding-calculator',
    titleEn: 'Rounding Calculator',
    titleUr: 'راؤنڈنگ کیلکولیٹر (Rounding Calculator)',
    summaryEn: 'Round a number to a chosen number of decimal places (half away from zero).',
    summaryUr: 'عدد کو منتخب اعشاری مقامات تک راؤنڈ کریں۔',
    formulaText: 'Rounded = round(Value × 10^Places) ÷ 10^Places',
    keywords: ['rounding calculator', 'round number', 'decimal places', 'round karo'],
    fields: [
      { name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 3.14159 },
      { name: 'places', labelEn: 'Decimal places (0–15)', labelUr: 'اعشاری مقامات (0–15)', defaultValue: 2 },
    ],
    compute: ({ value, places }) => {
      requireInteger(places, 'Decimal places');
      if (places < 0 || places > 15) throw new Error('Decimal places must be between 0 and 15.');
      const factor = Math.pow(10, places);
      const r = (Math.sign(value) * Math.round(Math.abs(value) * factor)) / factor;
      return {
        formattedResult: r.toFixed(places),
        detailText: `${fmt(value)} rounded to ${places} decimal place(s) = ${r.toFixed(places)}`,
      };
    },
  },
  {
    slug: 'absolute-value-calculator',
    titleEn: 'Absolute Value Calculator',
    titleUr: 'مطلق قدر کیلکولیٹر (Absolute Value)',
    summaryEn: 'Find the absolute value |x| of a number.',
    summaryUr: 'عدد کی مطلق قدر |x| معلوم کریں۔',
    formulaText: '|x| = distance of x from zero',
    keywords: ['absolute value calculator', 'modulus calculator', 'mutlaq qadar'],
    fields: [{ name: 'value', labelEn: 'Value (x)', labelUr: 'قدر (x)', defaultValue: -42 }],
    compute: ({ value }) => {
      const r = Math.abs(value);
      return { formattedResult: fmt(r), detailText: `|${fmt(value)}| = ${fmt(r)}` };
    },
  },
  {
    slug: 'reciprocal-calculator',
    titleEn: 'Reciprocal Calculator',
    titleUr: 'معکوس کیلکولیٹر (Reciprocal Calculator)',
    summaryEn: 'Find the reciprocal 1/x of a number.',
    summaryUr: 'عدد کا معکوس 1/x معلوم کریں۔',
    formulaText: 'Reciprocal = 1 ÷ x',
    keywords: ['reciprocal calculator', '1/x calculator', 'makus calculator'],
    fields: [{ name: 'value', labelEn: 'Value (x)', labelUr: 'قدر (x)', defaultValue: 4 }],
    compute: ({ value }) => {
      if (value === 0) throw new Error('Reciprocal of zero is undefined.');
      const r = 1 / value;
      return { formattedResult: fmt(r), detailText: `1 ÷ ${fmt(value)} = ${fmt(r)}` };
    },
  },
];


// ---- Batch 2 (Step 61, DEC-079): 25 more exact Math Calculators ----
// CSV TV-T-7024, 7037–7045, 7047, 7051–7052, 7063–7065, 7069–7074, 7083–7085.

function binomBig(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  const kk = Math.min(k, n - k);
  let r = 1n;
  for (let i = 0; i < kk; i += 1) {
    r = (r * BigInt(n - i)) / BigInt(i + 1);
  }
  return r;
}

function fmtComplex(re: number, im: number): string {
  if (im === 0) return fmt(re);
  if (re === 0) return `${fmt(im)}i`;
  return im > 0 ? `${fmt(re)} + ${fmt(im)}i` : `${fmt(re)} − ${fmt(-im)}i`;
}

function toRoman(n: number): string {
  const table: Array<[number, string]> = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let rest = n;
  let out = '';
  for (const [value, symbol] of table) {
    while (rest >= value) {
      out += symbol;
      rest -= value;
    }
  }
  return out;
}

function numberToWords(n: number): string {
  if (n === 0) return 'zero';
  const ones = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const scales = ['', 'thousand', 'million', 'billion', 'trillion'];
  const under1000 = (x: number): string => {
    const parts: string[] = [];
    if (x >= 100) parts.push(`${ones[Math.floor(x / 100)]} hundred`);
    const rem = x % 100;
    if (rem >= 20) parts.push(tens[Math.floor(rem / 10)] + (rem % 10 ? `-${ones[rem % 10]}` : ''));
    else if (rem > 0) parts.push(ones[rem]);
    return parts.join(' ');
  };
  let rest = Math.abs(n);
  const groups: string[] = [];
  let scale = 0;
  while (rest > 0) {
    const group = rest % 1000;
    if (group > 0) groups.unshift(under1000(group) + (scales[scale] ? ` ${scales[scale]}` : ''));
    rest = Math.floor(rest / 1000);
    scale += 1;
  }
  return (n < 0 ? 'negative ' : '') + groups.join(' ');
}

const specsBatch2: CalculatorSpec[] = [
  {
    slug: 'cubic-equation-solver',
    titleEn: 'Cubic Equation Solver',
    titleUr: 'سہ درجی مساوات حل کنندہ (Cubic Solver)',
    summaryEn: 'Solve ax³ + bx² + cx + d = 0 and get all three roots (real or complex).',
    summaryUr: 'ax³ + bx² + cx + d = 0 حل کریں اور تینوں جڑیں حاصل کریں۔',
    formulaText: 'Cardano / trigonometric method on the depressed cubic t³ + pt + q = 0',
    keywords: ['cubic equation solver', 'cubic formula', 'seh darji masawat', 'cubic roots'],
    fields: [
      { name: 'a', labelEn: 'a (x³ coefficient)', labelUr: 'a (x³ کا عدد)', defaultValue: 1 },
      { name: 'b', labelEn: 'b (x² coefficient)', labelUr: 'b (x² کا عدد)', defaultValue: -6 },
      { name: 'c', labelEn: 'c (x coefficient)', labelUr: 'c (x کا عدد)', defaultValue: 11 },
      { name: 'd', labelEn: 'd (constant)', labelUr: 'd (مستقل)', defaultValue: -6 },
    ],
    compute: ({ a, b, c, d }) => {
      if (a === 0) throw new Error('a cannot be zero — that is not a cubic equation.');
      const p = (3 * a * c - b * b) / (3 * a * a);
      const q = (2 * b ** 3 - 9 * a * b * c + 27 * a * a * d) / (27 * a ** 3);
      const shift = -b / (3 * a);
      const disc = (q / 2) ** 2 + (p / 3) ** 3;
      const eps = 1e-12 * Math.max(1, Math.abs((q / 2) ** 2), Math.abs((p / 3) ** 3));
      let roots: string[];
      let kind: string;
      if (disc > eps) {
        const s = Math.sqrt(disc);
        const u = Math.cbrt(-q / 2 + s);
        const v = Math.cbrt(-q / 2 - s);
        const real = u + v + shift;
        const pairRe = -(u + v) / 2 + shift;
        const pairIm = ((u - v) * Math.sqrt(3)) / 2;
        roots = [fmt(real), fmtComplex(pairRe, pairIm), fmtComplex(pairRe, -pairIm)];
        kind = 'one real root and a complex conjugate pair';
      } else if (disc < -eps) {
        const m = 2 * Math.sqrt(-p / 3);
        const theta = Math.acos(Math.min(1, Math.max(-1, (3 * q) / (p * m)))) / 3;
        roots = [0, 1, 2].map((k) => fmt(m * Math.cos(theta - (2 * Math.PI * k) / 3) + shift));
        kind = 'three distinct real roots';
      } else {
        const u = Math.cbrt(-q / 2);
        roots = [fmt(2 * u + shift), fmt(-u + shift), fmt(-u + shift)];
        kind = 'a repeated root (multiple root)';
      }
      return {
        formattedResult: `x₁ = ${roots[0]}, x₂ = ${roots[1]}, x₃ = ${roots[2]}`,
        detailText: `Depressed cubic t³ + ${fmt(p)}t + ${fmt(q)} = 0 — ${kind}.`,
      };
    },
  },
  {
    slug: 'trigonometry-calculator',
    titleEn: 'Trigonometry Calculator',
    titleUr: 'مثلثیات کیلکولیٹر (Trigonometry Calculator)',
    summaryEn: 'Find sin, cos and tan of an angle given in degrees.',
    summaryUr: 'ڈگری میں دیے گئے زاویے کے sin، cos اور tan معلوم کریں۔',
    formulaText: 'sin/cos/tan of the angle (degrees converted to radians: × π ÷ 180)',
    keywords: ['trigonometry calculator', 'sin cos tan calculator', 'sin cos tan nikalo', 'maslasiat'],
    fields: [{ name: 'degrees', labelEn: 'Angle (degrees)', labelUr: 'زاویہ (ڈگری)', defaultValue: 30 }],
    compute: ({ degrees }) => {
      const rad = (degrees * Math.PI) / 180;
      const sin = Math.sin(rad);
      const cos = Math.cos(rad);
      const norm = ((degrees % 180) + 180) % 180;
      const tanText = norm === 90 ? 'undefined' : fmt(Math.tan(rad));
      return {
        formattedResult: `sin = ${fmt(sin)}, cos = ${fmt(cos)}, tan = ${tanText}`,
        detailText: `${fmt(degrees)}° = ${fmt(rad)} radians; sin(${fmt(degrees)}°) = ${fmt(sin)}, cos(${fmt(degrees)}°) = ${fmt(cos)}, tan(${fmt(degrees)}°) = ${tanText}.`,
      };
    },
  },
  {
    slug: 'inverse-trigonometry-calculator',
    titleEn: 'Inverse Trigonometry Calculator',
    titleUr: 'الٹی مثلثیات کیلکولیٹر (Inverse Trigonometry)',
    summaryEn: 'Find arcsin, arccos and arctan of a value, answered in degrees.',
    summaryUr: 'قدر کے arcsin، arccos اور arctan معلوم کریں، جواب ڈگری میں۔',
    formulaText: 'arcsin/arccos/arctan of the value, converted from radians to degrees (× 180 ÷ π)',
    keywords: ['inverse trigonometry calculator', 'arcsin arccos arctan', 'inverse sin cos tan', 'ulti maslasiat'],
    fields: [{ name: 'value', labelEn: 'Value (−1 to 1 for arcsin/arccos)', labelUr: 'قدر (−1 سے 1)', defaultValue: 0.5 }],
    compute: ({ value }) => {
      if (value < -1 || value > 1) {
        throw new Error('For arcsin and arccos the value must be between −1 and 1.');
      }
      const toDeg = 180 / Math.PI;
      const asin = Math.asin(value) * toDeg;
      const acos = Math.acos(value) * toDeg;
      const atan = Math.atan(value) * toDeg;
      return {
        formattedResult: `arcsin = ${fmt(asin)}°, arccos = ${fmt(acos)}°, arctan = ${fmt(atan)}°`,
        detailText: `arcsin(${fmt(value)}) = ${fmt(asin)}°, arccos(${fmt(value)}) = ${fmt(acos)}°, arctan(${fmt(value)}) = ${fmt(atan)}°.`,
      };
    },
  },
  {
    slug: 'hyperbolic-functions-calculator',
    titleEn: 'Hyperbolic Functions Calculator',
    titleUr: 'ہائپربولک فنکشن کیلکولیٹر (Hyperbolic Functions)',
    summaryEn: 'Find sinh, cosh and tanh of a number.',
    summaryUr: 'عدد کے sinh، cosh اور tanh معلوم کریں۔',
    formulaText: 'sinh(x) = (eˣ − e⁻ˣ)/2 · cosh(x) = (eˣ + e⁻ˣ)/2 · tanh(x) = sinh(x)/cosh(x)',
    keywords: ['hyperbolic functions calculator', 'sinh cosh tanh calculator', 'hyperbolic nikalo'],
    fields: [{ name: 'x', labelEn: 'x', labelUr: 'x (قدر)', defaultValue: 1 }],
    compute: ({ x }) => {
      const sinh = Math.sinh(x);
      const cosh = Math.cosh(x);
      const tanh = Math.tanh(x);
      if (!Number.isFinite(sinh) || !Number.isFinite(cosh)) throw new Error('Result is too large to display — try a smaller x.');
      return {
        formattedResult: `sinh = ${fmt(sinh)}, cosh = ${fmt(cosh)}, tanh = ${fmt(tanh)}`,
        detailText: `sinh(${fmt(x)}) = ${fmt(sinh)}, cosh(${fmt(x)}) = ${fmt(cosh)}, tanh(${fmt(x)}) = ${fmt(tanh)}.`,
      };
    },
  },
  {
    slug: 'complex-numbers-calculator',
    titleEn: 'Complex Numbers Calculator',
    titleUr: 'مخلوط اعداد کیلکولیٹر (Complex Numbers)',
    summaryEn: 'Add, subtract, multiply and divide two complex numbers a + bi and c + di.',
    summaryUr: 'دو مخلوط اعداد a + bi اور c + di کو جمع، تفریق، ضرب اور تقسیم کریں۔',
    formulaText: '(a+bi) ± (c+di) · (a+bi)(c+di) = (ac−bd) + (ad+bc)i · division via conjugate',
    keywords: ['complex numbers calculator', 'complex number operations', 'makhloot adad'],
    fields: [
      { name: 'a', labelEn: 'a (real part of first)', labelUr: 'a (پہلے کا حقیقی حصہ)', defaultValue: 3 },
      { name: 'b', labelEn: 'b (imaginary part of first)', labelUr: 'b (پہلے کا خیالی حصہ)', defaultValue: 2 },
      { name: 'c', labelEn: 'c (real part of second)', labelUr: 'c (دوسرے کا حقیقی حصہ)', defaultValue: 1 },
      { name: 'd', labelEn: 'd (imaginary part of second)', labelUr: 'd (دوسرے کا خیالی حصہ)', defaultValue: -4 },
    ],
    compute: ({ a, b, c, d }) => {
      const sum = fmtComplex(a + c, b + d);
      const diff = fmtComplex(a - c, b - d);
      const product = fmtComplex(a * c - b * d, a * d + b * c);
      const denom = c * c + d * d;
      const quotient = denom === 0
        ? 'undefined (dividing by 0)'
        : fmtComplex((a * c + b * d) / denom, (b * c - a * d) / denom);
      return {
        formattedResult: `Sum = ${sum}; Product = ${product}`,
        detailText: `(${fmtComplex(a, b)}) + (${fmtComplex(c, d)}) = ${sum}; difference = ${diff}; product = ${product}; quotient = ${quotient}.`,
      };
    },
  },
  {
    slug: 'binary-calculator',
    titleEn: 'Binary Calculator',
    titleUr: 'بائنری کیلکولیٹر (Binary Calculator)',
    summaryEn: 'Convert a whole decimal number to binary (base 2).',
    summaryUr: 'پورے اعشاری عدد کو بائنری (بنیاد 2) میں بدلیں۔',
    formulaText: 'Decimal → binary (base 2), sign-magnitude for negatives',
    keywords: ['binary calculator', 'decimal to binary', 'binary me badlo'],
    fields: [{ name: 'value', labelEn: 'Decimal number (whole)', labelUr: 'اعشاری عدد (پورا)', defaultValue: 42 }],
    compute: ({ value }) => {
      requireInteger(value, 'Decimal number');
      if (!Number.isSafeInteger(value)) throw new Error('Enter a whole number within the safe integer range.');
      const r = value.toString(2);
      return { formattedResult: r, detailText: `${fmt(value)} in binary (base 2) = ${r}.` };
    },
  },
  {
    slug: 'hex-calculator',
    titleEn: 'Hex Calculator',
    titleUr: 'ہیکس کیلکولیٹر (Hex Calculator)',
    summaryEn: 'Convert a whole decimal number to hexadecimal (base 16).',
    summaryUr: 'پورے اعشاری عدد کو ہیکساڈیسیمل (بنیاد 16) میں بدلیں۔',
    formulaText: 'Decimal → hexadecimal (base 16), sign-magnitude for negatives',
    keywords: ['hex calculator', 'decimal to hex', 'hexadecimal converter', 'hex me badlo'],
    fields: [{ name: 'value', labelEn: 'Decimal number (whole)', labelUr: 'اعشاری عدد (پورا)', defaultValue: 255 }],
    compute: ({ value }) => {
      requireInteger(value, 'Decimal number');
      if (!Number.isSafeInteger(value)) throw new Error('Enter a whole number within the safe integer range.');
      const r = value.toString(16).toUpperCase();
      return { formattedResult: r, detailText: `${fmt(value)} in hexadecimal (base 16) = ${r}.` };
    },
  },
  {
    slug: 'octal-calculator',
    titleEn: 'Octal Calculator',
    titleUr: 'آکٹل کیلکولیٹر (Octal Calculator)',
    summaryEn: 'Convert a whole decimal number to octal (base 8).',
    summaryUr: 'پورے اعشاری عدد کو آکٹل (بنیاد 8) میں بدلیں۔',
    formulaText: 'Decimal → octal (base 8), sign-magnitude for negatives',
    keywords: ['octal calculator', 'decimal to octal', 'octal me badlo'],
    fields: [{ name: 'value', labelEn: 'Decimal number (whole)', labelUr: 'اعشاری عدد (پورا)', defaultValue: 64 }],
    compute: ({ value }) => {
      requireInteger(value, 'Decimal number');
      if (!Number.isSafeInteger(value)) throw new Error('Enter a whole number within the safe integer range.');
      const r = value.toString(8);
      return { formattedResult: r, detailText: `${fmt(value)} in octal (base 8) = ${r}.` };
    },
  },
  {
    slug: 'roman-numerals-calculator',
    titleEn: 'Roman Numerals Calculator',
    titleUr: 'رومن اعداد کیلکولیٹر (Roman Numerals)',
    summaryEn: 'Convert a whole number from 1 to 3999 into Roman numerals.',
    summaryUr: '1 سے 3999 تک کے پورے عدد کو رومن اعداد میں بدلیں۔',
    formulaText: 'Standard Roman numerals (I, V, X, L, C, D, M with subtractive pairs)',
    keywords: ['roman numerals calculator', 'number to roman numerals', 'roman adad'],
    fields: [{ name: 'value', labelEn: 'Number (whole, 1–3999)', labelUr: 'عدد (پورا، 1–3999)', defaultValue: 2026 }],
    compute: ({ value }) => {
      requireInteger(value, 'Number');
      if (value < 1 || value > 3999) throw new Error('Enter a whole number between 1 and 3999.');
      const r = toRoman(value);
      return { formattedResult: r, detailText: `${fmt(value)} in Roman numerals = ${r}.` };
    },
  },
  {
    slug: 'number-to-words-calculator',
    titleEn: 'Number to Words Calculator',
    titleUr: 'عدد سے الفاظ کیلکولیٹر (Number to Words)',
    summaryEn: 'Write a whole number out in English words (up to trillions).',
    summaryUr: 'پورے عدد کو انگریزی الفاظ میں لکھیں (ٹریلین تک)۔',
    formulaText: 'English number words by thousand/million/billion/trillion groups',
    keywords: ['number to words calculator', 'number in words', 'adad alfaz me'],
    fields: [{ name: 'value', labelEn: 'Number (whole)', labelUr: 'عدد (پورا)', defaultValue: 1234 }],
    compute: ({ value }) => {
      requireInteger(value, 'Number');
      if (Math.abs(value) > 999999999999999) throw new Error('Enter a whole number up to 999,999,999,999,999.');
      const r = numberToWords(value);
      return { formattedResult: r, detailText: `${fmt(value)} in words = ${r}.` };
    },
  },
  {
    slug: 'sequence-generator-calculator',
    titleEn: 'Sequence Generator Calculator',
    titleUr: 'سلسلہ جنریٹر کیلکولیٹر (Sequence Generator)',
    summaryEn: 'Generate the first terms of an arithmetic sequence from a first term and difference.',
    summaryUr: 'پہلی رقم اور فرق سے حسابی سلسلے کی ابتدائی رقوم بنائیں۔',
    formulaText: 'Terms: a, a+d, a+2d, … (arithmetic sequence)',
    keywords: ['sequence generator calculator', 'number sequence generator', 'silsila generator'],
    fields: [
      { name: 'a', labelEn: 'First term (a)', labelUr: 'پہلی رقم (a)', defaultValue: 2 },
      { name: 'd', labelEn: 'Common difference (d)', labelUr: 'مشترک فرق (d)', defaultValue: 3 },
      { name: 'count', labelEn: 'How many terms (1–50)', labelUr: 'کتنی رقوم (1–50)', defaultValue: 8 },
    ],
    compute: ({ a, d, count }) => {
      requireInteger(count, 'How many terms');
      if (count < 1 || count > 50) throw new Error('How many terms must be between 1 and 50.');
      const terms = Array.from({ length: count }, (_, i) => fmt(a + i * d));
      return {
        formattedResult: terms.join(', '),
        detailText: `Arithmetic sequence starting at ${fmt(a)} with difference ${fmt(d)}, first ${count} terms.`,
      };
    },
  },
  {
    slug: 'pascals-triangle-calculator',
    titleEn: 'Pascals Triangle Calculator',
    titleUr: 'پاسکل مثلث کیلکولیٹر (Pascals Triangle)',
    summaryEn: 'Get any row of Pascal’s triangle exactly (row 0 = 1).',
    summaryUr: 'پاسکل مثلث کی کوئی بھی قطار درست حاصل کریں (قطار 0 = 1)۔',
    formulaText: 'Row n: C(n,0), C(n,1), …, C(n,n) — exact binomial coefficients',
    keywords: ['pascals triangle calculator', 'pascal triangle row', 'pascal masalas'],
    fields: [{ name: 'n', labelEn: 'Row number n (0–100)', labelUr: 'قطار نمبر n (0–100)', defaultValue: 6 }],
    compute: ({ n }) => {
      requireInteger(n, 'Row number n');
      if (n < 0 || n > 100) throw new Error('Row number n must be between 0 and 100.');
      const row = Array.from({ length: n + 1 }, (_, k) => binomBig(n, k).toString());
      return {
        formattedResult: row.join(', '),
        detailText: `Pascal's triangle row ${n} (binomial coefficients C(${n},k)).`,
      };
    },
  },
  {
    slug: 'binomial-expansion-calculator',
    titleEn: 'Binomial Expansion Calculator',
    titleUr: 'دو رقمی توسیع کیلکولیٹر (Binomial Expansion)',
    summaryEn: 'Expand (a + b)ⁿ with exact binomial coefficients and its value.',
    summaryUr: '(a + b)ⁿ کو درست دو رقمی عددی سر کے ساتھ پھیلائیں اور قدر معلوم کریں۔',
    formulaText: '(a+b)ⁿ = Σ C(n,k) a^(n−k) b^k',
    keywords: ['binomial expansion calculator', 'binomial theorem calculator', 'do raqmi tosee'],
    fields: [
      { name: 'a', labelEn: 'a', labelUr: 'a (پہلی رقم)', defaultValue: 2 },
      { name: 'b', labelEn: 'b', labelUr: 'b (دوسری رقم)', defaultValue: 3 },
      { name: 'n', labelEn: 'Power n (whole, 0–100)', labelUr: 'طاقت n (پورا، 0–100)', defaultValue: 4 },
    ],
    compute: ({ a, b, n }) => {
      requireInteger(n, 'Power n');
      if (n < 0 || n > 100) throw new Error('Power n must be between 0 and 100.');
      const coeffs = Array.from({ length: n + 1 }, (_, k) => binomBig(n, k).toString());
      const value = Math.pow(a + b, n);
      if (!Number.isFinite(value)) throw new Error('Result is too large to display.');
      return {
        formattedResult: `(${fmt(a)} + ${fmt(b)})^${n} = ${fmt(value)}`,
        detailText: `Binomial coefficients for n = ${n}: ${coeffs.join(', ')}.`,
      };
    },
  },
  {
    slug: 'congruence-calculator',
    titleEn: 'Congruence Calculator',
    titleUr: 'ہم آہنگی کیلکولیٹر (Congruence Calculator)',
    summaryEn: 'Check whether a ≡ b (mod m) and see both remainders.',
    summaryUr: 'چیک کریں کہ آیا a ≡ b (mod m) ہے اور دونوں باقی دیکھیں۔',
    formulaText: 'a ≡ b (mod m) exactly when m divides (a − b)',
    keywords: ['congruence calculator', 'modular congruence', 'a congruent b mod m'],
    fields: [
      { name: 'a', labelEn: 'a', labelUr: 'a (پہلا عدد)', defaultValue: 17 },
      { name: 'b', labelEn: 'b', labelUr: 'b (دوسرا عدد)', defaultValue: 5 },
      { name: 'm', labelEn: 'm (modulus)', labelUr: 'm (ماڈیولس)', defaultValue: 6 },
    ],
    compute: ({ a, b, m }) => {
      requireInteger(a, 'a');
      requireInteger(b, 'b');
      requireInteger(m, 'Modulus m');
      if (m === 0) throw new Error('Modulus m cannot be zero.');
      const mod = Math.abs(m);
      const ra = ((a % mod) + mod) % mod;
      const rb = ((b % mod) + mod) % mod;
      const yes = ra === rb;
      return {
        formattedResult: yes ? `${fmt(a)} ≡ ${fmt(b)} (mod ${fmt(mod)}) — yes` : `${fmt(a)} ≢ ${fmt(b)} (mod ${fmt(mod)}) — no`,
        detailText: `${fmt(a)} mod ${fmt(mod)} = ${fmt(ra)} and ${fmt(b)} mod ${fmt(mod)} = ${fmt(rb)}.`,
      };
    },
  },
  {
    slug: 'diophantine-equation-solver',
    titleEn: 'Diophantine Equation Solver',
    titleUr: 'ڈایوفینٹائن مساوات حل کنندہ (Diophantine Solver)',
    summaryEn: 'Solve ax + by = c in whole numbers, with the general solution.',
    summaryUr: 'ax + by = c کو پورے اعداد میں حل کریں، عمومی حل کے ساتھ۔',
    formulaText: 'Solutions exist exactly when GCD(a,b) divides c (extended Euclidean algorithm)',
    keywords: ['diophantine equation solver', 'ax+by=c solver', 'integer solutions'],
    fields: [
      { name: 'a', labelEn: 'a', labelUr: 'a (x کا عدد)', defaultValue: 3 },
      { name: 'b', labelEn: 'b', labelUr: 'b (y کا عدد)', defaultValue: 5 },
      { name: 'c', labelEn: 'c', labelUr: 'c (مستقل)', defaultValue: 1 },
    ],
    compute: ({ a, b, c }) => {
      requireInteger(a, 'a');
      requireInteger(b, 'b');
      requireInteger(c, 'c');
      if (a === 0 && b === 0) {
        return c === 0
          ? { formattedResult: 'Every pair (x, y) is a solution', detailText: '0x + 0y = 0 holds for all whole numbers x and y.' }
          : { formattedResult: 'No solution', detailText: `0x + 0y can never equal ${fmt(c)}.` };
      }
      const g = gcd(a, b);
      if (c % g !== 0) {
        return {
          formattedResult: 'No whole-number solution',
          detailText: `GCD(${fmt(a)}, ${fmt(b)}) = ${fmt(g)} does not divide ${fmt(c)}, so ax + by = c has no integer solutions.`,
        };
      }
      // Extended Euclidean algorithm for a*u + b*v = g.
      let [oldR, r] = [a, b];
      let [oldS, s] = [1, 0];
      let [oldT, t] = [0, 1];
      while (r !== 0) {
        const quotient = Math.trunc(oldR / r);
        [oldR, r] = [r, oldR - quotient * r];
        [oldS, s] = [s, oldS - quotient * s];
        [oldT, t] = [t, oldT - quotient * t];
      }
      const sign = oldR < 0 ? -1 : 1;
      const scale = (c / g) * sign;
      const x0 = oldS * scale;
      const y0 = oldT * scale;
      return {
        formattedResult: `x = ${fmt(x0)}, y = ${fmt(y0)} (one solution)`,
        detailText: `General solution: x = ${fmt(x0)} + ${fmt(b / g)}t, y = ${fmt(y0)} − ${fmt(a / g)}t for any whole number t. Check: ${fmt(a)}×${fmt(x0)} + ${fmt(b)}×${fmt(y0)} = ${fmt(c)}.`,
      };
    },
  },
  {
    slug: 'continued-fraction-calculator',
    titleEn: 'Continued Fraction Calculator',
    titleUr: 'مسلسل کسر کیلکولیٹر (Continued Fraction)',
    summaryEn: 'Write a fraction numerator/denominator as a continued fraction [a₀; a₁, a₂, …].',
    summaryUr: 'کسر کو مسلسل کسر [a₀; a₁, a₂, …] کی شکل میں لکھیں۔',
    formulaText: 'Continued fraction via repeated floor division (Euclidean algorithm)',
    keywords: ['continued fraction calculator', 'fraction to continued fraction', 'musalsal kasar'],
    fields: [
      { name: 'numerator', labelEn: 'Numerator (whole)', labelUr: 'شمار کنندہ (پورا)', defaultValue: 355 },
      { name: 'denominator', labelEn: 'Denominator (whole)', labelUr: 'مخرج (پورا)', defaultValue: 113 },
    ],
    compute: ({ numerator, denominator }) => {
      requireInteger(numerator, 'Numerator');
      requireInteger(denominator, 'Denominator');
      if (denominator === 0) throw new Error('Denominator cannot be zero.');
      let x = numerator;
      let y = denominator;
      const terms: number[] = [];
      while (y !== 0) {
        const quotient = Math.floor(x / y);
        terms.push(quotient);
        const rem = x - quotient * y;
        x = y;
        y = rem;
      }
      const text = terms.length === 1 ? `[${terms[0]}]` : `[${terms[0]}; ${terms.slice(1).join(', ')}]`;
      return {
        formattedResult: text,
        detailText: `${fmt(numerator)}/${fmt(denominator)} = ${text} ≈ ${fmt(numerator / denominator)}.`,
      };
    },
  },
  {
    slug: 'exponential-growth-calculator',
    titleEn: 'Exponential Growth Calculator',
    titleUr: 'اسی نمو کیلکولیٹر (Exponential Growth)',
    summaryEn: 'Grow an initial amount by a fixed percentage each period.',
    summaryUr: 'ابتدائی مقدار کو ہر دور میں مقررہ فیصد سے بڑھائیں۔',
    formulaText: 'Final = Initial × (1 + Rate/100) ^ Periods',
    keywords: ['exponential growth calculator', 'growth calculator', 'asi namu'],
    fields: [
      { name: 'initial', labelEn: 'Initial amount', labelUr: 'ابتدائی مقدار', defaultValue: 1000 },
      { name: 'rate', labelEn: 'Growth rate per period (%)', labelUr: 'فی دور نمو کی شرح (%)', defaultValue: 5 },
      { name: 'periods', labelEn: 'Periods', labelUr: 'ادوار', defaultValue: 10 },
    ],
    compute: ({ initial, rate, periods }) => {
      if (rate <= -100) throw new Error('Growth rate must be greater than −100%.');
      const r = initial * Math.pow(1 + rate / 100, periods);
      if (!Number.isFinite(r)) throw new Error('Result is too large to display.');
      return {
        formattedResult: fmt(r),
        detailText: `${fmt(initial)} × (1 + ${fmt(rate)}/100)^${fmt(periods)} = ${fmt(r)}.`,
      };
    },
  },
  {
    slug: 'exponential-decay-calculator',
    titleEn: 'Exponential Decay Calculator',
    titleUr: 'اسی زوال کیلکولیٹر (Exponential Decay)',
    summaryEn: 'Decay an initial amount by a fixed percentage each period.',
    summaryUr: 'ابتدائی مقدار کو ہر دور میں مقررہ فیصد سے کم کریں۔',
    formulaText: 'Final = Initial × (1 − Rate/100) ^ Periods',
    keywords: ['exponential decay calculator', 'decay calculator', 'asi zawal'],
    fields: [
      { name: 'initial', labelEn: 'Initial amount', labelUr: 'ابتدائی مقدار', defaultValue: 1000 },
      { name: 'rate', labelEn: 'Decay rate per period (%)', labelUr: 'فی دور زوال کی شرح (%)', defaultValue: 5 },
      { name: 'periods', labelEn: 'Periods', labelUr: 'ادوار', defaultValue: 10 },
    ],
    compute: ({ initial, rate, periods }) => {
      if (rate < 0 || rate > 100) throw new Error('Decay rate must be between 0% and 100%.');
      const r = initial * Math.pow(1 - rate / 100, periods);
      if (!Number.isFinite(r)) throw new Error('Result is too large to display.');
      return {
        formattedResult: fmt(r),
        detailText: `${fmt(initial)} × (1 − ${fmt(rate)}/100)^${fmt(periods)} = ${fmt(r)}.`,
      };
    },
  },
  {
    slug: 'half-life-math-calculator',
    titleEn: 'Half-Life Math Calculator',
    titleUr: 'نصف حیات کیلکولیٹر (Half-Life Calculator)',
    summaryEn: 'Find how much remains after a time, given the half-life.',
    summaryUr: 'نصف حیات معلوم ہو تو مقررہ وقت کے بعد باقی مقدار معلوم کریں۔',
    formulaText: 'Remaining = Initial × (1/2) ^ (Time ÷ Half-life)',
    keywords: ['half life calculator', 'half-life math', 'nisf hayat calculator'],
    fields: [
      { name: 'initial', labelEn: 'Initial amount', labelUr: 'ابتدائی مقدار', defaultValue: 100 },
      { name: 'halfLife', labelEn: 'Half-life (time units)', labelUr: 'نصف حیات (وقت)', defaultValue: 5 },
      { name: 'time', labelEn: 'Elapsed time (same units)', labelUr: 'گزرا وقت (وہی اکائی)', defaultValue: 15 },
    ],
    compute: ({ initial, halfLife, time }) => {
      if (halfLife <= 0) throw new Error('Half-life must be greater than zero.');
      if (time < 0) throw new Error('Elapsed time cannot be negative.');
      const halves = time / halfLife;
      const r = initial * Math.pow(0.5, halves);
      return {
        formattedResult: fmt(r),
        detailText: `${fmt(initial)} × (1/2)^(${fmt(time)} ÷ ${fmt(halfLife)}) = ${fmt(initial)} × (1/2)^${fmt(halves)} = ${fmt(r)}.`,
      };
    },
  },
  {
    slug: 'doubling-time-calculator',
    titleEn: 'Doubling Time Calculator',
    titleUr: 'دگنا ہونے کا وقت کیلکولیٹر (Doubling Time)',
    summaryEn: 'Find how many periods a growing amount takes to double at a fixed rate.',
    summaryUr: 'مقررہ شرح پر مقدار کے دگنا ہونے میں کتنے ادوار لگیں گے۔',
    formulaText: 'Doubling time = ln(2) ÷ ln(1 + Rate/100) periods',
    keywords: ['doubling time calculator', 'time to double', 'dugna waqt'],
    fields: [{ name: 'rate', labelEn: 'Growth rate per period (%)', labelUr: 'فی دور نمو کی شرح (%)', defaultValue: 7 }],
    compute: ({ rate }) => {
      if (rate <= 0) throw new Error('Growth rate must be greater than zero to double.');
      const r = Math.log(2) / Math.log(1 + rate / 100);
      return {
        formattedResult: `${fmt(r)} periods`,
        detailText: `ln(2) ÷ ln(1 + ${fmt(rate)}/100) = ${fmt(r)} periods.`,
      };
    },
  },
  {
    slug: 'rule-of-72-calculator',
    titleEn: 'Rule of 72 Calculator',
    titleUr: '72 کا اصول کیلکولیٹر (Rule of 72)',
    summaryEn: 'Estimate doubling time with the Rule of 72, compared with the exact value.',
    summaryUr: '72 کے اصول سے دگنا ہونے کا وقت اندازہ کریں، درست قدر کے موازنے کے ساتھ۔',
    formulaText: 'Rule of 72 estimate = 72 ÷ Rate (%) periods',
    keywords: ['rule of 72 calculator', '72 rule doubling', '72 ka usool'],
    fields: [{ name: 'rate', labelEn: 'Growth rate per period (%)', labelUr: 'فی دور نمو کی شرح (%)', defaultValue: 8 }],
    compute: ({ rate }) => {
      if (rate <= 0) throw new Error('Growth rate must be greater than zero.');
      const estimate = 72 / rate;
      const exact = Math.log(2) / Math.log(1 + rate / 100);
      return {
        formattedResult: `${fmt(estimate)} periods (estimate)`,
        detailText: `72 ÷ ${fmt(rate)} = ${fmt(estimate)} periods; exact doubling time = ${fmt(exact)} periods.`,
      };
    },
  },
  {
    slug: 'significant-figures-calculator',
    titleEn: 'Significant Figures Calculator',
    titleUr: 'اہم ہندسے کیلکولیٹر (Significant Figures)',
    summaryEn: 'Round a number to a chosen number of significant figures.',
    summaryUr: 'عدد کو منتخب اہم ہندسوں تک راؤنڈ کریں۔',
    formulaText: 'Round half away from zero to the chosen significant figures',
    keywords: ['significant figures calculator', 'sig figs calculator', 'aham hindse'],
    fields: [
      { name: 'value', labelEn: 'Value', labelUr: 'قدر (Value)', defaultValue: 12345 },
      { name: 'figures', labelEn: 'Significant figures (1–15)', labelUr: 'اہم ہندسے (1–15)', defaultValue: 3 },
    ],
    compute: ({ value, figures }) => {
      requireInteger(figures, 'Significant figures');
      if (figures < 1 || figures > 15) throw new Error('Significant figures must be between 1 and 15.');
      if (value === 0) return { formattedResult: '0', detailText: '0 to any number of significant figures is 0.' };
      const exponent = Math.floor(Math.log10(Math.abs(value)));
      const factor = Math.pow(10, exponent - figures + 1);
      const rounded = (Math.sign(value) * Math.round(Math.abs(value) / factor)) * factor;
      const decimals = figures - 1 - exponent;
      const text = decimals >= 0 && decimals <= 15 && Math.abs(rounded) < 1e21
        ? rounded.toFixed(decimals)
        : fmt(rounded);
      return {
        formattedResult: text,
        detailText: `${fmt(value)} to ${figures} significant figure(s) = ${text}.`,
      };
    },
  },
  {
    slug: 'dice-probability-calculator',
    titleEn: 'Dice Probability Calculator',
    titleUr: 'پاسا احتمال کیلکولیٹر (Dice Probability)',
    summaryEn: 'Exact probability of rolling a target total with fair dice.',
    summaryUr: 'منصفانہ پاسوں سے مطلوبہ مجموعہ آنے کا درست احتمال۔',
    formulaText: 'Probability = favourable outcomes ÷ sides^dice (exact count)',
    keywords: ['dice probability calculator', 'dice odds calculator', 'pasa ihtimal'],
    fields: [
      { name: 'dice', labelEn: 'Number of dice (1–50)', labelUr: 'پاسوں کی تعداد (1–50)', defaultValue: 2 },
      { name: 'sides', labelEn: 'Sides per die (2–100)', labelUr: 'فی پاسا رخ (2–100)', defaultValue: 6 },
      { name: 'target', labelEn: 'Target total', labelUr: 'مطلوبہ مجموعہ', defaultValue: 7 },
    ],
    compute: ({ dice, sides, target }) => {
      requireInteger(dice, 'Number of dice');
      requireInteger(sides, 'Sides per die');
      requireInteger(target, 'Target total');
      if (dice < 1 || dice > 50) throw new Error('Number of dice must be between 1 and 50.');
      if (sides < 2 || sides > 100) throw new Error('Sides per die must be between 2 and 100.');
      if (target < dice || target > dice * sides) {
        throw new Error(`Target total must be between ${dice} and ${dice * sides} for these dice.`);
      }
      let counts = new Map<number, bigint>([[0, 1n]]);
      for (let die = 0; die < dice; die += 1) {
        const next = new Map<number, bigint>();
        for (const [sum, count] of counts) {
          for (let face = 1; face <= sides; face += 1) {
            next.set(sum + face, (next.get(sum + face) ?? 0n) + count);
          }
        }
        counts = next;
      }
      const favourable = counts.get(target) ?? 0n;
      const total = BigInt(sides) ** BigInt(dice);
      const probability = Number(favourable) / Number(total);
      return {
        formattedResult: `${fmt(probability * 100)}% (${favourable.toString()} in ${total.toString()})`,
        detailText: `Rolling a total of ${target} with ${dice} × ${sides}-sided dice: ${favourable.toString()} favourable of ${total.toString()} outcomes.`,
      };
    },
  },
  {
    slug: 'coin-flip-probability-calculator',
    titleEn: 'Coin Flip Probability Calculator',
    titleUr: 'سکہ احتمال کیلکولیٹر (Coin Flip Probability)',
    summaryEn: 'Exact probability of getting exactly k heads in n fair coin flips.',
    summaryUr: 'n منصفانہ سکہ اچھال میں بالکل k چت آنے کا درست احتمال۔',
    formulaText: 'Probability = C(n, k) ÷ 2ⁿ',
    keywords: ['coin flip probability calculator', 'coin toss probability', 'sikka ihtimal'],
    fields: [
      { name: 'flips', labelEn: 'Number of flips n (0–1000)', labelUr: 'اچھال کی تعداد n (0–1000)', defaultValue: 10 },
      { name: 'heads', labelEn: 'Heads k', labelUr: 'چت k', defaultValue: 5 },
    ],
    compute: ({ flips, heads }) => {
      requireInteger(flips, 'Number of flips n');
      requireInteger(heads, 'Heads k');
      if (flips < 0 || flips > 1000) throw new Error('Number of flips must be between 0 and 1000.');
      if (heads < 0 || heads > flips) throw new Error('Heads k must be between 0 and the number of flips.');
      // Iterative binomial probability — stable for large n.
      let probability = Math.pow(0.5, flips);
      for (let i = 1; i <= heads; i += 1) {
        probability *= (flips - i + 1) / i;
      }
      const ways = binomBig(flips, heads);
      return {
        formattedResult: `${fmt(probability * 100)}%`,
        detailText: `C(${flips}, ${heads}) = ${ways.toString()} ways; probability = ${ways.toString()} ÷ 2^${flips} = ${fmt(probability)}.`,
      };
    },
  },
  {
    slug: 'lottery-odds-calculator',
    titleEn: 'Lottery Odds Calculator',
    titleUr: 'لاٹری امکانات کیلکولیٹر (Lottery Odds)',
    summaryEn: 'Exact odds of matching all picked numbers: 1 in C(n, k).',
    summaryUr: 'تمام منتخب نمبر ملنے کے درست امکانات: C(n, k) میں 1۔',
    formulaText: 'Combinations C(n, k) = n! ÷ (k! × (n−k)!); odds = 1 in C(n, k)',
    keywords: ['lottery odds calculator', 'lottery combinations calculator', 'lottery imkanat'],
    fields: [
      { name: 'n', labelEn: 'Numbers to choose from (n)', labelUr: 'کل نمبر (n)', defaultValue: 49 },
      { name: 'k', labelEn: 'Numbers picked (k)', labelUr: 'منتخب نمبر (k)', defaultValue: 6 },
    ],
    compute: ({ n, k }) => {
      requireInteger(n, 'Numbers to choose from n');
      requireInteger(k, 'Numbers picked k');
      if (n < 1 || n > 1000) throw new Error('n must be between 1 and 1000.');
      if (k < 0 || k > n) throw new Error('k must be between 0 and n.');
      const combinations = binomBig(n, k);
      const probability = 1 / Number(combinations);
      return {
        formattedResult: `1 in ${combinations.toString()}`,
        detailText: `C(${n}, ${k}) = ${combinations.toString()} combinations; probability = ${fmt(probability)} (${fmt(probability * 100)}%).`,
      };
    },
  },
];


export const tools = [
  ...[...specs, ...specsBatch2, ...specsBatch3Numeric].map(createCalculatorTool),
  ...specsBatch3Mixed.map(createMixedCalculatorTool),
];
