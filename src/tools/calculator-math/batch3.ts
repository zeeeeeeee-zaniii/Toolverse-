import {
  fmt,
  requireInteger,
  type CalculatorSpec,
  type MixedCalculatorSpec,
} from './template.ts';

// Calculator family, Math Calculators batch 3 (Step 62) — 24 exact tools from
// the verified CSV list. Symbolic calculus tools (derivative/integral/limit/
// differential/Laplace/Fourier) and duplicate slugs (logarithm-base, root)
// are deliberately skipped. Every tool computes a real result in the browser.

const num = (v: number | string): number => (typeof v === 'number' ? v : Number(v));
const str = (v: number | string): string => String(v).trim();

function gcdBig(a: bigint, b: bigint): bigint {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
function simplifyFraction(n: bigint, d: bigint): [bigint, bigint] {
  if (d === 0n) throw new Error('Denominator cannot be zero.');
  if (d < 0n) { n = -n; d = -d; }
  const g = gcdBig(n, d) || 1n;
  return [n / g, d / g];
}
const fracText = (n: bigint, d: bigint): string => (d === 1n ? `${n}` : `${n}/${d}`);

/** Safe scientific-expression parser: + - * / ^ ( ) sqrt sin cos tan log ln abs pi e. Trig in degrees. */
function evalExpression(srcRaw: string): number {
  const src = srcRaw.toLowerCase().replace(/\s+/g, '').replace(/×/g, '*').replace(/÷/g, '/');
  if (!src || src.length > 500) throw new Error('Enter an expression like 2+3*sqrt(16) or sin(30).');
  let pos = 0;
  const peek = () => src[pos];
  function parseExpr(): number {
    let v = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = src[pos++];
      const rhs = parseTerm();
      v = op === '+' ? v + rhs : v - rhs;
    }
    return v;
  }
  function parseTerm(): number {
    let v = parsePower();
    while (peek() === '*' || peek() === '/') {
      const op = src[pos++];
      const rhs = parsePower();
      if (op === '/' && rhs === 0) throw new Error('Division by zero is undefined.');
      v = op === '*' ? v * rhs : v / rhs;
    }
    return v;
  }
  function parsePower(): number {
    const base = parseUnary();
    if (peek() === '^') {
      pos++;
      return Math.pow(base, parsePower());
    }
    return base;
  }
  function parseUnary(): number {
    if (peek() === '-') { pos++; return -parseUnary(); }
    if (peek() === '+') { pos++; return parseUnary(); }
    return parseAtom();
  }
  function parseAtom(): number {
    if (peek() === '(') {
      pos++;
      const v = parseExpr();
      if (peek() !== ')') throw new Error('Missing closing bracket ).');
      pos++;
      return v;
    }
    const numMatch = /^[0-9]*\.?[0-9]+(?:e[+-]?[0-9]+)?/.exec(src.slice(pos));
    if (numMatch) { pos += numMatch[0].length; return Number(numMatch[0]); }
    const nameMatch = /^[a-z]+/.exec(src.slice(pos));
    if (nameMatch) {
      const name = nameMatch[0];
      pos += name.length;
      if (name === 'pi') return Math.PI;
      if (name === 'e') return Math.E;
      if (peek() !== '(') throw new Error(`Use ${name}(...) with brackets.`);
      pos++;
      const arg = parseExpr();
      if (peek() !== ')') throw new Error('Missing closing bracket ).');
      pos++;
      const rad = (arg * Math.PI) / 180;
      switch (name) {
        case 'sqrt':
          if (arg < 0) throw new Error('Square root of a negative number is not real.');
          return Math.sqrt(arg);
        case 'sin': return Math.sin(rad);
        case 'cos': return Math.cos(rad);
        case 'tan':
          if (Math.abs(Math.cos(rad)) < 1e-15) throw new Error('tan is undefined at this angle.');
          return Math.tan(rad);
        case 'log':
          if (arg <= 0) throw new Error('log needs a value greater than zero.');
          return Math.log10(arg);
        case 'ln':
          if (arg <= 0) throw new Error('ln needs a value greater than zero.');
          return Math.log(arg);
        case 'abs': return Math.abs(arg);
        default: throw new Error(`Unknown function "${name}". Use sqrt, sin, cos, tan, log, ln or abs.`);
      }
    }
    throw new Error('Could not read that expression. Use numbers, + - * / ^, brackets, pi, e, sqrt/sin/cos/tan/log/ln/abs.');
  }
  const value = parseExpr();
  if (pos !== src.length) throw new Error('Could not read that expression. Check the symbols and brackets.');
  if (!Number.isFinite(value)) throw new Error('Result is not a finite real number.');
  return value;
}

function parseDecimal(text: string): { scaled: bigint; scale: number } {
  const m = /^([+-]?)(\d*)(?:\.(\d*))?$/.exec(text.trim());
  if (!m || (m[2] === '' && !m[3])) throw new Error(`"${text}" is not a valid decimal number.`);
  const frac = m[3] ?? '';
  const digits = `${m[2] || '0'}${frac}`.replace(/^0+(?=\d)/, '');
  return { scaled: BigInt((m[1] === '-' ? '-' : '') + digits), scale: frac.length };
}
function decimalText(scaled: bigint, scale: number): string {
  const sign = scaled < 0n ? '-' : '';
  let digits = (scaled < 0n ? -scaled : scaled).toString().padStart(scale + 1, '0');
  if (scale === 0) return sign + digits;
  const whole = digits.slice(0, -scale);
  const frac = digits.slice(-scale).replace(/0+$/, '');
  return frac ? `${sign}${whole}.${frac}` : `${sign}${whole}`;
}

