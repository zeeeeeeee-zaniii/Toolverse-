import { developerMega } from '../mega-depth/specs.ts';
import { developerMega2 } from '../mega-depth/specs2.ts';
import { developerMega3 } from '../mega-depth/specs3.ts';
import { developerMega4 } from '../mega-depth/specs4.ts';
import { developerDepth5 } from '../calculator-depth/specs5.ts';
import { dump as dumpYaml, load as parseYaml } from 'js-yaml';
import { parse as parseToml, stringify as stringifyToml } from 'smol-toml';
import {
  createTextTool,
  requireText,
  textField,
  DEVELOPER_UTILITIES_CATEGORY,
  type TextToolSpec,
} from '../text-utilities/template.ts';
import { specsBatch2 } from './batch2.ts';
import { specsBatch3 } from './batch3.ts';

// Step 63 mega expansion — 29 Developer Utilities from the verified CSV
// (TV-T-8471–8478, 8492, 8497–8499, 8505–8511, 8513–8515, 8523–8524,
// 8552, 8554–8557). All real browser-side tools, 0 bytes uploaded.

// DEC-140 (F-47): real line/column diagnostics for JSON errors.
export function jsonErrorDetail(value: string, err: unknown): string {
  const message = err instanceof Error ? err.message : 'parse error';
  const posMatch = /position (\d+)/i.exec(message);
  const lineColMatch = /line (\d+) column (\d+)/i.exec(message);
  let line = 1;
  let column = 1;
  if (posMatch) {
    const pos = Math.min(Number(posMatch[1]), value.length);
    const before = value.slice(0, pos);
    line = before.split('\n').length;
    column = pos - before.lastIndexOf('\n');
  } else if (lineColMatch) {
    line = Number(lineColMatch[1]);
    column = Number(lineColMatch[2]);
  } else {
    return message;
  }
  const lineText = value.split('\n')[line - 1] ?? '';
  return `${message} — line ${line}, column ${column}:\n${lineText}\n${' '.repeat(Math.max(0, column - 1))}^`;
}

function parseJson(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch (err) {
    throw new Error(`Invalid JSON: ${jsonErrorDetail(value, err)}`);
  }
}

function parseCsvRows(source: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  const text = source.replace(/\r\n?/g, '\n');
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cell += '"'; i += 1; } else inQuotes = false;
      } else cell += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell); cell = '';
    } else if (ch === '\n') {
      row.push(cell); cell = '';
      rows.push(row); row = [];
    } else cell += ch;
  }
  row.push(cell);
  rows.push(row);
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

