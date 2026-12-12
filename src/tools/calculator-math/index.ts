import {
  createCalculatorTool,
  fmt,
  requireInteger,
  type CalculatorSpec,
} from './template.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Calculator family, Math Calculators batch 1 — 25 exact-formula tools from the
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

export const tools = specs.map(createCalculatorTool);
