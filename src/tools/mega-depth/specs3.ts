import type { TextToolSpec } from '../text-utilities/template.ts';
import type { FileToolSpec } from '../file-utilities/template.ts';
import { AUDIO_VIDEO_UTILITIES_CATEGORY } from '../file-utilities/template.ts';
import type { ImageToolSpec } from '../image-utilities/template.ts';
import { zipStore, encodePng, parseHexColour } from '../../lib/imageTools.ts';
import { bytesToBase64, base64ToBytes, formatBytes } from '../../lib/pdfBytes.ts';

// Step 87 — 75 mega file tools only (owner order: sirf mega file tools,
// zero calculators). Exact CSV browser slugs, real browser-side processing,
// no fake/demo, no new dependency, existing shells/classes only — no
// UI/UX design change.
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
const pick = <T,>(xs: T[]): T => xs[crypto.getRandomValues(new Uint32Array(1))[0] % xs.length];
const shuffle = <T,>(xs: T[]): T[] => {
  const arr = [...xs]; const rnd = crypto.getRandomValues(new Uint32Array(arr.length));
  for (let i = arr.length - 1; i > 0; i--) { const j = rnd[i] % (i + 1); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
};
function parseJson(v: string | number, label = 'JSON'): unknown {
  try { return JSON.parse(req(v, label)); }
  catch { throw new Error(`That is not valid ${label} — check commas and quotes.`); }
}
const SAMPLE_JSON = '{\n  "name": "ToolKoraHub",\n  "owner": "Zainab Fatima",\n  "tools": 4721,\n  "free": true,\n  "languages": ["en", "ur"]\n}';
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

/* ---------- binary JSON formats: BSON / MessagePack / CBOR / UBJSON / Bencode ---------- */
function bsonEncode(value: unknown): Uint8Array {
  const doc = (obj: Record<string, unknown>): Uint8Array => {
    const parts: Uint8Array[] = [];
    for (const [k, v] of Object.entries(obj)) {
      const key = enc.encode(k + '\0');
      if (typeof v === 'string') { const s = enc.encode(v); const head = new Uint8Array(5 + key.length);
        head[0] = 0x02; head.set(key, 1); new DataView(head.buffer).setInt32(1 + key.length, s.length + 1, true);
        parts.push(head, s, new Uint8Array([0])); }
      else if (typeof v === 'boolean') parts.push(new Uint8Array([0x08, ...key, v ? 1 : 0]));
      else if (v === null) parts.push(new Uint8Array([0x0a, ...key]));
      else if (typeof v === 'number' && Number.isInteger(v) && Math.abs(v) < 2 ** 31) {
        const b = new Uint8Array(5 + key.length); b[0] = 0x10; b.set(key, 1);
        new DataView(b.buffer).setInt32(1 + key.length, v, true); parts.push(b); }
      else if (typeof v === 'number') { const b = new Uint8Array(9 + key.length); b[0] = 0x01; b.set(key, 1);
        new DataView(b.buffer).setFloat64(1 + key.length, v, true); parts.push(b); }
      else if (Array.isArray(v)) { const inner = doc(Object.fromEntries(v.map((x, i) => [String(i), x])));
        parts.push(new Uint8Array([0x04, ...key]), inner); }
      else if (typeof v === 'object') parts.push(new Uint8Array([0x03, ...key]), doc(v as Record<string, unknown>));
      else throw new Error(`BSON: unsupported value for "${k}".`);
    }
    const bodyLen = parts.reduce((n, p) => n + p.length, 0);
    const result = new Uint8Array(4 + bodyLen + 1);
    new DataView(result.buffer).setInt32(0, result.length, true);
    let off = 4; for (const p of parts) { result.set(p, off); off += p.length; }
    return result;
  };
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('BSON documents must be a JSON object at the top level.');
  return doc(value as Record<string, unknown>);
}
function bsonDecode(bytes: Uint8Array): unknown {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const readDoc = (off: number): [Record<string, unknown>, number] => {
    if (off + 5 > bytes.length) throw new Error('Truncated BSON document.');
    const len = dv.getInt32(off, true);
    if (len < 5 || off + len > bytes.length) throw new Error('Bad BSON document length.');
    const obj: Record<string, unknown> = {}; let p = off + 4;
    while (p < off + len - 1) {
      const type = bytes[p++]; const keyEnd = bytes.indexOf(0, p);
      if (keyEnd < 0) throw new Error('Bad BSON key.');
      const key = dec.decode(bytes.subarray(p, keyEnd)); p = keyEnd + 1;
      if (type === 0x01) { obj[key] = dv.getFloat64(p, true); p += 8; }
      else if (type === 0x02) { const n = dv.getInt32(p, true); obj[key] = dec.decode(bytes.subarray(p + 4, p + 4 + n - 1)); p += 4 + n; }
      else if (type === 0x03) { const [inner, used] = readDoc(p); obj[key] = inner; p += used; }
      else if (type === 0x04) { const [inner, used] = readDoc(p); obj[key] = Object.keys(inner).sort((x, y) => Number(x) - Number(y)).map((k) => inner[k]); p += used; }
      else if (type === 0x08) { obj[key] = bytes[p] !== 0; p += 1; }
      else if (type === 0x0a) obj[key] = null;
      else if (type === 0x10) { obj[key] = dv.getInt32(p, true); p += 4; }
      else if (type === 0x12) { obj[key] = Number(dv.getBigInt64(p, true)); p += 8; }
      else throw new Error(`Unsupported BSON type 0x${type.toString(16)} for "${key}".`);
    }
    return [obj, len];
  };
  return readDoc(0)[0];
}
function msgpackEncode(value: unknown): Uint8Array {
  const parts: Uint8Array[] = [];
  const push = (...b: number[]) => parts.push(new Uint8Array(b));
  const encode = (v: unknown): void => {
    if (v === null) push(0xc0);
    else if (v === false) push(0xc2);
    else if (v === true) push(0xc3);
    else if (typeof v === 'number' && Number.isInteger(v)) {
      if (v >= 0 && v < 128) push(v);
      else if (v >= -32 && v < 0) push(0x100 + v);
      else if (v >= 0 && v < 256) push(0xcc, v);
      else if (v >= -128 && v < 128) push(0xd0, v & 0xff);
      else if (v >= 0 && v < 65536) { const b = new Uint8Array(3); b[0] = 0xcd; new DataView(b.buffer).setUint16(1, v); parts.push(b); }
      else { const b = new Uint8Array(9); b[0] = 0xcb; new DataView(b.buffer).setFloat64(1, v); parts.push(b); }
    } else if (typeof v === 'number') { const b = new Uint8Array(9); b[0] = 0xcb; new DataView(b.buffer).setFloat64(1, v); parts.push(b); }
    else if (typeof v === 'string') { const s = enc.encode(v);
      if (s.length < 32) push(0xa0 | s.length);
      else if (s.length < 256) push(0xd9, s.length);
      else { const b = new Uint8Array(3); b[0] = 0xda; new DataView(b.buffer).setUint16(1, s.length); parts.push(b); }
      parts.push(s); }
    else if (Array.isArray(v)) { if (v.length < 16) push(0x90 | v.length);
      else { const b = new Uint8Array(3); b[0] = 0xdc; new DataView(b.buffer).setUint16(1, v.length); parts.push(b); }
      v.forEach(encode); }
    else if (typeof v === 'object') { const entries = Object.entries(v as Record<string, unknown>);
      if (entries.length < 16) push(0x80 | entries.length);
      else { const b = new Uint8Array(3); b[0] = 0xde; new DataView(b.buffer).setUint16(1, entries.length); parts.push(b); }
      entries.forEach(([k, x]) => { encode(k); encode(x); }); }
    else throw new Error('MessagePack: unsupported JSON value.');
  };
  encode(value);
  const result = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let off = 0; for (const p of parts) { result.set(p, off); off += p.length; }
  return result;
}
function msgpackDecode(bytes: Uint8Array): unknown {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let p = 0;
  const read = (): unknown => {
    if (p >= bytes.length) throw new Error('Truncated MessagePack data.');
    const b = bytes[p++];
    if (b < 0x80) return b;
    if (b >= 0xe0) return b - 0x100;
    if ((b & 0xe0) === 0xa0) { const n = b & 0x1f; const s = dec.decode(bytes.subarray(p, p + n)); p += n; return s; }
    if ((b & 0xf0) === 0x90) return Array.from({ length: b & 0x0f }, read);
    if ((b & 0xf0) === 0x80) { const o: Record<string, unknown> = {};
      for (let i = 0; i < (b & 0x0f); i++) o[String(read())] = read(); return o; }
    switch (b) {
      case 0xc0: return null; case 0xc2: return false; case 0xc3: return true;
      case 0xca: { const v = dv.getFloat32(p); p += 4; return v; }
      case 0xcb: { const v = dv.getFloat64(p); p += 8; return v; }
      case 0xcc: return bytes[p++];
      case 0xcd: { const v = dv.getUint16(p); p += 2; return v; }
      case 0xce: { const v = dv.getUint32(p); p += 4; return v; }
      case 0xd0: { const v = dv.getInt8(p); p += 1; return v; }
      case 0xd1: { const v = dv.getInt16(p); p += 2; return v; }
      case 0xd2: { const v = dv.getInt32(p); p += 4; return v; }
      case 0xd9: { const n = bytes[p++]; const s = dec.decode(bytes.subarray(p, p + n)); p += n; return s; }
      case 0xda: { const n = dv.getUint16(p); p += 2; const s = dec.decode(bytes.subarray(p, p + n)); p += n; return s; }
      case 0xdc: { const n = dv.getUint16(p); p += 2; return Array.from({ length: n }, read); }
      case 0xde: { const n = dv.getUint16(p); p += 2; const o: Record<string, unknown> = {};
        for (let i = 0; i < n; i++) o[String(read())] = read(); return o; }
      default: throw new Error(`Unsupported MessagePack marker 0x${b.toString(16)}.`);
    }
  };
  return read();
}
function cborEncode(value: unknown): Uint8Array {
  const parts: Uint8Array[] = [];
  const head = (major: number, n: number) => {
    if (n < 24) parts.push(new Uint8Array([(major << 5) | n]));
    else if (n < 256) parts.push(new Uint8Array([(major << 5) | 24, n]));
    else if (n < 65536) { const b = new Uint8Array(3); b[0] = (major << 5) | 25; new DataView(b.buffer).setUint16(1, n); parts.push(b); }
    else { const b = new Uint8Array(5); b[0] = (major << 5) | 26; new DataView(b.buffer).setUint32(1, n); parts.push(b); }
  };
  const encode = (v: unknown): void => {
    if (v === null) parts.push(new Uint8Array([0xf6]));
    else if (v === false) parts.push(new Uint8Array([0xf4]));
    else if (v === true) parts.push(new Uint8Array([0xf5]));
    else if (typeof v === 'number' && Number.isInteger(v)) { if (v >= 0) head(0, v); else head(1, -1 - v); }
    else if (typeof v === 'number') { const b = new Uint8Array(9); b[0] = 0xfb; new DataView(b.buffer).setFloat64(1, v); parts.push(b); }
    else if (typeof v === 'string') { const s = enc.encode(v); head(3, s.length); parts.push(s); }
    else if (Array.isArray(v)) { head(4, v.length); v.forEach(encode); }
    else if (typeof v === 'object') { const e = Object.entries(v as Record<string, unknown>);
      head(5, e.length); e.forEach(([k, x]) => { encode(k); encode(x); }); }
    else throw new Error('CBOR: unsupported JSON value.');
  };
  encode(value);
  const result = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let off = 0; for (const p of parts) { result.set(p, off); off += p.length; }
  return result;
}
function cborDecode(bytes: Uint8Array): unknown {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let p = 0;
  const readHead = (): [number, number] => {
    const b = bytes[p++]; const major = b >> 5; const info = b & 0x1f;
    if (info < 24) return [major, info];
    if (info === 24) return [major, bytes[p++]];
    if (info === 25) { const v = dv.getUint16(p); p += 2; return [major, v]; }
    if (info === 26) { const v = dv.getUint32(p); p += 4; return [major, v]; }
    throw new Error('Unsupported CBOR length encoding.');
  };
  const read = (): unknown => {
    if (p >= bytes.length) throw new Error('Truncated CBOR data.');
    if (bytes[p] === 0xf4) { p++; return false; }
    if (bytes[p] === 0xf5) { p++; return true; }
    if (bytes[p] === 0xf6) { p++; return null; }
    if (bytes[p] === 0xfb) { p++; const v = dv.getFloat64(p); p += 8; return v; }
    const [major, n] = readHead();
    if (major === 0) return n;
    if (major === 1) return -1 - n;
    if (major === 2) { const v = [...bytes.subarray(p, p + n)]; p += n; return v; }
    if (major === 3) { const s = dec.decode(bytes.subarray(p, p + n)); p += n; return s; }
    if (major === 4) return Array.from({ length: n }, read);
    if (major === 5) { const o: Record<string, unknown> = {};
      for (let i = 0; i < n; i++) o[String(read())] = read(); return o; }
    throw new Error(`Unsupported CBOR major type ${major}.`);
  };
  return read();
}
function ubjsonEncode(value: unknown): Uint8Array {
  const parts: Uint8Array[] = [];
  const encode = (v: unknown): void => {
    if (v === null) parts.push(enc.encode('Z'));
    else if (v === true) parts.push(enc.encode('T'));
    else if (v === false) parts.push(enc.encode('F'));
    else if (typeof v === 'number' && Number.isInteger(v)) {
      if (v >= -128 && v < 128) parts.push(new Uint8Array([0x69, v & 0xff]));
      else if (v >= 0 && v < 256) parts.push(new Uint8Array([0x55, v]));
      else { const b = new Uint8Array(5); b[0] = 0x6c; new DataView(b.buffer).setInt32(1, v); parts.push(b); }
    } else if (typeof v === 'number') { const b = new Uint8Array(9); b[0] = 0x44; new DataView(b.buffer).setFloat64(1, v); parts.push(b); }
    else if (typeof v === 'string') { const s = enc.encode(v); parts.push(enc.encode('S')); encode(s.length); parts.push(s); }
    else if (Array.isArray(v)) { parts.push(enc.encode('[')); v.forEach(encode); parts.push(enc.encode(']')); }
    else if (typeof v === 'object') { parts.push(enc.encode('{'));
      for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
        const ks = enc.encode(k); encode(ks.length); parts.push(ks); encode(x); }
      parts.push(enc.encode('}')); }
    else throw new Error('UBJSON: unsupported JSON value.');
  };
  encode(value);
  const result = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let off = 0; for (const p of parts) { result.set(p, off); off += p.length; }
  return result;
}
function ubjsonDecode(bytes: Uint8Array): unknown {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let p = 0;
  const read = (): unknown => {
    if (p >= bytes.length) throw new Error('Truncated UBJSON data.');
    const marker = String.fromCharCode(bytes[p++]);
    if (marker === 'Z') return null;
    if (marker === 'T') return true;
    if (marker === 'F') return false;
    if (marker === 'i') return dv.getInt8(p++);
    if (marker === 'U') return bytes[p++];
    if (marker === 'I') { const v = dv.getInt16(p); p += 2; return v; }
    if (marker === 'l') { const v = dv.getInt32(p); p += 4; return v; }
    if (marker === 'd') { const v = dv.getFloat32(p); p += 4; return v; }
    if (marker === 'D') { const v = dv.getFloat64(p); p += 8; return v; }
    if (marker === 'S') { const n = Number(read()); const s = dec.decode(bytes.subarray(p, p + n)); p += n; return s; }
    if (marker === '[') { const arr: unknown[] = [];
      while (bytes[p] !== 0x5d) { if (p >= bytes.length) throw new Error('Unterminated UBJSON array.'); arr.push(read()); }
      p++; return arr; }
    if (marker === '{') { const o: Record<string, unknown> = {};
      while (bytes[p] !== 0x7d) { const n = Number(read());
        const k = dec.decode(bytes.subarray(p, p + n)); p += n; o[k] = read(); }
      p++; return o; }
    throw new Error(`Unsupported UBJSON marker "${marker}".`);
  };
  return read();
}
function bencode(value: unknown): string {
  if (typeof value === 'number') {
    if (!Number.isInteger(value)) throw new Error('Bencode only supports integers — round floats first.');
    return `i${value}e`;
  }
  if (typeof value === 'string') return `${enc.encode(value).length}:${value}`;
  if (Array.isArray(value)) return `l${value.map(bencode).join('')}e`;
  if (value !== null && typeof value === 'object')
    return `d${Object.entries(value as Record<string, unknown>).sort(([x], [y]) => x < y ? -1 : 1)
      .map(([k, v]) => `${bencode(k)}${bencode(v)}`).join('')}e`;
  throw new Error('Bencode has no boolean/null — use 1/0 or strings.');
}
function bdecode(src: string): unknown {
  let p = 0;
  const read = (): unknown => {
    if (p >= src.length) throw new Error('Truncated bencode data.');
    const ch = src[p];
    if (ch === 'i') { const end = src.indexOf('e', p); if (end < 0) throw new Error('Bad bencode integer.');
      const raw = src.slice(p + 1, end);
      if (!/^-?(0|[1-9]\d*)$/.test(raw)) throw new Error('Bad bencode integer.');
      const n = Number(raw); p = end + 1; return n; }
    if (ch === 'l') { p++; const arr: unknown[] = [];
      while (p < src.length && src[p] !== 'e') arr.push(read());
      if (p >= src.length) throw new Error('Truncated bencode list.');
      p++; return arr; }
    if (ch === 'd') { p++; const o: Record<string, unknown> = {};
      while (p < src.length && src[p] !== 'e') {
        const key = read();
        if (typeof key !== 'string') throw new Error('Bencode dictionary keys must be strings.');
        o[key] = read();
      }
      if (p >= src.length) throw new Error('Truncated bencode dictionary.');
      p++; return o; }
    if (!/\d/.test(ch)) throw new Error(`Bad bencode data at position ${p}.`);
    const colon = src.indexOf(':', p);
    if (colon < 0) throw new Error('Bad bencode string.');
    const rawLength = src.slice(p, colon);
    if (!/^(0|[1-9]\d*)$/.test(rawLength)) throw new Error('Bad bencode string length.');
    const n = Number(rawLength);
    if (colon + 1 + n > src.length) throw new Error('Truncated bencode string.');
    const s = src.slice(colon + 1, colon + 1 + n);
    p = colon + 1 + n; return s;
  };
  const value = read();
  if (p !== src.length) throw new Error('Extra data after the bencode value.');
  return value;
}

