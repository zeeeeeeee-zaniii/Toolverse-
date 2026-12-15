import type { TextToolSpec } from '../text-utilities/template.ts';
import type { FileToolSpec } from '../file-utilities/template.ts';
import { bytesToBase64, base64ToBytes, formatBytes } from '../../lib/pdfBytes.ts';

// Step 88 — remaining strict worth-it mega tools only (owner order: sirf
// mega file tools, zero calculators). 43 exact-CSV browser slugs, real
// browser-side processing, no fake/demo/filler/matrix, no new dependency,
// existing shells/classes only — no UI/UX design change.
type Field = TextToolSpec['fields'][number];
type Compute = TextToolSpec['compute'];
const t = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const a = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Tool)`, summaryEn,
    summaryUr: 'براؤزر میں مفت ٹول — کچھ بھی اپلوڈ نہیں ہوتا، 0 بائٹس۔',
    methodText, keywords, fields, compute };
}
const req = (v: string | number, label: string): string => {
  const s = String(v ?? '').trim();
  if (!s) throw new Error(`${label} is required.`);
  return s;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lines = (v: string | number, label: string): string[] => {
  const xs = req(v, label).split('\n').map((s) => s.trim()).filter(Boolean);
  if (!xs.length) throw new Error(`${label}: add at least one line.`);
  return xs;
};
function parseJson(v: string | number, label = 'JSON'): unknown {
  try { return JSON.parse(req(v, label)); }
  catch { throw new Error(`That is not valid ${label} — check commas and quotes.`); }
}
const SAMPLE_JSON = '{\n  "name": "ToolKoraHub",\n  "owner": "Zainab Fatima",\n  "tools": 4800,\n  "free": true,\n  "languages": ["en", "ur"]\n}';
const enc = new TextEncoder(); const dec = new TextDecoder();
const toHex = (b: Uint8Array) => [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
function fromHexOrB64(v: string | number, label: string): Uint8Array {
  const s = req(v, label).replace(/\s+/g, '');
  if (/^[0-9a-fA-F]+$/.test(s) && s.length % 2 === 0)
    return new Uint8Array(s.match(/../g)!.map((h) => parseInt(h, 16)));
  try { return base64ToBytes(s); } catch { throw new Error(`${label} must be hex or base64 bytes.`); }
}
const bytesOut = (b: Uint8Array, what: string) =>
  out(`Hex (${b.length} bytes):\n${toHex(b)}\n\nBase64:\n${bytesToBase64(b)}`, what);

/* ---------- config-language literal parser (Dhall/Nickel/Cue/Jsonnet/
   Starlark/Rego/OPA/Pkl/Ion data literals: objects, lists, strings,
   numbers, booleans, null — expressions/functions are rejected honestly) ---------- */
class LiteralParser {
  private pos = 0;
  constructor(private src: string, private lang: string) {}
  private err(msg: string): Error {
    return new Error(`${this.lang}: ${msg} (near "${this.src.slice(this.pos, this.pos + 24).replace(/\n/g, ' ')}"). Only data literals are supported — no functions/expressions.`);
  }
  private skipWs(): void {
    for (;;) {
      while (this.pos < this.src.length && /[\s;]/.test(this.src[this.pos])) this.pos++;
      if (this.src.startsWith('//', this.pos) || this.src.startsWith('--', this.pos) || this.src[this.pos] === '#') {
        while (this.pos < this.src.length && this.src[this.pos] !== '\n') this.pos++;
      } else if (this.src.startsWith('/*', this.pos) || this.src.startsWith('{-', this.pos)) {
        const end = this.src.startsWith('/*', this.pos) ? '*/' : '-}';
        const close = this.src.indexOf(end, this.pos + 2);
        if (close < 0) throw this.err('unterminated comment');
        this.pos = close + 2;
      } else return;
    }
  }
  private peek(): string { this.skipWs(); return this.src[this.pos] ?? ''; }
  private eat(ch: string): boolean {
    this.skipWs();
    if (this.src[this.pos] === ch) { this.pos++; return true; }
    return false;
  }
  private expect(ch: string): void {
    if (!this.eat(ch)) throw this.err(`expected "${ch}"`);
  }
  private ident(): string {
    this.skipWs();
    const m = /^[A-Za-z_$][A-Za-z0-9_$-]*/.exec(this.src.slice(this.pos));
    if (!m) throw this.err('expected a name');
    this.pos += m[0].length;
    return m[0];
  }
  private string(): string {
    this.skipWs();
    const quote = this.src[this.pos];
    if (this.src.startsWith('"""', this.pos) || this.src.startsWith("'''", this.pos)) {
      const q = this.src.slice(this.pos, this.pos + 3);
      const end = this.src.indexOf(q, this.pos + 3);
      if (end < 0) throw this.err('unterminated string');
      const raw = this.src.slice(this.pos + 3, end);
      this.pos = end + 3;
      return raw.replace(/^\n/, '').replace(/\n[ \t]*$/, '');
    }
    if (quote === '`') {
      const end = this.src.indexOf('`', this.pos + 1);
      if (end < 0) throw this.err('unterminated string');
      const raw = this.src.slice(this.pos + 1, end);
      this.pos = end + 1;
      return raw;
    }
    if (quote !== '"' && quote !== "'") throw this.err('expected a string');
    let i = this.pos + 1; let raw = '';
    while (i < this.src.length) {
      const ch = this.src[i];
      if (ch === '\\') { raw += this.src.slice(i, i + 2); i += 2; continue; }
      if (ch === quote) break;
      if (ch === '\n') throw this.err('unterminated string');
      raw += ch; i++;
    }
    if (i >= this.src.length) throw this.err('unterminated string');
    this.pos = i + 1;
    if (quote === '"') {
      try { return JSON.parse(`"${raw.replace(/\$\{/g, '\\u0024{').replace(/%%\{/g, '%{')}"`) as string; }
      catch { return raw.replace(/\\(.)/g, '$1'); }
    }
    return raw.replace(/\\'/g, "'").replace(/\\\\/g, '\\').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
  }
  value(): unknown {
    const ch = this.peek();
    if (ch === '{') return this.object();
    if (ch === '[') return this.array();
    if (ch === '(') {
      this.pos++;
      const v = this.value();
      if (this.eat(':')) { // Dhall type annotation, e.g. ([] : List Text)
        while (this.pos < this.src.length && this.src[this.pos] !== ')') this.pos++;
      }
      this.expect(')');
      return v;
    }
    if (ch === '"' || ch === "'" || ch === '`') return this.string();
    if (/[0-9]/.test(ch) || (ch === '-' && /[0-9]/.test(this.src[this.pos + 1] ?? ''))) {
      const m = /^-?(?:0[xX][0-9a-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)/.exec(this.src.slice(this.pos));
      if (!m) throw this.err('bad number');
      this.pos += m[0].length;
      const text = m[0].replace(/_/g, '');
      return /^0[xX]/.test(text.replace('-', '')) ? parseInt(text, 16) : Number(text);
    }
    // Ion annotation: name::value — keep the value
    const save = this.pos;
    const name = this.ident();
    this.skipWs();
    if (this.src.startsWith('::', this.pos)) { this.pos += 2; return this.value(); }
    if (name === 'List' && this.peek() === '(') { // Pkl List(...)
      this.pos++;
      const items: unknown[] = [];
      while (this.peek() !== ')') {
        items.push(this.value());
        if (!this.eat(',')) break;
      }
      this.expect(')');
      return items;
    }
    if (name === 'new' && this.peek() === '{') return this.object(); // Pkl new { ... }
    if (['true', 'True'].includes(name)) return true;
    if (['false', 'False'].includes(name)) return false;
    if (['null', 'None', 'nil'].includes(name)) return null;
    if (this.lang === 'Ion') return name; // Ion symbol
    this.pos = save;
    throw this.err(`unsupported expression starting with "${name}"`);
  }
  private array(): unknown[] {
    this.expect('[');
    const items: unknown[] = [];
    while (this.peek() !== ']') {
      items.push(this.value());
      if (!this.eat(',')) break;
      if (this.peek() === ']') break;
    }
    this.expect(']');
    return items;
  }
  private entry(): [string, unknown] {
    this.skipWs();
    const ch = this.src[this.pos];
    const key = (ch === '"' || ch === "'") ? this.string() : this.ident();
    this.skipWs();
    if (this.src[this.pos] === '|') { // Nickel contract: name | String = value
      while (this.pos < this.src.length && this.src[this.pos] !== '=') this.pos++;
    }
    if (this.src.startsWith(':=', this.pos)) this.pos += 2;
    else if (!this.eat('=') && !this.eat(':')) throw this.err(`expected "=" or ":" after "${key}"`);
    return [key, this.value()];
  }
  object(): Record<string, unknown> {
    this.expect('{');
    const obj: Record<string, unknown> = {};
    while (this.peek() !== '}') {
      const [k, v] = this.entry();
      obj[k] = v;
      this.eat(',');
      if (this.peek() === '}') break;
    }
    this.expect('}');
    return obj;
  }
  /** Top-level assignments without braces (Cue struct / Pkl module). */
  topLevel(): Record<string, unknown> {
    const obj: Record<string, unknown> = {};
    while (this.peek() !== '') {
      const [k, v] = this.entry();
      obj[k] = v;
      this.eat(',');
    }
    if (!Object.keys(obj).length) throw this.err('nothing found');
    return obj;
  }
  /** Rego/OPA module: package line + config := { ... } (or a bare object). */
  rego(): unknown {
    this.skipWs();
    if (this.peek() === '{') return this.value();
    let name = this.ident();
    if (name === 'package') {
      while (this.pos < this.src.length && this.src[this.pos] !== '\n') this.pos++;
      name = this.ident();
    }
    this.skipWs();
    if (this.src.startsWith(':=', this.pos)) this.pos += 2;
    else if (!this.eat('=')) throw this.err('expected ":=" after the rule name');
    void name;
    return this.value();
  }
  done(): void {
    if (this.peek() !== '') throw this.err('unexpected trailing content');
  }
}
function parseLiteral(src: string, lang: string, mode: 'value' | 'top' | 'rego'): unknown {
  const p = new LiteralParser(src, lang);
  const v = mode === 'top' ? p.topLevel() : mode === 'rego' ? p.rego() : p.value();
  p.done();
  return v;
}
const isObj = (v: unknown): v is Record<string, unknown> =>
  v !== null && typeof v === 'object' && !Array.isArray(v);
