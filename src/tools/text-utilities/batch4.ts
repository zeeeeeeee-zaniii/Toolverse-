import { requireText, textField, type TextToolSpec } from './template.ts';

// Step 78 mega expansion — 24 more Text Utilities from the verified CSV
// (TV-T-7703–7707, 7725, 7732, 7744, 7762, 7765, 9939–9942, 9944,
// 9946–9953, 9957–9958). Real ciphers (round-trip exact), real SVG text
// image, letter drafts. Browser-only, no new dependency.

type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: Field[], compute: Compute,
  methodText = 'Runs entirely in your browser — 0 bytes uploaded'): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت استعمال کریں — آپ کا متن اپلوڈ نہیں ہوتا۔',
    methodText, keywords, fields, compute,
  };
}
const keyField = (def: string): Field =>
  ({ name: 'key', labelEn: 'Key', labelUr: 'کلید (Key)', kind: 'text', defaultValue: def });
const modeField: Field =
  ({ name: 'mode', labelEn: 'Mode: encode or decode', labelUr: 'موڈ: encode یا decode', kind: 'text', defaultValue: 'encode' });
const txt = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });

function letters(text: string): string {
  return text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
}
function square(key: string): string {
  const seen = new Set<string>();
  let out = '';
  for (const ch of letters(key) + 'ABCDEFGHIKLMNOPQRSTUVWXYZ') {
    if (!seen.has(ch)) { seen.add(ch); out += ch; }
  }
  return out; // 25 chars, I/J merged
}
function pos(sq: string, ch: string): [number, number] {
  const i = sq.indexOf(ch);
  return [Math.floor(i / 5), i % 5];
}
function isDecode(mode: string | number): boolean {
  const m = String(mode).trim().toLowerCase();
  if (m !== 'encode' && m !== 'decode') throw new Error('Mode must be "encode" or "decode".');
  return m === 'decode';
}
function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function title(value: string | number): string {
  return String(value ?? '').trim().replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

function bifid(text: string, key: string, decode: boolean): string {
  const sq = square(key);
  const clean = letters(text);
  if (!clean) throw new Error('Enter letters A–Z.');
  if (!decode) {
    const rows: number[] = []; const cols: number[] = [];
    for (const ch of clean) { const [r, c] = pos(sq, ch); rows.push(r); cols.push(c); }
    const seq = [...rows, ...cols];
    let out = '';
    for (let i = 0; i < seq.length; i += 2) out += sq[seq[i] * 5 + seq[i + 1]];
    return out;
  }
  const seq: number[] = [];
  for (const ch of clean) { const [r, c] = pos(sq, ch); seq.push(r, c); }
  const half = clean.length;
  let out = '';
  for (let i = 0; i < half; i += 1) out += sq[seq[i] * 5 + seq[half + i]];
  return out;
}
function trifid(text: string, key: string, decode: boolean): string {
  // 3x3x3 cube from key + alphabet + '.' (27 symbols), period = whole text.
  const seen = new Set<string>();
  let cube = '';
  for (const ch of letters(key) + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ.') {
    const c = ch === 'I' ? 'I' : ch;
    if (!seen.has(c)) { seen.add(c); cube += c; }
  }
  cube = cube.slice(0, 27);
  const clean = text.toUpperCase().replace(/[^A-Z.]/g, '');
  if (!clean) throw new Error('Enter letters A–Z.');
  const coords = (ch: string): [number, number, number] => {
    const i = cube.indexOf(ch);
    return [Math.floor(i / 9), Math.floor((i % 9) / 3), i % 3];
  };
  if (!decode) {
    const layers: number[][] = [[], [], []];
    for (const ch of clean) { const c = coords(ch); layers[0].push(c[0]); layers[1].push(c[1]); layers[2].push(c[2]); }
    const seq = [...layers[0], ...layers[1], ...layers[2]];
    let out = '';
    for (let i = 0; i < seq.length; i += 3) out += cube[seq[i] * 9 + seq[i + 1] * 3 + seq[i + 2]];
    return out;
  }
  const seq: number[] = [];
  for (const ch of clean) { const c = coords(ch); seq.push(c[0], c[1], c[2]); }
  const n = clean.length;
  let out = '';
  for (let i = 0; i < n; i += 1) out += cube[seq[i] * 9 + seq[n + i] * 3 + seq[2 * n + i]];
  return out;
}
function fourSquare(text: string, key1: string, key2: string, decode: boolean): string {
  const plain = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
  const sq1 = square(key1); const sq2 = square(key2);
  let clean = letters(text);
  if (!clean) throw new Error('Enter letters A–Z.');
  if (clean.length % 2 === 1) clean += 'X';
  let out = '';
  for (let i = 0; i < clean.length; i += 2) {
    const a = clean[i]; const b = clean[i + 1];
    if (!decode) {
      const [r1, c1] = pos(plain, a); const [r2, c2] = pos(plain, b);
      out += sq1[r1 * 5 + c2] + sq2[r2 * 5 + c1];
    } else {
      const [r1, c2] = pos(sq1, a); const [r2, c1] = pos(sq2, b);
      out += plain[r1 * 5 + c1] + plain[r2 * 5 + c2];
    }
  }
  return out;
}
function hill(text: string, a: number, b: number, c: number, d: number, decode: boolean): string {
  let clean = text.toUpperCase().replace(/[^A-Z]/g, '');
  if (!clean) throw new Error('Enter letters A–Z.');
  if (clean.length % 2 === 1) clean += 'X';
  const det = ((a * d - b * c) % 26 + 26) % 26;
  const invDet = [1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25].find((x) => (det * x) % 26 === 1);
  if (invDet === undefined) throw new Error('Matrix is not invertible mod 26 — choose other numbers (determinant must be coprime with 26).');
  const m = decode
    ? [((d * invDet) % 26 + 26) % 26, (((-b) * invDet) % 26 + 26) % 26,
       (((-c) * invDet) % 26 + 26) % 26, ((a * invDet) % 26 + 26) % 26]
    : [a, b, c, d];
  let out = '';
  for (let i = 0; i < clean.length; i += 2) {
    const x = clean.charCodeAt(i) - 65; const y = clean.charCodeAt(i + 1) - 65;
    out += String.fromCharCode(65 + (((m[0] * x + m[1] * y) % 26) + 26) % 26);
    out += String.fromCharCode(65 + (((m[2] * x + m[3] * y) % 26) + 26) % 26);
  }
  return out;
}
const ROTORS: Record<string, string> = {
  I: 'EKMFLGDQVZNTOWYHXUSPAIBRCJ',
  II: 'AJDKSIRUXBLHWTMCQGZNPYFVOE',
  III: 'BDFHJLCPRTXVZNYEIWGAKMUSQO',
};
const NOTCH: Record<string, string> = { I: 'Q', II: 'E', III: 'V' };
const REFLECTOR_B = 'YRUHQSLDPXNGOKMIEBFZCWVJAT';
function enigma(text: string, start: string): string {
  const clean = text.toUpperCase().replace(/[^A-Z]/g, '');
  if (!clean) throw new Error('Enter letters A–Z.');
  const posArr = [0, 0, 0];
  const s = start.toUpperCase().replace(/[^A-Z]/g, '').padEnd(3, 'A').slice(0, 3);
  for (let i = 0; i < 3; i += 1) posArr[i] = s.charCodeAt(i) - 65;
  const names = ['I', 'II', 'III'];
  const forward = (rotor: number, ch: number) => {
    const wiring = ROTORS[names[rotor]];
    const shifted = (ch + posArr[rotor]) % 26;
    return (wiring.charCodeAt(shifted) - 65 - posArr[rotor] + 26) % 26;
  };
  const backward = (rotor: number, ch: number) => {
    const wiring = ROTORS[names[rotor]];
    const shifted = (ch + posArr[rotor]) % 26;
    return (wiring.indexOf(String.fromCharCode(65 + shifted)) - posArr[rotor] + 26) % 26;
  };
  let out = '';
  for (const ch of clean) {
    // stepping: right rotor always, middle on notch / double-step simplified
    if (String.fromCharCode(65 + posArr[1]) === NOTCH[names[1]]) {
      posArr[1] = (posArr[1] + 1) % 26; posArr[0] = (posArr[0] + 1) % 26;
    } else if (String.fromCharCode(65 + posArr[2]) === NOTCH[names[2]]) {
      posArr[1] = (posArr[1] + 1) % 26;
    }
    posArr[2] = (posArr[2] + 1) % 26;
    let signal = ch.charCodeAt(0) - 65;
    signal = forward(2, signal); signal = forward(1, signal); signal = forward(0, signal);
    signal = REFLECTOR_B.charCodeAt(signal) - 65;
    signal = backward(0, signal); signal = backward(1, signal); signal = backward(2, signal);
    out += String.fromCharCode(65 + signal);
  }
  return out;
}

function letter(slug: string, titleEn: string, titleUr: string, defName: string,
  defReason: string, body: (name: string, reason: string) => string): TextToolSpec {
  return mk(slug, titleEn, titleUr,
    `Draft a ${titleEn.replace(' Generator', '').toLowerCase()} you can edit and send.`,
    [titleEn.toLowerCase(), 'letter draft', 'khat likho'],
    [txt('name', 'Addressed to', defName), txt('reason', 'Subject / reason', defReason)],
    ({ name, reason }) => ({
      formattedResult: body(title(name), requireText(reason, 'Reason').trim()),
      detailText: 'A draft — personalise names, dates and details before sending',
    }), 'Template letter generated in your browser — edit before sending');
}

export const specsBatch4: TextToolSpec[] = [
  mk('bifid-cipher', 'Bifid Cipher', 'بائی فڈ سائفر (Bifid Cipher)',
    'Encode or decode text with the Bifid cipher (Polybius square).',
    ['bifid cipher', 'bifid encoder decoder'],
    [textField('HELLO WORLD'), keyField('SECRET'), modeField],
    ({ text, key, mode }) => {
      const decode = isDecode(mode);
      return {
        formattedResult: bifid(requireText(text), String(key ?? ''), decode),
        detailText: `${decode ? 'Decoded' : 'Encoded'} with key "${String(key).toUpperCase()}" · I/J merged, letters only`,
      };
    }, 'Bifid fractionation over a keyed 5×5 Polybius square'),
  mk('trifid-cipher', 'Trifid Cipher', 'ٹرائی فڈ سائفر (Trifid Cipher)',
    'Encode or decode text with the Trifid cipher (3×3×3 cube).',
    ['trifid cipher', 'trifid encoder decoder'],
    [textField('HELLO WORLD'), keyField('SECRET'), modeField],
    ({ text, key, mode }) => {
      const decode = isDecode(mode);
      return {
        formattedResult: trifid(requireText(text), String(key ?? ''), decode),
        detailText: `${decode ? 'Decoded' : 'Encoded'} with key "${String(key).toUpperCase()}" · letters only`,
      };
    }, 'Trifid fractionation over a keyed 3×3×3 cube'),
  mk('four-square-cipher', 'Four-Square Cipher', 'فور اسکوائر سائفر (Four-Square Cipher)',
    'Encode or decode with the Four-Square cipher (two keys).',
    ['four square cipher', 'four-square encoder'],
    [textField('HELLO WORLD'), keyField('EXAMPLE'), txt('key2', 'Second key', 'KEYWORD'), modeField],
    ({ text, key, key2, mode }) => {
      const decode = isDecode(mode);
      return {
        formattedResult: fourSquare(requireText(text), String(key ?? ''), String(key2 ?? ''), decode),
        detailText: `${decode ? 'Decoded' : 'Encoded'} · digraphs, I/J merged, X pads odd length`,
      };
    }, 'Four-Square digraph substitution with two keyed squares'),
  mk('hill-cipher', 'Hill Cipher', 'ہل سائفر (Hill Cipher)',
    'Encode or decode with the 2×2 Hill cipher matrix.',
    ['hill cipher', 'hill cipher calculator'],
    [textField('HELP'),
     { name: 'a', labelEn: 'Matrix a', labelUr: 'میٹرکس a', kind: 'number', defaultValue: 3 },
     { name: 'b', labelEn: 'Matrix b', labelUr: 'میٹرکس b', kind: 'number', defaultValue: 3 },
     { name: 'c', labelEn: 'Matrix c', labelUr: 'میٹرکس c', kind: 'number', defaultValue: 2 },
     { name: 'd', labelEn: 'Matrix d', labelUr: 'میٹرکس d', kind: 'number', defaultValue: 5 },
     modeField],
    ({ text, a, b, c, d, mode }) => {
      const decode = isDecode(mode);
      const nums = [a, b, c, d].map(Number);
      if (nums.some((n) => !Number.isInteger(n))) throw new Error('Matrix entries must be whole numbers.');
      return {
        formattedResult: hill(requireText(text), nums[0], nums[1], nums[2], nums[3], decode),
        detailText: `${decode ? 'Decoded' : 'Encoded'} with matrix [[${nums[0]},${nums[1]}],[${nums[2]},${nums[3]}]] mod 26`,
      };
    }, 'Hill 2×2 matrix cipher modulo 26'),
  mk('enigma-machine-simulator', 'Enigma Machine Simulator', 'انیگما مشین سمیولیٹر (Enigma Machine Simulator)',
    'Simulate an Enigma I machine (rotors I-II-III, reflector B). Same settings decode.',
    ['enigma machine simulator', 'enigma encoder decoder'],
    [textField('HELLO'), txt('start', 'Rotor start positions (3 letters)', 'AAA')],
    ({ text, start }) => ({
      formattedResult: enigma(requireText(text), String(start ?? 'AAA')),
      detailText: `Rotors I-II-III, reflector B, start ${String(start).toUpperCase().slice(0, 3)} · run again with same start to decode`,
    }), 'Historical Enigma I wiring, ring setting A, no plugboard'),
  mk('glitch-text-generator', 'Glitch Text Generator', 'گلچ متن جنریٹر (Glitch Text Generator)',
    'Turn text into glitchy Zalgo-style text.',
    ['glitch text generator', 'zalgo glitch text'],
    [textField('ToolKoraHub')],
    ({ text }) => {
      const value = requireText(text).trim();
      const marks = ['\u0301', '\u0300', '\u0302', '\u0303', '\u0304', '\u0306', '\u0307', '\u0308', '\u030a', '\u030b', '\u030c', '\u0313', '\u0314', '\u0334', '\u0335', '\u0336'];
      const buf = new Uint32Array(value.length * 3);
      globalThis.crypto.getRandomValues(buf);
      let out = '';
      let k = 0;
      for (const ch of value) {
        out += ch;
        if (ch !== ' ') {
          for (let i = 0; i < 3; i += 1) { out += marks[buf[k] % marks.length]; k += 1; }
        } else k += 3;
      }
      return { formattedResult: out, detailText: 'Combining marks added — some apps may trim them' };
    }, 'Random combining diacritics per character'),
  mk('unicode-converter', 'Unicode Converter', 'یونیکوڈ کنورٹر (Unicode Converter)',
    'Convert text to Unicode code points and back.',
    ['unicode converter', 'text to unicode', 'code points'],
    [textField('Hello'), modeField],
    ({ text, mode }) => {
      const decode = isDecode(mode);
      const value = requireText(text);
      if (!decode) {
        const points = [...value].map((ch) =>
          `U+${(ch.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, '0')}`);
        return { formattedResult: points.join(' '), detailText: `${points.length} code point(s)` };
      }
      const parts = value.trim().split(/[\s,]+/).filter(Boolean);
      const chars = parts.map((p) => {
        const hexPart = p.replace(/^U\+/i, '');
        if (!/^[0-9a-fA-F]{1,6}$/.test(hexPart)) throw new Error(`Bad code point: "${p}" — use U+0041 style.`);
        return String.fromCodePoint(parseInt(hexPart, 16));
      });
      return { formattedResult: chars.join(''), detailText: `${chars.length} character(s) decoded` };
    }, 'Exact Unicode code points, both directions'),
  mk('text-replacer', 'Text Replacer', 'متن بدلنے والا (Text Replacer)',
    'Replace every occurrence of a word or phrase in your text.',
    ['text replacer', 'replace word in text', 'lafz badlo'],
    [textField('ToolKoraHub is free. ToolKoraHub is fast.'),
     txt('find', 'Find', 'ToolKoraHub'), txt('replace', 'Replace with', 'MySite')],
    ({ text, find, replace }) => {
      const value = requireText(text);
      const f = requireText(find, 'Find text');
      const count = value.split(f).length - 1;
      return {
        formattedResult: value.split(f).join(String(replace ?? '')),
        detailText: `${count} replacement(s) made`,
      };
    }, 'Exact find-and-replace, case-sensitive'),
  mk('text-to-image-converter', 'Text to Image Converter', 'متن سے تصویر (Text to Image Converter)',
    'Turn text into an SVG image you can save and share.',
    ['text to image converter', 'text image maker'],
    [textField('ToolKoraHub'), txt('bg', 'Background (HEX)', '#123332')],
    ({ text, bg }) => {
      const value = requireText(text).trim().slice(0, 60);
      const raw = String(bg).trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(raw)) throw new Error('Enter background as HEX like #123332.');
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">\n  <rect width="1200" height="630" fill="${raw.toUpperCase()}"/>\n  <text x="600" y="340" font-family="Georgia, serif" font-size="84" fill="#FFFFFF" text-anchor="middle">${esc(value)}</text>\n</svg>`,
        detailText: '1200×630 SVG image — save as .svg or screenshot to PNG',
      };
    }, 'SVG image generated in your browser'),
  mk('text-effect-generator', 'Text Effect Generator', 'متن ایفیکٹ جنریٹر (Text Effect Generator)',
    'Generate CSS text effects: shadow, outline, gradient and glow.',
    ['text effect generator', 'css text effects'],
    [txt('colour', 'Effect colour (HEX)', '#0F766E')],
    ({ colour }) => {
      const raw = String(colour).trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(raw)) throw new Error('Enter colour as HEX like #0F766E.');
      const c = raw.toUpperCase();
      return {
        formattedResult: `/* Shadow */\n.text-shadow { text-shadow: 3px 3px 0 ${c}55, 6px 6px 12px rgba(0,0,0,.25); }\n\n/* Outline */\n.text-outline { color: transparent; -webkit-text-stroke: 2px ${c}; }\n\n/* Gradient */\n.text-gradient {\n  background: linear-gradient(90deg, ${c}, #F59E0B);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}\n\n/* Glow */\n.text-glow { color: #FFFFFF; text-shadow: 0 0 8px ${c}, 0 0 24px ${c}; }`,
        detailText: 'Four copy-paste CSS classes',
      };
    }, 'CSS text effects generated in your browser'),
  letter('complaint-letter-generator', 'Complaint Letter Generator', 'شکایت نامہ جنریٹر (Complaint Letter Generator)',
    'Customer Service', 'a faulty product I purchased last week',
    (n, r) => `Dear ${n},\n\nI am writing to complain about ${r}. I expected better, and I would appreciate a prompt resolution — a repair, replacement or refund as appropriate.\n\nPlease let me know how you will resolve this. I look forward to your reply.\n\nKind regards`),
  letter('recommendation-letter-generator', 'Recommendation Letter Generator', 'سفارشی خط جنریٹر (Recommendation Letter Generator)',
    'Admissions Committee', 'Ali Hassan, a hardworking student',
    (n, r) => `Dear ${n},\n\nI am pleased to recommend ${r}. In my experience they are dedicated, honest and quick to learn, and they consistently produce work of a high standard.\n\nI recommend them without hesitation. Please contact me if you need further information.\n\nKind regards`),
  letter('invitation-letter-generator', 'Invitation Letter Generator', 'دعوت نامہ جنریٹر (Invitation Letter Generator)',
    'Mr and Mrs Khan', 'our office opening ceremony',
    (n, r) => `Dear ${n},\n\nWe are delighted to invite you to ${r}. Your presence would mean a great deal to us, and we would be honoured if you could join.\n\nPlease let us know if you can attend. We look forward to welcoming you.\n\nWarm regards`),
  letter('permission-letter-generator', 'Permission Letter Generator', 'اجازت نامہ جنریٹر (Permission Letter Generator)',
    'Principal', 'leave school early for a family matter',
    (n, r) => `Dear ${n},\n\nI respectfully request permission to ${r}. I will make sure all my work is completed and caught up.\n\nI would be grateful for your approval.\n\nKind regards`),
  letter('reference-letter-generator', 'Reference Letter Generator', 'حوالہ خط جنریٹر (Reference Letter Generator)',
    'Hiring Manager', 'Fatima Noor, who worked with us for two years',
    (n, r) => `Dear ${n},\n\nThis letter confirms that ${r}. During this time they proved reliable, professional and a valued member of the team.\n\nWe wish them every success in the future.\n\nKind regards`),
  letter('acceptance-letter-generator', 'Acceptance Letter Generator', 'قبولیت نامہ جنریٹر (Acceptance Letter Generator)',
    'HR Manager', 'the position offered to me',
    (n, r) => `Dear ${n},\n\nThank you for your offer. I am delighted to accept ${r}, and I look forward to starting and contributing to the team.\n\nPlease let me know the next steps.\n\nKind regards`),
  letter('rejection-letter-generator', 'Rejection Letter Generator', 'انکار نامہ جنریٹر (Rejection Letter Generator)',
    'Applicant', 'your application for the role',
    (n, r) => `Dear ${n},\n\nThank you for ${r} and for the time you invested. After careful consideration, we will not be moving forward on this occasion.\n\nWe wish you every success in your search.\n\nKind regards`),
  letter('follow-up-letter-generator', 'Follow-Up Letter Generator', 'فالو اپ خط جنریٹر (Follow-Up Letter Generator)',
    'Hiring Manager', 'my application sent last week',
    (n, r) => `Dear ${n},\n\nI am following up on ${r}. I remain very interested and would welcome the chance to discuss how I can contribute.\n\nThank you for your time and consideration.\n\nKind regards`),
  letter('introduction-letter-generator', 'Introduction Letter Generator', 'تعارفی خط جنریٹر (Introduction Letter Generator)',
    'Team', 'myself and my work',
    (n, r) => `Dear ${n},\n\nI am writing to introduce ${r}. I believe there is a good opportunity for us to work together, and I would welcome a short meeting to discuss it.\n\nThank you for your time.\n\nKind regards`),
  letter('condolence-letter-generator', 'Condolence Letter Generator', 'تعزیتی خط جنریٹر (Condolence Letter Generator)',
    'Khan Family', 'the loss of your loved one',
    (n, r) => `Dear ${n},\n\nI was deeply saddened to hear about ${r}. Please accept my heartfelt condolences. May Allah grant them Jannah and give your family patience and strength.\n\nWith sympathy`),
  letter('congratulations-letter-generator', 'Congratulations Letter Generator', 'مبارکباد خط جنریٹر (Congratulations Letter Generator)',
    'Ayesha', 'your well-deserved success',
    (n, r) => `Dear ${n},\n\nHeartiest congratulations on ${r}! Your hard work and dedication have truly paid off, and this achievement is richly deserved.\n\nWishing you continued success.\n\nWarm regards`),
  letter('welcome-letter-generator', 'Welcome Letter Generator', 'خوش آمدید خط جنریٹر (Welcome Letter Generator)',
    'New Team Member', 'our team',
    (n, r) => `Dear ${n},\n\nWelcome to ${r}! We are delighted to have you with us. If you need anything as you settle in, please do not hesitate to ask.\n\nWe look forward to working with you.\n\nWarm regards`),
  letter('farewell-letter-generator', 'Farewell Letter Generator', 'الوداعی خط جنریٹر (Farewell Letter Generator)',
    'Colleagues', 'my time working with you all',
    (n, r) => `Dear ${n},\n\nAs I move on, I want to thank you for ${r}. I have learned a great deal here and will carry these memories with me.\n\nI wish you all continued success. Please keep in touch.\n\nWarm regards`),
  letter('loan-request-letter-generator', 'Loan Request Letter Generator', 'قرض درخواست خط جنریٹر (Loan Request Letter Generator)',
    'Bank Manager', 'a personal loan for home renovation',
    (n, r) => `Dear ${n},\n\nI am writing to request ${r}. I have a stable income and a clear repayment plan, and I can provide any documents you require.\n\nI would be grateful if you would consider my application.\n\nKind regards`),
];