/* ---------- Developer depth (26) ---------- */
const SAMPLE_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
function uaParts(ua: string): { browser: string; os: string; device: string } {
  const browser = /Edg\/([\d.]+)/.exec(ua) ? `Microsoft Edge ${/Edg\/([\d.]+)/.exec(ua)![1]}`
    : /OPR\/([\d.]+)/.exec(ua) ? `Opera ${/OPR\/([\d.]+)/.exec(ua)![1]}`
    : /Firefox\/([\d.]+)/.exec(ua) ? `Firefox ${/Firefox\/([\d.]+)/.exec(ua)![1]}`
    : /Chrome\/([\d.]+)/.exec(ua) ? `Chrome ${/Chrome\/([\d.]+)/.exec(ua)![1]}`
    : /Version\/([\d.]+).*Safari/.exec(ua) ? `Safari ${/Version\/([\d.]+)/.exec(ua)![1]}` : 'Unknown browser';
  const os = /Windows NT 10/.test(ua) ? 'Windows 10/11' : /Windows NT/.test(ua) ? 'Windows'
    : /Android ([\d.]+)/.exec(ua) ? `Android ${/Android ([\d.]+)/.exec(ua)![1]}`
    : /iPhone OS ([\d_]+)/.exec(ua) ? `iOS ${/iPhone OS ([\d_]+)/.exec(ua)![1].replace(/_/g, '.')}`
    : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown OS';
  const device = /iPad|Tablet/.test(ua) ? 'Tablet' : /Mobile|iPhone|Android.*Mobile/.test(ua) ? 'Mobile' : 'Desktop';
  return { browser, os, device };
}
function configValue(v: unknown): string {
  if (typeof v === 'string') return JSON.stringify(v);
  if (typeof v === 'number' || typeof v === 'boolean') return String(v);
  if (v === null) return 'null';
  if (Array.isArray(v)) return `[${v.map(configValue).join(', ')}]`;
  return `{ ${Object.entries(v as Record<string, unknown>).map(([k, x]) => `${k} = ${configValue(x)}`).join(', ')} }`;
}
function toHcl(value: unknown): string {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('HCL output needs a JSON object at the top level.');
  const block = (obj: Record<string, unknown>, indent: string): string[] => {
    const outLines: string[] = [];
    for (const [k, v] of Object.entries(obj)) {
      if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
        outLines.push(`${indent}${k} {`, ...block(v as Record<string, unknown>, indent + '  '), `${indent}}`);
      } else outLines.push(`${indent}${k} = ${configValue(v)}`);
    }
    return outLines;
  };
  return block(value as Record<string, unknown>, '').join('\n');
}
function parseConfigValue(raw: string): unknown {
  const s = raw.trim().replace(/,$/, '');
  if (s.startsWith('"')) { try { return JSON.parse(s); } catch { return s.slice(1, -1); } }
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (s === 'null') return null;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    return inner ? inner.split(',').map((x) => parseConfigValue(x)) : [];
  }
  return s;
}
function fromHcl(src: string): unknown {
  const root: Record<string, unknown> = {};
  const stack: Record<string, unknown>[] = [root];
  for (const rawLine of src.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#') || line.startsWith('//')) continue;
    if (line === '}') { if (stack.length > 1) stack.pop(); continue; }
    const blockMatch = line.match(/^([\w-]+)(?:\s+"([^"]*)")?\s*\{$/);
    if (blockMatch) {
      const child: Record<string, unknown> = {};
      const key = blockMatch[2] ? `${blockMatch[1]}.${blockMatch[2]}` : blockMatch[1];
      stack[stack.length - 1][key] = child; stack.push(child); continue;
    }
    const kv = line.match(/^([\w.-]+)\s*=\s*(.+)$/);
    if (kv) { stack[stack.length - 1][kv[1]] = parseConfigValue(kv[2]); continue; }
    throw new Error(`Cannot parse HCL line: ${line}`);
  }
  if (!Object.keys(root).length) throw new Error('No HCL attributes or blocks found.');
  return root;
}
function toHocon(value: unknown, indent = ''): string {
  if (value === null || typeof value !== 'object' || Array.isArray(value))
    throw new Error('HOCON output needs a JSON object at the top level.');
  return Object.entries(value as Record<string, unknown>).map(([k, v]) => {
    if (v !== null && typeof v === 'object' && !Array.isArray(v))
      return `${indent}${k} {\n${toHocon(v, indent + '  ')}\n${indent}}`;
    return `${indent}${k} = ${configValue(v)}`;
  }).join('\n');
}
export const developerMega3: TextToolSpec[] = [
  mk('ts-to-js-converter', 'TS to JS Converter', 'Strip TypeScript types, interfaces and enums to plain JavaScript.',
    ['ts to js', 'typescript to javascript', 'types hatao'],
    [a('code', 'TypeScript code', 'interface User { name: string; age: number }\nconst greet = (user: User): string => `Salam ${user.name}`;\nlet count: number = 42;')],
    ({ code }) => {
      let js = req(code, 'TypeScript');
      js = js.replace(/\binterface\s+\w+(?:\s+extends\s+[\w,\s]+)?\s*\{[^}]*\}/g, '')
        .replace(/\btype\s+\w+(?:<[^>]*>)?\s*=\s*[^;]+;/g, '')
        .replace(/\benum\s+(\w+)\s*\{([^}]*)\}/g, (_, name: string, body: string) =>
          `const ${name} = { ${body.split(',').map((x) => x.trim()).filter(Boolean)
            .map((x, i) => x.includes('=') ? x.replace('=', ':') : `${x}: ${i}`).join(', ')} };`)
        .replace(/\s+as\s+[\w<>[\]| ]+(?=[;,)\n])/g, '')
        .replace(/([(,]\s*\w+)\s*:\s*[\w<>[\]| ,]+(?=[,)])/g, '$1')
        .replace(/(\))\s*:\s*[\w<>[\]| ]+(?=\s*(?:=>|\{))/g, '$1')
        .replace(/\b(let|const|var)\s+(\w+)\s*:\s*[\w<>[\]| ]+(?=\s*=)/g, '$1 $2')
        .replace(/\b(private|public|protected|readonly|abstract)\s+/g, '')
        .replace(/\n{3,}/g, '\n\n').trim();
      if (!js) throw new Error('Nothing left after stripping types — paste real TypeScript code.');
      return out(js, 'Types/interfaces stripped; generics in complex spots may need a quick manual check');
    }, 'interface/type/enum removal + annotation stripping'),
  mk('jsx-to-html-converter', 'JSX to HTML Converter', 'Convert JSX markup to plain HTML (className, self-closing tags, expressions).',
    ['jsx to html', 'jsx html badlo'],
    [a('code', 'JSX code', '<div className="card">\n  <h1>{title}</h1>\n  <img src="/logo.png" alt="Logo" />\n  <label htmlFor="email">Email</label>\n</div>')],
    ({ code }) => {
      const html = req(code, 'JSX')
        .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
        .replace(/className=/g, 'class=').replace(/htmlFor=/g, 'for=')
        .replace(/\s+on[A-Z]\w*=\{[^}]*\}/g, '')
        .replace(/=\{`([^`]*)`\}/g, '="$1"').replace(/=\{"([^"]*)"\}/g, '="$1"')
        .replace(/=\{(\d+)\}/g, '="$1"').replace(/=\{true\}/g, '')
        .replace(/\{([^{}]+)\}/g, '<!-- $1 -->')
        .replace(/<(\w+)([^>]*?)\s*\/>/g, (m, tag: string, attrs: string) =>
          ['img', 'br', 'hr', 'input', 'meta', 'link'].includes(tag) ? `<${tag}${attrs}>` : `<${tag}${attrs}></${tag}>`);
      return out(html, 'Expressions became HTML comments; event handlers removed — wire them back in JS if needed');
    }, 'className/htmlFor rename, expression comments, void elements'),
  mk('json-to-hcl-converter', 'JSON to HCL Converter', 'Convert JSON into Terraform-style HCL blocks and attributes.',
    ['json to hcl', 'terraform hcl'],
    [a('json', 'JSON', SAMPLE_JSON)],
    ({ json }) => out(toHcl(parseJson(json)), 'Nested objects became HCL blocks; arrays stay inline'),
    'JSON object → HCL attributes/blocks'),
  mk('hcl-to-json-converter', 'HCL to JSON Converter', 'Parse HCL attributes and blocks back into JSON.',
    ['hcl to json', 'terraform json'],
    [a('hcl', 'HCL', 'name = "ToolKoraHub"\nfree = true\nserver {\n  port = 8080\n  host = "localhost"\n}')],
    ({ hcl }) => out(JSON.stringify(fromHcl(req(hcl, 'HCL')), null, 2), 'Blocks became nested objects; labelled blocks use "type.label" keys'),
    'HCL attribute/block parser'),
  mk('json-to-hocon-converter', 'JSON to HOCON Converter', 'Convert JSON into HOCON config format.',
    ['json to hocon', 'hocon config'],
    [a('json', 'JSON', SAMPLE_JSON)],
    ({ json }) => out(toHocon(parseJson(json)), 'Nested objects became HOCON blocks'),
    'JSON object → HOCON'),
  mk('hocon-to-json-converter', 'HOCON to JSON Converter', 'Parse HOCON config (blocks, = or : separators) into JSON.',
    ['hocon to json'],
    [a('hocon', 'HOCON', 'name = "ToolKoraHub"\nfree = true\nserver {\n  port: 8080\n  host = "localhost"\n}')],
    ({ hocon }) => {
      const normalised = req(hocon, 'HOCON').split('\n')
        .map((l) => l.replace(/^(\s*[\w.-]+)\s*:\s*/, '$1 = ')).join('\n');
      return out(JSON.stringify(fromHcl(normalised), null, 2), 'HOCON blocks and key = value pairs parsed');
    }, 'HOCON parser via block/attribute grammar'),
  mk('json-to-bson-converter', 'JSON to BSON Converter', 'Encode JSON as real BSON bytes (binary document format).',
    ['json to bson', 'bson encode'],
    [a('json', 'JSON object', SAMPLE_JSON)],
    ({ json }) => bytesOut(bsonEncode(parseJson(json)), 'Real BSON document — paste hex/base64 into the BSON to JSON tool to verify'),
    'BSON document encoder (string/int/double/bool/null/array/object)'),
  mk('bson-to-json-converter', 'BSON to JSON Converter', 'Decode BSON bytes (hex or base64) back into JSON.',
    ['bson to json', 'bson decode'],
    [a('bytes', 'BSON hex or base64', '6a000000026e616d65000c000000546f6f6c4b6f726148756200026f776e6572000e0000005a61696e616220466174696d610010746f6f6c73007112000008667265650001046c616e677561676573001900000002300003000000656e00023100030000007572000000')],
    ({ bytes }) => out(JSON.stringify(bsonDecode(fromHexOrB64(bytes, 'BSON')), null, 2), 'BSON document decoded'),
    'BSON document decoder'),
  mk('json-to-messagepack-converter', 'JSON to MessagePack Converter', 'Encode JSON as compact MessagePack bytes.',
    ['json to messagepack', 'msgpack encode'],
    [a('json', 'JSON', SAMPLE_JSON)],
    ({ json }) => bytesOut(msgpackEncode(parseJson(json)), 'Real MessagePack bytes — verify with the MessagePack to JSON tool'),
    'MessagePack encoder'),
  mk('messagepack-to-json-converter', 'MessagePack to JSON Converter', 'Decode MessagePack bytes (hex or base64) into JSON.',
    ['messagepack to json', 'msgpack decode'],
    [a('bytes', 'MessagePack hex or base64', '85a46e616d65ab546f6f6c4b6f7261487562a56f776e6572ad5a61696e616220466174696d61a5746f6f6c73cd1271a466726565c3a96c616e67756167657392a2656ea27572')],
    ({ bytes }) => out(JSON.stringify(msgpackDecode(fromHexOrB64(bytes, 'MessagePack')), null, 2), 'MessagePack decoded'),
    'MessagePack decoder'),
  mk('json-to-cbor-converter', 'JSON to CBOR Converter', 'Encode JSON as CBOR bytes (RFC 8949).',
    ['json to cbor', 'cbor encode'],
    [a('json', 'JSON', SAMPLE_JSON)],
    ({ json }) => bytesOut(cborEncode(parseJson(json)), 'Real CBOR bytes — verify with the CBOR to JSON tool'),
    'CBOR encoder (major types 0/1/3/4/5 + float64/bool/null)'),
  mk('cbor-to-json-converter', 'CBOR to JSON Converter', 'Decode CBOR bytes (hex or base64) into JSON.',
    ['cbor to json', 'cbor decode'],
    [a('bytes', 'CBOR hex or base64', 'a5646e616d656b546f6f6c4b6f7261487562656f776e65726d5a61696e616220466174696d6165746f6f6c731912716466726565f5696c616e6775616765738262656e627572')],
    ({ bytes }) => out(JSON.stringify(cborDecode(fromHexOrB64(bytes, 'CBOR')), null, 2), 'CBOR decoded'),
    'CBOR decoder'),
  mk('json-to-bencode-converter', 'JSON to Bencode Converter', 'Encode JSON in BitTorrent bencode format.',
    ['json to bencode', 'bencode encode', 'torrent bencode'],
    [a('json', 'JSON (integers/strings/arrays/objects)', '{\n  "name": "ToolKoraHub",\n  "tools": 4721,\n  "tags": ["free", "urdu"]\n}')],
    ({ json }) => out(bencode(parseJson(json)), 'Dictionary keys sorted as the bencode spec requires'),
    'Bencode encoder (no floats/booleans in the format)'),
  mk('bencode-to-json-converter', 'Bencode to JSON Converter', 'Decode bencode (torrent metadata format) into JSON.',
    ['bencode to json', 'bencode decode'],
    [a('data', 'Bencode data', 'd4:name11:ToolKoraHub5:toolsi4721ee')],
    ({ data }) => out(JSON.stringify(bdecode(req(data, 'Bencode')), null, 2), 'Bencode decoded'),
    'Bencode parser'),
  mk('json-to-ubjson-converter', 'JSON to UBJSON Converter', 'Encode JSON as UBJSON bytes.',
    ['json to ubjson', 'ubjson encode'],
    [a('json', 'JSON', SAMPLE_JSON)],
    ({ json }) => bytesOut(ubjsonEncode(parseJson(json)), 'Real UBJSON bytes — verify with the UBJSON to JSON tool'),
    'UBJSON encoder'),
  mk('ubjson-to-json-converter', 'UBJSON to JSON Converter', 'Decode UBJSON bytes (hex or base64) into JSON.',
    ['ubjson to json', 'ubjson decode'],
    [a('bytes', 'UBJSON hex or base64', '7b69046e616d6553690b546f6f6c4b6f726148756269056f776e657253690d5a61696e616220466174696d616905746f6f6c736c000012716904667265655469096c616e6775616765735b536902656e53690275725d7d')],
    ({ bytes }) => out(JSON.stringify(ubjsonDecode(fromHexOrB64(bytes, 'UBJSON')), null, 2), 'UBJSON decoded'),
    'UBJSON decoder'),
  mk('openapi-generator', 'OpenAPI Generator', 'Generate an OpenAPI 3.0 spec from a list of endpoints.',
    ['openapi generator', 'swagger generator', 'api spec banao'],
    [t('title', 'API title', 'ToolKoraHub API'), t('version', 'Version', '1.0.0'),
     a('endpoints', 'Endpoints (METHOD /path — summary)', 'GET /tools — List all tools\nPOST /tools — Create a tool\nGET /tools/{id} — Get one tool\nDELETE /tools/{id} — Delete a tool')],
    ({ title, version, endpoints }) => {
      const paths: Record<string, Record<string, unknown>> = {};
      for (const line of lines(endpoints, 'Endpoints')) {
        const m = line.match(/^(GET|POST|PUT|PATCH|DELETE|HEAD|OPTIONS)\s+(\S+)\s*(?:—|-)?\s*(.*)$/i);
        if (!m) throw new Error(`Endpoint line not understood: "${line}" — use GET /path — summary.`);
        const method = m[1].toLowerCase(); const path = m[2];
        const params = [...path.matchAll(/\{(\w+)\}/g)].map((x) => ({
          name: x[1], in: 'path', required: true, schema: { type: 'string' } }));
        paths[path] = paths[path] ?? {};
        paths[path][method] = { summary: m[3] || `${m[1].toUpperCase()} ${path}`,
          ...(params.length ? { parameters: params } : {}),
          responses: { '200': { description: 'OK' } } };
      }
      const spec = { openapi: '3.0.3',
        info: { title: req(title, 'Title'), version: req(version, 'Version') }, paths };
      return out(JSON.stringify(spec, null, 2), `${Object.keys(paths).length} path(s) — paste into Swagger Editor to expand schemas`);
    }, 'endpoint list → OpenAPI 3.0.3 paths/operations/parameters'),
  mk('ssh-key-generator', 'SSH Key Generator', 'Generate a real ECDSA P-256 SSH key pair in your browser.',
    ['ssh key generator', 'ssh key banao'],
    [t('comment', 'Key comment (email/label)', 'zainab@toolkorahub')],
    async ({ comment }) => {
      const pair = await crypto.subtle.generateKey(
        { name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
      const spki = new Uint8Array(await crypto.subtle.exportKey('spki', pair.publicKey));
      const point = spki.subarray(spki.length - 65);
      const algo = enc.encode('ecdsa-sha2-nistp256');
      const curve = enc.encode('nistp256');
      const blobParts: Uint8Array[] = [];
      for (const part of [algo, curve, point]) {
        const head = new Uint8Array(4);
        new DataView(head.buffer).setUint32(0, part.length);
        blobParts.push(head, part);
      }
      const blob = new Uint8Array(blobParts.reduce((n, p) => n + p.length, 0));
      let off = 0; for (const p of blobParts) { blob.set(p, off); off += p.length; }
      const pkcs8 = new Uint8Array(await crypto.subtle.exportKey('pkcs8', pair.privateKey));
      const pem = (label: string, b: Uint8Array) =>
        `-----BEGIN ${label}-----\n${(bytesToBase64(b).match(/.{1,64}/g) ?? []).join('\n')}\n-----END ${label}-----`;
      return out(
        `Public key (add to GitHub/server authorized_keys):\necdsa-sha2-nistp256 ${bytesToBase64(blob)} ${req(comment, 'Comment')}\n\nPrivate key (PKCS#8 PEM — keep secret, never share):\n${pem('PRIVATE KEY', pkcs8)}`,
        'Generated locally with WebCrypto — nothing uploaded. Save the private key somewhere safe');
    }, 'WebCrypto ECDSA P-256 + OpenSSH public-key wire format'),
  mk('javascript-formatter', 'JavaScript Formatter', 'Re-indent JavaScript code with consistent 2-space formatting.',
    ['javascript formatter', 'js beautify', 'code format karo'],
    [a('code', 'JavaScript code', 'function greet(name){if(name){return "Salam "+name;}return "Salam";}const user={name:"Zainab",tools:4721};')],
    ({ code }) => {
      const src = req(code, 'JavaScript');
      let depth = 0; const outLines: string[] = [];
      let current = ''; let inStr: string | null = null;
      const flush = () => { const s = current.trim(); if (s) outLines.push('  '.repeat(Math.max(0, depth)) + s); current = ''; };
      for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        if (inStr) { current += ch; if (ch === '\\') current += src[++i] ?? ''; else if (ch === inStr) inStr = null; continue; }
        if (ch === '"' || ch === "'" || ch === '`') { inStr = ch; current += ch; continue; }
        if (ch === '{') { current += ' {'; flush(); depth++; }
        else if (ch === '}') { flush(); depth = Math.max(0, depth - 1); current = '}'; 
          if (src[i + 1] === ';') { current += ';'; i++; } flush(); }
        else if (ch === ';') { current += ';'; flush(); }
        else if (ch === '\n') flush();
        else current += ch;
      }
      flush();
      return out(outLines.join('\n'), 'Brace-based re-indent; strings preserved exactly');
    }, 'token-aware brace re-indentation'),
  mk('browser-fingerprint-test', 'Browser Fingerprint Test', 'See what your browser reveals: UA, screen, timezone, hardware and a fingerprint hash.',
    ['browser fingerprint', 'fingerprint test'],
    [t('note', 'Any note (optional)', 'check my browser')],
    async () => {
      const g = globalThis as Record<string, unknown>;
      const nav = g.navigator as Navigator | undefined;
      const scr = g.screen as Screen | undefined;
      const signals = [
        `User agent: ${nav?.userAgent ?? 'unavailable outside a browser'}`,
        `Language: ${nav?.language ?? 'unknown'} · Languages: ${(nav?.languages ?? []).join(', ') || 'unknown'}`,
        `Platform: ${(nav as unknown as Record<string, unknown>)?.platform ?? 'unknown'}`,
        `CPU cores: ${nav?.hardwareConcurrency ?? 'unknown'} · Touch points: ${nav?.maxTouchPoints ?? 'unknown'}`,
        `Screen: ${scr ? `${scr.width}×${scr.height} (${scr.colorDepth}-bit)` : 'unknown'}`,
        `Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone}`,
        `Cookies enabled: ${nav?.cookieEnabled ?? 'unknown'}`,
      ];
      const digest = await crypto.subtle.digest('SHA-256', enc.encode(signals.join('|')));
      const hash = toHex(new Uint8Array(digest)).slice(0, 32);
      return out([...signals, `Fingerprint hash (SHA-256, first 32 hex): ${hash}`].join('\n'),
        'Computed locally — no server sees this. Same browser+settings give the same hash');
    }, 'navigator/screen/timezone signals + SHA-256'),
  mk('honeypot-generator', 'Honeypot Generator', 'Generate a hidden honeypot form field that traps spam bots.',
    ['honeypot generator', 'spam bot trap', 'form spam roko'],
    [t('field', 'Field name', 'website_url')],
    ({ field }) => {
      const name = req(field, 'Field name').replace(/[^\w-]/g, '_');
      return out(
        `<!-- Honeypot: humans never see or fill this; bots do -->\n<div style="position:absolute;left:-9999px;top:-9999px" aria-hidden="true">\n  <label>Leave this field empty\n    <input type="text" name="${name}" tabindex="-1" autocomplete="off">\n  </label>\n</div>\n\n// Server check (reject if filled):\nif (req.body.${name}) return res.status(400).send('Spam detected');`,
        'Add inside your form; on the server reject any submission where this field is filled');
    }, 'off-screen input + server reject check'),
  mk('firewall-rule-generator', 'Firewall Rule Generator', 'Generate iptables/UFW firewall rules for ports and IPs.',
    ['firewall rule generator', 'iptables generator'],
    [t('action', 'Action (allow/block)', 'allow'), t('port', 'Port', '443'), t('ip', 'Source IP (or any)', 'any')],
    ({ action, port, ip }) => {
      const act = req(action, 'Action').toLowerCase();
      if (!['allow', 'block'].includes(act)) throw new Error('Action must be allow or block.');
      const p = Number(req(port, 'Port'));
      if (!Number.isInteger(p) || p < 1 || p > 65535) throw new Error('Port must be 1–65535.');
      const src = req(ip, 'Source IP');
      if (src !== 'any' && !/^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/.test(src))
        throw new Error('Source IP must be like 203.0.113.5, 203.0.113.0/24, or any.');
      const target = act === 'allow' ? 'ACCEPT' : 'DROP';
      return out(
        `# iptables\nsudo iptables -A INPUT ${src === 'any' ? '' : `-s ${src} `}-p tcp --dport ${p} -j ${target}\n\n# UFW\nsudo ufw ${act === 'allow' ? 'allow' : 'deny'} ${src === 'any' ? '' : `from ${src} `}to any port ${p} proto tcp`,
        'Test on a staging server first — a wrong DROP rule can lock you out of SSH (port 22)');
    }, 'iptables + UFW rule generation with validation'),
  mk('ip-whitelist-generator', 'IP Whitelist Generator', 'Generate IP whitelist config for Nginx, Apache and .htaccess.',
    ['ip whitelist generator', 'whitelist config'],
    [a('ips', 'Allowed IPs (one per line)', '203.0.113.5\n198.51.100.0/24')],
    ({ ips }) => {
      const list = lines(ips, 'IPs');
      for (const ip of list)
        if (!/^(\d{1,3}\.){3}\d{1,3}(\/\d{1,2})?$/.test(ip)) throw new Error(`Not a valid IPv4/CIDR: ${ip}`);
      return out(
        `# Nginx\n${list.map((ip) => `allow ${ip};`).join('\n')}\ndeny all;\n\n# Apache 2.4 (.htaccess)\n<RequireAll>\n  Require all denied\n${list.map((ip) => `  Require ip ${ip}`).join('\n')}\n</RequireAll>`,
        `${list.length} IP(s) whitelisted — everyone else is denied`);
    }, 'Nginx allow/deny + Apache Require ip generation'),
  mk('passkey-checker', 'Passkey Checker', 'Check if this browser/device supports passkeys (WebAuthn).',
    ['passkey checker', 'webauthn support'],
    [t('note', 'Any note (optional)', 'check passkey support')],
    async () => {
      const g = globalThis as Record<string, unknown>;
      const hasWebAuthn = typeof g.PublicKeyCredential !== 'undefined';
      let platform = 'unknown (not in a browser)';
      if (hasWebAuthn) {
        try {
          const pkc = g.PublicKeyCredential as { isUserVerifyingPlatformAuthenticatorAvailable?: () => Promise<boolean> };
          platform = pkc.isUserVerifyingPlatformAuthenticatorAvailable
            ? String(await pkc.isUserVerifyingPlatformAuthenticatorAvailable()) : 'API present, platform check unavailable';
        } catch { platform = 'check failed in this browser'; }
      }
      return out(
        `WebAuthn (PublicKeyCredential): ${hasWebAuthn ? 'supported ✓' : 'not available here'}\nPlatform authenticator (Face ID / fingerprint / Windows Hello): ${platform}\nSecure context (HTTPS/localhost): ${String((g as { isSecureContext?: boolean }).isSecureContext ?? 'unknown')}`,
        'Passkeys need HTTPS and a platform authenticator or security key');
    }, 'PublicKeyCredential + platform authenticator availability'),
  mk('local-storage-viewer', 'Local Storage Viewer', 'List this site\'s localStorage keys and sizes (browser only).',
    ['local storage viewer', 'localstorage dekho'],
    [t('note', 'Any note (optional)', 'view storage')],
    () => {
      const g = globalThis as Record<string, unknown>;
      const store = g.localStorage as Storage | undefined;
      if (!store) return out('localStorage is not available in this environment — open this tool in a browser tab.',
        'In the browser this lists every key stored for this site');
      const rows: string[] = []; let total = 0;
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i) ?? ''; const v = store.getItem(k) ?? '';
        total += k.length + v.length;
        rows.push(`${k} — ${v.length} chars: ${v.slice(0, 80)}${v.length > 80 ? '…' : ''}`);
      }
      return out(rows.length ? rows.join('\n') : 'localStorage is empty for this site.',
        `${store.length} key(s), ~${total} characters total — read locally, nothing sent anywhere`);
    }, 'localStorage enumeration in-browser'),
  mk('session-storage-viewer', 'Session Storage Viewer', 'List this tab\'s sessionStorage keys and sizes (browser only).',
    ['session storage viewer', 'sessionstorage dekho'],
    [t('note', 'Any note (optional)', 'view storage')],
    () => {
      const g = globalThis as Record<string, unknown>;
      const store = g.sessionStorage as Storage | undefined;
      if (!store) return out('sessionStorage is not available in this environment — open this tool in a browser tab.',
        'In the browser this lists every key stored for this tab session');
      const rows: string[] = []; let total = 0;
      for (let i = 0; i < store.length; i++) {
        const k = store.key(i) ?? ''; const v = store.getItem(k) ?? '';
        total += k.length + v.length;
        rows.push(`${k} — ${v.length} chars: ${v.slice(0, 80)}${v.length > 80 ? '…' : ''}`);
      }
      return out(rows.length ? rows.join('\n') : 'sessionStorage is empty for this tab.',
        `${store.length} key(s), ~${total} characters — cleared when the tab closes`);
    }, 'sessionStorage enumeration in-browser'),
  mk('screen-size-checker', 'Screen Size Checker', 'Check screen/viewport size, ratio and breakpoint for any width and height.',
    ['screen size checker', 'screen size dekho'],
    [f('width', 'Width (px)', 390), f('height', 'Height (px)', 844)],
    ({ width, height }) => {
      const w = Number(width), h = Number(height);
      if (!(w > 0) || !(h > 0)) throw new Error('Width and height must be positive.');
      const gcd = (x: number, y: number): number => y ? gcd(y, x % y) : x;
      const g = gcd(Math.round(w), Math.round(h));
      const bp = w < 640 ? 'mobile (below sm 640)' : w < 768 ? 'sm' : w < 1024 ? 'md' : w < 1280 ? 'lg' : w < 1536 ? 'xl' : '2xl';
      const scr = (globalThis as Record<string, unknown>).screen as Screen | undefined;
      return out(
        `Size: ${w}×${h}px\nAspect ratio: ${Math.round(w) / g}:${Math.round(h) / g} (${(w / h).toFixed(3)})\nOrientation: ${w >= h ? 'landscape' : 'portrait'}\nTailwind breakpoint: ${bp}${scr ? `\nYour screen: ${scr.width}×${scr.height}px` : ''}`,
        'Breakpoints: sm 640 · md 768 · lg 1024 · xl 1280 · 2xl 1536');
    }, 'ratio/orientation/breakpoint from dimensions'),
  mk('breakpoint-checker', 'Breakpoint Checker', 'See which responsive breakpoints a viewport width activates.',
    ['breakpoint checker', 'responsive breakpoint'],
    [f('width', 'Viewport width (px)', 820)],
    ({ width }) => {
      const w = Number(width);
      if (!(w > 0)) throw new Error('Width must be positive.');
      const points: Array<[string, number]> = [['xs (base)', 0], ['sm', 640], ['md', 768], ['lg', 1024], ['xl', 1280], ['2xl', 1536]];
      const rows = points.map(([name, min]) => `${w >= min ? '✓' : '✗'} ${name} — min-width ${min}px`);
      const active = [...points].reverse().find(([, min]) => w >= min)?.[0];
      return out(`${rows.join('\n')}\n\nActive breakpoint at ${w}px: ${active}`,
        'Tailwind-style min-width breakpoints');
    }, 'min-width breakpoint evaluation'),
  mk('device-detector', 'Device Detector', 'Detect device type from a user-agent string.',
    ['device detector', 'device pehchano'],
    [a('ua', 'User agent', SAMPLE_UA)],
    ({ ua }) => { const p = uaParts(req(ua, 'User agent'));
      return out(`Device: ${p.device}\nBrowser: ${p.browser}\nOS: ${p.os}`, 'Parsed from the user-agent string'); },
    'user-agent device classification'),
  mk('browser-detector', 'Browser Detector', 'Detect browser and version from a user-agent string.',
    ['browser detector', 'browser pehchano'],
    [a('ua', 'User agent', SAMPLE_UA)],
    ({ ua }) => { const p = uaParts(req(ua, 'User agent'));
      return out(`Browser: ${p.browser}\nOS: ${p.os}\nDevice: ${p.device}`, 'Edge/Opera are checked before Chrome, as their UAs contain Chrome'); },
    'user-agent browser detection'),
];