const identKey = (k: string) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k);
function emitLiteral(v: unknown, lang: string, indent: number): string {
  const pad = '  '.repeat(indent); const padIn = '  '.repeat(indent + 1);
  const str = (s: string): string => {
    let q = JSON.stringify(s);
    if (lang === 'Dhall') q = q.replace(/\$\{/g, '\\u0024{');
    if (lang === 'Nickel') q = q.replace(/%\{/g, '%%{');
    if (lang === 'Pkl') q = q.replace(/\\\(/g, '\\\\(');
    return q;
  };
  if (typeof v === 'string') return str(v);
  if (typeof v === 'number') {
    if (!Number.isFinite(v)) throw new Error('Non-finite numbers cannot be written as a literal.');
    return String(v);
  }
  if (typeof v === 'boolean')
    return ['Dhall', 'Starlark'].includes(lang) ? (v ? 'True' : 'False') : String(v);
  if (v === null) return lang === 'Starlark' ? 'None' : 'null';
  if (Array.isArray(v)) {
    if (lang === 'Pkl')
      return `List(${v.map((x) => emitLiteral(x, lang, indent)).join(', ')})`;
    if (!v.length) return lang === 'Dhall' ? '([] : List Text)' : '[]';
    const items = v.map((x) => padIn + emitLiteral(x, lang, indent + 1));
    return `[\n${items.join(',\n')}\n${pad}]`;
  }
  if (isObj(v)) {
    const entries = Object.entries(v);
    if (!entries.length) return lang === 'Pkl' ? 'new {}' : '{}';
    const sep = ['Dhall', 'Nickel', 'Pkl'].includes(lang) ? ' = ' : ': ';
    const key = (k: string): string => {
      if (lang === 'Starlark' || lang === 'Rego' || lang === 'OPA') return str(k);
      return identKey(k) ? k : str(k);
    };
    const body = entries.map(([k, x]) => `${padIn}${key(k)}${sep}${emitLiteral(x, lang, indent + 1)}`);
    const joiner = lang === 'Cue' ? '\n' : ',\n';
    const open = lang === 'Pkl' && indent > 0 ? 'new {\n' : '{\n';
    return `${open}${body.join(joiner)}${lang === 'Cue' ? '' : ''}\n${pad}}`;
  }
  throw new Error('Unsupported JSON value.');
}
function jsonToConfig(lang: string): Compute {
  return (values) => {
    const data = parseJson(values.json);
    let text: string;
    if ((lang === 'Cue' || lang === 'Pkl') && isObj(data)) {
      const sep = lang === 'Pkl' ? ' = ' : ': ';
      text = Object.entries(data)
        .map(([k, x]) => `${identKey(k) ? k : JSON.stringify(k)}${sep}${emitLiteral(x, lang, 0)}`)
        .join('\n');
    } else if (lang === 'Rego' || lang === 'OPA') {
      text = `package toolkorahub\n\nconfig := ${emitLiteral(data, lang, 0)}`;
    } else {
      text = emitLiteral(data, lang, 0);
    }
    return out(text, lang === 'OPA'
      ? 'OPA policies/data are written in Rego — this is the config rule'
      : `${lang} data literal — paste it into your ${lang} file`);
  };
}
function configToJson(lang: string, mode: 'value' | 'top' | 'rego', sample: string): Compute {
  return (values) => {
    const data = parseLiteral(req(values.code, lang), lang, mode);
    return out(JSON.stringify(data, null, 2),
      `${lang} data literal converted to JSON (expressions/functions are not evaluated)`);
  };
  void sample;
}
const CONFIG_SAMPLES: Record<string, string> = {
  Dhall: '{\n  name = "ToolKoraHub",\n  owner = "Zainab Fatima",\n  tools = 4800,\n  free = True,\n  languages = [ "en", "ur" ]\n}',
  Nickel: '{\n  name = "ToolKoraHub",\n  owner = "Zainab Fatima",\n  tools = 4800,\n  free = true,\n  languages = ["en", "ur"]\n}',
  Cue: 'name: "ToolKoraHub"\nowner: "Zainab Fatima"\ntools: 4800\nfree: true\nlanguages: ["en", "ur"]',
  Jsonnet: "{\n  name: 'ToolKoraHub',\n  owner: 'Zainab Fatima',\n  tools: 4800,\n  free: true,\n  languages: ['en', 'ur'],\n}",
  Starlark: '{\n  "name": "ToolKoraHub",\n  "owner": "Zainab Fatima",\n  "tools": 4800,\n  "free": True,\n  "languages": ["en", "ur"]\n}',
  Rego: 'package toolkorahub\n\nconfig := {\n  "name": "ToolKoraHub",\n  "owner": "Zainab Fatima",\n  "tools": 4800,\n  "free": true,\n  "languages": ["en", "ur"]\n}',
  OPA: 'package toolkorahub\n\nconfig := {\n  "name": "ToolKoraHub",\n  "owner": "Zainab Fatima",\n  "tools": 4800,\n  "free": true,\n  "languages": ["en", "ur"]\n}',
  Pkl: 'name = "ToolKoraHub"\nowner = "Zainab Fatima"\ntools = 4800\nfree = true\nlanguages = List("en", "ur")',
  Ion: '{\n  name: "ToolKoraHub",\n  owner: "Zainab Fatima",\n  tools: 4800,\n  free: true,\n  languages: ["en", "ur"]\n}',
};
function configPair(lang: string, mode: 'value' | 'top' | 'rego'): TextToolSpec[] {
  const slug = lang.toLowerCase();
  return [
    mk(`json-to-${slug}-converter`, `JSON to ${lang} Converter`,
      `Convert JSON data into a ${lang} data literal.`,
      [`json to ${slug}`, `${slug} config banao`],
      [a('json', 'JSON', SAMPLE_JSON)], jsonToConfig(lang),
      `JSON value written as ${lang} literal`),
    mk(`${slug}-to-json-converter`, `${lang} to JSON Converter`,
      `Convert a ${lang} data literal back into JSON.`,
      [`${slug} to json`, `${slug} parho`],
      [a('code', lang, CONFIG_SAMPLES[lang])], configToJson(lang, mode, CONFIG_SAMPLES[lang]),
      `${lang} literal parsed to JSON`),
  ];
}

/* ---------- Cedar policy <-> JSON (documented policy subset) ---------- */
interface CedarEntity { type: string; id: string }
function cedarEntity(v: unknown, role: string): string {
  if (typeof v === 'string' && ['principal', 'action', 'resource'].includes(v)) return v;
  if (isObj(v) && typeof v.type === 'string' && typeof v.id === 'string')
    return `${v.type}::${JSON.stringify(v.id)}`;
  throw new Error(`Cedar ${role} must be "${role}" or {"type": "...", "id": "..."}.`);
}
const cedarTools: TextToolSpec[] = [
  mk('json-to-cedar-converter', 'JSON to Cedar Converter',
    'Convert a JSON policy description into Cedar policy language.',
    ['json to cedar', 'cedar policy banao'],
    [a('json', 'JSON policy', '{\n  "effect": "permit",\n  "principal": {"type": "User", "id": "zainab"},\n  "action": {"type": "Action", "id": "view"},\n  "resource": {"type": "Photo", "id": "toolkorahub-1"},\n  "conditions": [{"kind": "when", "expr": "context.mfa == true"}]\n}')],
    ({ json }) => {
      const p = parseJson(json, 'JSON policy');
      if (!isObj(p)) throw new Error('JSON policy must be an object with effect/principal/action/resource.');
      const effect = String(p.effect ?? 'permit');
      if (!['permit', 'forbid'].includes(effect)) throw new Error('effect must be "permit" or "forbid".');
      const head = `${effect}(\n  principal == ${cedarEntity(p.principal, 'principal')},\n  action == ${cedarEntity(p.action, 'action')},\n  resource == ${cedarEntity(p.resource, 'resource')}\n)`;
      const conds = Array.isArray(p.conditions) ? p.conditions : [];
      const tail = conds.map((c) => {
        if (!isObj(c) || !['when', 'unless'].includes(String(c.kind)) || typeof c.expr !== 'string')
          throw new Error('Each condition needs {"kind": "when"|"unless", "expr": "..."}.');
        return `${c.kind} { ${c.expr} }`;
      }).join('\n');
      return out(tail ? `${head}\n${tail};` : `${head};`,
        'Cedar policy — principal/action/resource scope plus when/unless conditions');
    }, 'JSON policy description to Cedar policy text'),
  mk('cedar-to-json-converter', 'Cedar to JSON Converter',
    'Convert a Cedar policy into a JSON policy description.',
    ['cedar to json', 'cedar policy parho'],
    [a('code', 'Cedar policy', 'permit(\n  principal == User::"zainab",\n  action == Action::"view",\n  resource == Photo::"toolkorahub-1"\n)\nwhen { context.mfa == true };')],
    ({ code }) => {
      const src = req(code, 'Cedar policy');
      const head = /^\s*(permit|forbid)\s*\(([\s\S]*?)\)\s*(when|unless|;|$)/.exec(src);
      if (!head) throw new Error('That does not look like a Cedar permit/forbid policy.');
      const scope: Record<string, unknown> = { effect: head[1] };
      for (const role of ['principal', 'action', 'resource']) {
        const m = new RegExp(`${role}\\s*==\\s*([A-Za-z_][\\w:]*)::"((?:[^"\\\\]|\\\\.)*)"`).exec(head[2]);
        if (m) scope[role] = { type: m[1], id: JSON.parse(`"${m[2]}"`) as string };
        else if (new RegExp(`\\b${role}\\b`).test(head[2])) scope[role] = role;
        else throw new Error(`Cedar scope is missing ${role}.`);
      }
      const conditions: Array<{ kind: string; expr: string }> = [];
      const condRe = /\b(when|unless)\s*\{([\s\S]*?)\}\s*(?=when|unless|;|$)/g;
      let cm: RegExpExecArray | null;
      while ((cm = condRe.exec(src)) !== null)
        conditions.push({ kind: cm[1], expr: cm[2].trim().replace(/\s+/g, ' ') });
      if (conditions.length) scope.conditions = conditions;
      return out(JSON.stringify(scope, null, 2),
        'Cedar scope + conditions as JSON (single-policy subset)');
    }, 'Cedar policy text parsed to JSON description'),
];

/* ---------- Smile binary JSON (spec tokens, no shared references emitted;
   decoder also resolves shared name/value references) ---------- */
function smileVInt(zz: bigint): number[] {
  const groups: number[] = [Number(zz & 63n)];
  let rest = zz >> 6n;
  while (rest > 0n) { groups.push(Number(rest & 127n)); rest >>= 7n; }
  groups.reverse();
  return groups.map((g, i) => (i === groups.length - 1 ? g | 0x80 : g));
}
function smileEncode(v: unknown, bytes: number[]): void {
  if (v === null) { bytes.push(0x21); return; }
  if (v === false) { bytes.push(0x22); return; }
  if (v === true) { bytes.push(0x23); return; }
  if (typeof v === 'number') {
    if (Number.isInteger(v) && v >= -16 && v <= 15) {
      bytes.push(0xc0 + ((v << 1) ^ (v >> 31)));
    } else if (Number.isInteger(v) && Math.abs(v) <= Number.MAX_SAFE_INTEGER) {
      const zz = v >= 0 ? BigInt(v) * 2n : BigInt(-v) * 2n - 1n;
      bytes.push(0x24, ...smileVInt(zz));
    } else {
      const buf = new DataView(new ArrayBuffer(8));
      buf.setFloat64(0, v);
      let bits = buf.getBigUint64(0);
      const groups: number[] = [];
      for (let i = 0; i < 9; i++) { groups.push(Number(bits & 127n)); bits >>= 7n; }
      groups.push(Number(bits & 1n));
      bytes.push(0x29, ...groups.reverse());
    }
    return;
  }
  if (typeof v === 'string') {
    const utf8 = enc.encode(v);
    const ascii = utf8.every((b) => b < 128);
    if (!utf8.length) bytes.push(0x20);
    else if (ascii && utf8.length <= 32) bytes.push(0x40 + utf8.length - 1, ...utf8);
    else if (ascii && utf8.length <= 64) bytes.push(0x60 + utf8.length - 33, ...utf8);
    else if (!ascii && utf8.length >= 2 && utf8.length <= 33) bytes.push(0x80 + utf8.length - 2, ...utf8);
    else if (!ascii && utf8.length <= 65) bytes.push(0xa0 + utf8.length - 34, ...utf8);
    else bytes.push(ascii ? 0xe0 : 0xe4, ...utf8, 0xfc);
    return;
  }
  if (Array.isArray(v)) {
    bytes.push(0xf8);
    for (const x of v) smileEncode(x, bytes);
    bytes.push(0xf9);
    return;
  }
  if (isObj(v)) {
    bytes.push(0xfa);
    for (const [k, x] of Object.entries(v)) {
      const kb = enc.encode(k);
      const ascii = kb.every((b) => b < 128);
      if (!kb.length) bytes.push(0x20);
      else if (ascii && kb.length <= 64) bytes.push(0x80 + kb.length - 1, ...kb);
      else if (!ascii && kb.length >= 2 && kb.length <= 57) bytes.push(0xc0 + kb.length - 2, ...kb);
      else bytes.push(0x34, ...kb, 0xfc);
      smileEncode(x, bytes);
    }
    bytes.push(0xfb);
    return;
  }
  throw new Error('Unsupported JSON value for Smile.');
}
function smileDecode(bytes: Uint8Array): unknown {
  let pos = 0;
  if (bytes.length >= 4 && bytes[0] === 0x3a && bytes[1] === 0x29 && bytes[2] === 0x0a) pos = 4;
  const sharedNames: string[] = []; const sharedValues: string[] = [];
  const remember = (list: string[], s: string) => {
    if (list.length >= 1024) list.length = 0;
    list.push(s);
  };
  const readVInt = (): bigint => {
    let result = 0n;
    for (;;) {
      if (pos >= bytes.length) throw new Error('Truncated Smile number.');
      const b = bytes[pos++];
      if (b & 0x80) return (result << 6n) | BigInt(b & 63);
      result = (result << 7n) | BigInt(b & 127);
    }
  };
  const unzigzag = (zz: bigint): number => Number(zz % 2n === 0n ? zz / 2n : -(zz + 1n) / 2n);
  const readStringBytes = (len: number): string => {
    const s = dec.decode(bytes.subarray(pos, pos + len));
    pos += len;
    return s;
  };
  const readLongString = (): string => {
    const end = bytes.indexOf(0xfc, pos);
    if (end < 0) throw new Error('Truncated Smile long string.');
    const s = dec.decode(bytes.subarray(pos, end));
    pos = end + 1;
    return s;
  };
  const value = (): unknown => {
    if (pos >= bytes.length) throw new Error('Truncated Smile data.');
    const tok = bytes[pos++];
    if (tok >= 0x01 && tok <= 0x1f) {
      const s = sharedValues[tok - 1];
      if (s === undefined) throw new Error('Smile shared value reference not found.');
      return s;
    }
    if (tok === 0x20) return '';
    if (tok === 0x21) return null;
    if (tok === 0x22) return false;
    if (tok === 0x23) return true;
    if (tok === 0x24 || tok === 0x25) return unzigzag(readVInt());
    if (tok === 0x28 || tok === 0x29) {
      const count = tok === 0x28 ? 5 : 10;
      let bits = 0n;
      for (let i = 0; i < count; i++) bits = (bits << 7n) | BigInt(bytes[pos++] & 127);
      const buf = new DataView(new ArrayBuffer(8));
      if (tok === 0x28) { buf.setUint32(0, Number(bits & 0xffffffffn)); return buf.getFloat32(0); }
      buf.setBigUint64(0, bits);
      return buf.getFloat64(0);
    }
    if (tok >= 0x40 && tok <= 0x5f) { const s = readStringBytes(tok - 0x40 + 1); remember(sharedValues, s); return s; }
    if (tok >= 0x60 && tok <= 0x7f) { const s = readStringBytes(tok - 0x60 + 33); remember(sharedValues, s); return s; }
    if (tok >= 0x80 && tok <= 0x9f) { const s = readStringBytes(tok - 0x80 + 2); remember(sharedValues, s); return s; }
    if (tok >= 0xa0 && tok <= 0xbf) { const s = readStringBytes(tok - 0xa0 + 34); remember(sharedValues, s); return s; }
    if (tok >= 0xc0 && tok <= 0xdf) return unzigzag(BigInt(tok - 0xc0));
    if (tok === 0xe0 || tok === 0xe4) return readLongString();
    if (tok >= 0xec && tok <= 0xef) {
      const idx = ((tok & 3) << 8) | bytes[pos++];
      const s = sharedValues[idx];
      if (s === undefined) throw new Error('Smile shared value reference not found.');
      return s;
    }
    if (tok === 0xf8) {
      const items: unknown[] = [];
      while (bytes[pos] !== 0xf9) {
        if (pos >= bytes.length) throw new Error('Truncated Smile array.');
        items.push(value());
      }
      pos++;
      return items;
    }
    if (tok === 0xfa) {
      const obj: Record<string, unknown> = {};
      for (;;) {
        if (pos >= bytes.length) throw new Error('Truncated Smile object.');
        const kt = bytes[pos++];
        if (kt === 0xfb) break;
        let key: string;
        if (kt === 0x20) key = '';
        else if (kt >= 0x40 && kt <= 0x7f) {
          key = sharedNames[kt - 0x40];
          if (key === undefined) throw new Error('Smile shared name reference not found.');
        } else if (kt >= 0x30 && kt <= 0x33) {
          const idx = ((kt & 3) << 8) | bytes[pos++];
          key = sharedNames[idx];
          if (key === undefined) throw new Error('Smile shared name reference not found.');
        } else if (kt === 0x34) { key = readLongString(); remember(sharedNames, key); }
        else if (kt >= 0x80 && kt <= 0xbf) { key = readStringBytes(kt - 0x80 + 1); remember(sharedNames, key); }
        else if (kt >= 0xc0 && kt <= 0xf7) { key = readStringBytes(kt - 0xc0 + 2); remember(sharedNames, key); }
        else throw new Error(`Unsupported Smile key token 0x${kt.toString(16)}.`);
        obj[key] = value();
      }
      return obj;
    }
    throw new Error(`Unsupported Smile token 0x${tok.toString(16)} (binary/big-number tokens are not decoded here).`);
  };
  const result = value();
  if (pos < bytes.length && bytes[pos] === 0xff) pos++;
  if (pos !== bytes.length) throw new Error('Trailing bytes after the Smile value.');
  return result;
}
const smileTools: TextToolSpec[] = [
  mk('json-to-smile-converter', 'JSON to Smile Converter',
    'Encode JSON as Smile binary JSON (Jackson format), shown as hex/base64.',
    ['json to smile', 'smile binary banao'],
    [a('json', 'JSON', SAMPLE_JSON)],
    ({ json }) => {
      const bytes: number[] = [0x3a, 0x29, 0x0a, 0x00];
      smileEncode(parseJson(json), bytes);
      return bytesOut(new Uint8Array(bytes),
        'Smile header 3a 29 0a 00, spec tokens, no shared references');
    }, 'JSON encoded with Smile spec tokens'),
  mk('smile-to-json-converter', 'Smile to JSON Converter',
    'Decode Smile binary JSON (hex or base64) back into JSON.',
    ['smile to json', 'smile parho'],
    [a('data', 'Smile bytes (hex or base64)', '3a290a00fa836e616d6548546f6f6c7665727365846f776e65724c5a61696e616220466174696d6184746f6f6c7324011680836672656523886c616e677561676573f841656e417572f9fb')],
    ({ data }) => {
      const bytes = fromHexOrB64(data, 'Smile data');
      return out(JSON.stringify(smileDecode(bytes), null, 2),
        `Decoded ${bytes.length} Smile bytes, shared references resolved`);
    }, 'Smile spec tokens decoded to JSON'),
];

/* ---------- JSX -> React.createElement ---------- */
function jsxToJs(src: string): string {
  let i = 0;
  const isIdentStart = (c: string) => /[A-Za-z_$]/.test(c);
  const skipString = (s: string, start: number): number => {
    const q = s[start];
    let j = start + 1;
    while (j < s.length) {
      if (s[j] === '\\') { j += 2; continue; }
      if (q === '`' && s.startsWith('${', j)) { j = skipBraces(s, j + 1); continue; }
      if (s[j] === q) return j + 1;
      j++;
    }
    return j;
  };
  const skipBraces = (s: string, start: number): number => {
    // start points at '{'; returns index just past matching '}'
    let depth = 0; let j = start;
    while (j < s.length) {
      const c = s[j];
      if (c === '"' || c === "'" || c === '`') { j = skipString(s, j); continue; }
      if (s.startsWith('//', j)) { while (j < s.length && s[j] !== '\n') j++; continue; }
      if (s.startsWith('/*', j)) { const e = s.indexOf('*/', j + 2); j = e < 0 ? s.length : e + 2; continue; }
      if (c === '{') depth++;
      else if (c === '}') { depth--; if (!depth) return j + 1; }
      j++;
    }
    throw new Error('JSX: unbalanced { } expression.');
  };
  const transformCode = (code: string): string => {
    // Transform JSX inside a JS snippet (used for {expressions}).
    const savedSrc = src; const savedI = i;
    src = code; i = 0;
    const result = scan();
    src = savedSrc; i = savedI;
    return result;
  };
  const parseElement = (): string => {
    // src[i] === '<'
    i++;
    let tag = '';
    if (src[i] === '>') { i++; tag = 'React.Fragment'; }
    else {
      const m = /^[A-Za-z][A-Za-z0-9_$]*(?:\.[A-Za-z_$][A-Za-z0-9_$]*)*/.exec(src.slice(i));
      if (!m) throw new Error('JSX: expected a tag name after "<".');
      tag = m[0]; i += tag.length;
    }
    const props: string[] = [];
    let selfClosing = false;
    if (tag !== 'React.Fragment') {
      for (;;) {
        while (i < src.length && /\s/.test(src[i])) i++;
        if (src.startsWith('/>', i)) { i += 2; selfClosing = true; break; }
        if (src[i] === '>') { i++; break; }
        if (src[i] === '{') {
          const end = skipBraces(src, i);
          const inner = src.slice(i + 1, end - 1).trim();
          if (!inner.startsWith('...')) throw new Error('JSX: only {...spread} is allowed between attributes.');
          props.push(`...${transformCode(inner.slice(3).trim())}`);
          i = end;
          continue;
        }
        const am = /^[A-Za-z_$][A-Za-z0-9_$-]*/.exec(src.slice(i));
        if (!am) throw new Error(`JSX: bad attribute near "${src.slice(i, i + 20)}".`);
        const name = am[0]; i += name.length;
        while (i < src.length && /\s/.test(src[i])) i++;
        let val = 'true';
        if (src[i] === '=') {
          i++;
          while (i < src.length && /\s/.test(src[i])) i++;
          if (src[i] === '"' || src[i] === "'") {
            const end = skipString(src, i);
            val = JSON.stringify(src.slice(i + 1, end - 1));
            i = end;
          } else if (src[i] === '{') {
            const end = skipBraces(src, i);
            val = transformCode(src.slice(i + 1, end - 1).trim());
            i = end;
          } else throw new Error(`JSX: attribute ${name} needs a quoted value or {expression}.`);
        }
        props.push(`${identKey(name) ? name : JSON.stringify(name)}: ${val}`);
      }
    }
    const tagExpr = tag === 'React.Fragment' || /^[A-Z]/.test(tag) || tag.includes('.')
      ? tag : JSON.stringify(tag);
    const propsExpr = props.length ? `{ ${props.join(', ')} }` : 'null';
    if (selfClosing) return `React.createElement(${tagExpr}, ${propsExpr})`;
    const children: string[] = [];
    for (;;) {
      if (i >= src.length) throw new Error(`JSX: missing closing tag for <${tag}>.`);
      if (src.startsWith('</', i)) {
        const close = /^<\/\s*([A-Za-z][A-Za-z0-9_$.]*)?\s*>/.exec(src.slice(i));
        if (!close) throw new Error('JSX: malformed closing tag.');
        const closeTag = close[1] ?? 'React.Fragment';
        if (closeTag !== tag) throw new Error(`JSX: <${tag}> closed by </${closeTag ?? ''}>.`);
        i += close[0].length;
        break;
      }
      if (src[i] === '{') {
        const end = skipBraces(src, i);
        const inner = src.slice(i + 1, end - 1).trim();
        if (inner && !/^\/\*[\s\S]*\*\/$/.test(inner)) children.push(transformCode(inner));
        i = end;
        continue;
      }
      if (src[i] === '<' && (isIdentStart(src[i + 1] ?? '') || src[i + 1] === '>')) {
        children.push(parseElement());
        continue;
      }
      let j = i;
      while (j < src.length && src[j] !== '<' && src[j] !== '{') j++;
      const rawText = src.slice(i, j);
      const text = /\n/.test(rawText) ? rawText.replace(/\s+/g, ' ').trim() : rawText;
      if (text.trim()) children.push(JSON.stringify(text));
      i = j;
    }
    return `React.createElement(${tagExpr}, ${propsExpr}${children.length ? `, ${children.join(', ')}` : ''})`;
  };
  const scan = (): string => {
    let result = '';
    let prevSignificant = '';
    while (i < src.length) {
      const c = src[i];
      if (c === '"' || c === "'" || c === '`') {
        const end = skipString(src, i);
        result += src.slice(i, end);
        prevSignificant = 'x';
        i = end;
        continue;
      }
      if (src.startsWith('//', i) || src.startsWith('/*', i)) {
        const end = src.startsWith('//', i)
          ? (src.indexOf('\n', i) < 0 ? src.length : src.indexOf('\n', i))
          : (src.indexOf('*/', i + 2) < 0 ? src.length : src.indexOf('*/', i + 2) + 2);
        result += src.slice(i, end);
        i = end;
        continue;
      }
      if (c === '<' && (isIdentStart(src[i + 1] ?? '') || src[i + 1] === '>')
        && (prevSignificant === '' || '(,=:[?!&|;{}>'.includes(prevSignificant)
          || /\breturn\s*$/.test(result) || /=>\s*$/.test(result))) {
        result += parseElement();
        prevSignificant = 'x';
        continue;
      }
      result += c;
      if (!/\s/.test(c)) prevSignificant = c;
      i++;
    }
    return result;
  };
  const result = scan();
  if (!result.includes('React.createElement'))
    throw new Error('No JSX element found — paste JSX like <div className="x">Hello</div>.');
  return result;
}

/* ---------- Developer depth (24) ---------- */
const SAMPLE_UA4 = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
export const developerMega4: TextToolSpec[] = [
  mk('jsx-to-js-converter', 'JSX to JS Converter',
    'Compile JSX into plain JavaScript React.createElement calls.',
    ['jsx to js', 'jsx compile karo', 'react createelement'],
    [a('code', 'JSX code', 'const el = (\n  <div className="card">\n    <h1>Hello {name}</h1>\n    <button onClick={() => save(id)} disabled>Save</button>\n    {items.map((x) => <li key={x.id}>{x.label}</li>)}\n  </div>\n);')],
    ({ code }) => out(jsxToJs(req(code, 'JSX code')),
      'Elements, fragments, spread props and nested JSX compiled — React must be in scope'),
    'JSX element parser to React.createElement'),
  ...configPair('Dhall', 'value'),
  ...configPair('Nickel', 'value'),
  ...configPair('Cue', 'top'),
  ...configPair('Jsonnet', 'value'),
  ...configPair('Starlark', 'value'),
  ...configPair('Rego', 'rego'),
  ...configPair('OPA', 'rego'),
  ...cedarTools,
  ...configPair('Pkl', 'top'),
  ...smileTools,
  ...configPair('Ion', 'value'),
  mk('os-detector', 'OS Detector', 'Detect the operating system from a user-agent string.',
    ['os detector', 'operating system pehchano'],
    [a('ua', 'User agent', SAMPLE_UA4)],
    ({ ua }) => {
      const s = req(ua, 'User agent');
      let os = 'Unknown OS'; let detail = 'No known OS signature in that user agent';
      const win: Record<string, string> = {
        '10.0': 'Windows 10/11', '6.3': 'Windows 8.1', '6.2': 'Windows 8',
        '6.1': 'Windows 7', '6.0': 'Windows Vista', '5.1': 'Windows XP',
      };
      const wm = /Windows NT ([0-9.]+)/.exec(s);
      const android = /Android ([0-9.]+)/.exec(s);
      const ios = /(?:iPhone|iPad|iPod).*?OS ([0-9_]+)/.exec(s);
      const mac = /Mac OS X ([0-9_]+)/.exec(s);
      if (wm) { os = win[wm[1]] ?? `Windows (NT ${wm[1]})`; detail = `Windows NT ${wm[1]}${/Win64|x64/.test(s) ? ', 64-bit' : ''}`; }
      else if (android) { os = `Android ${android[1]}`; detail = /Mobile/.test(s) ? 'Android phone' : 'Android tablet/device'; }
      else if (ios) { os = `iOS ${ios[1].replace(/_/g, '.')}`; detail = /iPad/.test(s) ? 'iPad' : 'iPhone/iPod'; }
      else if (/CrOS/.test(s)) { os = 'ChromeOS'; detail = 'Chromebook signature (CrOS)'; }
      else if (mac) { os = `macOS ${mac[1].replace(/_/g, '.')}`; detail = 'Macintosh signature'; }
      else if (/Ubuntu/.test(s)) { os = 'Ubuntu Linux'; detail = 'Ubuntu signature'; }
      else if (/Linux/.test(s)) { os = 'Linux'; detail = 'Linux signature (distro not named)'; }
      return out(`Operating system: ${os}\n${detail}`, 'Parsed locally from the user-agent string');
    }, 'user-agent OS signature matching'),
];

/* ---------- Design depth (1) ---------- */
const NAMED_COLOURS: Array<[string, string]> = [
  ['black', '#000000'], ['silver', '#c0c0c0'], ['gray', '#808080'], ['white', '#ffffff'],
  ['maroon', '#800000'], ['red', '#ff0000'], ['purple', '#800080'], ['fuchsia', '#ff00ff'],
  ['green', '#008000'], ['lime', '#00ff00'], ['olive', '#808000'], ['yellow', '#ffff00'],
  ['navy', '#000080'], ['blue', '#0000ff'], ['teal', '#008080'], ['aqua', '#00ffff'],
  ['orange', '#ffa500'], ['pink', '#ffc0cb'], ['brown', '#a52a2a'], ['gold', '#ffd700'],
  ['coral', '#ff7f50'], ['salmon', '#fa8072'], ['khaki', '#f0e68c'], ['beige', '#f5f5dc'],
  ['ivory', '#fffff0'], ['turquoise', '#40e0d0'], ['violet', '#ee82ee'], ['indigo', '#4b0082'],
  ['crimson', '#dc143c'], ['tomato', '#ff6347'], ['orchid', '#da70d6'], ['plum', '#dda0dd'],
  ['skyblue', '#87ceeb'], ['steelblue', '#4682b4'], ['seagreen', '#2e8b57'], ['forestgreen', '#228b22'],
  ['darkgreen', '#006400'], ['limegreen', '#32cd32'], ['springgreen', '#00ff7f'], ['darkblue', '#00008b'],
  ['midnightblue', '#191970'], ['royalblue', '#4169e1'], ['cornflowerblue', '#6495ed'], ['deepskyblue', '#00bfff'],
  ['lightblue', '#add8e6'], ['lavender', '#e6e6fa'], ['magenta', '#ff00ff'], ['hotpink', '#ff69b4'],
  ['deeppink', '#ff1493'], ['chocolate', '#d2691e'], ['sienna', '#a0522d'], ['tan', '#d2b48c'],
  ['wheat', '#f5deb3'], ['snow', '#fffafa'], ['mintcream', '#f5fffa'], ['honeydew', '#f0fff0'],
  ['azure', '#f0ffff'], ['aliceblue', '#f0f8ff'], ['ghostwhite', '#f8f8ff'], ['whitesmoke', '#f5f5f5'],
  ['slategray', '#708090'], ['darkgray', '#a9a9a9'], ['lightgray', '#d3d3d3'], ['dimgray', '#696969'],
];
export const designMega4: TextToolSpec[] = [
  mk('hex-to-colour-name-converter', 'HEX to Colour Name Converter',
    'Find the CSS colour name for a hex code, or the nearest named colour.',
    ['hex to colour name', 'rang ka naam', 'hex color name'],
    [t('hex', 'Hex colour', '#14532d')],
    ({ hex }) => {
      let s = req(hex, 'Hex colour').replace(/^#/, '').toLowerCase();
      if (/^[0-9a-f]{3}$/.test(s)) s = s.split('').map((c) => c + c).join('');
      if (!/^[0-9a-f]{6}$/.test(s)) throw new Error('Hex must look like #14532d or #abc.');
      const rgb = [0, 2, 4].map((o) => parseInt(s.slice(o, o + 2), 16));
      const ranked = NAMED_COLOURS.map(([name, code]) => {
        const n = [1, 3, 5].map((o) => parseInt(code.slice(o, o + 2), 16));
        const dist = Math.sqrt(rgb.reduce((sum, v, idx) => sum + (v - n[idx]) ** 2, 0));
        return { name, code, dist };
      }).sort((x, y) => x.dist - y.dist);
      const best = ranked[0];
      return out(
        best.dist === 0
          ? `#${s} is exactly CSS "${best.name}" (${best.code})\nRGB: ${rgb.join(', ')}`
          : `Nearest named colour: ${best.name} (${best.code})\nYour colour: #${s} · RGB ${rgb.join(', ')} · distance ${best.dist.toFixed(1)}\nAlso close: ${ranked.slice(1, 4).map((r) => `${r.name} ${r.code}`).join(' · ')}`,
        'Nearest by RGB distance among CSS named colours');
    }, 'hex parsed, nearest CSS colour name by RGB distance'),
];

/* ---------- Everyday timers (7) ---------- */
const clock = (totalSec: number): string => {
  const s = Math.round(totalSec);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
    : `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
};
const timeOfDay = (d: Date): string =>
  d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const posNum = (v: string | number, label: string, max: number): number => {
  const n = Number(v);
  if (!(n > 0 && n <= max)) throw new Error(`${label} must be between 1 and ${max}.`);
  return n;
};
function intervalPlan(title: string, rounds: Array<[string, number]>, note: string): { formattedResult: string; detailText: string } {
  let at = 0;
  const rows = rounds.map(([label, sec]) => {
    const row = `${clock(at)}  ${label} — ${clock(sec)}`;
    at += sec;
    return row;
  });
  return out(`${title}\n${rows.join('\n')}\n\nTotal: ${clock(at)} · finishes at ${timeOfDay(new Date(Date.now() + at * 1000))} if you start now`, note);
}
export const everydayMega4: TextToolSpec[] = [
  mk('timer', 'Timer', 'Set a countdown timer with halfway and finish times.',
    ['timer', 'countdown timer lagao'],
    [f('minutes', 'Minutes', 25), f('seconds', 'Extra seconds', 0), t('label', 'Timer label', 'Study session')],
    ({ minutes, seconds, label }) => {
      const total = Math.round(Number(minutes) * 60 + Number(seconds));
      if (!(total > 0 && total <= 24 * 3600)) throw new Error('Timer must be between 1 second and 24 hours.');
      const now = new Date();
      const marks = [0.25, 0.5, 0.75, 1].map((frac) =>
        `${Math.round(frac * 100)}% — ${clock(total * frac)} elapsed, at ${timeOfDay(new Date(now.getTime() + total * frac * 1000))}`);
      return out(
        `⏲ ${req(label, 'Label')} — ${clock(total)}\nStarted: ${timeOfDay(now)}\n${marks.join('\n')}\n🔔 Rings at ${timeOfDay(new Date(now.getTime() + total * 1000))}`,
        'Keep this tab open; checkpoints help you pace without watching the clock');
    }, 'countdown duration with checkpoint clock times'),
  mk('nap-timer', 'Nap Timer', 'Pick a nap length and get your wake-up time.',
    ['nap timer', 'neend timer', 'power nap'],
    [f('minutes', 'Nap minutes (20 power nap · 90 full cycle)', 20)],
    ({ minutes }) => {
      const mins = posNum(minutes, 'Nap minutes', 480);
      const now = new Date();
      const wake = new Date(now.getTime() + mins * 60000);
      const verdict = mins <= 30 ? 'Power nap — wake before deep sleep, no grogginess.'
        : mins >= 80 && mins <= 100 ? 'One full sleep cycle — wake refreshed.'
        : mins > 100 ? 'Long nap — set the alarm loud, deep sleep makes waking hard.'
        : 'In-between length — 20 or 90 minutes usually feels better.';
      return out(
        `😴 Nap ${mins} minutes\nSleep now: ${timeOfDay(now)}\n🔔 Wake at: ${timeOfDay(wake)}\n${verdict}\n\nOptions from now: 20 min → ${timeOfDay(new Date(now.getTime() + 20 * 60000))} · 90 min → ${timeOfDay(new Date(now.getTime() + 90 * 60000))}`,
        'Add ~5 minutes to fall asleep when you set your phone alarm');
    }, 'nap length to wake-up clock time'),
  mk('alarm-clock', 'Alarm Clock', 'Set an alarm time and see exactly how long you have.',
    ['alarm clock', 'alarm lagao'],
    [t('time', 'Alarm time (HH:MM, 24h)', '06:30'), t('label', 'Alarm label', 'Fajr and study')],
    ({ time, label }) => {
      const m = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(req(time, 'Alarm time'));
      if (!m) throw new Error('Alarm time must be HH:MM in 24-hour form, like 06:30.');
      const now = new Date();
      const alarm = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Number(m[1]), Number(m[2]));
      if (alarm <= now) alarm.setDate(alarm.getDate() + 1);
      const diffSec = Math.round((alarm.getTime() - now.getTime()) / 1000);
      return out(
        `⏰ ${req(label, 'Label')} — alarm at ${timeOfDay(alarm)}${alarm.getDate() !== now.getDate() ? ' (tomorrow)' : ' (today)'}\nTime from now: ${clock(diffSec)} (${Math.floor(diffSec / 3600)}h ${Math.floor((diffSec % 3600) / 60)}m)\nSleep cycles that fit: about ${(diffSec / 5400).toFixed(1)} × 90 minutes`,
        'Set the same time on your phone too — browser tabs can sleep');
    }, 'next alarm occurrence and time remaining'),
  mk('tabata-timer', 'Tabata Timer', 'Classic Tabata: 20s work, 10s rest, 8 rounds.',
    ['tabata timer', 'tabata workout'],
    [f('rounds', 'Rounds', 8), f('workSec', 'Work seconds', 20), f('restSec', 'Rest seconds', 10),
     t('exercise', 'Exercise', 'Burpees')],
    ({ rounds, workSec, restSec, exercise }) => {
      const r = Math.round(posNum(rounds, 'Rounds', 20));
      const work = posNum(workSec, 'Work seconds', 300);
      const rest = Number(restSec);
      if (!(rest >= 0 && rest <= 300)) throw new Error('Rest seconds must be 0–300.');
      const plan: Array<[string, number]> = [];
      for (let i = 1; i <= r; i++) {
        plan.push([`Round ${i} — ${req(exercise, 'Exercise')} WORK`, work]);
        if (i < r && rest > 0) plan.push([`Round ${i} rest`, rest]);
      }
      return intervalPlan(`🔥 Tabata — ${r} × ${work}s/${rest}s`, plan,
        'All-out effort in work rounds; warm up first');
    }, 'Tabata work/rest round schedule'),
  mk('stretching-timer', 'Stretching Timer', 'Timed stretching routine, hold by hold.',
    ['stretching timer', 'stretch routine'],
    [f('holdSec', 'Hold seconds per stretch', 30),
     a('stretches', 'Stretches (one per line)', 'Neck rolls\nShoulder stretch\nChest opener\nCat-cow\nHamstring stretch\nQuad stretch\nCalf stretch\nChild pose')],
    ({ holdSec, stretches }) => {
      const hold = posNum(holdSec, 'Hold seconds', 600);
      const list = lines(stretches, 'Stretches');
      const plan: Array<[string, number]> = [];
      list.forEach((s, idx) => {
        plan.push([s, hold]);
        if (idx < list.length - 1) plan.push(['Switch / breathe', 5]);
      });
      return intervalPlan(`🧘 Stretching — ${list.length} stretches × ${hold}s`, plan,
        'Gentle pull only, never bounce into pain');
    }, 'stretch hold schedule with switch breaks'),
  mk('yoga-timer', 'Yoga Timer', 'Timed yoga flow, pose by pose with breathing pace.',
    ['yoga timer', 'yoga routine'],
    [f('poseSec', 'Seconds per pose', 45),
     a('poses', 'Poses (one per line)', 'Mountain pose\nForward fold\nDownward dog\nPlank\nCobra\nChild pose\nSeated twist\nSavasana')],
    ({ poseSec, poses }) => {
      const hold = posNum(poseSec, 'Seconds per pose', 900);
      const list = lines(poses, 'Poses');
      const breaths = Math.max(1, Math.round(hold / 8));
      const plan = list.map((p): [string, number] => [`${p} (~${breaths} slow breaths)`, hold]);
      return intervalPlan(`🕉 Yoga flow — ${list.length} poses × ${hold}s`, plan,
        'About 4s inhale, 4s exhale; move on the exhale');
    }, 'yoga pose hold schedule with breath counts'),
  mk('pomodoro-study-timer', 'Pomodoro Study Timer',
    'Study sessions with short and long breaks, planned to the clock.',
    ['pomodoro study timer', 'parhai timer', 'study sessions'],
    [f('sessions', 'Study sessions', 4), f('focusMin', 'Focus minutes', 25),
     f('breakMin', 'Short break minutes', 5), f('longBreakMin', 'Long break minutes', 20),
     t('subject', 'Subject', 'Professional Analysis')],
    ({ sessions, focusMin, breakMin, longBreakMin, subject }) => {
      const n = Math.round(posNum(sessions, 'Sessions', 16));
      const focus = posNum(focusMin, 'Focus minutes', 180) * 60;
      const short = posNum(breakMin, 'Short break minutes', 60) * 60;
      const long = posNum(longBreakMin, 'Long break minutes', 120) * 60;
      const plan: Array<[string, number]> = [];
      for (let i = 1; i <= n; i++) {
        plan.push([`Session ${i} — ${req(subject, 'Subject')} focus`, focus]);
        if (i < n) plan.push([i % 4 === 0 ? 'Long break — walk, water, no phone scroll' : 'Short break — stand and stretch', i % 4 === 0 ? long : short]);
      }
      return intervalPlan(`🍅 Pomodoro study — ${n} sessions`, plan,
        'Phone in another room during focus; breaks are part of the method');
    }, 'Pomodoro focus/break session schedule'),
];

/* ---------- File document depth (11) ---------- */
type FF = FileToolSpec['fields'][number];
const ft = (name: string, labelEn: string, def: string): FF => ({ name, labelEn, kind: 'text', defaultValue: def });
const fa = (name: string, labelEn: string, def: string): FF => ({ name, labelEn, kind: 'textarea', defaultValue: def });
function fmk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: FF[],
  run: FileToolSpec['run'], opts: Partial<FileToolSpec> = {}): FileToolSpec {
  return { slug, titleEn, summaryEn, keywords, fields, run,
    methodText: 'File processed in your browser — 0 bytes uploaded', ...opts };
}
const dlBytes = (bytes: Uint8Array, name: string, mime: string, result: string, detail: string) =>
  ({ formattedResult: result, detailText: detail, downloadBytes: bytes, downloadName: name, downloadMime: mime });
const dlText = (text: string, name: string, mime: string, result: string, detail: string) =>
  dlBytes(enc.encode(text), name, mime, result, detail);
const baseName = (n: string) => n.replace(/[/\\]/g, '_').replace(/\.[^/.]+$/, '') || 'file';

async function pdfExtractText4(bytes: Uint8Array): Promise<{ text: string; pages: number }> {
  if (dec.decode(bytes.subarray(0, 4)) !== '%PDF') throw new Error('That file is not a PDF.');
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (typeof window !== 'undefined' && !pdfjs.GlobalWorkerOptions.workerSrc) {
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  }
  const pdf = await pdfjs.getDocument({ data: bytes.slice() }).promise;
  const pageTexts: string[] = [];
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const content = await page.getTextContent();
    let text = ''; let lastY: number | null = null;
    for (const item of content.items) {
      if (!('str' in item)) continue;
      const y = item.transform[5];
      if (lastY !== null && Math.abs(y - lastY) > 2) text += '\n';
      else if (text && !text.endsWith('\n') && !text.endsWith(' ')) text += ' ';
      text += item.str; lastY = y;
    }
    pageTexts.push(text.trim());
  }
  const text = pageTexts.join('\n\n');
  if (!text.trim()) throw new Error('No extractable text — this PDF may be scanned images (needs OCR).');
  return { text, pages: pdf.numPages };
}
async function textToPdfBytes4(title: string, body: string): Promise<Uint8Array> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const margin = 56; const width = 595 - margin * 2;
  let y = margin;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(18);
  for (const line of doc.splitTextToSize(title, width) as string[]) { doc.text(line, margin, y); y += 24; }
  y += 8;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(12);
  for (const para of body.split(/\n{2,}/)) {
    for (const line of doc.splitTextToSize(para.replace(/\n/g, ' '), width) as string[]) {
      if (y > 842 - margin) { doc.addPage(); y = margin; }
      doc.text(line, margin, y); y += 17;
    }
    y += 10;
  }
  return new Uint8Array(doc.output('arraybuffer'));
}
const rtfEscape4 = (s: string) => s.replace(/\\/g, '\\\\').replace(/\{/g, '\\{').replace(/\}/g, '\\}')
  .split('').map((c) => (c.charCodeAt(0) > 127
    ? `\\u${c.charCodeAt(0) > 32767 ? c.charCodeAt(0) - 65536 : c.charCodeAt(0)}?` : c)).join('');
const toRtf4 = (text: string) =>
  `{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Arial;}}\\f0\\fs24 ${text.split('\n').map(rtfEscape4).join('\\par\n')}}`;
function rtfToText4(rtf: string): string {
  if (!rtf.includes('\\rtf')) throw new Error('That does not look like RTF — it should start with {\\rtf1.');
  let s = rtf.replace(/\{\\\*[^}]*\}/g, '')
    .replace(/\{\\fonttbl[^}]*\}/g, '').replace(/\{\\colortbl[^}]*\}/g, '')
    .replace(/\\u(-?\d+)\??/g, (_, n: string) => String.fromCharCode(Number(n) < 0 ? Number(n) + 65536 : Number(n)))
    .replace(/\\par[d]?\b/g, '\n').replace(/\\line\b/g, '\n').replace(/\\tab\b/g, '\t')
    .replace(/\\'[0-9a-fA-F]{2}/g, (m) => String.fromCharCode(parseInt(m.slice(2), 16)))
    .replace(/\\[a-zA-Z]+-?\d*\s?/g, '').replace(/[{}]/g, '')
    .replace(/\\\\/g, '\\');
  s = s.split('\n').map((l) => l.trim()).filter((l, idx, arr) => l || (idx > 0 && arr[idx - 1])).join('\n').trim();
  if (!s) throw new Error('No readable text found in that RTF.');
  return s;
}
const SAMPLE_RTF4 = '{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Arial;}}\\f0\\fs24 Name,City,Tools\\par Zainab,Mandi Bahauddin,4800\\par ToolKoraHub,Pakistan,30 languages}';
const csvCell4 = (v: string) => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;

function fileVersion(bytes: Uint8Array, fileName: string): { format: string; version: string; extra: string } {
  const head = dec.decode(bytes.subarray(0, Math.min(bytes.length, 4096)));
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const pdf = /^%PDF-([0-9.]+)/.exec(head);
  if (pdf) return { format: 'PDF', version: pdf[1], extra: 'Version from the %PDF header' };
  if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
    const need = bytes.length >= 6 ? dv.getUint16(4, true) : 0;
    return { format: 'ZIP (or Office/JAR/APK container)', version: `extractor ${(need / 10).toFixed(1)}`,
      extra: `Minimum extractor version field: ${need}` };
  }
  if (bytes[0] === 0x89 && head.slice(1, 4) === 'PNG') {
    const w = dv.getUint32(16), h = dv.getUint32(20);
    return { format: 'PNG', version: `bit depth ${bytes[24]}, colour type ${bytes[25]}`,
      extra: `Image ${w}×${h} from IHDR` };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    const jfif = /JFIF\0(.)(.)/.exec(head);
    return { format: 'JPEG', version: jfif ? `JFIF ${jfif[1].charCodeAt(0)}.${String(jfif[2].charCodeAt(0)).padStart(2, '0')}` : 'no JFIF header',
      extra: 'JFIF APP0 segment' };
  }
  if (/^GIF8[79]a/.test(head)) return { format: 'GIF', version: head.slice(3, 6), extra: 'GIF header signature' };
  if (head.slice(4, 8) === 'ftyp')
    return { format: 'MP4/MOV (ISO-BMFF)', version: `brand ${head.slice(8, 12).trim()}`,
      extra: `Minor version ${bytes.length >= 16 ? dv.getUint32(12) : '?'}` };
  if (head.startsWith('ID3'))
    return { format: 'MP3 (ID3 tag)', version: `ID3v2.${bytes[3]}.${bytes[4]}`, extra: 'ID3v2 header' };
  if (head.startsWith('RIFF') && head.slice(8, 12) === 'WAVE')
    return { format: 'WAV', version: `PCM fmt ${bytes.length >= 36 ? dv.getUint16(34, true) : '?'}-bit`,
      extra: `Sample rate ${bytes.length >= 28 ? dv.getUint32(24, true).toLocaleString() : '?'} Hz` };
  if (bytes[0] === 0x1f && bytes[1] === 0x8b)
    return { format: 'GZIP', version: `deflate method ${bytes[2]}`, extra: `Flags byte 0x${bytes[3].toString(16)}` };
  if (head.slice(257, 262) === 'ustar')
    return { format: 'TAR (ustar)', version: head.slice(263, 265).trim() || '00', extra: 'ustar magic at offset 257' };
  if (bytes[0] === 0x7f && head.slice(1, 4) === 'ELF')
    return { format: 'ELF executable', version: `${bytes[4] === 2 ? '64-bit' : '32-bit'}, ELF v${bytes[6]}`,
      extra: bytes[5] === 1 ? 'Little-endian' : 'Big-endian' };
  if (head.startsWith('SQLite format 3'))
    return { format: 'SQLite database', version: 'format 3',
      extra: `Page size ${bytes.length >= 18 ? dv.getUint16(16) : '?'} bytes` };
  const rtf = /\{\\rtf(\d)/.exec(head);
  if (rtf) return { format: 'RTF', version: `RTF ${rtf[1]}`, extra: 'RTF header control word' };
  const xml = /<\?xml[^>]*version="([^"]+)"/.exec(head);
  if (xml) return { format: 'XML', version: `XML ${xml[1]}`, extra: 'XML declaration' };
  if (/<!doctype html/i.test(head)) return { format: 'HTML', version: 'HTML5 doctype', extra: '<!doctype html> declaration' };
  const ext = fileName.includes('.') ? fileName.split('.').pop() : '';
  return { format: ext ? `.${ext} file` : 'Unknown format', version: 'no version signature found',
    extra: `First bytes: ${toHex(bytes.subarray(0, 8))}` };
}

export const fileMega4: FileToolSpec[] = [
  fmk('pdf-to-yaml-converter', 'PDF to YAML Converter',
    'Extract PDF text into a structured YAML document.',
    ['pdf to yaml', 'pdf se yaml'], [],
    async (c) => {
      const { text, pages } = await pdfExtractText4(c.bytes);
      const { dump } = await import('js-yaml');
      const yaml = dump({ file: c.fileName, pages, text }, { lineWidth: 100 });
      return dlText(yaml, `${baseName(c.fileName)}.yaml`, 'application/yaml',
        yaml.slice(0, 3000), `${pages} page(s) extracted into YAML — full file in the download`);
    }),
  fmk('pdf-to-toml-converter', 'PDF to TOML Converter',
    'Extract PDF text into a structured TOML document.',
    ['pdf to toml', 'pdf se toml'], [],
    async (c) => {
      const { text, pages } = await pdfExtractText4(c.bytes);
      const { stringify } = await import('smol-toml');
      const toml = stringify({ file: c.fileName, pages, text });
      return dlText(toml, `${baseName(c.fileName)}.toml`, 'application/toml',
        toml.slice(0, 3000), `${pages} page(s) extracted into TOML — full file in the download`);
    }),
  fmk('rtf-to-csv-converter', 'RTF to CSV Converter',
    'Convert RTF lines into CSV rows (comma or tab separated lines become columns).',
    ['rtf to csv'],
    [fa('rtf', 'RTF content', SAMPLE_RTF4)],
    (c) => {
      const text = rtfToText4(req(c.values.rtf, 'RTF'));
      const rows = text.split('\n').filter((l) => l.trim()).map((line) =>
        line.split(line.includes('\t') ? '\t' : ',').map((cell) => csvCell4(cell.trim())).join(','));
      if (!rows.length) throw new Error('No rows found in that RTF.');
      const csv = rows.join('\n');
      return dlText(csv, 'converted.csv', 'text/csv', csv,
        `${rows.length} row(s) — lines split on tabs/commas into columns`);
    }, { noFile: true }),
  fmk('rtf-to-json-converter', 'RTF to JSON Converter',
    'Convert RTF text into structured JSON with paragraphs and lines.',
    ['rtf to json'],
    [fa('rtf', 'RTF content', SAMPLE_RTF4)],
    (c) => {
      const text = rtfToText4(req(c.values.rtf, 'RTF'));
      const doc = {
        paragraphs: text.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean),
        lines: text.split('\n').map((l) => l.trim()).filter(Boolean),
        characters: text.length,
      };
      const json = JSON.stringify(doc, null, 2);
      return dlText(json, 'converted.json', 'application/json', json.slice(0, 3000),
        `${doc.lines.length} line(s), ${doc.paragraphs.length} paragraph(s)`);
    }, { noFile: true }),
  fmk('rtf-to-xml-converter', 'RTF to XML Converter',
    'Convert RTF paragraphs into an XML document.',
    ['rtf to xml'],
    [fa('rtf', 'RTF content', SAMPLE_RTF4)],
    (c) => {
      const text = rtfToText4(req(c.values.rtf, 'RTF'));
      const paras = text.split(/\n{2,}|\n/).map((p) => p.trim()).filter(Boolean);
      const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<document>\n${paras.map((p) => `  <paragraph>${esc(p)}</paragraph>`).join('\n')}\n</document>\n`;
      return dlText(xml, 'converted.xml', 'application/xml', xml.slice(0, 3000),
        `${paras.length} paragraph(s) as XML elements`);
    }, { noFile: true }),
  fmk('rtf-to-yaml-converter', 'RTF to YAML Converter',
    'Convert RTF text into a structured YAML document.',
    ['rtf to yaml'],
    [fa('rtf', 'RTF content', SAMPLE_RTF4)],
    async (c) => {
      const text = rtfToText4(req(c.values.rtf, 'RTF'));
      const { dump } = await import('js-yaml');
      const yaml = dump({ lines: text.split('\n').filter((l) => l.trim()), text }, { lineWidth: 100 });
      return dlText(yaml, 'converted.yaml', 'application/yaml', yaml.slice(0, 3000),
        'RTF lines and full text in YAML');
    }, { noFile: true }),
  fmk('rtf-to-toml-converter', 'RTF to TOML Converter',
    'Convert RTF text into a structured TOML document.',
    ['rtf to toml'],
    [fa('rtf', 'RTF content', SAMPLE_RTF4)],
    async (c) => {
      const text = rtfToText4(req(c.values.rtf, 'RTF'));
      const { stringify } = await import('smol-toml');
      const toml = stringify({ lines: text.split('\n').filter((l) => l.trim()), text });
      return dlText(toml, 'converted.toml', 'application/toml', toml.slice(0, 3000),
        'RTF lines and full text in TOML');
    }, { noFile: true }),
  fmk('yaml-to-pdf-converter', 'YAML to PDF Converter',
    'Convert YAML config into a formatted A4 PDF.',
    ['yaml to pdf', 'pdf banao'],
    [fa('yaml', 'YAML', 'name: ToolKoraHub\nowner: Zainab Fatima\ntools: 4800\nfree: true\nlanguages:\n  - en\n  - ur')],
    async (c) => {
      const { load } = await import('js-yaml');
      let parsed: unknown;
      try { parsed = load(req(c.values.yaml, 'YAML')); }
      catch { throw new Error('That is not valid YAML — check indentation.'); }
      const bytes = await textToPdfBytes4('YAML Document', JSON.stringify(parsed, null, 2));
      return dlBytes(bytes, 'yaml-document.pdf', 'application/pdf',
        `PDF ready — ${formatBytes(bytes.length)}`, 'YAML parsed and laid out on A4');
    }, { noFile: true }),
  fmk('toml-to-pdf-converter', 'TOML to PDF Converter',
    'Convert TOML config into a formatted A4 PDF.',
    ['toml to pdf', 'pdf banao'],
    [fa('toml', 'TOML', 'name = "ToolKoraHub"\nowner = "Zainab Fatima"\ntools = 4800\nfree = true\nlanguages = ["en", "ur"]')],
    async (c) => {
      const { parse } = await import('smol-toml');
      let parsed: unknown;
      try { parsed = parse(req(c.values.toml, 'TOML')); }
      catch { throw new Error('That is not valid TOML — check quotes and equals signs.'); }
      const bytes = await textToPdfBytes4('TOML Document', JSON.stringify(parsed, null, 2));
      return dlBytes(bytes, 'toml-document.pdf', 'application/pdf',
        `PDF ready — ${formatBytes(bytes.length)}`, 'TOML parsed and laid out on A4');
    }, { noFile: true }),
  fmk('toml-to-rtf-converter', 'TOML to RTF Converter',
    'Convert TOML config into an RTF document for Word.',
    ['toml to rtf'],
    [fa('toml', 'TOML', 'name = "ToolKoraHub"\nowner = "Zainab Fatima"\ntools = 4800\nfree = true\nlanguages = ["en", "ur"]')],
    async (c) => {
      const { parse } = await import('smol-toml');
      let parsed: unknown;
      try { parsed = parse(req(c.values.toml, 'TOML')); }
      catch { throw new Error('That is not valid TOML — check quotes and equals signs.'); }
      const text = JSON.stringify(parsed, null, 2);
      return dlText(toRtf4(text), 'converted.rtf', 'application/rtf',
        `RTF ready:\n${text.slice(0, 1000)}`, 'TOML parsed and pretty-printed inside RTF');
    }, { noFile: true }),
  fmk('file-version-checker', 'File Version Checker',
    'Read a file\'s real format and version from its header bytes.',
    ['file version checker', 'file version pehchano'],
    [ft('expected', 'Expected version contains (optional)', '')],
    (c) => {
      const info = fileVersion(c.bytes, c.fileName);
      const expected = String(c.values.expected ?? '').trim().toLowerCase();
      const verdict = !expected ? 'Add an expected version to verify it.'
        : `${info.format} ${info.version}`.toLowerCase().includes(expected)
          ? '✓ Matches the expected version.' : '✗ Does not match the expected version.';
      return {
        formattedResult: `File: ${c.fileName} (${formatBytes(c.bytes.length)})\nFormat: ${info.format}\nVersion: ${info.version}\n${info.extra}\n${verdict}`,
        detailText: 'Version read from header bytes locally — file never leaves your device',
      };
    }),
];