const WORD_VALUES: Record<string, number> = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
  ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16,
  seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50,
  sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
function wordsToNumber(text: string): number {
  const tokens = text.toLowerCase().replace(/-/g, ' ').replace(/,/g, ' ').split(/\s+/).filter((t) => t && t !== 'and');
  if (!tokens.length) throw new Error('Enter a number in words, like "one thousand two hundred thirty four".');
  let sign = 1;
  if (tokens[0] === 'negative' || tokens[0] === 'minus') { sign = -1; tokens.shift(); }
  const scales: Record<string, number> = { thousand: 1e3, million: 1e6, billion: 1e9, trillion: 1e12 };
  let total = 0;
  let current = 0;
  let seen = false;
  for (const token of tokens) {
    if (token in WORD_VALUES) { current += WORD_VALUES[token]; seen = true; }
    else if (token === 'hundred') { current = (current || 1) * 100; seen = true; }
    else if (token in scales) { total += (current || 1) * scales[token]; current = 0; seen = true; }
    else throw new Error(`Unknown word "${token}". Use English number words up to trillions.`);
  }
  if (!seen) throw new Error('Enter a number in words, like "two thousand twenty six".');
  return sign * (total + current);
}

function parseSet(text: string): string[] {
  const items = text.split(',').map((s) => s.trim()).filter(Boolean);
  return [...new Set(items)];
}
const setText = (items: string[]): string => (items.length ? `{${items.join(', ')}}` : '∅ (empty set)');

function binomBig(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  const kk = Math.min(k, n - k);
  let r = 1n;
  for (let i = 1; i <= kk; i++) r = (r * BigInt(n - kk + i)) / BigInt(i);
  return r;
}

const f = (name: string, labelEn: string, labelUr: string, defaultValue: number) => ({ name, labelEn, labelUr, defaultValue });
const tf = (name: string, labelEn: string, labelUr: string, defaultValue: string) => ({ name, labelEn, labelUr, kind: 'text' as const, defaultValue });
const nf = (name: string, labelEn: string, labelUr: string, defaultValue: number) => ({ name, labelEn, labelUr, kind: 'number' as const, defaultValue });