/* ---------- File depth (17) ---------- */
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

interface Entry { name: string; bytes: Uint8Array }
async function unzipEntries(bytes: Uint8Array): Promise<Entry[]> {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const entries: Entry[] = []; let off = 0;
  while (off + 30 <= bytes.length && dv.getUint32(off, true) === 0x04034b50) {
    const method = dv.getUint16(off + 8, true);
    const compSize = dv.getUint32(off + 18, true);
    const nameLen = dv.getUint16(off + 26, true);
    const extraLen = dv.getUint16(off + 28, true);
    const name = dec.decode(bytes.subarray(off + 30, off + 30 + nameLen));
    const dataStart = off + 30 + nameLen + extraLen;
    const comp = bytes.subarray(dataStart, dataStart + compSize);
    let data: Uint8Array;
    if (method === 0) data = new Uint8Array(comp);
    else if (method === 8) {
      const stream = new Blob([comp as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      data = new Uint8Array(await new Response(stream).arrayBuffer());
    } else throw new Error(`Unsupported ZIP compression method ${method} in ${name}.`);
    if (!name.endsWith('/')) entries.push({ name, bytes: data });
    off = dataStart + compSize;
  }
  if (!entries.length) throw new Error('No files found — is this a valid ZIP file?');
  return entries;
}
function tarCreateMulti(entries: Entry[]): Uint8Array {
  const chunks: Uint8Array[] = [];
  for (const entry of entries) {
    const name = entry.name.replace(/\\/g, '/').slice(-100);
    const header = new Uint8Array(512);
    const put = (off: number, s: string, len: number) => header.set(enc.encode(s.slice(0, len)), off);
    put(0, name, 100);
    put(100, '0000644\0', 8); put(108, '0000000\0', 8); put(116, '0000000\0', 8);
    put(124, entry.bytes.length.toString(8).padStart(11, '0') + ' ', 12);
    put(136, Math.floor(Date.now() / 1000).toString(8).padStart(11, '0') + ' ', 12);
    header.fill(0x20, 148, 156);
    header[156] = 0x30;
    put(257, 'ustar\0', 6); put(263, '00', 2);
    let sum = 0; header.forEach((b) => { sum += b; });
    put(148, sum.toString(8).padStart(6, '0') + '\0 ', 8);
    const padded = new Uint8Array(Math.ceil(entry.bytes.length / 512) * 512);
    padded.set(entry.bytes);
    chunks.push(header, padded);
  }
  chunks.push(new Uint8Array(1024));
  const result = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
  let off = 0; for (const c of chunks) { result.set(c, off); off += c.length; }
  return result;
}
function tarListEntries(bytes: Uint8Array): Entry[] {
  const entries: Entry[] = []; let off = 0;
  while (off + 512 <= bytes.length) {
    const header = bytes.subarray(off, off + 512);
    if (header.every((b) => b === 0)) break;
    const name = dec.decode(header.subarray(0, 100)).replace(/\0.*$/, '');
    const prefix = dec.decode(header.subarray(345, 500)).replace(/\0.*$/, '');
    const size = parseInt(dec.decode(header.subarray(124, 136)).replace(/[^0-7]/g, '') || '0', 8);
    if (!name || Number.isNaN(size)) throw new Error('That does not look like a tar archive.');
    const type = String.fromCharCode(header[156] || 0x30);
    if (type === '0' || type === '\0')
      entries.push({ name: prefix ? `${prefix}/${name}` : name, bytes: bytes.slice(off + 512, off + 512 + size) });
    off += 512 + Math.ceil(size / 512) * 512;
  }
  if (!entries.length) throw new Error('No files found in that tar archive.');
  return entries;
}
async function gzipTransform(bytes: Uint8Array, mode: 'gzip' | 'gunzip'): Promise<Uint8Array> {
  const stream = mode === 'gzip' ? new CompressionStream('gzip') : new DecompressionStream('gzip');
  const buf = await new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream)).arrayBuffer();
  return new Uint8Array(buf);
}
const listEntries = (entries: Entry[]) =>
  entries.map((e) => `${e.name} (${formatBytes(e.bytes.length)})`).join('\n');

