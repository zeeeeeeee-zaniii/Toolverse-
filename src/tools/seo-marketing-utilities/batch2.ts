import { createTextTool, SEO_MARKETING_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';

// Step 79 — 15 Security & Marketing mega tools from verified CSV.
// Real crypto (AES-GCM), parsing and maths; limits stated in-tool.
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Security/Marketing)`, summaryEn,
    summaryUr: 'براؤزر میں مفت سیکیورٹی/مارکیٹنگ ٹول — کچھ بھی اپلوڈ نہیں ہوتا۔', methodText, keywords, fields, compute };
}
const t = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const ta = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field => ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const req = (v: string | number, label: string) => { const s = String(v ?? '').trim(); if (!s) throw new Error(`Enter ${label.toLowerCase()} first.`); return s; };
const pos = (v: string | number, label: string, max = 1e12) => { const n = Number(v); if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0.`); return n; };
const r = (x: number) => Number(x.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 4 });
const list = (v: string | number) => String(v ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const enc = new TextEncoder();
const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
const unb64 = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
async function aesKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const base = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt as BufferSource, iterations: 100000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
function randBelow(n: number): number {
  const limit = Math.floor(0x100000000 / n) * n; const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % n;
}

const specs: TextToolSpec[] = [
  mk('secret-key-generator', 'Secret Key Generator', 'Cryptographically random secret keys in hex or base64.', ['secret key generator', 'api secret key'],
    [f('bytes', 'Key length (bytes, 16-64)', 32), t('format', 'Format (hex/base64)', 'hex')],
    ({ bytes, format }) => { const n = Math.min(64, Math.max(16, Math.round(pos(bytes, 'Bytes', 64))));
      const buf = new Uint8Array(n); crypto.getRandomValues(buf);
      const fmt = req(format, 'Format').toLowerCase();
      if (!['hex', 'base64'].includes(fmt)) throw new Error('Format must be hex or base64.');
      const key = fmt === 'hex' ? [...buf].map((b) => b.toString(16).padStart(2, '0')).join('') : b64(buf);
      return out(key, `${n * 8}-bit key from crypto RNG. Store it in a secrets manager, never in chat or code`); }, 'crypto.getRandomValues key'),
  mk('encryption-tool', 'Encryption Tool', 'Encrypt text with a password (AES-256-GCM, PBKDF2).', ['encryption tool', 'encrypt text', 'text lock karo'],
    [ta('text', 'Text to encrypt', 'Secret meeting at 5pm'), t('password', 'Password', 'correct horse battery')],
    async ({ text, password }) => { const salt = new Uint8Array(16); crypto.getRandomValues(salt);
      const iv = new Uint8Array(12); crypto.getRandomValues(iv);
      const key = await aesKey(req(password, 'Password'), salt);
      const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv as BufferSource }, key, enc.encode(req(text, 'Text'))));
      const packed = new Uint8Array(salt.length + iv.length + cipher.length);
      packed.set(salt); packed.set(iv, salt.length); packed.set(cipher, salt.length + iv.length);
      return out(b64(packed), 'AES-256-GCM with 100k PBKDF2 rounds. Decrypt with the same password in Decryption Tool'); }, 'AES-256-GCM + PBKDF2'),
  mk('decryption-tool', 'Decryption Tool', 'Decrypt text encrypted with the Encryption Tool.', ['decryption tool', 'decrypt text'],
    [ta('cipher', 'Encrypted base64 text', '7a00BU5vyRAcE/YdxYBXrgaGx+QecbQuYMNiBhmza34f+SxilDeQecgCfBDivrgh9RNfIpeILSfttpq1amRUOTo='), t('password', 'Password', 'correct horse battery')],
    async ({ cipher, password }) => { let packed: Uint8Array;
      try { packed = unb64(req(cipher, 'Encrypted text')); } catch { throw new Error('That is not valid base64 encrypted text.'); }
      if (packed.length < 29) throw new Error('Encrypted text is too short — paste the full output.');
      const key = await aesKey(req(password, 'Password'), packed.subarray(0, 16));
      try {
        const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: packed.subarray(16, 28) as BufferSource }, key, packed.subarray(28) as BufferSource);
        return out(new TextDecoder().decode(plain), 'Decrypted locally — wrong passwords fail safely with no partial text');
      } catch { throw new Error('Decryption failed — wrong password or damaged text.'); } }, 'AES-256-GCM decrypt'),
  mk('text-obfuscator', 'Text Obfuscator', 'Scramble text with ROT + reversal so it is not readable at a glance (not encryption).', ['text obfuscator', 'scramble text'],
    [ta('text', 'Your text', 'Meet me at the park'), f('shift', 'Shift (1-25)', 7)],
    ({ text, shift }) => { const s = Math.round(pos(shift, 'Shift', 25));
      const scrambled = [...req(text, 'Text')].reverse().map((ch) => {
        const code = ch.charCodeAt(0);
        if (code >= 65 && code <= 90) return String.fromCharCode(65 + (code - 65 + s) % 26);
        if (code >= 97 && code <= 122) return String.fromCharCode(97 + (code - 97 + s) % 26);
        return ch; }).join('');
      return out(scrambled, 'Obfuscation only — anyone can reverse it. Use Encryption Tool for real secrets'); }, 'reverse + Caesar shift'),
  mk('email-header-analyser', 'Email Header Analyser', 'Parse pasted email headers: from, subject, SPF/DKIM/DMARC results.', ['email header analyser', 'email header check'],
    [ta('headers', 'Paste email headers', 'From: shop@example.com\nSubject: Your order\nAuthentication-Results: mx; spf=pass; dkim=pass; dmarc=pass')],
    ({ headers }) => { const src = req(headers, 'Headers');
      const get = (name: string) => src.match(new RegExp(`^${name}:\\s*(.+)$`, 'mi'))?.[1]?.trim() ?? '(not found)';
      const auth = (name: string) => src.match(new RegExp(`${name}=(\\w+)`, 'i'))?.[1] ?? 'not present';
      return out(`From: ${get('From')}\nSubject: ${get('Subject')}\nDate: ${get('Date')}\nSPF: ${auth('spf')} · DKIM: ${auth('dkim')} · DMARC: ${auth('dmarc')}`,
        'All three “pass” is a good sign; fails can mean spoofing or misconfiguration'); }, 'header field + auth parsing'),
  mk('checksum-generator', 'Checksum Generator', 'SHA-256 checksum of any text to verify copies match.', ['checksum generator', 'sha256 checksum'],
    [ta('text', 'Text to checksum', 'Hello ToolKoraHub')],
    async ({ text }) => { const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(req(text, 'Text'))));
      return out([...digest].map((b) => b.toString(16).padStart(2, '0')).join(''), 'Same text always gives the same checksum — one changed letter changes everything'); }, 'SHA-256 digest'),
  mk('qr-code-safety-checker', 'QR Code Safety Checker', 'Check a scanned QR link for common scam patterns before opening.', ['qr code safety checker', 'qr link check'],
    [t('url', 'Link from the QR code', 'https://example.com/pay')],
    ({ url }) => { const raw = req(url, 'Link'); let u: URL;
      try { u = new URL(raw); } catch { throw new Error('That is not a valid link.'); }
      const flags: string[] = [];
      if (u.protocol !== 'https:') flags.push('Not HTTPS');
      if (/^\d+\.\d+\.\d+\.\d+$/.test(u.hostname)) flags.push('Raw IP address instead of a domain');
      if (u.hostname.includes('xn--')) flags.push('Punycode domain — possible look-alike');
      if (/(login|verify|secure|update|free|prize|claim)/i.test(u.hostname) && !/(google|microsoft|apple|paypal)\./i.test(u.hostname)) flags.push('Trust-bait words in domain');
      if (u.hostname.split('.').length > 3) flags.push('Many subdomains — check the real domain at the end');
      return out(flags.length ? `⚠️ Caution:\n${flags.map((x) => `• ${x}`).join('\n')}\nDomain: ${u.hostname}` : `✅ No common red flags. Domain: ${u.hostname}`,
        'Pattern check only — always confirm the domain is the real brand before paying or logging in'); }, 'URL scam-pattern checks'),
  mk('phone-number-validator', 'Phone Number Validator', 'Check phone number format and country code shape.', ['phone number validator', 'number check karo'],
    [t('number', 'Phone number (with country code)', '+92 300 1234567')],
    ({ number }) => { const raw = req(number, 'Number');
      const digits = raw.replace(/[^\d]/g, '');
      const valid = /^\+?\d[\d\s-]{6,}$/.test(raw) && digits.length >= 8 && digits.length <= 15;
      return out(valid ? `✅ Plausible number: +${digits} (${digits.length} digits)` : `❌ Does not look like a valid international number (${digits.length} digits)`,
        'Format check only (E.164 allows 8–15 digits) — it cannot confirm the number is active'); }, 'E.164 shape validation'),
  mk('captcha-generator', 'Captcha Generator', 'A simple maths captcha question with its answer for forms.', ['captcha generator', 'captcha question'],
    [t('level', 'Level (easy/medium/hard)', 'medium')],
    ({ level }) => { const l = req(level, 'Level').toLowerCase();
      const max = l === 'easy' ? 10 : l === 'medium' ? 50 : l === 'hard' ? 200 : 0;
      if (!max) throw new Error('Pick easy, medium or hard.');
      const a = 2 + randBelow(max), b = 2 + randBelow(max), op = ['+', '-', '×'][randBelow(l === 'easy' ? 2 : 3)];
      const ans = op === '+' ? a + b : op === '-' ? a - b : a * b;
      return out(`Question: What is ${a} ${op} ${b}?\nAnswer: ${ans}`, 'Maths captchas stop basic bots only — use a real captcha service for public forms'); }, 'random maths challenge'),
  mk('backup-code-generator', 'Backup Code Generator', 'One-time backup codes for account recovery.', ['backup code generator', 'recovery codes'],
    [f('count', 'How many codes (4-20)', 10)],
    ({ count }) => { const n = Math.min(20, Math.max(4, Math.round(pos(count, 'Count', 20))));
      const chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
      const code = () => Array.from({ length: 8 }, () => chars[randBelow(chars.length)]).join('');
      return out(Array.from({ length: n }, () => `${code().slice(0, 4)}-${code().slice(4)}`).join('\n'),
        'Print and store offline. Each code should work once — your service must enforce that'); }, 'crypto-random backup codes'),
  mk('pin-strength-checker', 'PIN Strength Checker', 'How guessable a PIN is: common patterns and search space.', ['pin strength checker', 'pin check'],
    [t('pin', 'PIN (digits only)', '2580')],
    ({ pin }) => { const p = req(pin, 'PIN');
      if (!/^\d{4,8}$/.test(p)) throw new Error('PIN must be 4–8 digits.');
      const common = ['1234', '1111', '0000', '1212', '7777', '1004', '2000', '4444', '2222', '6969', '9999', '3333', '5555', '6666', '1122', '1313', '8888', '4321', '2001', '1010'];
      const weak = common.includes(p) || /^(\d)\1+$/.test(p) || '0123456789'.includes(p) || '9876543210'.includes(p);
      return out(weak ? `❌ Weak PIN — it is a common/pattern choice attackers try first` : `✅ Not a common pattern. Search space: ${r(Math.pow(10, p.length))} combinations`,
        'Longer PINs and lockout limits matter more than clever patterns'); }, 'common-PIN + pattern check'),
  mk('a-b-test-calculator', 'A/B Test Calculator', 'Conversion rates and significance for an A/B test (two-proportion z-test).', ['a b test calculator', 'ab test significance'],
    [f('aVisitors', 'A visitors', 1000), f('aConv', 'A conversions', 80), f('bVisitors', 'B visitors', 1000), f('bConv', 'B conversions', 105)],
    ({ aVisitors, aConv, bVisitors, bConv }) => { const na = pos(aVisitors, 'A visitors'), nb = pos(bVisitors, 'B visitors');
      const xa = pos(aConv, 'A conversions'), xb = pos(bConv, 'B conversions');
      if (xa > na || xb > nb) throw new Error('Conversions cannot exceed visitors.');
      const pa = xa / na, pb = xb / nb, pooled = (xa + xb) / (na + nb);
      const se = Math.sqrt(pooled * (1 - pooled) * (1 / na + 1 / nb));
      const z = se === 0 ? 0 : (pb - pa) / se;
      const sig = Math.abs(z) >= 1.96;
      return out(`A: ${r(pa * 100)}% · B: ${r(pb * 100)}%\nLift: ${r((pb - pa) / pa * 100)}%\nz = ${r(z)} — ${sig ? '✅ significant at 95%' : 'not yet significant at 95% (need |z| ≥ 1.96)'}`,
        'Two-proportion z-test; do not peek-and-stop early or significance lies'); }, 'two-proportion z-test'),
  mk('survey-maker', 'Survey Maker', 'A clean survey form text from your questions.', ['survey maker', 'survey banao'],
    [t('title', 'Survey title', 'Customer Feedback'), ta('questions', 'Questions (one per line)', 'How was our service?\nWould you recommend us?\nWhat should we improve?')],
    ({ title, questions }) => { const qs = list(questions);
      if (!qs.length) throw new Error('Add at least one question.');
      return out(`📋 ${req(title, 'Title')}\n\n${qs.map((q, i) => `${i + 1}. ${q}\n   Answer: __________`).join('\n\n')}`,
        'Copy into Google Forms/WhatsApp; keep surveys under 5 questions for more replies'); }, 'numbered survey form'),
  mk('poll-maker', 'Poll Maker', 'A ready-to-post poll with options and vote counting lines.', ['poll maker', 'poll banao'],
    [t('question', 'Poll question', 'Best time for our live session?'), ta('options', 'Options (one per line)', '7 PM\n8 PM\n9 PM')],
    ({ question, options }) => { const opts = list(options);
      if (opts.length < 2 || opts.length > 10) throw new Error('Give 2–10 options, one per line.');
      const emojis = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
      return out(`📊 ${req(question, 'Question')}\n\n${opts.map((o, i) => `${emojis[i]} ${o}`).join('\n')}\n\nVote with the number emoji in comments!`,
        'Works on Instagram/WhatsApp/Facebook where native polls are missing'); }, 'emoji-numbered poll post'),
  mk('affiliate-link-generator', 'Affiliate Link Generator', 'Add UTM tracking to a link for campaigns and affiliates.', ['affiliate link generator', 'utm link'],
    [t('url', 'Base link', 'https://example.com/product'), t('source', 'Source', 'instagram'), t('campaign', 'Campaign', 'eid-sale')],
    ({ url, source, campaign }) => { let u: URL;
      try { u = new URL(req(url, 'Link')); } catch { throw new Error('Enter a valid link starting with https://'); }
      u.searchParams.set('utm_source', req(source, 'Source'));
      u.searchParams.set('utm_medium', 'affiliate');
      u.searchParams.set('utm_campaign', req(campaign, 'Campaign'));
      return out(u.toString(), 'UTM tags tell analytics where each sale came from'); }, 'UTM parameter builder'),
];

export const tools = specs.map((spec) => createTextTool(spec, {
  slug: 'seo-marketing-utilities', categoryId: 'cat-seo-marketing-utilities',
  filterGroup: 'seo-marketing-utilities', categoryName: SEO_MARKETING_UTILITIES_CATEGORY,
}));
export default tools;