export const specsBatch3Numeric: CalculatorSpec[] = [
  {
    slug: 'system-of-equations-solver',
    titleEn: 'System of Equations Solver',
    titleUr: 'مساوات کا نظام حل کرنے والا (System of Equations)',
    summaryEn: 'Solve two linear equations a·x + b·y = c and d·x + e·y = f exactly.',
    summaryUr: 'دو خطی مساوات a·x + b·y = c اور d·x + e·y = f درست حل کریں۔',
    formulaText: "Cramer's rule: x = (c·e − b·f)/(a·e − b·d), y = (a·f − c·d)/(a·e − b·d)",
    keywords: ['system of equations solver', 'simultaneous equations', 'do masawat hal', 'linear system'],
    fields: [f('a', 'a (first equation x)', 'a (پہلی مساوات x)', 2), f('b', 'b (first equation y)', 'b (پہلی مساوات y)', 3), f('c', 'c (first result)', 'c (پہلا نتیجہ)', 7), f('d', 'd (second equation x)', 'd (دوسری مساوات x)', 1), f('e', 'e (second equation y)', 'e (دوسری مساوات y)', -1), f('g', 'f (second result)', 'f (دوسرا نتیجہ)', 1)],
    compute: ({ a, b, c, d, e, g }) => {
      const det = a * e - b * d;
      if (det === 0) throw new Error('These equations have no single solution (determinant is zero — parallel or same line).');
      const x = (c * e - b * g) / det;
      const y = (a * g - c * d) / det;
      return { formattedResult: `x = ${fmt(x)}, y = ${fmt(y)}`, detailText: `${fmt(a)}x + ${fmt(b)}y = ${fmt(c)} and ${fmt(d)}x + ${fmt(e)}y = ${fmt(g)} → x = ${fmt(x)}, y = ${fmt(y)}` };
    },
  },
  ...([
    ['matrix-addition-calculator', 'Matrix Addition Calculator', 'میٹرکس جمع کیلکولیٹر (Matrix Addition)', 'Add two 2×2 matrices entry by entry.', 'دو 2×2 میٹرکس جمع کریں۔', 'C[i][j] = A[i][j] + B[i][j]', ['matrix addition', 'matrix jama'], (x: number, y: number) => x + y, '+'],
    ['matrix-subtraction-calculator', 'Matrix Subtraction Calculator', 'میٹرکس تفریق کیلکولیٹر (Matrix Subtraction)', 'Subtract one 2×2 matrix from another entry by entry.', 'ایک 2×2 میٹرکس دوسرے سے تفریق کریں۔', 'C[i][j] = A[i][j] − B[i][j]', ['matrix subtraction', 'matrix tafreeq'], (x: number, y: number) => x - y, '−'],
  ] as const).map(([slug, titleEn, titleUr, summaryEn, summaryUr, formulaText, keywords, op, sign]) => ({
    slug, titleEn, titleUr, summaryEn, summaryUr, formulaText, keywords: [...keywords, 'matrix calculator', '2x2 matrix'],
    fields: [f('a11', 'A row 1 col 1', 'A قطار 1 کالم 1', 1), f('a12', 'A row 1 col 2', 'A قطار 1 کالم 2', 2), f('a21', 'A row 2 col 1', 'A قطار 2 کالم 1', 3), f('a22', 'A row 2 col 2', 'A قطار 2 کالم 2', 4), f('b11', 'B row 1 col 1', 'B قطار 1 کالم 1', 5), f('b12', 'B row 1 col 2', 'B قطار 1 کالم 2', 6), f('b21', 'B row 2 col 1', 'B قطار 2 کالم 1', 7), f('b22', 'B row 2 col 2', 'B قطار 2 کالم 2', 8)],
    compute: (v: Record<string, number>) => ({
      formattedResult: `[[${fmt(op(v.a11, v.b11))}, ${fmt(op(v.a12, v.b12))}], [${fmt(op(v.a21, v.b21))}, ${fmt(op(v.a22, v.b22))}]]`,
      detailText: `A ${sign} B entry by entry (2×2 matrices).`,
    }),
  })),
  {
    slug: 'matrix-multiplication-calculator',
    titleEn: 'Matrix Multiplication Calculator',
    titleUr: 'میٹرکس ضرب کیلکولیٹر (Matrix Multiplication)',
    summaryEn: 'Multiply two 2×2 matrices (row × column).',
    summaryUr: 'دو 2×2 میٹرکس ضرب کریں (قطار × کالم)۔',
    formulaText: 'C = A·B, C[i][j] = sum of A row i × B column j',
    keywords: ['matrix multiplication', 'matrix multiply', 'matrix zarb', '2x2 matrix'],
    fields: [f('a11', 'A row 1 col 1', 'A قطار 1 کالم 1', 1), f('a12', 'A row 1 col 2', 'A قطار 1 کالم 2', 2), f('a21', 'A row 2 col 1', 'A قطار 2 کالم 1', 3), f('a22', 'A row 2 col 2', 'A قطار 2 کالم 2', 4), f('b11', 'B row 1 col 1', 'B قطار 1 کالم 1', 5), f('b12', 'B row 1 col 2', 'B قطار 1 کالم 2', 6), f('b21', 'B row 2 col 1', 'B قطار 2 کالم 1', 7), f('b22', 'B row 2 col 2', 'B قطار 2 کالم 2', 8)],
    compute: (v) => ({
      formattedResult: `[[${fmt(v.a11 * v.b11 + v.a12 * v.b21)}, ${fmt(v.a11 * v.b12 + v.a12 * v.b22)}], [${fmt(v.a21 * v.b11 + v.a22 * v.b21)}, ${fmt(v.a21 * v.b12 + v.a22 * v.b22)}]]`,
      detailText: 'A × B (2×2), each entry is a row of A times a column of B.',
    }),
  },
  {
    slug: 'matrix-determinant-calculator',
    titleEn: 'Matrix Determinant Calculator',
    titleUr: 'میٹرکس ڈیٹرمیننٹ کیلکولیٹر (Matrix Determinant)',
    summaryEn: 'Find the determinant of a 2×2 matrix [[a, b], [c, d]].',
    summaryUr: '2×2 میٹرکس [[a, b], [c, d]] کا ڈیٹرمیننٹ معلوم کریں۔',
    formulaText: 'det = a·d − b·c',
    keywords: ['matrix determinant', 'determinant calculator', 'det matrix'],
    fields: [f('a', 'a (row 1 col 1)', 'a (قطار 1 کالم 1)', 1), f('b', 'b (row 1 col 2)', 'b (قطار 1 کالم 2)', 2), f('c', 'c (row 2 col 1)', 'c (قطار 2 کالم 1)', 3), f('d', 'd (row 2 col 2)', 'd (قطار 2 کالم 2)', 4)],
    compute: ({ a, b, c, d }) => ({ formattedResult: fmt(a * d - b * c), detailText: `det [[${fmt(a)}, ${fmt(b)}], [${fmt(c)}, ${fmt(d)}]] = ${fmt(a)}×${fmt(d)} − ${fmt(b)}×${fmt(c)} = ${fmt(a * d - b * c)}` }),
  },
  {
    slug: 'matrix-inverse-calculator',
    titleEn: 'Matrix Inverse Calculator',
    titleUr: 'میٹرکس الٹا کیلکولیٹر (Matrix Inverse)',
    summaryEn: 'Find the inverse of a 2×2 matrix when it exists.',
    summaryUr: '2×2 میٹرکس کا الٹا (inverse) معلوم کریں جب موجود ہو۔',
    formulaText: 'A⁻¹ = (1/(a·d − b·c)) × [[d, −b], [−c, a]]',
    keywords: ['matrix inverse', 'inverse matrix calculator', 'matrix ulta'],
    fields: [f('a', 'a (row 1 col 1)', 'a (قطار 1 کالم 1)', 4), f('b', 'b (row 1 col 2)', 'b (قطار 1 کالم 2)', 7), f('c', 'c (row 2 col 1)', 'c (قطار 2 کالم 1)', 2), f('d', 'd (row 2 col 2)', 'd (قطار 2 کالم 2)', 6)],
    compute: ({ a, b, c, d }) => {
      const det = a * d - b * c;
      if (det === 0) throw new Error('This matrix has no inverse (determinant is zero).');
      return { formattedResult: `[[${fmt(d / det)}, ${fmt(-b / det)}], [${fmt(-c / det)}, ${fmt(a / det)}]]`, detailText: `Determinant = ${fmt(det)}; inverse = (1/${fmt(det)}) × [[${fmt(d)}, ${fmt(-b)}], [${fmt(-c)}, ${fmt(a)}]]` };
    },
  },
  {
    slug: 'matrix-transpose-calculator',
    titleEn: 'Matrix Transpose Calculator',
    titleUr: 'میٹرکس ٹرانسپوز کیلکولیٹر (Matrix Transpose)',
    summaryEn: 'Transpose a 2×2 matrix (swap rows and columns).',
    summaryUr: '2×2 میٹرکس کو ٹرانسپوز کریں (قطاریں اور کالم بدلیں)۔',
    formulaText: 'Aᵀ[i][j] = A[j][i]',
    keywords: ['matrix transpose', 'transpose calculator'],
    fields: [f('a', 'a (row 1 col 1)', 'a (قطار 1 کالم 1)', 1), f('b', 'b (row 1 col 2)', 'b (قطار 1 کالم 2)', 2), f('c', 'c (row 2 col 1)', 'c (قطار 2 کالم 1)', 3), f('d', 'd (row 2 col 2)', 'd (قطار 2 کالم 2)', 4)],
    compute: ({ a, b, c, d }) => ({ formattedResult: `[[${fmt(a)}, ${fmt(c)}], [${fmt(b)}, ${fmt(d)}]]`, detailText: `Transpose of [[${fmt(a)}, ${fmt(b)}], [${fmt(c)}, ${fmt(d)}]] swaps rows and columns.` }),
  },
  {
    slug: 'matrix-eigenvalues-calculator',
    titleEn: 'Matrix Eigenvalues Calculator',
    titleUr: 'میٹرکس آئیگن ویلیو کیلکولیٹر (Matrix Eigenvalues)',
    summaryEn: 'Find the eigenvalues of a 2×2 matrix (real or complex pair).',
    summaryUr: '2×2 میٹرکس کی آئیگن ویلیوز معلوم کریں۔',
    formulaText: 'λ = (trace ± √(trace² − 4·det)) / 2',
    keywords: ['matrix eigenvalues', 'eigenvalue calculator', 'eigen values'],
    fields: [f('a', 'a (row 1 col 1)', 'a (قطار 1 کالم 1)', 2), f('b', 'b (row 1 col 2)', 'b (قطار 1 کالم 2)', 1), f('c', 'c (row 2 col 1)', 'c (قطار 2 کالم 1)', 1), f('d', 'd (row 2 col 2)', 'd (قطار 2 کالم 2)', 2)],
    compute: ({ a, b, c, d }) => {
      const trace = a + d;
      const det = a * d - b * c;
      const disc = trace * trace - 4 * det;
      if (disc >= 0) {
        const s = Math.sqrt(disc);
        return { formattedResult: `λ₁ = ${fmt((trace + s) / 2)}, λ₂ = ${fmt((trace - s) / 2)}`, detailText: `Trace = ${fmt(trace)}, determinant = ${fmt(det)}; eigenvalues are real.` };
      }
      const re = trace / 2;
      const im = Math.sqrt(-disc) / 2;
      return { formattedResult: `λ = ${fmt(re)} ± ${fmt(im)}i`, detailText: `Trace = ${fmt(trace)}, determinant = ${fmt(det)}; eigenvalues are a complex pair.` };
    },
  },
  {
    slug: 'vector-addition-calculator',
    titleEn: 'Vector Addition Calculator',
    titleUr: 'ویکٹر جمع کیلکولیٹر (Vector Addition)',
    summaryEn: 'Add two 3D vectors component by component, with magnitude of the result.',
    summaryUr: 'دو 3D ویکٹر جمع کریں اور نتیجے کی مقدار بھی دیکھیں۔',
    formulaText: 'A + B = (a₁+b₁, a₂+b₂, a₃+b₃)',
    keywords: ['vector addition', 'add vectors', 'vector jama'],
    fields: [f('a1', 'A x', 'A x', 1), f('a2', 'A y', 'A y', 2), f('a3', 'A z', 'A z', 3), f('b1', 'B x', 'B x', 4), f('b2', 'B y', 'B y', 5), f('b3', 'B z', 'B z', 6)],
    compute: (v) => {
      const r = [v.a1 + v.b1, v.a2 + v.b2, v.a3 + v.b3];
      return { formattedResult: `(${r.map(fmt).join(', ')})`, detailText: `Magnitude = √(${r.map((x) => `${fmt(x)}²`).join(' + ')}) = ${fmt(Math.hypot(...r))}` };
    },
  },
  {
    slug: 'vector-dot-product-calculator',
    titleEn: 'Vector Dot Product Calculator',
    titleUr: 'ویکٹر ڈاٹ پروڈکٹ کیلکولیٹر (Dot Product)',
    summaryEn: 'Calculate the dot product of two 3D vectors and the angle between them.',
    summaryUr: 'دو 3D ویکٹر کا ڈاٹ پروڈکٹ اور ان کے درمیان زاویہ معلوم کریں۔',
    formulaText: 'A·B = a₁b₁ + a₂b₂ + a₃b₃ = |A||B|cos θ',
    keywords: ['dot product calculator', 'vector dot product', 'scalar product'],
    fields: [f('a1', 'A x', 'A x', 1), f('a2', 'A y', 'A y', 2), f('a3', 'A z', 'A z', 3), f('b1', 'B x', 'B x', 4), f('b2', 'B y', 'B y', -5), f('b3', 'B z', 'B z', 6)],
    compute: (v) => {
      const dot = v.a1 * v.b1 + v.a2 * v.b2 + v.a3 * v.b3;
      const ma = Math.hypot(v.a1, v.a2, v.a3);
      const mb = Math.hypot(v.b1, v.b2, v.b3);
      const angle = ma && mb ? (Math.acos(Math.min(1, Math.max(-1, dot / (ma * mb)))) * 180) / Math.PI : NaN;
      return { formattedResult: fmt(dot), detailText: Number.isFinite(angle) ? `|A| = ${fmt(ma)}, |B| = ${fmt(mb)}, angle between them ≈ ${fmt(angle)}°` : 'One vector is zero, so the angle is undefined.' };
    },
  },
  {
    slug: 'vector-cross-product-calculator',
    titleEn: 'Vector Cross Product Calculator',
    titleUr: 'ویکٹر کراس پروڈکٹ کیلکولیٹر (Cross Product)',
    summaryEn: 'Calculate the cross product A × B of two 3D vectors.',
    summaryUr: 'دو 3D ویکٹر کا کراس پروڈکٹ A × B معلوم کریں۔',
    formulaText: 'A × B = (a₂b₃−a₃b₂, a₃b₁−a₁b₃, a₁b₂−a₂b₁)',
    keywords: ['cross product calculator', 'vector cross product'],
    fields: [f('a1', 'A x', 'A x', 1), f('a2', 'A y', 'A y', 0), f('a3', 'A z', 'A z', 0), f('b1', 'B x', 'B x', 0), f('b2', 'B y', 'B y', 1), f('b3', 'B z', 'B z', 0)],
    compute: (v) => {
      const r = [v.a2 * v.b3 - v.a3 * v.b2, v.a3 * v.b1 - v.a1 * v.b3, v.a1 * v.b2 - v.a2 * v.b1];
      return { formattedResult: `(${r.map(fmt).join(', ')})`, detailText: `Magnitude = ${fmt(Math.hypot(...r))} (area of the parallelogram formed by A and B).` };
    },
  },
  {
    slug: 'pi-calculator',
    titleEn: 'Pi Calculator',
    titleUr: 'پائی کیلکولیٹر (Pi Calculator)',
    summaryEn: 'Use π (pi) to find a circle circumference and area from its radius.',
    summaryUr: 'رداس سے دائرے کا محیط اور رقبہ π سے معلوم کریں۔',
    formulaText: 'Circumference = 2πr, Area = πr², π ≈ 3.141592653589793',
    keywords: ['pi calculator', 'pi value', 'circle circumference area', 'pai calculator'],
    fields: [f('radius', 'Radius (r)', 'رداس (r)', 7)],
    compute: ({ radius }) => {
      if (radius < 0) throw new Error('Radius cannot be negative.');
      return { formattedResult: `Circumference = ${fmt(2 * Math.PI * radius)}, Area = ${fmt(Math.PI * radius * radius)}`, detailText: `π = ${fmt(Math.PI)}; diameter = ${fmt(2 * radius)}.` };
    },
  },
  {
    slug: 'euler-number-calculator',
    titleEn: 'Euler Number Calculator',
    titleUr: 'یولر نمبر کیلکولیٹر (Euler Number)',
    summaryEn: "Calculate e raised to a power, using Euler's number e ≈ 2.718281828459045.",
    summaryUr: 'یولر نمبر e کی طاقت معلوم کریں۔',
    formulaText: 'Result = e^x, e ≈ 2.718281828459045',
    keywords: ['euler number calculator', 'e to the power', 'e^x calculator'],
    fields: [f('x', 'Power (x)', 'طاقت (x)', 1)],
    compute: ({ x }) => {
      const r = Math.exp(x);
      if (!Number.isFinite(r)) throw new Error('Result is too large to display.');
      return { formattedResult: fmt(r), detailText: `e^${fmt(x)} = ${fmt(r)} (e = ${fmt(Math.E)}).` };
    },
  },
  {
    slug: 'golden-ratio-math-calculator',
    titleEn: 'Golden Ratio Math Calculator',
    titleUr: 'سنہری تناسب کیلکولیٹر (Golden Ratio)',
    summaryEn: 'Split a length into golden-ratio parts (φ ≈ 1.618033988749895).',
    summaryUr: 'لمبائی کو سنہری تناسب (φ) کے حصوں میں تقسیم کریں۔',
    formulaText: 'Longer = Total ÷ φ, Shorter = Total − Longer, φ = (1+√5)/2',
    keywords: ['golden ratio calculator', 'phi calculator', 'sunehra tanasub'],
    fields: [f('total', 'Total length', 'کل لمبائی', 100)],
    compute: ({ total }) => {
      if (total < 0) throw new Error('Total length cannot be negative.');
      const phi = (1 + Math.sqrt(5)) / 2;
      const longer = total / phi;
      return { formattedResult: `Longer = ${fmt(longer)}, Shorter = ${fmt(total - longer)}`, detailText: `φ = ${fmt(phi)}; longer ÷ shorter = ${fmt(total - longer === 0 ? phi : longer / (total - longer))}.` };
    },
  },
  {
    slug: 'random-number-generator-calculator',
    titleEn: 'Random Number Generator Calculator',
    titleUr: 'بے ترتیب نمبر کیلکولیٹر (Random Number)',
    summaryEn: 'Generate secure random whole numbers in a range using your browser crypto RNG.',
    summaryUr: 'براؤزر کے محفوظ رینڈم سسٹم سے بے ترتیب پورے نمبر بنائیں۔',
    formulaText: 'Uniform integers in [Min, Max] from crypto.getRandomValues (rejection sampling, no modulo bias)',
    keywords: ['random number generator', 'random number', 'be tartib number', 'rng'],
    fields: [f('min', 'Minimum (whole number)', 'کم از کم (پورا عدد)', 1), f('max', 'Maximum (whole number)', 'زیادہ سے زیادہ (پورا عدد)', 100), f('count', 'How many numbers (1–100)', 'کتنے نمبر (1–100)', 5)],
    compute: ({ min, max, count }) => {
      requireInteger(min, 'Minimum'); requireInteger(max, 'Maximum'); requireInteger(count, 'Count');
      if (max < min) throw new Error('Maximum must be at least the minimum.');
      if (count < 1 || count > 100) throw new Error('Count must be between 1 and 100.');
      const range = max - min + 1;
      if (range > 4294967296) throw new Error('Range is too large.');
      const limit = Math.floor(4294967296 / range) * range;
      const out: number[] = [];
      const buf = new Uint32Array(1);
      while (out.length < count) {
        crypto.getRandomValues(buf);
        if (buf[0] < limit) out.push(min + (buf[0] % range));
      }
      return { formattedResult: out.join(', '), detailText: `${count} secure random whole number(s) between ${min} and ${max} (inclusive). Press/change a value to generate again.` };
    },
  },
];