async function pdfExtractText(bytes: Uint8Array): Promise<{ text: string; pages: number }> {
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
async function textToPdfBytes(title: string, body: string): Promise<Uint8Array> {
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
const rtfEscape3 = (s: string) => s.replace(/\\/g, '\\\\').replace(/\{/g, '\\{').replace(/\}/g, '\\}')
  .split('').map((c) => (c.charCodeAt(0) > 127
    ? `\\u${c.charCodeAt(0) > 32767 ? c.charCodeAt(0) - 65536 : c.charCodeAt(0)}?` : c)).join('');
const toRtf3 = (text: string) =>
  `{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Arial;}}\\f0\\fs24 ${text.split('\n').map(rtfEscape3).join('\\par\n')}}`;
function rtfToText3(rtf: string): string {
  if (!rtf.includes('\\rtf')) throw new Error('That does not look like RTF — it should start with {\\rtf1.');
  let s = rtf.replace(/\{\\\*[^}]*\}/g, '')
    .replace(/\{\\fonttbl[^}]*\}/g, '').replace(/\{\\colortbl[^}]*\}/g, '')
    .replace(/\\u(-?\d+)\??/g, (_, n: string) => String.fromCharCode(Number(n) < 0 ? Number(n) + 65536 : Number(n)))
    .replace(/\\par[d]?\b/g, '\n').replace(/\\line\b/g, '\n').replace(/\\tab\b/g, '\t')
    .replace(/\\'[0-9a-fA-F]{2}/g, (m) => String.fromCharCode(parseInt(m.slice(2), 16)))
    .replace(/\\[a-zA-Z]+-?\d*\s?/g, '').replace(/[{}]/g, '')
    .replace(/\\\\/g, '\\');
  s = s.split('\n').map((l) => l.trim()).filter((l, i, arr) => l || (i > 0 && arr[i - 1])).join('\n').trim();
  if (!s) throw new Error('No readable text found in that RTF.');
  return s;
}
const SAMPLE_RTF3 = '{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Arial;}}\\f0\\fs24 Hello from ToolKoraHub\\par\\par Made by Zainab Fatima}';