function csvCell(value: string): string {
  return /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

function markdownTable(rows: string[][]): string {
  if (rows.length === 0) throw new Error('No rows found — enter at least a header row.');
  const width = Math.max(...rows.map((r) => r.length));
  const pad = (r: string[]) => Array.from({ length: width }, (_, i) => (r[i] ?? '').replace(/\|/g, '\\|').trim());
  const header = pad(rows[0]);
  const lines = [
    `| ${header.join(' | ')} |`,
    `| ${header.map(() => '---').join(' | ')} |`,
    ...rows.slice(1).map((r) => `| ${pad(r).join(' | ')} |`),
  ];
  return lines.join('\n');
}

async function shaHex(algorithm: string, text: string): Promise<string> {
  const digest = await globalThis.crypto.subtle.digest(algorithm, new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function cryptoRandomString(alphabet: string, length: number): string {
  const limit = Math.floor(256 / alphabet.length) * alphabet.length;
  let out = '';
  while (out.length < length) {
    const buf = new Uint8Array(length * 2);
    globalThis.crypto.getRandomValues(buf);
    for (const byte of buf) {
      if (byte < limit && out.length < length) out += alphabet[byte % alphabet.length];
    }
  }
  return out;
}

const HTTP_CODES: Record<string, string> = {
  '100': 'Continue', '101': 'Switching Protocols', '200': 'OK', '201': 'Created',
  '202': 'Accepted', '204': 'No Content', '301': 'Moved Permanently',
  '302': 'Found', '304': 'Not Modified', '307': 'Temporary Redirect',
  '308': 'Permanent Redirect', '400': 'Bad Request', '401': 'Unauthorized',
  '403': 'Forbidden', '404': 'Not Found', '405': 'Method Not Allowed',
  '408': 'Request Timeout', '409': 'Conflict', '410': 'Gone',
  '413': 'Payload Too Large', '422': 'Unprocessable Content',
  '429': 'Too Many Requests', '500': 'Internal Server Error',
  '501': 'Not Implemented', '502': 'Bad Gateway', '503': 'Service Unavailable',
  '504': 'Gateway Timeout',
};

const MIME_TYPES: Record<string, string> = {
  html: 'text/html', css: 'text/css', js: 'text/javascript', json: 'application/json',
  xml: 'application/xml', txt: 'text/plain', csv: 'text/csv', md: 'text/markdown',
  png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
  webp: 'image/webp', svg: 'image/svg+xml', ico: 'image/x-icon',
  pdf: 'application/pdf', zip: 'application/zip', mp3: 'audio/mpeg',
  mp4: 'video/mp4', wav: 'audio/wav', webm: 'video/webm', doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  xls: 'application/vnd.ms-excel',
  xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  wasm: 'application/wasm', avif: 'image/avif', ttf: 'font/ttf', woff2: 'font/woff2',
};

const CRON_FIELDS: Array<{ name: string; min: number; max: number; names?: string[] }> = [
  { name: 'minute', min: 0, max: 59 },
  { name: 'hour', min: 0, max: 23 },
  { name: 'day of month', min: 1, max: 31 },
  { name: 'month', min: 1, max: 12, names: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] },
  { name: 'day of week', min: 0, max: 7, names: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] },
];

function explainCronPart(part: string, field: (typeof CRON_FIELDS)[number]): string {
  const label = (v: number) => field.names?.[field.name === 'month' ? v - 1 : v] ?? String(v);
  if (part === '*') return `every ${field.name}`;
  if (part.startsWith('*/')) return `every ${part.slice(2)} ${field.name}s`;
  return part.split(',').map((piece) => {
    if (piece.includes('-')) {
      const [a, b] = piece.split('-').map(Number);
      return `${label(a)} to ${label(b)}`;
    }
    const value = Number(piece);
    if (!Number.isInteger(value) || value < field.min || value > field.max) {
      throw new Error(`"${piece}" is out of range for ${field.name} (${field.min}–${field.max}).`);
    }
    return `at ${field.name} ${label(value)}`;
  }).join(', ');
}

const specs: TextToolSpec[] = [
  {
    slug: 'json-minifier',
    titleEn: 'JSON Minifier',
    titleUr: 'جے سن منیفائر (JSON Minifier)',
    summaryEn: 'Remove all whitespace from JSON to make it as small as possible.',
    summaryUr: 'جے سن سے تمام خالی جگہ ختم کر کے اسے چھوٹا کریں۔',
    methodText: 'Parsed then re-serialised with no spaces — invalid JSON is reported',
    keywords: ['json minifier', 'minify json', 'compress json', 'json chhota karo'],
    fields: [textField('{\n  "name": "ToolKoraHub",\n  "free": true\n}', 'JSON', 'جے سن')],
    compute: ({ text }) => {
      const value = requireText(text, 'JSON');
      const result = JSON.stringify(parseJson(value));
      return { formattedResult: result, detailText: `${value.length} → ${result.length} characters` };
    },
  },
  {
    slug: 'json-beautifier',
    titleEn: 'JSON Beautifier',
    titleUr: 'جے سن بیوٹیفائر (JSON Beautifier)',
    summaryEn: 'Pretty-print JSON with clean 2-space indentation.',
    summaryUr: 'جے سن کو صاف ترتیب کے ساتھ خوبصورت بنائیں۔',
    methodText: 'Parsed then printed with 2-space indent — invalid JSON is reported',
    keywords: ['json beautifier', 'pretty print json', 'format json', 'json format karo'],
    fields: [textField('{"name":"ToolKoraHub","tools":["pdf","image","text"],"free":true}', 'JSON', 'جے سن')],
    compute: ({ text }) => {
      const value = requireText(text, 'JSON');
      const result = JSON.stringify(parseJson(value), null, 2);
      return { formattedResult: result, detailText: `${result.split('\n').length} lines after formatting` };
    },
  },
  {
    slug: 'json-validator',
    titleEn: 'JSON Validator',
    titleUr: 'جے سن جانچنے والا (JSON Validator)',
    summaryEn: 'Check whether JSON is valid and see exactly where it breaks.',
    summaryUr: 'جانچیں کہ جے سن درست ہے یا کہاں ٹوٹا ہے۔',
    methodText: 'Full parse with the browser JSON parser; error position reported',
    keywords: ['json validator', 'validate json', 'json check karo', 'json lint'],
    fields: [textField('{"name": "ToolKoraHub", "free": true}', 'JSON', 'جے سن')],
    compute: ({ text }) => {
      const value = requireText(text, 'JSON');
      try {
        const parsed = JSON.parse(value) as unknown;
        const kind = Array.isArray(parsed) ? `array with ${parsed.length} item(s)`
          : parsed === null ? 'null' : typeof parsed;
        return { formattedResult: '✓ Valid JSON', detailText: `Top-level value is ${kind}` };
      } catch (err) {
        return {
          formattedResult: '✗ Invalid JSON',
          detailText: jsonErrorDetail(value, err),
        };
      }
    },
  },
  {
    slug: 'xml-validator',
    titleEn: 'XML Validator',
    titleUr: 'ایکس ایم ایل جانچنے والا (XML Validator)',
    summaryEn: 'Check XML is well-formed: every tag opened, closed and nested right.',
    summaryUr: 'جانچیں کہ ایکس ایم ایل کے تمام ٹیگ درست بند اور ترتیب میں ہیں۔',
    methodText: 'Tag stack check — mismatched or unclosed tags are named',
    keywords: ['xml validator', 'validate xml', 'xml check karo'],
    fields: [textField('<note><to>Zainab</to><body>Hello</body></note>', 'XML', 'ایکس ایم ایل')],
    compute: ({ text }) => {
      const value = requireText(text, 'XML');
      const tokens = value.match(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<![^>]*>|<\/?[^>]+>/g) ?? [];
      const stack: string[] = [];
      let tags = 0;
      for (const token of tokens) {
        if (/^<[!?]/.test(token)) continue;
        const name = token.match(/^<\/?\s*([a-zA-Z_][\w:.-]*)/)?.[1];
        if (!name) return { formattedResult: '✗ Invalid XML', detailText: `Malformed tag: ${token}` };
        tags += 1;
        if (/^<\//.test(token)) {
          const open = stack.pop();
          if (open !== name) {
            return {
              formattedResult: '✗ Invalid XML',
              detailText: open ? `</${name}> closes <${open}> — tags are crossed` : `</${name}> has no opening tag`,
            };
          }
        } else if (!/\/>$/.test(token)) {
          stack.push(name);
        }
      }
      if (tags === 0) return { formattedResult: '✗ Invalid XML', detailText: 'No tags found' };
      if (stack.length > 0) {
        return { formattedResult: '✗ Invalid XML', detailText: `Unclosed tag(s): ${stack.map((t) => `<${t}>`).join(' ')}` };
      }
      return { formattedResult: '✓ Well-formed XML', detailText: `${tags} tag(s), all matched and nested correctly` };
    },
  },
  {
    slug: 'yaml-formatter',
    titleEn: 'YAML Formatter',
    titleUr: 'یامل فارمیٹر (YAML Formatter)',
    summaryEn: 'Parse and re-print YAML with consistent indentation.',
    summaryUr: 'یامل کو یکساں ترتیب کے ساتھ دوبارہ لکھیں۔',
    methodText: 'Parsed with js-yaml and dumped back — invalid YAML is reported',
    keywords: ['yaml formatter', 'format yaml', 'yaml beautifier'],
    fields: [textField('name: ToolKoraHub\ntools:\n    - pdf\n    - image\nfree: true', 'YAML', 'یامل')],
    compute: ({ text }) => {
      const value = requireText(text, 'YAML');
      let parsed: unknown;
      try {
        parsed = parseYaml(value);
      } catch (err) {
        throw new Error(`Invalid YAML: ${err instanceof Error ? err.message.split('\n')[0] : 'parse error'}`);
      }
      if (parsed === undefined || parsed === null) throw new Error('That YAML is empty.');
      return { formattedResult: dumpYaml(parsed).trimEnd(), detailText: 'Valid YAML, re-printed consistently. Note: comments and anchors are not preserved when re-printing.' };
    },
  },
  {
    slug: 'toml-formatter',
    titleEn: 'TOML Formatter',
    titleUr: 'ٹومل فارمیٹر (TOML Formatter)',
    summaryEn: 'Parse and re-print TOML configuration cleanly.',
    summaryUr: 'ٹومل کنفیگریشن کو صاف ترتیب سے دوبارہ لکھیں۔',
    methodText: 'Parsed with smol-toml and serialised back — invalid TOML is reported',
    keywords: ['toml formatter', 'format toml'],
    fields: [textField('title = "ToolKoraHub"\n[owner]\nname = "Zainab Fatima"\nfree = true', 'TOML', 'ٹومل')],
    compute: ({ text }) => {
      const value = requireText(text, 'TOML');
      let parsed: Record<string, unknown>;
      try {
        parsed = parseToml(value);
      } catch (err) {
        throw new Error(`Invalid TOML: ${err instanceof Error ? err.message.split('\n')[0] : 'parse error'}`);
      }
      return { formattedResult: stringifyToml(parsed).trimEnd(), detailText: 'Valid TOML, re-printed consistently' };
    },
  },
  {
    slug: 'csv-formatter',
    titleEn: 'CSV Formatter',
    titleUr: 'سی ایس وی فارمیٹر (CSV Formatter)',
    summaryEn: 'Clean CSV rows and align them into a readable table.',
    summaryUr: 'سی ایس وی قطاروں کو صاف کر کے پڑھنے کے قابل جدول بنائیں۔',
    methodText: 'Quoted cells parsed properly; columns padded to equal width',
    keywords: ['csv formatter', 'format csv', 'csv table viewer'],
    fields: [textField('name,city,tools\nZainab,Mandi Bahauddin,3343\nAli,Lahore,120', 'CSV', 'سی ایس وی')],
    compute: ({ text }) => {
      const rows = parseCsvRows(requireText(text, 'CSV'));
      if (rows.length === 0) throw new Error('No CSV rows found.');
      const width = Math.max(...rows.map((r) => r.length));
      const colWidth = Array.from({ length: width }, (_, i) =>
        Math.max(...rows.map((r) => (r[i] ?? '').trim().length)));
      const result = rows.map((r) =>
        Array.from({ length: width }, (_, i) => (r[i] ?? '').trim().padEnd(colWidth[i])).join(' | ').trimEnd(),
      ).join('\n');
      return { formattedResult: result, detailText: `${rows.length} row(s) × ${width} column(s)` };
    },
  },
  {
    slug: 'sql-minifier',
    titleEn: 'SQL Minifier',
    titleUr: 'ایس کیو ایل منیفائر (SQL Minifier)',
    summaryEn: 'Collapse SQL onto one line with single spaces.',
    summaryUr: 'ایس کیو ایل کو ایک لائن میں سمیٹیں۔',
    methodText: 'Whitespace collapsed; quoted text kept exactly as written',
    keywords: ['sql minifier', 'minify sql', 'compress sql'],
    fields: [textField("SELECT id,\n       name\nFROM users\nWHERE city = 'New York'", 'SQL query', 'ایس کیو ایل کوئری')],
    compute: ({ text }) => {
      const value = requireText(text, 'SQL');
      const literals: string[] = [];
      const protectedSql = value.replace(/'(?:[^']|'')*'/g, (m) => {
        literals.push(m);
        return `\u0000${literals.length - 1}\u0000`;
      });
      const result = protectedSql
        .replace(/\s+/g, ' ')
        .replace(/\s*([(),;=<>])\s*/g, '$1')
        .trim()
        .replace(/\u0000(\d+)\u0000/g, (_, i) => literals[Number(i)]);
      return { formattedResult: result, detailText: `${value.length} → ${result.length} characters` };
    },
  },
  {
    slug: 'regex-tester',
    titleEn: 'Regex Tester',
    titleUr: 'ریجیکس جانچنے والا (Regex Tester)',
    summaryEn: 'Test a regular expression against text and see every match.',
    summaryUr: 'متن پر ریجیکس آزمائیں اور ہر میچ دیکھیں۔',
    methodText: 'JavaScript RegExp with global matching; groups shown per match',
    keywords: ['regex tester', 'regular expression tester', 'regex check karo'],
    fields: [
      { name: 'pattern', labelEn: 'Pattern', labelUr: 'پیٹرن', kind: 'text', defaultValue: '\\b\\w+@\\w+\\.com\\b' },
      textField('Mail me at hello@example.com or support@toolkorahub.com today.', 'Test text', 'آزمائشی متن'),
    ],
    compute: ({ pattern, text }) => {
      const value = requireText(text, 'Test text');
      // DEC-140 (F-47): refuse patterns known to hang the tab
      // (nested quantifiers) and cap input/match size.
      const patternText = String(pattern ?? '');
      if (patternText.length > 500) throw new Error('Pattern is too long (500 characters max).');
      if (value.length > 20000) throw new Error('Test text is too long (20,000 characters max).');
      if (/\([^)]*[+*][^)]*\)[+*]/.test(patternText)) {
        throw new Error('This pattern has a nested quantifier like (a+)+ which can freeze the browser. Simplify it and try again.');
      }
      let regex: RegExp;
      try {
        regex = new RegExp(String(pattern ?? ''), 'g');
      } catch (err) {
        throw new Error(`Invalid pattern: ${err instanceof Error ? err.message : 'syntax error'}`);
      }
      const matches = [...value.matchAll(regex)].slice(0, 500);
      if (matches.length === 0) {
        return { formattedResult: 'No matches', detailText: 'The pattern matched nothing in that text' };
      }
      const result = matches.map((m, i) =>
        `${i + 1}. "${m[0]}" at index ${m.index}${m.length > 1 ? ` · groups: ${m.slice(1).join(', ')}` : ''}`,
      ).join('\n');
      return { formattedResult: result, detailText: `${matches.length} match(es) found` };
    },
  },
  {
    slug: 'unicode-encoder',
    titleEn: 'Unicode Encoder',
    titleUr: 'یونیکوڈ انکوڈر (Unicode Encoder)',
    summaryEn: 'Convert text into \\uXXXX Unicode escape sequences.',
    summaryUr: 'متن کو یونیکوڈ اسکیپ سیکوئنس میں بدلیں۔',
    methodText: 'Each character becomes its \\uXXXX code unit (surrogate pairs kept)',
    keywords: ['unicode encoder', 'text to unicode escape'],
    fields: [textField('Hello اردو')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        if (code <= 0xffff) return `\\u${code.toString(16).padStart(4, '0')}`;
        const offset = code - 0x10000;
        const high = 0xd800 + (offset >> 10);
        const low = 0xdc00 + (offset & 0x3ff);
        return `\\u${high.toString(16)}\\u${low.toString(16)}`;
      }).join('');
      return { formattedResult: result, detailText: `${[...value].length} character(s) encoded` };
    },
  },
  {
    slug: 'unicode-decoder',
    titleEn: 'Unicode Decoder',
    titleUr: 'یونیکوڈ ڈیکوڈر (Unicode Decoder)',
    summaryEn: 'Convert \\uXXXX escape sequences back into readable text.',
    summaryUr: 'یونیکوڈ اسکیپ سیکوئنس کو واپس پڑھنے کے قابل متن میں بدلیں۔',
    methodText: '\\uXXXX and \\u{XXXXX} escapes decoded',
    keywords: ['unicode decoder', 'unicode escape to text'],
    fields: [textField('\\u0048\\u0065\\u006c\\u006c\\u006f', 'Escaped text', 'اسکیپ شدہ متن')],
    compute: ({ text }) => {
      const value = requireText(text, 'Escaped text');
      let count = 0;
      const result = value
        .replace(/\\u\{([0-9a-fA-F]+)\}/g, (_, hex) => { count += 1; return String.fromCodePoint(parseInt(hex, 16)); })
        .replace(/\\u([0-9a-fA-F]{4})/g, (_, hex) => { count += 1; return String.fromCharCode(parseInt(hex, 16)); });
      if (count === 0) throw new Error('No \\uXXXX escapes found in that text.');
      return { formattedResult: result, detailText: `${count} escape(s) decoded` };
    },
  },
  {
    slug: 'ascii-converter',
    titleEn: 'ASCII Converter',
    titleUr: 'آسکی کنورٹر (ASCII Converter)',
    summaryEn: 'See the ASCII / Unicode code point of every character.',
    summaryUr: 'ہر حرف کا آسکی / یونیکوڈ کوڈ دیکھیں۔',
    methodText: 'Character, decimal code and hex code per line',
    keywords: ['ascii converter', 'text to ascii codes', 'char code'],
    fields: [textField('Hi!')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        const shown = ch === ' ' ? '(space)' : ch === '\n' ? '(newline)' : ch;
        return `${shown} — ${code} (0x${code.toString(16).toUpperCase()})`;
      }).join('\n');
      return { formattedResult: result, detailText: `${[...value].length} character(s)` };
    },
  },
  ...(['sha-256-generator', 'sha-1-generator', 'sha-512-generator'] as const).map((slug) => {
    const bits = slug.includes('256') ? '256' : slug.includes('512') ? '512' : '1';
    return {
      slug,
      titleEn: `SHA-${bits} Generator`,
      titleUr: `شا-${bits} جنریٹر (SHA-${bits} Generator)`,
      summaryEn: `Hash text with SHA-${bits} in your browser — nothing is uploaded.`,
      summaryUr: `متن کا شا-${bits} ہیش براؤزر میں بنائیں — کچھ اپلوڈ نہیں ہوتا۔`,
      methodText: `Web Crypto SHA-${bits} digest of the UTF-8 text, hex output`,
      keywords: [`sha-${bits} generator`, `sha${bits} hash`, 'hash generator'],
      fields: [textField('hello world')],
      compute: async ({ text }: Record<string, string | number>) => {
        const value = requireText(text);
        const hex = await shaHex(`SHA-${bits}`, value);
        return { formattedResult: hex, detailText: `${hex.length} hex characters · computed locally` };
      },
    } satisfies TextToolSpec;
  }),
  {
    slug: 'ulid-generator',
    titleEn: 'ULID Generator',
    titleUr: 'یولڈ جنریٹر (ULID Generator)',
    summaryEn: 'Generate a sortable ULID — timestamp plus randomness, 26 characters.',
    summaryUr: 'ترتیب کے قابل یولڈ بنائیں — وقت اور بے ترتیبی، 26 حروف۔',
    methodText: '48-bit millisecond timestamp + 80-bit crypto randomness, Crockford base32',
    keywords: ['ulid generator', 'sortable id generator'],
    fields: [{ name: 'count', labelEn: 'How many (1–20)', labelUr: 'کتنے (1–20)', kind: 'number', defaultValue: 3 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 20) throw new Error('Count must be a whole number from 1 to 20.');
      const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
      const encode = (value: bigint, length: number) => {
        let out = '';
        let v = value;
        for (let i = 0; i < length; i += 1) {
          out = alphabet[Number(v % 32n)] + out;
          v /= 32n;
        }
        return out;
      };
      const ulids = Array.from({ length: n }, () => {
        const time = encode(BigInt(Date.now()), 10);
        const buf = new Uint8Array(10);
        globalThis.crypto.getRandomValues(buf);
        let rand = 0n;
        for (const byte of buf) rand = (rand << 8n) | BigInt(byte);
        return time + encode(rand, 16);
      });
      return { formattedResult: ulids.join('\n'), detailText: `${n} ULID(s) · sorts by creation time` };
    },
  },
  {
    slug: 'nanoid-generator',
    titleEn: 'Nano ID Generator',
    titleUr: 'نینو آئی ڈی جنریٹر (Nano ID Generator)',
    summaryEn: 'Generate short URL-friendly Nano IDs with crypto randomness.',
    summaryUr: 'مختصر یو آر ایل دوست نینو آئی ڈی بنائیں۔',
    methodText: '21 characters from A–Z a–z 0–9 _- with rejection sampling (no bias)',
    keywords: ['nanoid generator', 'nano id', 'short id generator'],
    fields: [{ name: 'count', labelEn: 'How many (1–20)', labelUr: 'کتنے (1–20)', kind: 'number', defaultValue: 3 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 20) throw new Error('Count must be a whole number from 1 to 20.');
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789_-';
      const ids = Array.from({ length: n }, () => cryptoRandomString(alphabet, 21));
      return { formattedResult: ids.join('\n'), detailText: `${n} Nano ID(s) · 21 characters each` };
    },
  },
  {
    slug: 'random-string-generator',
    titleEn: 'Random String Generator',
    titleUr: 'بے ترتیب سٹرنگ جنریٹر (Random String Generator)',
    summaryEn: 'Generate a random string of letters and numbers, any length.',
    summaryUr: 'حروف اور اعداد کی بے ترتیب سٹرنگ بنائیں، کسی بھی لمبائی کی۔',
    methodText: 'Crypto randomness with rejection sampling (no modulo bias)',
    keywords: ['random string generator', 'random text generator'],
    fields: [{ name: 'length', labelEn: 'Length (1–256)', labelUr: 'لمبائی (1–256)', kind: 'number', defaultValue: 16 }],
    compute: ({ length }) => {
      const n = Number(length);
      if (!Number.isInteger(n) || n < 1 || n > 256) throw new Error('Length must be a whole number from 1 to 256.');
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      return { formattedResult: cryptoRandomString(alphabet, n), detailText: `${n} characters · crypto-random` };
    },
  },
  {
    slug: 'random-token-generator',
    titleEn: 'Random Token Generator',
    titleUr: 'بے ترتیب ٹوکن جنریٹر (Random Token Generator)',
    summaryEn: 'Generate a secure hex token for APIs, sessions and secrets.',
    summaryUr: 'اے پی آئی اور سیشن کے لیے محفوظ ہیکس ٹوکن بنائیں۔',
    methodText: 'Crypto-random bytes shown as hex (2 characters per byte)',
    keywords: ['random token generator', 'api token generator', 'secret key generator'],
    fields: [{ name: 'bytes', labelEn: 'Bytes (8–128)', labelUr: 'بائٹس (8–128)', kind: 'number', defaultValue: 32 }],
    compute: ({ bytes }) => {
      const n = Number(bytes);
      if (!Number.isInteger(n) || n < 8 || n > 128) throw new Error('Bytes must be a whole number from 8 to 128.');
      const buf = new Uint8Array(n);
      globalThis.crypto.getRandomValues(buf);
      const hex = [...buf].map((b) => b.toString(16).padStart(2, '0')).join('');
      return { formattedResult: hex, detailText: `${n} bytes = ${n * 8} bits of randomness` };
    },
  },
  {
    slug: 'cron-expression-explainer',
    titleEn: 'Cron Expression Explainer',
    titleUr: 'کرون اظہار سمجھانے والا (Cron Expression Explainer)',
    summaryEn: 'Translate a cron schedule into plain English.',
    summaryUr: 'کرون شیڈول کو سادہ زبان میں سمجھیں۔',
    methodText: 'Five fields explained: minute, hour, day of month, month, day of week',
    keywords: ['cron expression explainer', 'cron schedule meaning', 'crontab explain'],
    fields: [{ name: 'cron', labelEn: 'Cron expression', labelUr: 'کرون اظہار', kind: 'text', defaultValue: '30 9 * * 1' }],
    compute: ({ cron }) => {
      const parts = String(cron ?? '').trim().split(/\s+/);
      if (parts.length !== 5) throw new Error('A cron expression has 5 fields: minute hour day month weekday.');
      const explained = parts.map((part, i) => explainCronPart(part, CRON_FIELDS[i]));
      return {
        formattedResult: `Runs ${explained.join(', ')}`,
        detailText: parts.map((p, i) => `${CRON_FIELDS[i].name}: ${p}`).join(' · '),
      };
    },
  },
  {
    slug: 'timestamp-converter',
    titleEn: 'Timestamp Converter',
    titleUr: 'ٹائم اسٹیمپ کنورٹر (Timestamp Converter)',
    summaryEn: 'Convert a Unix timestamp into a readable date and time.',
    summaryUr: 'یونکس ٹائم اسٹیمپ کو پڑھنے کے قابل تاریخ اور وقت میں بدلیں۔',
    methodText: 'Seconds (or milliseconds) since 1 Jan 1970 UTC, shown in UTC and your timezone',
    keywords: ['timestamp converter', 'unix timestamp to date', 'epoch converter'],
    fields: [{ name: 'timestamp', labelEn: 'Unix timestamp', labelUr: 'یونکس ٹائم اسٹیمپ', kind: 'number', defaultValue: 1767225600 }],
    compute: ({ timestamp }) => {
      const raw = Number(timestamp);
      if (!Number.isFinite(raw)) throw new Error('Enter a numeric timestamp.');
      const ms = Math.abs(raw) >= 1e12 ? raw : raw * 1000;
      const date = new Date(ms);
      if (Number.isNaN(date.getTime())) throw new Error('That timestamp is out of range.');
      return {
        formattedResult: date.toISOString().replace('T', ' ').replace(/\.\d+Z$/, ' UTC'),
        detailText: `Your timezone: ${date.toLocaleString()} · ${Math.abs(raw) >= 1e12 ? 'milliseconds' : 'seconds'} input`,
      };
    },
  },
  {
    slug: 'date-to-timestamp-converter',
    titleEn: 'Date to Timestamp Converter',
    titleUr: 'تاریخ سے ٹائم اسٹیمپ کنورٹر (Date to Timestamp Converter)',
    summaryEn: 'Convert a date and time into a Unix timestamp.',
    summaryUr: 'تاریخ اور وقت کو یونکس ٹائم اسٹیمپ میں بدلیں۔',
    methodText: 'Date parsed in your timezone; seconds and milliseconds shown',
    keywords: ['date to timestamp', 'date to unix epoch'],
    fields: [{ name: 'date', labelEn: 'Date (YYYY-MM-DD HH:mm)', labelUr: 'تاریخ (YYYY-MM-DD HH:mm)', kind: 'text', defaultValue: '2027-01-01 00:00' }],
    compute: ({ date }) => {
      const value = String(date ?? '').trim().replace(' ', 'T');
      const parsed = new Date(value);
      if (Number.isNaN(parsed.getTime())) throw new Error('Enter a date like 2027-01-01 00:00.');
      return {
        formattedResult: String(Math.floor(parsed.getTime() / 1000)),
        detailText: `Milliseconds: ${parsed.getTime()} · ${parsed.toISOString()}`,
      };
    },
  },
  {
    slug: 'http-code-lookup',
    titleEn: 'HTTP Code Lookup',
    titleUr: 'ایچ ٹی ٹی پی کوڈ تلاش (HTTP Code Lookup)',
    summaryEn: 'Look up what an HTTP status code means.',
    summaryUr: 'دیکھیں کہ ایچ ٹی ٹی پی اسٹیٹس کوڈ کا مطلب کیا ہے۔',
    methodText: 'Standard status codes with their official reason phrases',
    keywords: ['http code lookup', 'http status codes', '404 meaning'],
    fields: [{ name: 'code', labelEn: 'Status code', labelUr: 'اسٹیٹس کوڈ', kind: 'number', defaultValue: 404 }],
    compute: ({ code }) => {
      const key = String(Math.trunc(Number(code)));
      const meaning = HTTP_CODES[key];
      if (!meaning) {
        const family = key.startsWith('1') ? 'Informational' : key.startsWith('2') ? 'Success'
          : key.startsWith('3') ? 'Redirection' : key.startsWith('4') ? 'Client error'
            : key.startsWith('5') ? 'Server error' : null;
        if (!family) throw new Error('Enter a status code from 100 to 599.');
        return { formattedResult: `${key} — ${family}`, detailText: 'Not a standard assigned code in the common list' };
      }
      return { formattedResult: `${key} — ${meaning}`, detailText: 'Standard HTTP status code' };
    },
  },
  {
    slug: 'mime-type-lookup',
    titleEn: 'MIME Type Lookup',
    titleUr: 'مائم ٹائپ تلاش (MIME Type Lookup)',
    summaryEn: 'Find the MIME type for a file extension.',
    summaryUr: 'فائل ایکسٹینشن کی مائم ٹائپ معلوم کریں۔',
    methodText: 'Common extension → MIME type table',
    keywords: ['mime type lookup', 'content type finder', 'file extension mime'],
    fields: [{ name: 'extension', labelEn: 'File extension', labelUr: 'فائل ایکسٹینشن', kind: 'text', defaultValue: 'png' }],
    compute: ({ extension }) => {
      const ext = String(extension ?? '').trim().toLowerCase().replace(/^\./, '');
      const mime = MIME_TYPES[ext];
      if (!mime) throw new Error(`".${ext}" is not in the common MIME table — try png, pdf, json, mp4…`);
      return { formattedResult: mime, detailText: `Files ending in .${ext} are served as ${mime}` };
    },
  },
  {
    slug: 'markdown-table-generator',
    titleEn: 'Markdown Table Generator',
    titleUr: 'مارک ڈاؤن جدول جنریٹر (Markdown Table Generator)',
    summaryEn: 'Turn comma-separated rows into a Markdown table.',
    summaryUr: 'کوما والی قطاروں کو مارک ڈاؤن جدول میں بدلیں۔',
    methodText: 'First row becomes the header; pipes inside cells are escaped',
    keywords: ['markdown table generator', 'csv to markdown table', 'md table maker'],
    fields: [textField('Name,City\nZainab,Mandi Bahauddin\nAli,Lahore', 'Rows (comma-separated)', 'قطاریں (کوما سے جدا)')],
    compute: ({ text }) => {
      const rows = parseCsvRows(requireText(text, 'Rows'));
      return { formattedResult: markdownTable(rows), detailText: `${rows.length - 1} data row(s)` };
    },
  },
  {
    slug: 'csv-to-markdown-converter',
    titleEn: 'CSV to Markdown Converter',
    titleUr: 'سی ایس وی سے مارک ڈاؤن کنورٹر (CSV to Markdown Converter)',
    summaryEn: 'Convert CSV data into a Markdown table for docs and READMEs.',
    summaryUr: 'سی ایس وی ڈیٹا کو دستاویزات کے لیے مارک ڈاؤن جدول میں بدلیں۔',
    methodText: 'Proper CSV parsing (quoted commas kept), first row is the header',
    keywords: ['csv to markdown', 'csv markdown table converter'],
    fields: [textField('tool,category\nPDF Merger,PDF\nBold Text,Text', 'CSV', 'سی ایس وی')],
    compute: ({ text }) => {
      const rows = parseCsvRows(requireText(text, 'CSV'));
      return { formattedResult: markdownTable(rows), detailText: `${rows.length - 1} data row(s) converted` };
    },
  },
  {
    slug: 'json-to-markdown-converter',
    titleEn: 'JSON to Markdown Converter',
    titleUr: 'جے سن سے مارک ڈاؤن کنورٹر (JSON to Markdown Converter)',
    summaryEn: 'Turn a JSON array of objects into a Markdown table.',
    summaryUr: 'جے سن اشیاء کی فہرست کو مارک ڈاؤن جدول میں بدلیں۔',
    methodText: 'Object keys become columns; nested values are JSON-encoded',
    keywords: ['json to markdown', 'json table converter'],
    fields: [textField('[{"name":"Zainab","city":"Mandi Bahauddin"},{"name":"Ali","city":"Lahore"}]', 'JSON array', 'جے سن فہرست')],
    compute: ({ text }) => {
      const parsed = parseJson(requireText(text, 'JSON'));
      if (!Array.isArray(parsed) || parsed.length === 0 || typeof parsed[0] !== 'object' || parsed[0] === null) {
        throw new Error('Enter a JSON array of objects, like [{"name":"Ali"}].');
      }
      const keys: string[] = [];
      for (const item of parsed as Array<Record<string, unknown>>) {
        for (const key of Object.keys(item)) if (!keys.includes(key)) keys.push(key);
      }
      const rows = [keys, ...(parsed as Array<Record<string, unknown>>).map((item) =>
        keys.map((key) => {
          const v = item[key];
          return v === undefined || v === null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v);
        }))];
      return { formattedResult: markdownTable(rows), detailText: `${parsed.length} row(s) × ${keys.length} column(s)` };
    },
  },
  {
    slug: 'html-to-text-converter',
    titleEn: 'HTML to Text Converter',
    titleUr: 'ایچ ٹی ایم ایل سے متن کنورٹر (HTML to Text Converter)',
    summaryEn: 'Strip HTML tags and keep the clean readable text.',
    summaryUr: 'ایچ ٹی ایم ایل ٹیگ ہٹا کر صاف متن باقی رکھیں۔',
    methodText: 'Block tags become line breaks; entities decoded; scripts removed',
    keywords: ['html to text', 'strip html tags', 'html se text'],
    fields: [textField('<h1>Hello</h1><p>Welcome to <b>ToolKoraHub</b> &amp; friends.</p>', 'HTML', 'ایچ ٹی ایم ایل')],
    compute: ({ text }) => {
      const value = requireText(text, 'HTML');
      const result = value
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|h[1-6]|li|tr|section|article)>/gi, '\n')
        .replace(/<[^>]+>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
        .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&')
        .split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim())
        .filter((l, i, arr) => l !== '' || (i > 0 && arr[i - 1] !== ''))
        .join('\n').trim();
      if (!result) throw new Error('No readable text found in that HTML.');
      return { formattedResult: result, detailText: 'Tags stripped, text kept' };
    },
  },
  {
    slug: 'text-to-html-converter',
    titleEn: 'Text to HTML Converter',
    titleUr: 'متن سے ایچ ٹی ایم ایل کنورٹر (Text to HTML Converter)',
    summaryEn: 'Wrap plain text paragraphs in clean HTML tags.',
    summaryUr: 'سادہ متن کے پیراگراف کو صاف ایچ ٹی ایم ایل ٹیگ میں لپیٹیں۔',
    methodText: 'Blank lines split paragraphs; single breaks become <br>; special chars escaped',
    keywords: ['text to html', 'plain text to html paragraphs'],
    fields: [textField('Hello world.\nThis is line two.\n\nA new paragraph & more.')],
    compute: ({ text }) => {
      const value = requireText(text);
      const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const result = value.trim().split(/\n\s*\n/)
        .map((para) => `<p>${para.split('\n').map((l) => escape(l.trim())).join('<br>\n')}</p>`)
        .join('\n');
      return { formattedResult: result, detailText: `${result.split('<p>').length - 1} paragraph(s) wrapped` };
    },
  },
];

export const tools = [...specs, ...specsBatch2, ...specsBatch3, ...developerMega, ...developerMega2, ...developerMega3, ...developerMega4, ...developerDepth5].map((spec) =>
  createTextTool(spec, {
    slug: 'developer-utilities',
    categoryId: 'cat-developer-utilities',
    filterGroup: 'developer-utilities',
    categoryName: DEVELOPER_UTILITIES_CATEGORY,
  }),
);
export default tools;
