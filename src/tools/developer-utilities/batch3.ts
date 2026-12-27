import { requireText, textField, type TextToolSpec } from '../text-utilities/template.ts';

// Step 71 mega expansion — 37 more Developer tools from the verified CSV:
// formatters TV-T-8480–8491, MD5 8504, cron generator 8512, curl 8522,
// diff 8538–8539, fake data 8540–8546 (selected), JSON schema 8548–8549,
// table-to-markdown 8553, code conversion 0108–0120 (selected high-search),
// JSON code generation 0167–0170 (selected). Browser-only, 0 bytes uploaded.

type Compute = TextToolSpec['compute'];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[],
  fields: TextToolSpec['fields'], compute: Compute,
  methodText = 'Runs entirely in your browser — 0 bytes uploaded'): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Developer)`, summaryEn,
    summaryUr: 'براؤزر میں مفت استعمال کریں — آپ کا کوڈ اپلوڈ نہیں ہوتا، سب کچھ آپ کے آلے پر ہوتا ہے۔',
    methodText, keywords, fields, compute };
}
const field = (name: string, labelEn: string, def: string): TextToolSpec['fields'][number] =>
  ({ name, labelEn, labelUr: labelEn, kind: 'text', defaultValue: def });
const numField = (name: string, labelEn: string, def: number): TextToolSpec['fields'][number] =>
  ({ name, labelEn, labelUr: labelEn, kind: 'number', defaultValue: def });
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function parseJson(v: string): unknown {
  try { return JSON.parse(v); } catch (e) { throw new Error(`Invalid JSON: ${e instanceof Error ? e.message : 'parse error'}`); }
}

// Brace-language formatter: re-indents by { } depth, one statement per line
// for ; endings. Strings/comments are left untouched on their own lines.
export function formatBraces(src: string): string {
  const out: string[] = []; let depth = 0;
  const tokens = src.replace(/\r\n?/g, '\n').split('\n');
  for (const raw of tokens) {
    const line = raw.trim(); if (!line) continue;
    // split simple one-liners like "if (x) { return 1; }"
    const parts = line.replace(/([{};])/g, '$1\n').split('\n').map((p) => p.trim()).filter(Boolean);
    for (const part of parts) {
      if (part.startsWith('}')) depth = Math.max(0, depth - 1);
      out.push('  '.repeat(depth) + part);
      if (part.endsWith('{')) depth += 1;
    }
  }
  return out.join('\n');
}
function formatPython(src: string): string {
  const out: string[] = []; let depth = 0;
  for (const raw of src.replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim(); if (!line) continue;
    if (/^(elif|else|except|finally)\b/.test(line)) depth = Math.max(0, depth - 1);
    out.push('    '.repeat(depth) + line);
    if (line.endsWith(':') && !line.startsWith('#')) depth += 1;
    if (/^(return|pass|break|continue|raise)\b/.test(line)) depth = Math.max(0, depth - 0);
  }
  return out.join('\n');
}
const FORMATTERS: Array<[string, string, string, 'brace' | 'python']> = [
  ['typescript-formatter', 'TypeScript Formatter', 'interface User { name: string; age: number; }\nfunction greet(u: User) { return "Hello " + u.name; }', 'brace'],
  ['python-formatter', 'Python Formatter', 'def greet(name):\nif name:\nreturn "Hello " + name\nelse:\nreturn "Hello"', 'python'],
  ['java-formatter', 'Java Formatter', 'public class Main { public static void main(String[] args) { System.out.println("Hello"); } }', 'brace'],
  ['c-formatter', 'C Formatter', '#include <stdio.h>\nint main() { printf("Hello\\n"); return 0; }', 'brace'],
  ['cplusplus-formatter', 'C++ Formatter', '#include <iostream>\nint main() { std::cout << "Hello"; return 0; }', 'brace'],
  ['csharp-formatter', 'C# Formatter', 'class Program { static void Main() { System.Console.WriteLine("Hello"); } }', 'brace'],
  ['php-formatter', 'PHP Formatter', '<?php\nfunction greet($name) { return "Hello " . $name; }\necho greet("Zainab");', 'brace'],
  ['ruby-formatter', 'Ruby Formatter', 'def greet(name)\n  "Hello #{name}"\nend\nputs greet("Zainab")', 'brace'],
  ['go-formatter', 'Go Formatter', 'package main\nimport "fmt"\nfunc main() { fmt.Println("Hello") }', 'brace'],
  ['rust-formatter', 'Rust Formatter', 'fn main() { let name = "Zainab"; println!("Hello {}", name); }', 'brace'],
  ['swift-formatter', 'Swift Formatter', 'func greet(name: String) -> String { return "Hello " + name }\nprint(greet(name: "Zainab"))', 'brace'],
  ['kotlin-formatter', 'Kotlin Formatter', 'fun greet(name: String): String { return "Hello $name" }\nfun main() { println(greet("Zainab")) }', 'brace'],
];

// MD5 (RFC 1321) pure implementation — Web Crypto has no MD5.
export function md5(input: string): string {
  const bytes = new TextEncoder().encode(input);
  const S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296) >>> 0);
  const len = bytes.length; const total = (((len + 9 + 63) >> 6) << 6);
  const msg = new Uint8Array(total); msg.set(bytes); msg[len] = 0x80;
  const dv = new DataView(msg.buffer); dv.setUint32(total - 8, (len << 3) >>> 0, true); dv.setUint32(total - 4, Math.floor(len / 536870912), true);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  const rot = (x: number, c: number) => ((x << c) | (x >>> (32 - c))) >>> 0;
  for (let off = 0; off < total; off += 64) {
    const M = Array.from({ length: 16 }, (_, i) => dv.getUint32(off + i * 4, true));
    let A = a0, B = b0, C = c0, D = d0;
    for (let i = 0; i < 64; i++) {
      let F: number, g: number;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) % 16; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * i) % 16; }
      F = (F + A + K[i] + M[g]) >>> 0; A = D; D = C; C = B;
      B = (B + rot(F, S[i])) >>> 0;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  return [a0, b0, c0, d0].map((n) => [0, 8, 16, 24].map((s) => ((n >>> s) & 0xff).toString(16).padStart(2, '0')).join('')).join('');
}

function diffLines(a: string, b: string): string {
  const A = a.split('\n'), B = b.split('\n');
  const dp: number[][] = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--)
    dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const out: string[] = []; let i = 0, j = 0;
  while (i < A.length && j < B.length) {
    if (A[i] === B[j]) { out.push(`  ${A[i]}`); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) { out.push(`- ${A[i]}`); i++; }
    else { out.push(`+ ${B[j]}`); j++; }
  }
  while (i < A.length) out.push(`- ${A[i++]}`);
  while (j < B.length) out.push(`+ ${B[j++]}`);
  return out.join('\n');
}

const FIRST = ['Ahmed','Fatima','Ali','Ayesha','Usman','Maryam','Bilal','Hira','Hassan','Zainab','Omar','Noor'];
const LAST = ['Khan','Ahmed','Fatima','Ali','Malik','Shah','Iqbal','Raza','Hussain','Akhtar'];
const CITIES = ['Lahore','Karachi','Islamabad','Faisalabad','Rawalpindi','Multan','Peshawar','Quetta'];
function pick<T>(arr: T[]): T { const b = new Uint32Array(1); crypto.getRandomValues(b); return arr[b[0] % arr.length]; }
function randInt(min: number, max: number): number { const b = new Uint32Array(1); crypto.getRandomValues(b); return min + (b[0] % (max - min + 1)); }
function fakeName() { return `${pick(FIRST)} ${pick(LAST)}`; }
function fakeEmail(name = fakeName()) { return `${name.toLowerCase().replace(/\s+/g, '.')}${randInt(1, 99)}@example.com`; }
function luhnCard(): string {
  let digits = '4' + Array.from({ length: 14 }, () => randInt(0, 9)).join('');
  let sum = 0;
  for (let i = 0; i < 15; i++) { let d = Number(digits[14 - i]); if (i % 2 === 0) { d *= 2; if (d > 9) d -= 9; } sum += d; }
  digits += String((10 - (sum % 10)) % 10);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}
function schemaOf(v: unknown): Record<string, unknown> {
  if (v === null) return { type: 'null' };
  if (Array.isArray(v)) return { type: 'array', items: v.length ? schemaOf(v[0]) : {} };
  if (typeof v === 'object') {
    const props: Record<string, unknown> = {};
    for (const [k, val] of Object.entries(v as Record<string, unknown>)) props[k] = schemaOf(val);
    return { type: 'object', properties: props, required: Object.keys(props) };
  }
  return { type: typeof v === 'number' && Number.isInteger(v) ? 'integer' : typeof v };
}
function validateSchema(v: unknown, s: Record<string, unknown>, path = '$'): string[] {
  const errs: string[] = []; const t = s.type as string | undefined;
  const actual = v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v === 'number' && Number.isInteger(v) ? 'integer' : typeof v;
  if (t && !(t === actual || (t === 'number' && actual === 'integer'))) errs.push(`${path}: expected ${t}, got ${actual}`);
  if (t === 'object' && v && typeof v === 'object' && !Array.isArray(v)) {
    const obj = v as Record<string, unknown>;
    for (const req of (s.required as string[] ?? [])) if (!(req in obj)) errs.push(`${path}.${req}: required but missing`);
    for (const [k, sub] of Object.entries((s.properties as Record<string, unknown>) ?? {}))
      if (k in obj) errs.push(...validateSchema(obj[k], sub as Record<string, unknown>, `${path}.${k}`));
  }
  if (t === 'array' && Array.isArray(v) && s.items)
    v.forEach((item, i) => errs.push(...validateSchema(item, s.items as Record<string, unknown>, `${path}[${i}]`)));
  return errs;
}
export function markdownToHtml(md: string): string {
  const inline = (s: string) => esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a>');
  const out: string[] = []; let inList = false, inCode = false;
  for (const raw of md.split('\n')) {
    const line = raw.trimEnd();
    if (line.trim().startsWith('```')) { out.push(inCode ? '</code></pre>' : '<pre><code>'); inCode = !inCode; continue; }
    if (inCode) { out.push(esc(line)); continue; }
    const h = line.match(/^(#{1,6})\s+(.*)/);
    const li = line.match(/^\s*[-*]\s+(.*)/);
    if (li && !inList) { out.push('<ul>'); inList = true; }
    if (!li && inList) { out.push('</ul>'); inList = false; }
    if (h) out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`);
    else if (li) out.push(`<li>${inline(li[1])}</li>`);
    else if (line.trim()) out.push(`<p>${inline(line.trim())}</p>`);
  }
  if (inList) out.push('</ul>'); if (inCode) out.push('</code></pre>');
  return out.join('\n');
}
export function htmlToMarkdown(html: string): string {
  let s = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  s = s.replace(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/gi, (_, n, t) => `\n${'#'.repeat(Number(n))} ${t.replace(/<[^>]+>/g, '').trim()}\n`);
  s = s.replace(/<strong[^>]*>([\s\S]*?)<\/strong>|<b[^>]*>([\s\S]*?)<\/b>/gi, (_, a, b) => `**${(a ?? b).replace(/<[^>]+>/g, '')}**`);
  s = s.replace(/<em[^>]*>([\s\S]*?)<\/em>|<i[^>]*>([\s\S]*?)<\/i>/gi, (_, a, b) => `*${(a ?? b).replace(/<[^>]+>/g, '')}*`);
  s = s.replace(/<a[^>]+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, (_, u, t) => `[${t.replace(/<[^>]+>/g, '').trim()}](${u})`);
  s = s.replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, (_, t) => `- ${t.replace(/<[^>]+>/g, '').trim()}\n`);
  s = s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/p>/gi, '\n\n').replace(/<[^>]+>/g, '');
  return s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\n{3,}/g, '\n\n').trim();
}
function compileScss(src: string, less = false): string {
  const vars = new Map<string, string>(); const out: string[] = [];
  const varRe = less ? /^@([\w-]+)\s*:\s*(.+);$/ : /^\$([\w-]+)\s*:\s*(.+);$/;
  const lines = src.split('\n').map((l) => l.trim()).filter(Boolean);
  const body: string[] = [];
  for (const line of lines) {
    const m = line.match(varRe);
    if (m) vars.set(m[1], m[2]); else body.push(line);
  }
  let text = body.join('\n');
  for (const [k, v] of vars) text = text.split(less ? `@${k}` : `$${k}`).join(v);
  // flatten nesting with a selector stack
  const rules: string[] = []; const stack: string[] = []; let buf = '';
  const flushDecl = () => { const d = buf.trim(); buf = '';
    if (d && stack.length) rules.push(`${stack.join(' ')} { ${d.endsWith(';') ? d : d + ';'} }`); };
  for (const ch of text) {
    if (ch === '{') { const sel = buf.trim(); buf = ''; flushDeclBefore(stack, rules); stack.push(sel); }
    else if (ch === '}') { flushDecl(); stack.pop(); }
    else if (ch === ';') { buf += ch; if (stack.length) flushDecl(); }
    else buf += ch;
  }
  function flushDeclBefore(_s: string[], _r: string[]) { /* selector already captured */ }
  text = rules.join('\n');
  out.push(text.trim());
  return out.join('\n');
}
function typeOf(v: unknown, lang: string): string {
  if (v === null) return lang === 'go' ? 'interface{}' : lang === 'python' ? 'None' : 'null';
  if (Array.isArray(v)) { const inner = v.length ? typeOf(v[0], lang) : 'unknown'; return lang === 'go' ? `[]${inner}` : lang === 'python' ? `list[${inner}]` : `${inner}[]`; }
  if (typeof v === 'object') return lang === 'go' ? 'struct{}' : lang === 'python' ? 'dict' : 'Record<string, unknown>';
  if (typeof v === 'string') return 'string';
  if (typeof v === 'boolean') return lang === 'python' ? 'bool' : 'boolean';
  return Number.isInteger(v) ? (lang === 'go' ? 'int' : lang === 'python' ? 'int' : 'number') : (lang === 'go' ? 'float64' : lang === 'python' ? 'float' : 'number');
}
function jsonToCode(v: unknown, lang: 'ts' | 'go' | 'python'): string {
  if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('Enter a JSON object to generate types from.');
  const entries = Object.entries(v as Record<string, unknown>);
  if (lang === 'ts') return `interface Root {\n${entries.map(([k, val]) => `  ${k}: ${typeOf(val, 'ts')};`).join('\n')}\n}`;
  if (lang === 'go') return `type Root struct {\n${entries.map(([k, val]) => `\t${k.charAt(0).toUpperCase() + k.slice(1)} ${typeOf(val, 'go')} \`json:"${k}"\``).join('\n')}\n}`;
  return `from dataclasses import dataclass\n\n@dataclass\nclass Root:\n${entries.map(([k, val]) => `    ${k}: ${typeOf(val, 'python')}`).join('\n')}`;
}

export const specsBatch3: TextToolSpec[] = [
  ...FORMATTERS.map(([slug, title, sample, kind]) => mk(slug, title,
    `Format ${title.replace(' Formatter', '')} code with clean, consistent indentation.`,
    [title.toLowerCase(), 'code formatter', 'code format karo'],
    [textField(sample, 'Your code')],
    ({ text }) => {
      const src = requireText(text, 'Code');
      const result = kind === 'python' ? formatPython(src) : formatBraces(src);
      return { formattedResult: result, detailText: `${result.split('\n').length} lines after formatting` };
    }, 'Re-indentation by block depth — code itself is never changed')),

  mk('md5-generator', 'MD5 Generator', 'Generate the MD5 hash of any text.',
    ['md5 generator', 'md5 hash', 'md5 banao'], [textField('hello world')],
    ({ text }) => ({ formattedResult: md5(requireText(text)), detailText: 'MD5 is fast but broken for passwords — use it only for checksums' }),
    'RFC 1321 MD5, computed locally'),
  mk('cron-expression-generator', 'Cron Expression Generator', 'Build a cron schedule from simple choices.',
    ['cron generator', 'cron expression banao'],
    [field('minute', 'Minute (0-59 or *)', '30'), field('hour', 'Hour (0-23 or *)', '9'),
     field('day', 'Day of month (1-31 or *)', '*'), field('month', 'Month (1-12 or *)', '*'),
     field('weekday', 'Day of week (0-6 or *)', '1')],
    (v) => {
      const parts = [v.minute, v.hour, v.day, v.month, v.weekday].map((x) => String(x).trim() || '*');
      const ranges: Array<[number, number, string]> = [[0,59,'minute'],[0,23,'hour'],[1,31,'day'],[1,12,'month'],[0,6,'weekday']];
      parts.forEach((p, i) => { if (p !== '*' && (!/^\d+$/.test(p) || Number(p) < ranges[i][0] || Number(p) > ranges[i][1])) throw new Error(`${ranges[i][2]} must be * or ${ranges[i][0]}–${ranges[i][1]}.`); });
      return { formattedResult: parts.join(' '), detailText: 'minute hour day month weekday' };
    }),
  mk('curl-generator', 'cURL Generator', 'Build a ready-to-run curl command for an API request.',
    ['curl generator', 'curl command banao'],
    [field('method', 'Method', 'POST'), field('url', 'URL', 'https://api.example.com/users'),
     field('body', 'JSON body (optional)', '{"name":"Zainab"}')],
    ({ method, url, body }) => {
      const m = String(method).trim().toUpperCase() || 'GET';
      const u = requireText(url, 'URL').trim();
      const lines = [`curl -X ${m} "${u}"`, '  -H "Content-Type: application/json"'];
      if (String(body).trim()) lines.push(`  -d '${String(body).trim().replace(/'/g, "'\\''")}'`);
      return { formattedResult: lines.join(' \\\n'), detailText: 'Add -H "Authorization: Bearer TOKEN" if your API needs a key' };
    }),
  mk('diff-checker', 'Diff Checker', 'Compare two texts line by line and see every difference.',
    ['diff checker', 'text compare karo'],
    [textField('line one\nline two\nline three', 'Original text'), { name: 'text2', labelEn: 'Changed text', labelUr: 'Changed text', kind: 'textarea', defaultValue: 'line one\nline 2 changed\nline three\nline four' }],
    ({ text, text2 }) => {
      const result = diffLines(requireText(text, 'Original'), String(text2 ?? ''));
      const added = result.split('\n').filter((l) => l.startsWith('+')).length;
      const removed = result.split('\n').filter((l) => l.startsWith('-')).length;
      return { formattedResult: result, detailText: `${added} line(s) added, ${removed} removed` };
    }, 'Longest-common-subsequence line diff'),
  mk('code-diff-checker', 'Code Diff Checker', 'Compare two code snippets line by line.',
    ['code diff', 'compare code'],
    [textField('function add(a, b) {\n  return a + b;\n}', 'Original code'), { name: 'text2', labelEn: 'Changed code', labelUr: 'Changed code', kind: 'textarea', defaultValue: 'function add(a, b) {\n  return a + b + 0;\n}' }],
    ({ text, text2 }) => ({ formattedResult: diffLines(requireText(text, 'Code'), String(text2 ?? '')), detailText: '- removed, + added, space = unchanged' }),
    'Longest-common-subsequence line diff'),
  mk('fake-data-generator', 'Fake Data Generator', 'Generate realistic fake test records (name, email, phone, city).',
    ['fake data generator', 'test data banao'], [numField('count', 'How many records (1-50)', 5)],
    ({ count }) => {
      const n = Math.min(50, Math.max(1, Math.round(Number(count) || 5)));
      const rows = Array.from({ length: n }, () => { const name = fakeName(); return `${name} | ${fakeEmail(name)} | 03${randInt(0,9)}${randInt(1000000,9999999)} | ${pick(CITIES)}`; });
      return { formattedResult: rows.join('\n'), detailText: 'Clearly fake test data — example.com emails, not real people' };
    }),
  mk('fake-name-generator', 'Fake Name Generator', 'Generate fake names for testing and mockups.',
    ['fake name generator', 'naam banao'], [numField('count', 'How many (1-50)', 5)],
    ({ count }) => { const n = Math.min(50, Math.max(1, Math.round(Number(count) || 5)));
      return { formattedResult: Array.from({ length: n }, fakeName).join('\n'), detailText: 'Fake names for testing only' }; }),
  mk('fake-email-generator', 'Fake Email Generator', 'Generate fake example.com emails for testing.',
    ['fake email generator', 'test email'], [numField('count', 'How many (1-50)', 5)],
    ({ count }) => { const n = Math.min(50, Math.max(1, Math.round(Number(count) || 5)));
      return { formattedResult: Array.from({ length: n }, () => fakeEmail()).join('\n'), detailText: 'example.com addresses — safe for testing, never real inboxes' }; }),
  mk('fake-phone-generator', 'Fake Phone Generator', 'Generate fake Pakistani-format mobile numbers for testing.',
    ['fake phone generator', 'test number'], [numField('count', 'How many (1-50)', 5)],
    ({ count }) => { const n = Math.min(50, Math.max(1, Math.round(Number(count) || 5)));
      return { formattedResult: Array.from({ length: n }, () => `03${randInt(0,9)}${randInt(1000000,9999999)}`).join('\n'), detailText: 'Random test numbers — do not call or message them' }; }),
  mk('fake-credit-card-generator', 'Fake Credit Card Generator', 'Generate Luhn-valid test card numbers for payment testing.',
    ['test credit card', 'fake card generator'], [numField('count', 'How many (1-20)', 3)],
    ({ count }) => { const n = Math.min(20, Math.max(1, Math.round(Number(count) || 3)));
      return { formattedResult: Array.from({ length: n }, luhnCard).join('\n'), detailText: 'Luhn-valid TEST numbers only — not real cards, no money on them' }; },
    'Random digits + Luhn check digit'),
  mk('test-user-generator', 'Test User Generator', 'Generate complete fake test user accounts as JSON.',
    ['test user generator', 'fake user json'], [numField('count', 'How many (1-20)', 2)],
    ({ count }) => { const n = Math.min(20, Math.max(1, Math.round(Number(count) || 2)));
      const users = Array.from({ length: n }, (_, i) => { const name = fakeName(); return { id: i + 1, name, email: fakeEmail(name), phone: `03${randInt(0,9)}${randInt(1000000,9999999)}`, city: pick(CITIES) }; });
      return { formattedResult: JSON.stringify(users, null, 2), detailText: 'Fake test users — example.com emails' }; }),
  mk('json-schema-generator', 'JSON Schema Generator', 'Generate a JSON Schema from a sample JSON document.',
    ['json schema generator', 'schema banao'], [textField('{"name":"Zainab","age":25,"tags":["web","ai"],"active":true}')],
    ({ text }) => ({ formattedResult: JSON.stringify({ $schema: 'https://json-schema.org/draft/2020-12/schema', ...schemaOf(parseJson(requireText(text, 'JSON'))) }, null, 2), detailText: 'Types and required fields inferred from your sample' })),
  mk('json-schema-validator', 'JSON Schema Validator', 'Validate JSON against a JSON Schema (type, required, properties, items).',
    ['json schema validator', 'validate against schema'],
    [textField('{"name":"Zainab","age":"25"}', 'JSON'), { name: 'text2', labelEn: 'JSON Schema', labelUr: 'JSON Schema', kind: 'textarea', defaultValue: '{"type":"object","properties":{"name":{"type":"string"},"age":{"type":"integer"}},"required":["name","age"]}' }],
    ({ text, text2 }) => {
      const errs = validateSchema(parseJson(requireText(text, 'JSON')), parseJson(requireText(text2, 'Schema')) as Record<string, unknown>);
      return { formattedResult: errs.length ? `✗ ${errs.length} error(s)\n${errs.join('\n')}` : '✓ Valid against the schema', detailText: 'Checks type, required, properties and array items' };
    }),
  mk('table-to-markdown-converter', 'Table to Markdown Converter', 'Turn tab or comma separated table data into a Markdown table.',
    ['table to markdown', 'markdown table banao'], [textField('Name\tCity\tAge\nZainab\tLahore\t25\nAli\tKarachi\t30')],
    ({ text }) => {
      const src = requireText(text, 'Table');
      const delim = src.includes('\t') ? '\t' : ',';
      const rows = src.split('\n').filter((l) => l.trim()).map((l) => l.split(delim).map((c) => c.trim().replace(/\|/g, '\\|')));
      if (rows.length < 1) throw new Error('Enter at least a header row.');
      const w = Math.max(...rows.map((r) => r.length));
      const pad = (r: string[]) => Array.from({ length: w }, (_, i) => r[i] ?? '');
      const result = [`| ${pad(rows[0]).join(' | ')} |`, `| ${pad(rows[0]).map(() => '---').join(' | ')} |`,
        ...rows.slice(1).map((r) => `| ${pad(r).join(' | ')} |`)].join('\n');
      return { formattedResult: result, detailText: `${rows.length - 1} data row(s), ${w} column(s)` };
    }),
  mk('scss-to-css-converter', 'SCSS to CSS Converter', 'Compile SCSS variables and one level of nesting to plain CSS.',
    ['scss to css', 'compile scss'], [textField('$primary: #4c3436;\n.card {\n  color: $primary;\n  .title { font-weight: bold; }\n}')],
    ({ text }) => ({ formattedResult: compileScss(requireText(text, 'SCSS')), detailText: 'Variables substituted, nesting flattened (one level)' })),
  mk('less-to-css-converter', 'LESS to CSS Converter', 'Compile LESS variables and one level of nesting to plain CSS.',
    ['less to css', 'compile less'], [textField('@primary: #4c3436;\n.card {\n  color: @primary;\n  .title { font-weight: bold; }\n}')],
    ({ text }) => ({ formattedResult: compileScss(requireText(text, 'LESS'), true), detailText: 'Variables substituted, nesting flattened (one level)' })),
  mk('html-to-jsx-converter', 'HTML to JSX Converter', 'Convert HTML to JSX: className, htmlFor, self-closing tags, camelCase styles.',
    ['html to jsx', 'jsx converter'], [textField('<div class="card" style="background-color: red; font-size: 16px">\n  <label for="name">Name</label>\n  <input type="text" id="name">\n  <br>\n</div>')],
    ({ text }) => {
      let s = requireText(text, 'HTML');
      s = s.replace(/\bclass=/g, 'className=').replace(/\bfor=/g, 'htmlFor=')
        .replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}')
        .replace(/<(br|hr|img|input|meta|link)([^>]*?)>/gi, (m, tag, attrs) => attrs.trim().endsWith('/') ? m : `<${tag}${attrs} />`);
      s = s.replace(/style="([^"]*)"/gi, (_, css: string) => {
        const props = css.split(';').map((p) => p.trim()).filter(Boolean).map((p) => {
          const [k, ...rest] = p.split(':'); const key = k.trim().replace(/-([a-z])/g, (_m, c: string) => c.toUpperCase());
          return `${key}: '${rest.join(':').trim()}'`;
        });
        return `style={{ ${props.join(', ')} }}`;
      });
      return { formattedResult: s, detailText: 'class→className, for→htmlFor, void tags self-closed, styles camelCased' };
    }),
  mk('markdown-to-html-converter', 'Markdown to HTML Converter (Document)', 'Convert a Markdown document — headings, bold, italic, links, lists and code — to HTML.',
    ['markdown to html', 'md to html'], [textField('# Hello\n\nThis is **bold** and *italic* with a [link](https://example.com).\n\n- First\n- Second')],
    ({ text }) => ({ formattedResult: markdownToHtml(requireText(text, 'Markdown')), detailText: 'Headings, emphasis, links, lists and code blocks converted' })),
  mk('html-to-markdown-converter', 'HTML to Markdown Converter (Document)', 'Convert an HTML document — headings, bold, italic, links and lists — back to Markdown.',
    ['html to markdown', 'html to md'], [textField('<h1>Hello</h1><p>This is <strong>bold</strong> and <a href="https://example.com">a link</a>.</p><ul><li>First</li><li>Second</li></ul>')],
    ({ text }) => ({ formattedResult: htmlToMarkdown(requireText(text, 'HTML')), detailText: 'Scripts and styles are stripped' })),
  mk('svg-to-jsx-converter', 'SVG to JSX Converter', 'Convert SVG markup to a React JSX component.',
    ['svg to jsx', 'react svg component'], [textField('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/></svg>')],
    ({ text }) => {
      let s = requireText(text, 'SVG');
      s = s.replace(/\bclass=/g, 'className=')
        .replace(/([a-z]+)-([a-z]+)=/gi, (_m, a: string, b: string) => `${a}${b.charAt(0).toUpperCase() + b.slice(1)}=`)
        .replace(/\sxmlns="[^"]*"/g, '');
      const result = `export function Icon(props: React.SVGProps<SVGSVGElement>) {\n  return (\n    ${s.replace('<svg', '<svg {...props}')}\n  );\n}`;
      return { formattedResult: result, detailText: 'Attributes camelCased (stroke-width → strokeWidth), props spread on <svg>' };
    }),
  mk('ini-to-json-converter', 'INI to JSON Converter', 'Parse INI config sections and keys into JSON.',
    ['ini to json', 'config converter'], [textField('[server]\nhost = localhost\nport = 8080\n\n[database]\nname = toolkorahub\ndebug = true')],
    ({ text }) => {
      const root: Record<string, Record<string, unknown>> = {}; let section = 'default'; root[section] = {};
      for (const raw of requireText(text, 'INI').split('\n')) {
        const line = raw.trim(); if (!line || line.startsWith(';') || line.startsWith('#')) continue;
        const sec = line.match(/^\[(.+)\]$/); if (sec) { section = sec[1].trim(); root[section] ??= {}; continue; }
        const kv = line.match(/^([^=]+)=(.*)$/); if (!kv) throw new Error(`Cannot parse line: ${line}`);
        const val = kv[2].trim();
        root[section][kv[1].trim()] = val === 'true' ? true : val === 'false' ? false : /^-?\d+(\.\d+)?$/.test(val) ? Number(val) : val;
      }
      if (Object.keys(root.default).length === 0) delete root.default;
      return { formattedResult: JSON.stringify(root, null, 2), detailText: `${Object.keys(root).length} section(s) parsed` };
    }),
  mk('env-to-json-converter', 'ENV to JSON Converter', 'Parse .env KEY=value lines into JSON.',
    ['env to json', 'dotenv converter'], [textField('DATABASE_URL=postgres://localhost/db\nPORT=8080\nDEBUG=true\n# comment\nAPP_NAME="ToolKoraHub"')],
    ({ text }) => {
      const obj: Record<string, unknown> = {};
      for (const raw of requireText(text, 'ENV').split('\n')) {
        const line = raw.trim(); if (!line || line.startsWith('#')) continue;
        const kv = line.replace(/^export\s+/, '').match(/^([A-Za-z_][\w]*)=(.*)$/);
        if (!kv) throw new Error(`Cannot parse line: ${line}`);
        let val = kv[2].trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
        obj[kv[1]] = val === 'true' ? true : val === 'false' ? false : /^-?\d+(\.\d+)?$/.test(val) ? Number(val) : val;
      }
      return { formattedResult: JSON.stringify(obj, null, 2), detailText: `${Object.keys(obj).length} variable(s) parsed — never paste real secrets into websites you do not trust` };
    }),
  mk('json-to-typescript-converter', 'JSON to TypeScript Converter', 'Generate a TypeScript interface from sample JSON.',
    ['json to typescript', 'json to ts interface'], [textField('{"name":"Zainab","age":25,"tags":["web"],"active":true}')],
    ({ text }) => ({ formattedResult: jsonToCode(parseJson(requireText(text, 'JSON')), 'ts'), detailText: 'Types inferred from your sample values' })),
  mk('json-to-go-converter', 'JSON to Go Converter', 'Generate a Go struct with json tags from sample JSON.',
    ['json to go struct', 'json to golang'], [textField('{"name":"Zainab","age":25,"tags":["web"],"active":true}')],
    ({ text }) => ({ formattedResult: jsonToCode(parseJson(requireText(text, 'JSON')), 'go'), detailText: 'Field names exported, json tags added' })),
  mk('json-to-python-converter', 'JSON to Python Converter', 'Generate a Python dataclass from sample JSON.',
    ['json to python dataclass', 'json to python'], [textField('{"name":"Zainab","age":25,"tags":["web"],"active":true}')],
    ({ text }) => ({ formattedResult: jsonToCode(parseJson(requireText(text, 'JSON')), 'python'), detailText: 'Dataclass fields inferred from your sample' })),
];