export const fileMega3: FileToolSpec[] = [
  fmk('zip-to-tar-converter', 'ZIP to TAR Converter', 'Convert a ZIP archive into a real ustar TAR archive.',
    ['zip to tar', 'archive badlo'], [],
    async (c) => { const entries = await unzipEntries(c.bytes);
      const tar = tarCreateMulti(entries);
      return dlBytes(tar, `${baseName(c.fileName)}.tar`, 'application/x-tar',
        `TAR ready — ${entries.length} file(s):\n${listEntries(entries)}`, `ustar archive, ${formatBytes(tar.length)}`); }),
  fmk('tar-to-zip-converter', 'TAR to ZIP Converter', 'Convert a TAR archive into a ZIP archive.',
    ['tar to zip', 'archive badlo'], [],
    (c) => { const entries = tarListEntries(c.bytes);
      const zip = zipStore(entries);
      return dlBytes(zip, `${baseName(c.fileName)}.zip`, 'application/zip',
        `ZIP ready — ${entries.length} file(s):\n${listEntries(entries)}`, `Store-only ZIP, ${formatBytes(zip.length)}`); }),
  fmk('gz-to-zip-converter', 'GZ to ZIP Converter', 'Decompress a .gz file and pack it into a ZIP.',
    ['gz to zip'], [],
    async (c) => { let raw: Uint8Array;
      try { raw = await gzipTransform(c.bytes, 'gunzip'); }
      catch { throw new Error('That file is not valid gzip data.'); }
      const name = c.fileName.replace(/\.gz$/i, '') || 'file';
      const zip = zipStore([{ name, bytes: raw }]);
      return dlBytes(zip, `${baseName(c.fileName)}.zip`, 'application/zip',
        `ZIP ready — contains ${name} (${formatBytes(raw.length)})`, 'Gzip decompressed, then zipped'); }),
  fmk('zip-to-gz-converter', 'ZIP to GZ Converter', 'Extract a ZIP\'s files into a gzipped TAR (.tar.gz content).',
    ['zip to gz', 'zip to tar gz'], [],
    async (c) => { const entries = await unzipEntries(c.bytes);
      const gz = await gzipTransform(tarCreateMulti(entries), 'gzip');
      return dlBytes(gz, `${baseName(c.fileName)}.tar.gz`, 'application/gzip',
        `Gzip ready — ${entries.length} file(s):\n${listEntries(entries)}`,
        'A .gz holds one stream, so files are tarred first (.tar.gz)'); }),
  fmk('tar-to-gz-converter', 'TAR to GZ Converter', 'Compress a TAR archive to .tar.gz with real gzip.',
    ['tar to gz', 'tar.gz banao'], [],
    async (c) => { const entries = tarListEntries(c.bytes);
      const gz = await gzipTransform(c.bytes, 'gzip');
      return dlBytes(gz, `${baseName(c.fileName)}.tar.gz`, 'application/gzip',
        `tar.gz ready — ${formatBytes(c.bytes.length)} → ${formatBytes(gz.length)} (${entries.length} file(s) inside)`,
        'Real gzip compression of the tar stream'); }),
  fmk('gz-to-tar-converter', 'GZ to TAR Converter', 'Decompress a .tar.gz back into a plain TAR.',
    ['gz to tar', 'tar.gz kholo'], [],
    async (c) => { let raw: Uint8Array;
      try { raw = await gzipTransform(c.bytes, 'gunzip'); }
      catch { throw new Error('That file is not valid gzip data.'); }
      const entries = tarListEntries(raw);
      return dlBytes(raw, `${baseName(c.fileName)}.tar`, 'application/x-tar',
        `TAR ready — ${entries.length} file(s):\n${listEntries(entries)}`, 'Gzip layer removed, tar bytes restored'); }),
  fmk('tgz-to-zip-converter', 'TGZ to ZIP Converter', 'Convert a .tgz/.tar.gz archive into a ZIP.',
    ['tgz to zip'], [],
    async (c) => { let raw: Uint8Array;
      try { raw = await gzipTransform(c.bytes, 'gunzip'); }
      catch { throw new Error('That file is not valid gzip (.tgz) data.'); }
      const entries = tarListEntries(raw);
      const zip = zipStore(entries);
      return dlBytes(zip, `${baseName(c.fileName)}.zip`, 'application/zip',
        `ZIP ready — ${entries.length} file(s):\n${listEntries(entries)}`, 'Ungzipped, untarred, re-zipped'); }),
  fmk('zip-to-tgz-converter', 'ZIP to TGZ Converter', 'Convert a ZIP archive into a .tgz (gzipped tar).',
    ['zip to tgz'], [],
    async (c) => { const entries = await unzipEntries(c.bytes);
      const gz = await gzipTransform(tarCreateMulti(entries), 'gzip');
      return dlBytes(gz, `${baseName(c.fileName)}.tgz`, 'application/gzip',
        `TGZ ready — ${entries.length} file(s):\n${listEntries(entries)}`, 'Unzipped, tarred, gzipped'); }),
  fmk('pdf-to-text-converter', 'PDF to Text Converter', 'Extract all text from a PDF, page by page.',
    ['pdf to text', 'pdf se text nikalo'], [],
    async (c) => { const { text, pages } = await pdfExtractText(c.bytes);
      return dlText(text, `${baseName(c.fileName)}.txt`, 'text/plain',
        text.slice(0, 3000), `${pages} page(s), ${text.length.toLocaleString()} characters extracted — full text in the download`); }),
  fmk('text-to-pdf-converter', 'Text to PDF Converter', 'Turn plain text into a clean A4 PDF document.',
    ['text to pdf', 'pdf banao'],
    [ft('title', 'Document title', 'My Document'),
     fa('body', 'Text', 'Assalam-o-Alaikum, welcome to ToolKoraHub.\n\nThis PDF was made free in the browser by Zainab Fatima\'s ToolKoraHub — nothing was uploaded.')],
    async (c) => { const bytes = await textToPdfBytes(req(c.values.title, 'Title'), req(c.values.body, 'Text'));
      return dlBytes(bytes, `${baseName(req(c.values.title, 'Title'))}.pdf`, 'application/pdf',
        `PDF ready — ${formatBytes(bytes.length)}`, 'A4, wrapped text, automatic page breaks'); },
    { noFile: true }),
  fmk('md-to-pdf-converter', 'MD to PDF Converter', 'Convert Markdown into a formatted A4 PDF.',
    ['md to pdf', 'markdown to pdf', 'pdf banao'],
    [fa('md', 'Markdown', '# Hello ToolKoraHub\n\nThis is **bold** text with a [link](https://example.com).\n\n- First point\n- Second point\n\n## Next section\n\nMore text here.')],
    async (c) => {
      const md = req(c.values.md, 'Markdown');
      const titleMatch = md.match(/^#\s+(.+)$/m);
      const body = md.replace(/^#{1,6}\s+/gm, '').replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1').replace(/`([^`]+)`/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/^[-*]\s+/gm, '• ');
      const bytes = await textToPdfBytes(titleMatch?.[1] ?? 'Document', body);
      return dlBytes(bytes, 'document.pdf', 'application/pdf',
        `PDF ready — ${formatBytes(bytes.length)}`, 'Headings become the title/sections; markdown markers removed, text kept'); },
    { noFile: true }),
  fmk('rtf-to-pdf-converter', 'RTF to PDF Converter', 'Convert RTF content into an A4 PDF.',
    ['rtf to pdf', 'pdf banao'],
    [fa('rtf', 'RTF content', SAMPLE_RTF3)],
    async (c) => { const text = rtfToText3(req(c.values.rtf, 'RTF'));
      const bytes = await textToPdfBytes('Converted Document', text);
      return dlBytes(bytes, 'converted.pdf', 'application/pdf',
        `PDF ready — ${formatBytes(bytes.length)}`, 'RTF text extracted and laid out on A4'); },
    { noFile: true }),
  fmk('pdf-to-md-converter', 'PDF to MD Converter', 'Extract PDF text as Markdown with page sections.',
    ['pdf to md', 'pdf to markdown'], [],
    async (c) => { const { text, pages } = await pdfExtractText(c.bytes);
      const md = `# ${baseName(c.fileName)}\n\n${text.split('\n\n').map((p, i) => `## Page ${i + 1}\n\n${p}`).join('\n\n')}\n`;
      return dlText(md, `${baseName(c.fileName)}.md`, 'text/markdown',
        md.slice(0, 3000), `${pages} page(s) as Markdown sections — full file in the download`); }),
  fmk('pdf-to-rtf-converter', 'PDF to RTF Converter', 'Extract PDF text into an RTF document for Word.',
    ['pdf to rtf'], [],
    async (c) => { const { text, pages } = await pdfExtractText(c.bytes);
      return dlText(toRtf3(text), `${baseName(c.fileName)}.rtf`, 'application/rtf',
        `RTF ready — ${pages} page(s), ${text.length.toLocaleString()} characters`,
        'Opens in Word/LibreOffice; layout is simplified to flowing text'); }),
  fmk('xml-to-rtf-converter', 'XML to RTF Converter', 'Convert XML content into an RTF document.',
    ['xml to rtf'],
    [fa('xml', 'XML', '<note>\n  <to>Zainab</to>\n  <from>ToolKoraHub</from>\n  <body>Your tools are ready.</body>\n</note>')],
    (c) => { const xml = req(c.values.xml, 'XML');
      const text = xml.replace(/<\?xml[^>]*\?>/g, '')
        .replace(/<(\w+)[^>]*>([^<]+)<\/\1>/g, '$1: $2\n')
        .replace(/<[^>]+>/g, '').split('\n').map((l) => l.trim()).filter(Boolean).join('\n');
      if (!text) throw new Error('No text values found in that XML.');
      return dlText(toRtf3(text), 'converted.rtf', 'application/rtf',
        `RTF ready:\n${text.slice(0, 1000)}`, 'Element values listed as "tag: value" lines'); },
    { noFile: true }),
  fmk('yaml-to-rtf-converter', 'YAML to RTF Converter', 'Convert YAML config into an RTF document.',
    ['yaml to rtf'],
    [fa('yaml', 'YAML', 'name: ToolKoraHub\nowner: Zainab Fatima\nfree: true\nlanguages:\n  - en\n  - ur')],
    async (c) => { const { load } = await import('js-yaml');
      let parsed: unknown;
      try { parsed = load(req(c.values.yaml, 'YAML')); }
      catch { throw new Error('That is not valid YAML — check indentation.'); }
      const text = JSON.stringify(parsed, null, 2);
      return dlText(toRtf3(text), 'converted.rtf', 'application/rtf',
        `RTF ready:\n${text.slice(0, 1000)}`, 'YAML parsed and pretty-printed inside RTF'); },
    { noFile: true }),
  fmk('file-hash-checker', 'File Hash Checker', 'Compute a file\'s SHA-256 and verify it against an expected hash.',
    ['file hash checker', 'sha256 check', 'hash milao'],
    [ft('expected', 'Expected SHA-256 (optional)', '')],
    async (c) => {
      const digest = await crypto.subtle.digest('SHA-256', c.bytes as BufferSource);
      const hash = toHex(new Uint8Array(digest));
      const expected = String(c.values.expected ?? '').trim().toLowerCase();
      const verdict = !expected ? 'Paste an expected hash to verify a download.'
        : expected === hash ? '✓ MATCH — file is exactly as expected.' : '✗ NO MATCH — file differs from the expected hash.';
      return { formattedResult: `SHA-256:\n${hash}\n\nFile: ${c.fileName} (${formatBytes(c.bytes.length)})\n${verdict}`,
        detailText: 'Hashed locally in your browser — the file never leaves your device' };
    }),
];

/* ---------- Audio/Video depth (4) ---------- */
const ACAT3 = { slug: 'audio-video-utilities', categoryId: 'cat-audio-video-utilities', filterGroup: 'audio-video-utilities', categoryName: AUDIO_VIDEO_UTILITIES_CATEGORY };
function mp4Boxes(bytes: Uint8Array): Array<{ type: string; start: number; size: number }> {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const boxes: Array<{ type: string; start: number; size: number }> = [];
  const walk = (start: number, end: number, depth: number) => {
    let off = start;
    while (off + 8 <= end) {
      let size = dv.getUint32(off);
      const type = dec.decode(bytes.subarray(off + 4, off + 8));
      if (size === 1) size = Number(dv.getBigUint64(off + 8));
      if (size < 8 || off + size > end + 8) break;
      boxes.push({ type, start: off, size });
      if (depth < 6 && ['moov', 'trak', 'mdia', 'minf', 'stbl', 'edts'].includes(type))
        walk(off + 8, off + size, depth + 1);
      off += size;
    }
  };
  walk(0, bytes.length, 0);
  return boxes;
}
function makeWav(samples: Float32Array, sampleRate: number): Uint8Array {
  const data = new Uint8Array(44 + samples.length * 2);
  const dv = new DataView(data.buffer);
  const wstr = (off: number, s: string) => data.set(enc.encode(s), off);
  wstr(0, 'RIFF'); dv.setUint32(4, 36 + samples.length * 2, true); wstr(8, 'WAVEfmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, sampleRate, true); dv.setUint32(28, sampleRate * 2, true);
  dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  wstr(36, 'data'); dv.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => dv.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s)) * 32767, true));
  return data;
}
function parseWav(bytes: Uint8Array): { samples: Float32Array; sampleRate: number; channels: number } {
  if (dec.decode(bytes.subarray(0, 4)) !== 'RIFF' || dec.decode(bytes.subarray(8, 12)) !== 'WAVE')
    throw new Error('That is not a WAV file.');
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let channels = 1, sampleRate = 44100, bits = 16, dataOff = -1, dataLen = 0;
  let off = 12;
  while (off + 8 <= bytes.length) {
    const id = dec.decode(bytes.subarray(off, off + 4));
    const size = dv.getUint32(off + 4, true);
    if (id === 'fmt ') { channels = dv.getUint16(off + 10, true); sampleRate = dv.getUint32(off + 12, true); bits = dv.getUint16(off + 22, true); }
    if (id === 'data') { dataOff = off + 8; dataLen = size; break; }
    off += 8 + size + (size % 2);
  }
  if (dataOff < 0) throw new Error('No audio data chunk found in that WAV.');
  if (bits !== 16) throw new Error(`Only 16-bit PCM WAV is supported here (this file is ${bits}-bit).`);
  const frames = Math.floor(dataLen / (2 * channels));
  const samples = new Float32Array(frames);
  for (let i = 0; i < frames; i++) {
    let sum = 0;
    for (let ch = 0; ch < channels; ch++) sum += dv.getInt16(dataOff + (i * channels + ch) * 2, true) / 32768;
    samples[i] = sum / channels;
  }
  return { samples, sampleRate, channels };
}
export const audioMega3: FileToolSpec[] = [
  fmk('video-codec-checker', 'Video Codec Checker', 'Read an MP4/MOV file\'s real video/audio codecs from its boxes.',
    ['video codec checker', 'codec dekho'], [],
    (c) => {
      const boxes = mp4Boxes(c.bytes);
      if (!boxes.some((b) => b.type === 'ftyp')) throw new Error('That is not an MP4/MOV file (no ftyp box).');
      const codecNames: Record<string, string> = {
        avc1: 'H.264 / AVC', avc3: 'H.264 / AVC', hev1: 'H.265 / HEVC', hvc1: 'H.265 / HEVC',
        vp09: 'VP9', av01: 'AV1', mp4v: 'MPEG-4 Visual', mp4a: 'AAC audio', 'ac-3': 'Dolby Digital AC-3',
        'ec-3': 'Dolby Digital Plus', opus: 'Opus audio', alac: 'Apple Lossless', sowt: 'PCM audio',
      };
      const found = [...new Set(boxes.map((b) => b.type).filter((x) => codecNames[x]))];
      const brand = dec.decode(c.bytes.subarray(8, 12));
      return { formattedResult:
        `Container brand: ${brand}\nCodecs found:\n${found.length ? found.map((x) => `• ${x} — ${codecNames[x]}`).join('\n') : '• none recognised in the sample entries'}\nBoxes: ${[...new Set(boxes.map((b) => b.type))].join(', ')}`,
        detailText: 'Read from the MP4 box structure locally — no upload' };
    }, { category: ACAT3 }),
  fmk('video-fps-checker', 'Video FPS Checker', 'Estimate an MP4 video\'s frame rate from its timing table.',
    ['video fps checker', 'fps dekho'], [],
    (c) => {
      const boxes = mp4Boxes(c.bytes);
      if (!boxes.some((b) => b.type === 'ftyp')) throw new Error('That is not an MP4/MOV file (no ftyp box).');
      const dv = new DataView(c.bytes.buffer, c.bytes.byteOffset, c.bytes.byteLength);
      const mdhd = boxes.find((b) => b.type === 'mdhd');
      const stts = boxes.find((b) => b.type === 'stts');
      if (!mdhd || !stts) throw new Error('No timing tables (mdhd/stts) found in this MP4.');
      const version = c.bytes[mdhd.start + 8];
      const timescale = dv.getUint32(mdhd.start + 8 + (version === 1 ? 20 : 12));
      const entryCount = dv.getUint32(stts.start + 12);
      let frames = 0, duration = 0, dominantDelta = 0, dominantCount = 0;
      for (let i = 0; i < entryCount; i++) {
        const count = dv.getUint32(stts.start + 16 + i * 8);
        const delta = dv.getUint32(stts.start + 20 + i * 8);
        frames += count; duration += count * delta;
        if (count > dominantCount) { dominantCount = count; dominantDelta = delta; }
      }
      if (!frames || !duration || !timescale) throw new Error('Timing table is empty.');
      const avgFps = frames * timescale / duration;
      const nominalFps = dominantDelta ? timescale / dominantDelta : avgFps;
      return { formattedResult:
        `Frames: ${frames.toLocaleString()}\nTrack timescale: ${timescale}\nAverage FPS: ${avgFps.toFixed(3)}\nNominal FPS (most common frame duration): ${nominalFps.toFixed(3)}`,
        detailText: 'Variable-frame-rate videos show average ≠ nominal' };
    }, { category: ACAT3 }),
  fmk('audio-sampler', 'Audio Sampler', 'Chop a WAV file into equal sample slices (ZIP of WAV pads).',
    ['audio sampler', 'wav chop karo'],
    [{ name: 'slices', labelEn: 'Number of slices', kind: 'number', defaultValue: 8 }],
    (c) => {
      const n = Math.round(Number(c.values.slices));
      if (!(n >= 2 && n <= 64)) throw new Error('Slices must be between 2 and 64.');
      const { samples, sampleRate, channels } = parseWav(c.bytes);
      const per = Math.floor(samples.length / n);
      if (per < 1) throw new Error('WAV is too short for that many slices.');
      const entries: Entry[] = [];
      for (let i = 0; i < n; i++)
        entries.push({ name: `pad-${String(i + 1).padStart(2, '0')}.wav`,
          bytes: makeWav(samples.subarray(i * per, (i + 1) * per), sampleRate) });
      return dlBytes(zipStore(entries), `${baseName(c.fileName)}-samples.zip`, 'application/zip',
        `${n} sample pads ready — each ${(per / sampleRate).toFixed(2)}s at ${sampleRate} Hz`,
        `Source was ${channels} channel(s); pads are mono WAV in the ZIP download`);
    }, { category: ACAT3 }),
  fmk('metronome', 'Metronome', 'Generate a metronome click track WAV at your BPM.',
    ['metronome', 'bpm click track'],
    [{ name: 'bpm', labelEn: 'Tempo (BPM)', kind: 'number', defaultValue: 100 },
     { name: 'bars', labelEn: 'Bars (4 beats each)', kind: 'number', defaultValue: 8 }],
    (c) => {
      const bpm = Number(c.values.bpm); const bars = Math.round(Number(c.values.bars));
      if (!(bpm >= 30 && bpm <= 300)) throw new Error('BPM must be between 30 and 300.');
      if (!(bars >= 1 && bars <= 64)) throw new Error('Bars must be between 1 and 64.');
      const sampleRate = 44100;
      const beatSec = 60 / bpm;
      const total = Math.ceil(beatSec * 4 * bars * sampleRate);
      const samples = new Float32Array(total);
      for (let beat = 0; beat < 4 * bars; beat++) {
        const start = Math.floor(beat * beatSec * sampleRate);
        const freq = beat % 4 === 0 ? 1568 : 1046;
        for (let i = 0; i < 2205 && start + i < total; i++)
          samples[start + i] += Math.sin(2 * Math.PI * freq * i / sampleRate) * Math.exp(-i / 600) * 0.8;
      }
      return dlBytes(makeWav(samples, sampleRate), `metronome-${bpm}bpm.wav`, 'audio/wav',
        `Metronome ready — ${bpm} BPM, ${bars} bars (${(beatSec * 4 * bars).toFixed(1)}s)`,
        'Accent click on beat 1 of every bar — play the WAV download');
    }, { noFile: true, category: ACAT3 }),
];