export const specsBatch3Mixed: MixedCalculatorSpec[] = [
  {
    slug: 'scientific-calculator',
    titleEn: 'Scientific Calculator',
    titleUr: 'سائنسی کیلکولیٹر (Scientific Calculator)',
    summaryEn: 'Evaluate expressions with + − × ÷ ^, brackets, sqrt, sin, cos, tan (degrees), log, ln, pi and e.',
    summaryUr: 'سائنسی اظہار حل کریں: + − × ÷ ^، بریکٹ، sqrt، sin، cos، tan (ڈگری)، log، ln، pi، e۔',
    formulaText: 'Supports + − * / ^ ( ), sqrt(), sin(), cos(), tan() in degrees, log() base 10, ln(), abs(), pi, e',
    keywords: ['scientific calculator', 'science calculator', 'sainsi calculator', 'expression calculator'],
    fields: [tf('expression', 'Expression (trig in degrees)', 'اظہار (trig ڈگری میں)', '2+3*sqrt(16)+sin(30)')],
    compute: (v) => {
      const r = evalExpression(str(v.expression));
      return { formattedResult: fmt(r), detailText: `${str(v.expression)} = ${fmt(r)}` };
    },
  },
  {
    slug: 'fraction-calculator',
    titleEn: 'Fraction Calculator',
    titleUr: 'کسر کیلکولیٹر (Fraction Calculator)',
    summaryEn: 'Add, subtract, multiply or divide two fractions and simplify the answer.',
    summaryUr: 'دو کسروں کو جمع، تفریق، ضرب یا تقسیم کر کے سادہ کریں۔',
    formulaText: 'Exact fraction arithmetic, answer reduced to lowest terms',
    keywords: ['fraction calculator', 'fractions add subtract multiply divide', 'add fractions', 'subtract fractions', 'multiply fractions', 'divide fractions', 'simplify fraction', 'kasar calculator'],
    fields: [nf('n1', 'First numerator', 'پہلا شمار کنندہ', 1), nf('d1', 'First denominator', 'پہلا مخرج', 2), tf('op', 'Operation (+, -, *, /)', 'عمل (+, -, *, /)', '+'), nf('n2', 'Second numerator', 'دوسرا شمار کنندہ', 1), nf('d2', 'Second denominator', 'دوسرا مخرج', 3)],
    compute: (v) => {
      const [n1, d1, n2, d2] = [num(v.n1), num(v.d1), num(v.n2), num(v.d2)];
      [n1, d1, n2, d2].forEach((x) => requireInteger(x, 'Fraction parts'));
      if (d1 === 0 || d2 === 0) throw new Error('Denominator cannot be zero.');
      const op = str(v.op);
      let n: bigint; let d: bigint;
      const [a, b, c, e] = [BigInt(n1), BigInt(d1), BigInt(n2), BigInt(d2)];
      if (op === '+') { n = a * e + c * b; d = b * e; }
      else if (op === '-') { n = a * e - c * b; d = b * e; }
      else if (op === '*' || op === 'x' || op === '×') { n = a * c; d = b * e; }
      else if (op === '/' || op === '÷') {
        if (c === 0n) throw new Error('Cannot divide by a zero fraction.');
        n = a * e; d = b * c;
      } else throw new Error('Operation must be one of + - * /');
      const [rn, rd] = simplifyFraction(n, d);
      return { formattedResult: fracText(rn, rd), detailText: `${n1}/${d1} ${op} ${n2}/${d2} = ${fracText(rn, rd)} = ${fmt(Number(rn) / Number(rd))}` };
    },
  },
  {
    slug: 'decimal-calculator',
    titleEn: 'Decimal Calculator',
    titleUr: 'اعشاریہ کیلکولیٹر (Decimal Calculator)',
    summaryEn: 'Add, subtract, multiply or divide decimals exactly (no 0.1 + 0.2 float error).',
    summaryUr: 'اعشاری اعداد کا درست حساب کریں، فلوٹ غلطی کے بغیر۔',
    formulaText: 'Exact decimal arithmetic with scaled integers',
    keywords: ['decimal calculator', 'decimal add subtract', 'asharia calculator'],
    fields: [tf('a', 'First decimal', 'پہلا اعشاری عدد', '0.1'), tf('op', 'Operation (+, -, *, /)', 'عمل (+, -, *, /)', '+'), tf('b', 'Second decimal', 'دوسرا اعشاری عدد', '0.2')],
    compute: (v) => {
      const A = parseDecimal(str(v.a));
      const B = parseDecimal(str(v.b));
      const op = str(v.op);
      let result: string;
      if (op === '+' || op === '-') {
        const scale = Math.max(A.scale, B.scale);
        const av = A.scaled * 10n ** BigInt(scale - A.scale);
        const bv = B.scaled * 10n ** BigInt(scale - B.scale);
        result = decimalText(op === '+' ? av + bv : av - bv, scale);
      } else if (op === '*' || op === 'x' || op === '×') {
        result = decimalText(A.scaled * B.scaled, A.scale + B.scale);
      } else if (op === '/' || op === '÷') {
        if (B.scaled === 0n) throw new Error('Division by zero is undefined.');
        const [rn, rd] = simplifyFraction(A.scaled * 10n ** BigInt(B.scale), B.scaled * 10n ** BigInt(A.scale));
        result = rd === 1n ? `${rn}` : `${fracText(rn, rd)} = ${fmt(Number(rn) / Number(rd))}`;
      } else throw new Error('Operation must be one of + - * /');
      return { formattedResult: result, detailText: `${str(v.a)} ${op} ${str(v.b)} = ${result} (exact decimal arithmetic)` };
    },
  },
  {
    slug: 'words-to-number-calculator',
    titleEn: 'Words to Number Calculator',
    titleUr: 'الفاظ سے نمبر کیلکولیٹر (Words to Number)',
    summaryEn: 'Convert English number words (up to trillions) into digits.',
    summaryUr: 'انگریزی عددی الفاظ کو ہندسوں میں بدلیں۔',
    formulaText: 'English number words → digits (hundred, thousand, million, billion, trillion)',
    keywords: ['words to number', 'number words converter', 'alfaz se number'],
    fields: [tf('words', 'Number in words', 'الفاظ میں نمبر', 'two thousand twenty six')],
    compute: (v) => {
      const r = wordsToNumber(str(v.words));
      return { formattedResult: fmt(r), detailText: `"${str(v.words)}" = ${fmt(r)}` };
    },
  },
  {
    slug: 'boolean-logic-calculator',
    titleEn: 'Boolean Logic Calculator',
    titleUr: 'بولین منطق کیلکولیٹر (Boolean Logic)',
    summaryEn: 'Evaluate AND, OR, XOR, NAND, NOR, XNOR or NOT for true/false inputs (1/0).',
    summaryUr: 'درست/غلط (1/0) پر AND, OR, XOR, NAND, NOR, XNOR یا NOT معلوم کریں۔',
    formulaText: 'Truth-table logic: AND, OR, XOR, NAND, NOR, XNOR, NOT (1 = true, 0 = false)',
    keywords: ['boolean logic calculator', 'logic gates', 'and or xor calculator'],
    fields: [nf('a', 'A (1 = true, 0 = false)', 'A (1 = درست، 0 = غلط)', 1), tf('op', 'Operation (AND/OR/XOR/NAND/NOR/XNOR/NOT)', 'عمل', 'AND'), nf('b', 'B (1 = true, 0 = false)', 'B (1 = درست، 0 = غلط)', 0)],
    compute: (v) => {
      const a = num(v.a); const b = num(v.b);
      if (![0, 1].includes(a) || ![0, 1].includes(b)) throw new Error('A and B must be 1 (true) or 0 (false).');
      const op = str(v.op).toUpperCase();
      const ops: Record<string, boolean> = {
        AND: !!a && !!b, OR: !!a || !!b, XOR: !!a !== !!b,
        NAND: !(!!a && !!b), NOR: !(!!a || !!b), XNOR: !!a === !!b, NOT: !a,
      };
      if (!(op in ops)) throw new Error('Operation must be AND, OR, XOR, NAND, NOR, XNOR or NOT.');
      const r = ops[op];
      return { formattedResult: r ? 'True (1)' : 'False (0)', detailText: op === 'NOT' ? `NOT ${a} = ${r ? 1 : 0}` : `${a} ${op} ${b} = ${r ? 1 : 0}` };
    },
  },
  {
    slug: 'set-theory-calculator',
    titleEn: 'Set Theory Calculator',
    titleUr: 'سیٹ تھیوری کیلکولیٹر (Set Theory)',
    summaryEn: 'Find union, intersection and differences of two comma-separated sets.',
    summaryUr: 'دو سیٹوں کا یونین، انٹرسیکشن اور فرق معلوم کریں۔',
    formulaText: 'A ∪ B, A ∩ B, A − B, B − A, symmetric difference',
    keywords: ['set theory calculator', 'union intersection calculator', 'set calculator'],
    fields: [tf('a', 'Set A (comma separated)', 'سیٹ A (کوما سے الگ)', '1, 2, 3'), tf('b', 'Set B (comma separated)', 'سیٹ B (کوما سے الگ)', '3, 4, 5')],
    compute: (v) => {
      const A = parseSet(str(v.a));
      const B = parseSet(str(v.b));
      if (!A.length && !B.length) throw new Error('Enter at least one element in a set.');
      const union = [...new Set([...A, ...B])];
      const inter = A.filter((x) => B.includes(x));
      const aOnly = A.filter((x) => !B.includes(x));
      const bOnly = B.filter((x) => !A.includes(x));
      return {
        formattedResult: `A ∪ B = ${setText(union)}`,
        detailText: `A ∩ B = ${setText(inter)}; A − B = ${setText(aOnly)}; B − A = ${setText(bOnly)}; symmetric difference = ${setText([...aOnly, ...bOnly])}. |A| = ${A.length}, |B| = ${B.length}.`,
      };
    },
  },
  {
    slug: 'graph-theory-calculator',
    titleEn: 'Graph Theory Calculator',
    titleUr: 'گراف تھیوری کیلکولیٹر (Graph Theory)',
    summaryEn: 'Analyse an undirected graph: vertices, edges, degrees and connected components.',
    summaryUr: 'غیر سمتی گراف کا تجزیہ کریں: ورٹیکس، کنارے، ڈگری اور جڑے حصے۔',
    formulaText: 'Undirected graph from edge list like A-B, B-C, C-A; degree = edges touching a vertex',
    keywords: ['graph theory calculator', 'graph degrees', 'connected components'],
    fields: [tf('edges', 'Edges (like A-B, B-C, C-A)', 'کنارے (جیسے A-B, B-C)', 'A-B, B-C, C-A, C-D')],
    compute: (v) => {
      const parts = str(v.edges).split(',').map((s) => s.trim()).filter(Boolean);
      if (!parts.length) throw new Error('Enter edges like A-B, B-C, C-A.');
      const adj = new Map<string, Set<string>>();
      const seenEdges = new Set<string>();
      for (const part of parts) {
        const m = /^([A-Za-z0-9]+)\s*-\s*([A-Za-z0-9]+)$/.exec(part);
        if (!m) throw new Error(`Edge "${part}" should look like A-B.`);
        const [, x, y] = m;
        if (x === y) throw new Error('Self-loops are not supported in this simple graph tool.');
        const key = [x, y].sort().join('-');
        if (seenEdges.has(key)) continue;
        seenEdges.add(key);
        if (!adj.has(x)) adj.set(x, new Set());
        if (!adj.has(y)) adj.set(y, new Set());
        adj.get(x)!.add(y);
        adj.get(y)!.add(x);
      }
      const visited = new Set<string>();
      let components = 0;
      for (const start of adj.keys()) {
        if (visited.has(start)) continue;
        components++;
        const stack = [start];
        while (stack.length) {
          const cur = stack.pop()!;
          if (visited.has(cur)) continue;
          visited.add(cur);
          stack.push(...(adj.get(cur) ?? []));
        }
      }
      const degrees = [...adj.entries()].map(([name, ns]) => `${name}: ${ns.size}`).join(', ');
      return {
        formattedResult: `${adj.size} vertices, ${seenEdges.size} edges, ${components} connected component(s)`,
        detailText: `Degrees — ${degrees}. Sum of degrees = ${2 * seenEdges.size} (= 2 × edges).`,
      };
    },
  },
  {
    slug: 'poker-odds-calculator',
    titleEn: 'Poker Odds Calculator',
    titleUr: 'پوکر امکان کیلکولیٹر (Poker Odds)',
    summaryEn: 'Exact probability of a 5-card poker hand category from a standard 52-card deck.',
    summaryUr: '52 پتوں سے 5 پتوں کے پوکر ہاتھ کا درست امکان معلوم کریں۔',
    formulaText: 'Exact counts out of C(52,5) = 2,598,960 five-card hands',
    keywords: ['poker odds calculator', 'poker probability', 'poker hand odds'],
    fields: [tf('hand', 'Hand (pair, two pair, three of a kind, straight, flush, full house, four of a kind, straight flush, royal flush, high card)', 'ہاتھ کی قسم', 'pair')],
    compute: (v) => {
      const total = 2598960;
      const counts: Record<string, number> = {
        'royal flush': 4, 'straight flush': 36, 'four of a kind': 624, 'full house': 3744,
        flush: 5108, straight: 10200, 'three of a kind': 54912, 'two pair': 123552,
        pair: 1098240, 'high card': 1302540,
      };
      const hand = str(v.hand).toLowerCase().replace(/\s+/g, ' ');
      if (!(hand in counts)) throw new Error('Choose: pair, two pair, three of a kind, straight, flush, full house, four of a kind, straight flush, royal flush or high card.');
      const count = counts[hand];
      const p = count / total;
      return { formattedResult: `${fmt(p * 100)}% (1 in ${fmt(total / count)})`, detailText: `${count.toLocaleString('en-US')} of ${total.toLocaleString('en-US')} five-card hands are ${hand} (straight flush excludes royal flush; flush/straight exclude straight flush).` };
    },
  },
  {
    slug: 'blackjack-odds-calculator',
    titleEn: 'Blackjack Odds Calculator',
    titleUr: 'بلیک جیک امکان کیلکولیٹر (Blackjack Odds)',
    summaryEn: 'Probability that one more card busts your blackjack hand (infinite-deck model).',
    summaryUr: 'ایک اور پتہ لینے سے بلیک جیک ہاتھ خراب ہونے کا امکان معلوم کریں۔',
    formulaText: 'Infinite-deck model: ranks A–9 each 1/13, ten-value cards 4/13; ace counts as 1 when hitting',
    keywords: ['blackjack odds calculator', 'blackjack bust probability', 'blackjack calculator'],
    fields: [nf('total', 'Your hand total (hard total, 4–21)', 'آپ کے ہاتھ کا مجموعہ (4–21)', 16)],
    compute: (v) => {
      const total = num(v.total);
      requireInteger(total, 'Hand total');
      if (total < 4 || total > 21) throw new Error('Hand total must be a whole number between 4 and 21.');
      let bustWeight = 0;
      for (let rank = 1; rank <= 9; rank++) if (total + rank > 21) bustWeight += 1;
      if (total + 10 > 21) bustWeight += 4;
      const p = bustWeight / 13;
      return { formattedResult: `${fmt(p * 100)}% bust`, detailText: `Hard ${total}: ${bustWeight}/13 of next-card ranks bust you in the infinite-deck model (ace = 1). Safe probability = ${fmt((1 - p) * 100)}%.` };
    },
  },
];