/* ---------- Image depth (2) ---------- */
export const imageMega3: ImageToolSpec[] = [
  { slug: 'image-background-changer', titleEn: 'Image Background Changer',
    summaryEn: 'Replace a transparent or solid background with any colour.',
    keywords: ['image background changer', 'background badlo', 'bg colour'],
    methodText: 'alpha composite / near-colour keying onto chosen colour',
    fields: [
      { name: 'colour', labelEn: 'New background colour (hex)', kind: 'text', defaultValue: '#14532d' },
      { name: 'keyColour', labelEn: 'Solid colour to replace (hex, blank = transparency only)', kind: 'text', defaultValue: '' },
      { name: 'tolerance', labelEn: 'Colour tolerance (0-120)', kind: 'number', defaultValue: 32 },
    ],
    run: async (ctx) => {
      const raster = await ctx.raster();
      const bg = parseHexColour(String(ctx.values.colour));
      const keyRaw = String(ctx.values.keyColour ?? '').trim();
      const key = keyRaw ? parseHexColour(keyRaw) : null;
      const tol = Math.max(0, Math.min(120, Number(ctx.values.tolerance) || 0));
      const outRaster = { width: raster.width, height: raster.height, data: new Uint8ClampedArray(raster.data) };
      let changed = 0;
      for (let i = 0; i < outRaster.data.length; i += 4) {
        const r = outRaster.data[i], g = outRaster.data[i + 1], b = outRaster.data[i + 2], a = outRaster.data[i + 3];
        const nearKey = key !== null && Math.abs(r - key[0]) + Math.abs(g - key[1]) + Math.abs(b - key[2]) <= tol * 3;
        if (a < 255 || nearKey) {
          const alpha = nearKey ? 0 : a / 255;
          outRaster.data[i] = r * alpha + bg[0] * (1 - alpha);
          outRaster.data[i + 1] = g * alpha + bg[1] * (1 - alpha);
          outRaster.data[i + 2] = b * alpha + bg[2] * (1 - alpha);
          outRaster.data[i + 3] = 255;
          changed++;
        }
      }
      if (!changed) throw new Error('No transparent or matching-colour pixels found — give the solid background colour to replace.');
      return { formattedResult: `Background changed — ${changed.toLocaleString()} pixels composited`,
        detailText: key ? `Pixels near ${keyRaw} replaced; edges may keep a slight halo` : 'Transparent pixels composited onto the new colour',
        downloadBytes: encodePng(outRaster), downloadName: `${baseName(ctx.fileName)}-new-bg.png`, downloadMime: 'image/png' };
    } },
  { slug: 'image-size-checker', titleEn: 'Image Size Checker',
    summaryEn: 'Check an image\'s dimensions, format, file size and megapixels.',
    keywords: ['image size checker', 'image size dekho'],
    methodText: 'decode locally, report dimensions/format/size',
    fields: [],
    run: async (ctx) => {
      const raster = await ctx.raster();
      const mp = raster.width * raster.height / 1e6;
      return { formattedResult:
        `Dimensions: ${raster.width}×${raster.height}px\nFormat: ${ctx.format}\nFile size: ${formatBytes(ctx.bytes.length)}\nMegapixels: ${mp.toFixed(2)} MP\nAspect ratio: ${(raster.width / raster.height).toFixed(3)}`,
        detailText: 'Read locally in your browser — 0 bytes uploaded' };
    } },
];

/* ---------- Design depth (1) ---------- */
export const designMega3: TextToolSpec[] = [
  mk('svg-editor', 'SVG Editor', 'Edit SVG code: change size, colours and text, with validation.',
    ['svg editor', 'svg edit karo'],
    [a('svg', 'SVG code', '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="#14532d"/><text x="100" y="108" text-anchor="middle" fill="#ffffff" font-family="Arial" font-size="24">ToolKoraHub</text></svg>'),
     f('width', 'New width (px, 0 = keep)', 400),
     t('fromColour', 'Replace colour (hex, blank = none)', '#14532d'),
     t('toColour', 'With colour (hex)', '#b45309'),
     t('newText', 'Replace first text with (blank = keep)', 'Zainab Fatima')],
    ({ svg, width, fromColour, toColour, newText }) => {
      let code = req(svg, 'SVG');
      if (!/<svg[\s>]/.test(code)) throw new Error('That does not look like SVG — it needs an <svg> tag.');
      const w = Number(width);
      if (w > 0) {
        if (/width="[^"]*"/.test(code)) code = code.replace(/width="[^"]*"/, `width="${w}"`);
        else code = code.replace(/<svg/, `<svg width="${w}"`);
        const vb = code.match(/viewBox="([\d.\s-]+)"/);
        if (vb) { const parts = vb[1].trim().split(/\s+/).map(Number);
          if (parts.length === 4 && parts[2] > 0) {
            const h = Math.round(w * parts[3] / parts[2]);
            code = /height="[^"]*"/.test(code) ? code.replace(/height="[^"]*"/, `height="${h}"`)
              : code.replace(/<svg/, `<svg height="${h}"`);
          } }
      }
      const from = String(fromColour ?? '').trim(); const to = String(toColour ?? '').trim();
      if (from && to) {
        if (!/^#[0-9a-fA-F]{6}$/.test(from) || !/^#[0-9a-fA-F]{6}$/.test(to))
          throw new Error('Colours must be hex like #14532d.');
        code = code.split(from).join(to).split(from.toUpperCase()).join(to);
      }
      const text = String(newText ?? '').trim();
      if (text) code = code.replace(/(<text[^>]*>)[^<]*(<\/text>)/, `$1${esc(text)}$2`);
      const shapes = (code.match(/<(circle|rect|path|line|polygon|ellipse|text|image)\b/g) ?? []).length;
      return out(code, `Valid SVG with ${shapes} element(s) — copy the code or save it as a .svg file`);
    }, 'SVG size/colour/text editing with structure validation'),
];

/* ---------- SEO & marketing depth (4) ---------- */
export const marketingMega3: TextToolSpec[] = [
  mk('content-readability-checker', 'Content Readability Checker', 'Flesch reading ease, grade level and sentence stats for your content.',
    ['readability checker', 'flesch score', 'content asaan hai'],
    [a('text', 'Your content', 'ToolKoraHub gives you free tools in your browser. Nothing is uploaded. You can merge PDF files, compress images and write better content in seconds. It works in Urdu and English, so everyone can use it with ease.')],
    ({ text }) => {
      const src = req(text, 'Content');
      const sentences = Math.max(1, (src.match(/[.!?]+/g) ?? []).length);
      const words = src.split(/\s+/).filter(Boolean);
      if (words.length < 10) throw new Error('Paste at least 10 words for a meaningful score.');
      const syllables = words.reduce((n, w) => {
        const clean = w.toLowerCase().replace(/[^a-z]/g, '');
        if (!clean) return n;
        const groups = clean.replace(/e$/, '').match(/[aeiouy]+/g);
        return n + Math.max(1, groups?.length ?? 1);
      }, 0);
      const ease = 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syllables / words.length);
      const grade = 0.39 * (words.length / sentences) + 11.8 * (syllables / words.length) - 15.59;
      const level = ease >= 80 ? 'Very easy (school level)' : ease >= 60 ? 'Easy — good for web content'
        : ease >= 40 ? 'Fairly hard — shorten sentences' : 'Hard — simplify for a wider audience';
      return out(
        `Flesch Reading Ease: ${ease.toFixed(1)} / 100 — ${level}\nGrade level: ${Math.max(1, grade).toFixed(1)}\nWords: ${words.length} · Sentences: ${sentences} · Avg words/sentence: ${(words.length / sentences).toFixed(1)}`,
        'Aim for ease 60+ for general audiences; short sentences raise the score');
    }, 'Flesch reading ease + Flesch-Kincaid grade'),
  mk('giveaway-maker', 'Giveaway Maker', 'Pick fair giveaway winners from entries with crypto randomness.',
    ['giveaway maker', 'winner picker', 'qurra andazi'],
    [a('entries', 'Entries (one per line)', 'Ayesha\nBilal\nFatima\nHassan\nMaryam\nUsman\nZainab\nAli'),
     f('winners', 'Number of winners', 2)],
    ({ entries, winners }) => {
      const list = lines(entries, 'Entries');
      const n = Math.round(Number(winners));
      if (!(n >= 1 && n <= list.length)) throw new Error(`Winners must be between 1 and ${list.length}.`);
      const picked = shuffle(list).slice(0, n);
      return out(`🏆 Winner${n > 1 ? 's' : ''}:\n${picked.map((x, i) => `${i + 1}. ${x}`).join('\n')}`,
        `Picked fairly from ${list.length} entries with crypto randomness — screenshot this for proof`);
    }, 'crypto-random shuffle winner pick'),
  mk('contest-maker', 'Contest Maker', 'Draft a complete contest: rules, entry steps, prize and winner announcement.',
    ['contest maker', 'contest banao'],
    [t('prize', 'Prize', 'free landing page for your business'),
     t('business', 'Business/page name', 'Build With Zainab'),
     t('deadline', 'Deadline', 'Sunday 9 PM')],
    ({ prize, business, deadline }) => {
      const p = req(prize, 'Prize'), b = req(business, 'Business'), d = req(deadline, 'Deadline');
      return out(
        `🎉 CONTEST — Win a ${p}!\n\nHow to enter:\n1. Follow ${b}\n2. Like this post\n3. Comment "WIN" and tag 2 friends\n4. Share to your story for a bonus entry\n\nDeadline: ${d}. Winner picked fairly at random and announced in stories.\n\nRules: one entry per person, no fake accounts, winner replies within 48 hours or we redraw.`,
        'Post with a clear prize photo; pin the winner announcement comment');
    }, 'contest post + entry steps + fair rules draft'),
  mk('referral-program-generator', 'Referral Program Generator', 'Draft a referral program: offer, message and tracking sheet columns.',
    ['referral program generator', 'referral offer'],
    [t('business', 'Business name', 'Glow Studio'),
     t('reward', 'Reward for referrer', 'Rs 1,000 off your next visit'),
     t('friendReward', 'Reward for the friend', '10% off first booking')],
    ({ business, reward, friendReward }) => {
      const b = req(business, 'Business'), r = req(reward, 'Reward'), fr = req(friendReward, 'Friend reward');
      return out(
        `${b} Referral Program\n\n• You refer a friend → you get ${r}\n• Your friend gets ${fr}\n• Reward unlocks after the friend's first paid visit\n\nWhatsApp message to share:\n"Salam! I use ${b} and loved it. Book your first visit and mention my name — you get ${fr}, and I get ${r}. Win-win!"\n\nTracking columns: Referrer | Friend | Date | First visit done | Reward given`,
        'Keep rewards simple and pay them fast — trust is the whole program');
    }, 'referral offer + share message + tracking columns'),
];

/* ---------- Generators depth (6) ---------- */
export const generatorMega3: TextToolSpec[] = [
  mk('trivia-question-generator', 'Trivia Question Generator', 'Random trivia questions with answers, by topic.',
    ['trivia generator', 'sawal jawab'],
    [t('topic', 'Topic (general, science, geography, tech)', 'general'), f('count', 'Questions', 5)],
    ({ topic, count }) => {
      const bank: Record<string, Array<[string, string]>> = {
        general: [['How many days are in a leap year?', '366'], ['What colour do you get mixing blue and yellow paint?', 'Green'],
          ['How many sides does a hexagon have?', '6'], ['What is the largest ocean on Earth?', 'Pacific Ocean'],
          ['How many minutes are in 2.5 hours?', '150']],
        science: [['What is H2O commonly called?', 'Water'], ['Which planet is closest to the Sun?', 'Mercury'],
          ['What gas do plants absorb for photosynthesis?', 'Carbon dioxide'], ['How many legs does a spider have?', '8'],
          ['What force pulls objects toward Earth?', 'Gravity']],
        geography: [['What is the capital of Pakistan?', 'Islamabad'], ['Which is the longest river in Pakistan?', 'Indus'],
          ['Mount Everest sits on the border of Nepal and which other country?', 'China'],
          ['What is the largest desert in the world?', 'Antarctic desert (Sahara is the largest hot desert)'],
          ['Which country has the largest population?', 'India']],
        tech: [['What does CPU stand for?', 'Central Processing Unit'], ['How many bits are in a byte?', '8'],
          ['What does URL stand for?', 'Uniform Resource Locator'], ['Which company created the iPhone?', 'Apple'],
          ['What year was the first website published?', '1991']],
      };
      const key = req(topic, 'Topic').toLowerCase();
      const qs = bank[key];
      if (!qs) throw new Error(`Pick a topic: ${Object.keys(bank).join(', ')}.`);
      const n = Math.max(1, Math.min(qs.length, Math.round(Number(count)) || 5));
      const picked = shuffle(qs).slice(0, n);
      return out(
        picked.map(([q], i) => `${i + 1}. ${q}`).join('\n') +
        `\n\nAnswers:\n${picked.map(([, ans], i) => `${i + 1}. ${ans}`).join('\n')}`,
        `${n} ${key} question(s) — run again for a new set`);
    }, 'curated trivia bank, crypto-shuffled'),
  mk('worksheet-generator', 'Worksheet Generator', 'Make a printable practice worksheet with answer key.',
    ['worksheet generator', 'practice worksheet banao'],
    [t('subject', 'Subject', 'Mathematics'), t('topic', 'Topic', 'Multiplication tables'),
     a('questions', 'Questions (one per line, answer after =)', '7 × 8 = ? = 56\n9 × 6 = ? = 54\n12 × 4 = ? = 48\n15 × 3 = ? = 45')],
    ({ subject, topic, questions }) => {
      const qs = lines(questions, 'Questions').map((line) => {
        const idx = line.lastIndexOf('=');
        return idx > 0 ? { q: line.slice(0, idx).trim(), ans: line.slice(idx + 1).trim() } : { q: line, ans: '' };
      });
      return out(
        `${req(subject, 'Subject')} Worksheet — ${req(topic, 'Topic')}\nName: ____________  Date: ____________\n\n${qs.map((x, i) => `${i + 1}. ${x.q}\n   ______________________`).join('\n\n')}\n\n— Answer key (teacher copy) —\n${qs.map((x, i) => `${i + 1}. ${x.ans || '—'}`).join('\n')}`,
        'Print the top part for students; keep the answer key separate');
    }, 'worksheet layout + separated answer key'),
  mk('syllabus-generator', 'Syllabus Generator', 'Draft a week-by-week syllabus from your topics list.',
    ['syllabus generator', 'syllabus banao'],
    [t('course', 'Course name', 'Web Development Basics'),
     a('topics', 'Topics (one per line)', 'HTML structure\nCSS styling\nResponsive design\nJavaScript basics\nForms and validation\nHosting a website')],
    ({ course, topics }) => {
      const list = lines(topics, 'Topics');
      return out(
        `${req(course, 'Course')} — Syllabus (${list.length} weeks)\n\n${list.map((x, i) =>
          `Week ${i + 1}: ${x}\n  • Learn: core concepts of ${x.toLowerCase()}\n  • Practice: one small exercise\n  • Check: 5-question quiz`).join('\n\n')}\n\nFinal week: revision + final project covering all topics.`,
        'One topic per week with learn/practice/check rhythm');
    }, 'topics → weekly syllabus structure'),
  mk('quote-generator', 'Quote Generator', 'Motivational quotes by mood, ready to copy.',
    ['quote generator', 'motivational quote'],
    [t('mood', 'Mood (motivation, study, business, patience)', 'motivation')],
    ({ mood }) => {
      const bank: Record<string, string[]> = {
        motivation: ['Small steps every day beat big plans someday.', 'Your future self is watching — make her proud.',
          'Discipline is choosing what you want most over what you want now.'],
        study: ['Revision today is confidence in the exam hall.', 'One focused hour beats three distracted hours.',
          'Questions you get wrong teach you the most.'],
        business: ['People buy clarity. Clear prices, clear page, clear booking.',
          'Trust is built one honest reply at a time.', 'A small business online beats a big business invisible.'],
        patience: ['Slow progress is still progress.', 'What is written for you will reach you — keep working.',
          'Rest, then continue. Quitting is the only real failure.'],
      };
      const key = req(mood, 'Mood').toLowerCase();
      const qs = bank[key];
      if (!qs) throw new Error(`Pick a mood: ${Object.keys(bank).join(', ')}.`);
      return out(`“${pick(qs)}”`, 'Run again for another quote');
    }, 'curated quote bank by mood'),
  mk('recovery-key-generator', 'Recovery Key Generator', 'Generate grouped recovery keys with crypto randomness.',
    ['recovery key generator', 'backup key banao'],
    [f('groups', 'Groups of 4 characters', 6)],
    ({ groups }) => {
      const n = Math.round(Number(groups));
      if (!(n >= 3 && n <= 12)) throw new Error('Groups must be between 3 and 12.');
      const alphabet = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
      const rnd = crypto.getRandomValues(new Uint32Array(n * 4));
      const chars = [...rnd].map((x) => alphabet[x % alphabet.length]);
      const key = Array.from({ length: n }, (_, i) => chars.slice(i * 4, i * 4 + 4).join('')).join('-');
      return out(key, 'Store offline (paper/password manager) — anyone with this key can recover the account');
    }, 'crypto-random unambiguous alphabet, grouped'),
  mk('security-question-generator', 'Security Question Generator', 'Strong security questions that are hard to guess or find online.',
    ['security question generator'],
    [f('count', 'Questions', 3)],
    ({ count }) => {
      const bank = [
        'What was the name of the street where your closest childhood friend lived?',
        'What is the middle name of your oldest cousin?',
        'What was your first mobile phone model?',
        'In which city did your parents first meet?',
        'What was the name of your first school teacher?',
        'What is your favourite book\'s author\'s first name?',
        'What colour was your first bicycle?',
        'What was the name of the first shop you ever bought from alone?',
      ];
      const n = Math.max(1, Math.min(bank.length, Math.round(Number(count)) || 3));
      return out(shuffle(bank).slice(0, n).map((q, i) => `${i + 1}. ${q}`).join('\n'),
        'Avoid answers visible on social media; a random answer stored in a password manager is strongest');
    }, 'curated hard-to-guess question bank'),
];

/* ---------- Everyday & education depth (12) ---------- */
function quizTool(slug: string, title: string, keywords: string[], make: () => [string, number]): TextToolSpec {
  return mk(slug, title, `${title} with instant answer key for practice.`, keywords,
    [f('count', 'Questions', 10)],
    ({ count }) => {
      const n = Math.max(1, Math.min(30, Math.round(Number(count)) || 10));
      const qs = Array.from({ length: n }, make);
      return out(
        qs.map(([q], i) => `${i + 1}. ${q} = ?`).join('\n') +
        `\n\nAnswer key:\n${qs.map(([, ans], i) => `${i + 1}. ${ans}`).join('  ')}`,
        'Time yourself, then check with the answer key');
    }, 'crypto-random arithmetic questions + answer key');
}
const rndInt = (min: number, max: number) =>
  min + (crypto.getRandomValues(new Uint32Array(1))[0] % (max - min + 1));
export const everydayMega3: TextToolSpec[] = [
  mk('budget-planner', 'Budget Planner', 'Plan a monthly budget from income and expense lines.',
    ['budget planner', 'budget banao', 'mahina budget'],
    [f('income', 'Monthly income (Rs)', 80000),
     a('expenses', 'Expenses (name = amount)', 'Rent = 25000\nGroceries = 20000\nBills = 8000\nTransport = 6000\nMobile/internet = 3000')],
    ({ income, expenses }) => {
      const inc = Number(income);
      if (!(inc > 0)) throw new Error('Income must be positive.');
      const rows = lines(expenses, 'Expenses').map((line) => {
        const m = line.match(/^(.+?)\s*=\s*([\d,]+)$/);
        if (!m) throw new Error(`Expense line not understood: "${line}" — use Name = amount.`);
        return { name: m[1].trim(), amount: Number(m[2].replace(/,/g, '')) };
      });
      const total = rows.reduce((n, r) => n + r.amount, 0);
      const left = inc - total;
      return out(
        `Income: Rs ${inc.toLocaleString()}\n${rows.map((r) => `• ${r.name}: Rs ${r.amount.toLocaleString()} (${(r.amount / inc * 100).toFixed(1)}%)`).join('\n')}\nTotal expenses: Rs ${total.toLocaleString()}\nLeft for saving: Rs ${left.toLocaleString()} (${(left / inc * 100).toFixed(1)}%)${left < 0 ? '\n⚠ Spending is above income — cut the biggest line first.' : ''}`,
        'A healthy target is saving 20% — adjust lines until you get there');
    }, 'income/expense plan with percentages'),
  mk('expense-tracker', 'Expense Tracker', 'Total and group your expenses by category.',
    ['expense tracker', 'kharcha hisaab'],
    [a('expenses', 'Expenses (category: amount)', 'Food: 1200\nTransport: 500\nFood: 800\nBills: 3000\nShopping: 2500\nTransport: 400')],
    ({ expenses }) => {
      const byCat = new Map<string, number>();
      for (const line of lines(expenses, 'Expenses')) {
        const m = line.match(/^(.+?)[:=]\s*([\d,]+)$/);
        if (!m) throw new Error(`Expense line not understood: "${line}" — use Category: amount.`);
        byCat.set(m[1].trim(), (byCat.get(m[1].trim()) ?? 0) + Number(m[2].replace(/,/g, '')));
      }
      const sorted = [...byCat.entries()].sort((x, y) => y[1] - x[1]);
      const total = sorted.reduce((n, [, v]) => n + v, 0);
      return out(
        `${sorted.map(([k, v]) => `• ${k}: Rs ${v.toLocaleString()} (${(v / total * 100).toFixed(1)}%)`).join('\n')}\n\nTotal: Rs ${total.toLocaleString()}`,
        `Biggest category: ${sorted[0][0]} — that is where saving starts`);
    }, 'category grouping + totals'),
  mk('journal-maker', 'Journal Maker', 'A guided daily journal page with prompts.',
    ['journal maker', 'diary likho'],
    [t('date', 'Date', '2026-12-13'), t('mood', 'Mood today', 'hopeful')],
    ({ date, mood }) => out(
      `📓 Journal — ${req(date, 'Date')} · Mood: ${req(mood, 'Mood')}\n\n1. Three things that went well today:\n   • \n   • \n   • \n2. One thing I learned:\n   \n3. One thing I am grateful for:\n   \n4. Tomorrow's most important task:\n   \n5. A kind line to myself:\n   `,
      'Five honest minutes daily beats a perfect page once a month'),
    'guided journal prompts'),
  mk('anniversary-countdown', 'Anniversary Countdown', 'Days until your next anniversary, with milestone check.',
    ['anniversary countdown', 'salgirah kitne din'],
    [t('date', 'Anniversary date (YYYY-MM-DD)', '2025-12-25')],
    ({ date }) => {
      const start = new Date(`${req(date, 'Date')}T00:00:00`);
      if (Number.isNaN(start.getTime())) throw new Error('Date must be YYYY-MM-DD.');
      const now = new Date(); now.setHours(0, 0, 0, 0);
      let next = new Date(now.getFullYear(), start.getMonth(), start.getDate());
      if (next < now) next = new Date(now.getFullYear() + 1, start.getMonth(), start.getDate());
      const days = Math.round((next.getTime() - now.getTime()) / 86400000);
      const years = next.getFullYear() - start.getFullYear();
      return out(
        `Next anniversary: ${next.toISOString().slice(0, 10)} (${days} day${days === 1 ? '' : 's'} away)\nThat will be ${years} year${years === 1 ? '' : 's'} since ${start.toISOString().slice(0, 10)}.`,
        days === 0 ? 'Today is the day — mubarak!' : 'Plan the gift before the last week rush');
    }, 'next-anniversary date maths'),
  quizTool('times-table-quiz', 'Times Table Quiz', ['times table quiz', 'paharay quiz'],
    () => { const x = rndInt(2, 15), y = rndInt(2, 12); return [`${x} × ${y}`, x * y]; }),
  quizTool('division-quiz', 'Division Quiz', ['division quiz', 'taqseem quiz'],
    () => { const y = rndInt(2, 12), ans = rndInt(2, 15); return [`${y * ans} ÷ ${y}`, ans]; }),
  quizTool('addition-quiz', 'Addition Quiz', ['addition quiz', 'jama quiz'],
    () => { const x = rndInt(11, 499), y = rndInt(11, 499); return [`${x} + ${y}`, x + y]; }),
  quizTool('subtraction-quiz', 'Subtraction Quiz', ['subtraction quiz', 'tafreeq quiz'],
    () => { const x = rndInt(50, 999), y = rndInt(11, x - 1); return [`${x} − ${y}`, x - y]; }),
  mk('workout-timer', 'Workout Timer', 'A timed workout plan with work/rest rounds.',
    ['workout timer', 'exercise plan'],
    [f('workSec', 'Work seconds per exercise', 40), f('restSec', 'Rest seconds', 20),
     a('exercises', 'Exercises (one per line)', 'Squats\nPush-ups\nLunges\nPlank\nJumping jacks')],
    ({ workSec, restSec, exercises }) => {
      const work = Number(workSec), rest = Number(restSec);
      if (!(work > 0) || !(rest >= 0)) throw new Error('Work must be positive, rest zero or more.');
      const list = lines(exercises, 'Exercises');
      let clock = 0;
      const rows = list.map((ex) => {
        const row = `${String(Math.floor(clock / 60)).padStart(2, '0')}:${String(clock % 60).padStart(2, '0')}  ${ex} — ${work}s`;
        clock += work + rest;
        return row;
      });
      return out(`${rows.join('\n')}\n\nTotal: ${Math.floor((clock - rest) / 60)}m ${(clock - rest) % 60}s for ${list.length} exercises`,
        'Follow the clock times; rest between exercises is built in');
    }, 'work/rest interval schedule'),
  mk('hiit-timer', 'HIIT Timer', 'High-intensity interval plan: rounds of work and rest.',
    ['hiit timer', 'interval workout'],
    [f('rounds', 'Rounds', 8), f('workSec', 'Work seconds', 30), f('restSec', 'Rest seconds', 15)],
    ({ rounds, workSec, restSec }) => {
      const r = Math.round(Number(rounds)), work = Number(workSec), rest = Number(restSec);
      if (!(r >= 1 && r <= 30) || !(work > 0) || !(rest >= 0)) throw new Error('Rounds 1–30, work positive, rest zero or more.');
      let clock = 0; const rows: string[] = [];
      for (let i = 1; i <= r; i++) {
        rows.push(`${String(Math.floor(clock / 60)).padStart(2, '0')}:${String(clock % 60).padStart(2, '0')}  Round ${i} — WORK ${work}s`);
        clock += work;
        if (i < r) { rows.push(`${String(Math.floor(clock / 60)).padStart(2, '0')}:${String(clock % 60).padStart(2, '0')}  Rest ${rest}s`); clock += rest; }
      }
      return out(`${rows.join('\n')}\n\nTotal HIIT time: ${Math.floor(clock / 60)}m ${clock % 60}s`,
        'Warm up 3–5 minutes first; stop if you feel dizzy');
    }, 'HIIT round schedule'),
  mk('pattern-lock-checker', 'Pattern Lock Checker', 'Check how strong an Android pattern lock sequence is.',
    ['pattern lock checker', 'pattern mazboot'],
    [t('pattern', 'Pattern dots (1-9, e.g. 1-2-3-6-9)', '1-5-9-8-7')],
    ({ pattern }) => {
      const dots = req(pattern, 'Pattern').split(/[-,\s]+/).filter(Boolean).map(Number);
      if (dots.length < 4) throw new Error('Android patterns need at least 4 dots.');
      if (dots.some((d) => !(d >= 1 && d <= 9))) throw new Error('Dots must be numbers 1–9.');
      if (new Set(dots).size !== dots.length) throw new Error('A dot cannot repeat in a pattern.');
      const pos = (d: number) => [(d - 1) % 3, Math.floor((d - 1) / 3)];
      let turns = 0, crossings = 0;
      for (let i = 2; i < dots.length; i++) {
        const [ax, ay] = pos(dots[i - 2]), [bx, by] = pos(dots[i - 1]), [cx, cy] = pos(dots[i]);
        if ((bx - ax) * (cy - by) !== (by - ay) * (cx - bx)) turns++;
      }
      for (let i = 1; i < dots.length; i++) {
        const [ax, ay] = pos(dots[i - 1]), [bx, by] = pos(dots[i]);
        if (Math.abs(bx - ax) === 2 || Math.abs(by - ay) === 2) crossings++;
      }
      const score = dots.length * 10 + turns * 8 + crossings * 6;
      const verdict = score >= 90 ? 'Strong' : score >= 65 ? 'Medium' : 'Weak — add dots and direction changes';
      return out(
        `Dots: ${dots.length} · Direction changes: ${turns} · Long jumps: ${crossings}\nStrength score: ${score} — ${verdict}`,
        'Longer patterns with turns resist shoulder-surfing and smudge attacks better');
    }, 'pattern length/turn/jump strength scoring'),
  mk('stopwatch', 'Stopwatch', 'Lap-time stopwatch plan: record splits and see pace per lap.',
    ['stopwatch', 'lap timer'],
    [a('laps', 'Lap times in seconds (one per line)', '62\n58\n65\n60')],
    ({ laps }) => {
      const times = lines(laps, 'Lap times').map((x) => Number(x));
      if (times.some((x) => !(x > 0))) throw new Error('Lap times must be positive seconds.');
      let total = 0;
      const rows = times.map((x, i) => { total += x;
        return `Lap ${i + 1}: ${x}s (total ${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, '0')})`; });
      const avg = total / times.length;
      return out(`${rows.join('\n')}\n\nTotal: ${total}s · Average lap: ${avg.toFixed(1)}s · Fastest: ${Math.min(...times)}s`,
        'Enter splits as you run; this totals and averages them');
    }, 'lap split totals/averages'),
];

/* ---------- Text depth (1) ---------- */
export const textMega3: TextToolSpec[] = [
  mk('text-to-speech', 'Text to Speech', 'Listen to text spoken aloud by your browser voice.',
    ['text to speech', 'text sunao', 'bol kar sunao'],
    [a('text', 'Text to speak', 'Assalam-o-Alaikum, welcome to ToolKoraHub. Free tools, in your browser.'),
     f('rate', 'Speed (0.5 slow – 2 fast)', 1)],
    ({ text, rate }) => {
      const src = req(text, 'Text');
      const speed = Math.max(0.5, Math.min(2, Number(rate) || 1));
      const g = globalThis as Record<string, unknown>;
      const synth = g.speechSynthesis as SpeechSynthesis | undefined;
      const Utterance = g.SpeechSynthesisUtterance as typeof SpeechSynthesisUtterance | undefined;
      if (!synth || !Utterance)
        return out('Speech is not available in this environment — open this tool in a browser to hear it.',
          `${src.split(/\s+/).length} word(s) ready to speak at ${speed}× speed`);
      synth.cancel();
      const utter = new Utterance(src);
      utter.rate = speed;
      synth.speak(utter);
      return out(`🔊 Speaking ${src.split(/\s+/).length} word(s) at ${speed}× speed…`,
        'Uses your device voice locally — run again to replay');
    }, 'Web Speech API speechSynthesis'),
];

/* ---------- Creator depth (2) ---------- */
export const creatorMega3: TextToolSpec[] = [
  mk('song-lyric-generator', 'Song Lyric Generator', 'Draft song lyrics: verse, chorus and bridge from your theme.',
    ['song lyric generator', 'gana likho'],
    [t('theme', 'Song theme', 'chasing dreams in a small city'), t('mood', 'Mood', 'hopeful')],
    ({ theme, mood }) => {
      const th = req(theme, 'Theme'), mo = req(mood, 'Mood');
      return out(
        `[Verse 1]\nStreet lights hum and the night feels ${mo},\nI keep my heart on ${th}.\nEvery step is a promise I keep,\nEven when the road runs deep.\n\n[Chorus]\nWe rise, we shine, we carry the light,\n${th} — we own the night.\nHand in hand, we will be alright,\nWe rise, we shine, we carry the light.\n\n[Bridge]\nWhen the doubt comes knocking slow,\nI remember how far we can go.\n\n[Final Chorus]\nWe rise, we shine, we carry the light,\n${th} — we own the night.`,
        'Swap in your own lines for verse 2 — keep the chorus hook identical');
    }, 'verse/chorus/bridge lyric structure from theme'),
  mk('rap-lyric-generator', 'Rap Lyric Generator', 'Draft rap bars with rhyme endings from your topic.',
    ['rap lyric generator', 'rap likho'],
    [t('topic', 'Rap topic', 'building tools from my room'), t('name', 'Your stage name', 'Zainab')],
    ({ topic, name }) => {
      const tp = req(topic, 'Topic'), nm = req(name, 'Name');
      return out(
        `Yo, it's ${nm} on the mic, let me set the scene (scene),\n${tp} — living out the dream (dream).\nNo shortcuts taken, yeah I built it clean (clean),\nEvery late night turned into a machine (machine).\n\nThey said small city, small chance, I said watch me (watch me),\nTurned a laptop and a plan into a legacy (legacy).\nFree for the people, that's the strategy (strategy),\n${nm} on the rise — remember the name, G.`,
        'Keep bar endings rhyming in pairs; record over a beat and adjust syllables');
    }, 'rhyming couplet rap structure from topic'),
];
