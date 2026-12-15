import { requireText, textField, type TextToolSpec } from './template.ts';

// Step 64 mega expansion — 25 more Text Utilities from the verified CSV
// (TV-T-7685, 7697–7702, 7708–7709, 7712–7713, 7724, 7726–7727, 7734,
// 7750, 7753–7759, 9938, 9943). All real browser-side transforms.

type Compute = TextToolSpec['compute'];
function mk(
  slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: TextToolSpec['fields'], compute: Compute,
  methodText = 'Runs entirely in your browser — 0 bytes uploaded',
): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت استعمال کریں — آپ کا متن اپلوڈ نہیں ہوتا، سب کچھ آپ کے آلے پر ہوتا ہے۔',
    methodText, keywords, fields, compute,
  };
}
const keyField = (def: string, label = 'Key'): TextToolSpec['fields'][number] =>
  ({ name: 'key', labelEn: label, labelUr: 'کلید (Key)', kind: 'text', defaultValue: def });
const numField = (name: string, label: string, def: number): TextToolSpec['fields'][number] =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });

function lettersOnly(text: string): string {
  return text.toUpperCase().replace(/[^A-Z]/g, '');
}
function shiftChar(ch: string, shift: number): string {
  const code = ch.codePointAt(0) ?? 0;
  if (code >= 65 && code <= 90) return String.fromCharCode(65 + (((code - 65 + shift) % 26) + 26) % 26);
  if (code >= 97 && code <= 122) return String.fromCharCode(97 + (((code - 97 + shift) % 26) + 26) % 26);
  return ch;
}

const BRAILLE: Record<string, string> = {
  a: '⠁', b: '⠃', c: '⠉', d: '⠙', e: '⠑', f: '⠋', g: '⠛', h: '⠓', i: '⠊', j: '⠚',
  k: '⠅', l: '⠇', m: '⠍', n: '⠝', o: '⠕', p: '⠏', q: '⠟', r: '⠗', s: '⠎', t: '⠞',
  u: '⠥', v: '⠧', w: '⠺', x: '⠭', y: '⠽', z: '⠵',
  '1': '⠂', '2': '⠆', '3': '⠒', '4': '⠲', '5': '⠢', '6': '⠖', '7': '⠶', '8': '⠦', '9': '⠔', '0': '⠴',
  ' ': ' ', '.': '⠲', ',': '⠂', '?': '⠦', '!': '⠖', "'": '⠄', '-': '⠤',
};
const BRAILLE_REV: Record<string, string> = {};
for (const [ch, br] of Object.entries(BRAILLE)) {
  if (!(br in BRAILLE_REV) && /[a-z ]/.test(ch)) BRAILLE_REV[br] = ch;
}

const LEET: Record<string, string> = { a: '4', e: '3', i: '1', o: '0', s: '5', t: '7', l: '1', g: '9', b: '8', z: '2' };
const LEET_REV: Record<string, string> = { '4': 'a', '3': 'e', '1': 'i', '0': 'o', '5': 's', '7': 't', '9': 'g', '8': 'b', '2': 'z' };

async function shaHex(text: string, algo: string): Promise<string> {
  const buf = await globalThis.crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function b64encode(bytes: Uint8Array): string {
  let s = '';
  bytes.forEach((b) => { s += String.fromCharCode(b); });
  return btoa(s);
}
function b64decode(text: string): Uint8Array {
  const s = atob(text.trim());
  return Uint8Array.from(s, (c) => c.charCodeAt(0));
}
async function aesKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const base = await globalThis.crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return globalThis.crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt: salt as BufferSource, iterations: 100000, hash: 'SHA-256' },
    base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt'],
  );
}

const ASCII_FONT: Record<string, string[]> = {
  A: [' ### ', '#   #', '#####', '#   #', '#   #'], B: ['#### ', '#   #', '#### ', '#   #', '#### '],
  C: [' ####', '#    ', '#    ', '#    ', ' ####'], D: ['#### ', '#   #', '#   #', '#   #', '#### '],
  E: ['#####', '#    ', '#### ', '#    ', '#####'], F: ['#####', '#    ', '#### ', '#    ', '#    '],
  G: [' ####', '#    ', '#  ##', '#   #', ' ####'], H: ['#   #', '#   #', '#####', '#   #', '#   #'],
  I: ['#####', '  #  ', '  #  ', '  #  ', '#####'], J: ['#####', '    #', '    #', '#   #', ' ### '],
  K: ['#   #', '#  # ', '###  ', '#  # ', '#   #'], L: ['#    ', '#    ', '#    ', '#    ', '#####'],
  M: ['#   #', '## ##', '# # #', '#   #', '#   #'], N: ['#   #', '##  #', '# # #', '#  ##', '#   #'],
  O: [' ### ', '#   #', '#   #', '#   #', ' ### '], P: ['#### ', '#   #', '#### ', '#    ', '#    '],
  Q: [' ### ', '#   #', '#   #', '#  # ', ' ## #'], R: ['#### ', '#   #', '#### ', '#  # ', '#   #'],
  S: [' ####', '#    ', ' ### ', '    #', '#### '], T: ['#####', '  #  ', '  #  ', '  #  ', '  #  '],
  U: ['#   #', '#   #', '#   #', '#   #', ' ### '], V: ['#   #', '#   #', '#   #', ' # # ', '  #  '],
  W: ['#   #', '#   #', '# # #', '## ##', '#   #'], X: ['#   #', ' # # ', '  #  ', ' # # ', '#   #'],
  Y: ['#   #', ' # # ', '  #  ', '  #  ', '  #  '], Z: ['#####', '   # ', '  #  ', ' #   ', '#####'],
  '0': [' ### ', '#  ##', '# # #', '##  #', ' ### '], '1': ['  #  ', ' ##  ', '  #  ', '  #  ', '#####'],
  '2': [' ### ', '#   #', '   # ', '  #  ', '#####'], '3': ['#####', '   # ', '  ## ', '   # ', '#####'],
  '4': ['   # ', '  ## ', ' # # ', '#####', '   # '], '5': ['#####', '#    ', '#### ', '    #', '#### '],
  '6': [' ### ', '#    ', '#### ', '#   #', ' ### '], '7': ['#####', '    #', '   # ', '  #  ', '  #  '],
  '8': [' ### ', '#   #', ' ### ', '#   #', ' ### '], '9': [' ### ', '#   #', ' ####', '    #', ' ### '],
  ' ': ['     ', '     ', '     ', '     ', '     '], '!': ['  #  ', '  #  ', '  #  ', '     ', '  #  '],
};

const PARAGRAPH_WORDS = 'river garden window planet silver bridge coffee winter summer market letter journey mountain village morning evening library kitchen harbour meadow lantern compass velvet orchard breeze canvas diamond ember forest glacier harvest island jasmine kingdom lagoon marble nectar ocean prairie quartz rainbow saffron tulip umbrella valley willow zephyr'.split(' ');
function cryptoPick<T>(items: readonly T[]): T {
  const buf = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buf);
  return items[buf[0] % items.length];
}

export const specsBatch3: TextToolSpec[] = [
  mk('js-formatter', 'JS Formatter', 'جے ایس فارمیٹر (JS Formatter)',
    'Format JavaScript code with clean indentation in your browser.',
    ['javascript formatter', 'js beautifier', 'code format karo'],
    [textField('function greet(name){if(name){return "Hello "+name;}return "Hello";}')],
    ({ text }) => {
      const code = requireText(text, 'Code');
      let out = '';
      let indent = 0;
      let inString: string | null = null;
      for (let i = 0; i < code.length; i += 1) {
        const ch = code[i];
        if (inString) {
          out += ch;
          if (ch === inString && code[i - 1] !== '\\') inString = null;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { inString = ch; out += ch; continue; }
        if (ch === '{') { indent += 1; out += ` {\n${'  '.repeat(indent)}`; continue; }
        if (ch === '}') { indent = Math.max(0, indent - 1); out = out.replace(/[ \t]+$/, ''); out += `\n${'  '.repeat(indent)}}\n${'  '.repeat(indent)}`; continue; }
        if (ch === ';') { out += `;\n${'  '.repeat(indent)}`; continue; }
        out += ch;
      }
      const result = out.split('\n').map((l) => l.replace(/\s+$/, '')).filter((l) => l.trim() !== '').join('\n');
      return { formattedResult: result, detailText: 'Formatted with 2-space indentation (strings left untouched)' };
    }, 'Brace/semicolon aware indentation; string literals untouched'),

  mk('affine-cipher', 'Affine Cipher', 'ایفائن سائفر (Affine Cipher)',
    'Encrypt text with the affine cipher E(x) = (a·x + b) mod 26.',
    ['affine cipher encoder', 'affine encryption'],
    [textField('HELLO'), numField('a', 'a (coprime with 26)', 5), numField('b', 'b (shift)', 8)],
    ({ text, a, b }) => {
      const value = requireText(text);
      const av = Number(a); const bv = Number(b);
      if (![1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25].includes(av)) {
        throw new Error('a must be coprime with 26: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23 or 25.');
      }
      const result = [...value].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        if (code >= 65 && code <= 90) return String.fromCharCode(65 + ((av * (code - 65) + bv) % 26 + 26) % 26);
        if (code >= 97 && code <= 122) return String.fromCharCode(97 + ((av * (code - 97) + bv) % 26 + 26) % 26);
        return ch;
      }).join('');
      return { formattedResult: result, detailText: `E(x) = (${av}·x + ${bv}) mod 26` };
    }, 'Affine map E(x) = (a·x + b) mod 26'),

  mk('playfair-cipher', 'Playfair Cipher', 'پلے فیئر سائفر (Playfair Cipher)',
    'Encrypt text with the classic Playfair digraph cipher and your key.',
    ['playfair cipher encoder', 'playfair encryption'],
    [textField('HELLO WORLD'), keyField('MONARCHY')],
    ({ text, key }) => {
      const keyLetters = lettersOnly(String(key)).replace(/J/g, 'I');
      if (!keyLetters) throw new Error('Enter a key made of letters A–Z.');
      const square: string[] = [];
      for (const ch of `${keyLetters}ABCDEFGHIKLMNOPQRSTUVWXYZ`) {
        if (!square.includes(ch)) square.push(ch);
      }
      const pos = (ch: string) => { const i = square.indexOf(ch); return [Math.floor(i / 5), i % 5]; };
      let plain = lettersOnly(requireText(text)).replace(/J/g, 'I');
      if (!plain) throw new Error('Enter text with letters A–Z.');
      const pairs: string[] = [];
      for (let i = 0; i < plain.length; i += 1) {
        let a = plain[i];
        let b = plain[i + 1] ?? 'X';
        if (a === b) { b = 'X'; } else { i += 1; }
        pairs.push(a + b);
      }
      plain = pairs.join('');
      const result = pairs.map(([a, b]) => {
        const [r1, c1] = pos(a); const [r2, c2] = pos(b);
        if (r1 === r2) return square[r1 * 5 + ((c1 + 1) % 5)] + square[r2 * 5 + ((c2 + 1) % 5)];
        if (c1 === c2) return square[((r1 + 1) % 5) * 5 + c1] + square[((r2 + 1) % 5) * 5 + c2];
        return square[r1 * 5 + c2] + square[r2 * 5 + c1];
      }).join(' ');
      return { formattedResult: result, detailText: `5×5 square from key "${keyLetters}" (J merged into I, X pads doubles)` };
    }, 'Playfair digraph rules on a keyed 5×5 square'),

  mk('rail-fence-cipher', 'Rail Fence Cipher', 'ریل فینس سائفر (Rail Fence Cipher)',
    'Encrypt text with the rail fence zigzag transposition cipher.',
    ['rail fence cipher encoder', 'zigzag cipher'],
    [textField('WE ARE DISCOVERED'), numField('rails', 'Rails (2–10)', 3)],
    ({ text, rails }) => {
      const value = requireText(text).replace(/\s+/g, '');
      const r = Number(rails);
      if (!Number.isInteger(r) || r < 2 || r > 10) throw new Error('Rails must be a whole number from 2 to 10.');
      const fence: string[][] = Array.from({ length: r }, () => []);
      let rail = 0; let dir = 1;
      for (const ch of value) {
        fence[rail].push(ch);
        if (rail === 0) dir = 1; else if (rail === r - 1) dir = -1;
        rail += dir;
      }
      return { formattedResult: fence.map((row) => row.join('')).join(''), detailText: `${r} rails, spaces removed before encrypting` };
    }, 'Zigzag across rails, read row by row'),

  mk('bacon-cipher', 'Bacon Cipher', 'بیکن سائفر (Bacon Cipher)',
    'Encode text as Bacon A/B groups (5 symbols per letter).',
    ['bacon cipher encoder', 'baconian cipher'],
    [textField('HELLO')],
    ({ text }) => {
      const plain = lettersOnly(requireText(text));
      if (!plain) throw new Error('Enter text with letters A–Z.');
      const result = [...plain].map((ch) => {
        const n = ch.charCodeAt(0) - 65;
        return [16, 8, 4, 2, 1].map((bit) => (n & bit ? 'B' : 'A')).join('');
      }).join(' ');
      return { formattedResult: result, detailText: 'Modern 26-letter Bacon alphabet (A=AAAAA … Z=BBAAB)' };
    }, 'Each letter as a 5-symbol A/B group'),

  mk('beaufort-cipher', 'Beaufort Cipher', 'بیوفورٹ سائفر (Beaufort Cipher)',
    'Encrypt text with the Beaufort cipher using your key.',
    ['beaufort cipher encoder'],
    [textField('HELLO'), keyField('KEY')],
    ({ text, key }) => {
      const keyLetters = lettersOnly(String(key));
      if (!keyLetters) throw new Error('Enter a key made of letters A–Z.');
      let ki = 0;
      const result = [...requireText(text)].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        const isUpper = code >= 65 && code <= 90;
        const isLower = code >= 97 && code <= 122;
        if (!isUpper && !isLower) return ch;
        const k = keyLetters.charCodeAt(ki % keyLetters.length) - 65;
        ki += 1;
        const base = isUpper ? 65 : 97;
        return String.fromCharCode(base + (((k - (code - base)) % 26) + 26) % 26);
      }).join('');
      return { formattedResult: result, detailText: 'Beaufort: C = (K − P) mod 26; same operation decrypts' };
    }, 'Beaufort C = (K − P) mod 26'),

  mk('autokey-cipher', 'Autokey Cipher', 'آٹو کی سائفر (Autokey Cipher)',
    'Encrypt text with the autokey cipher — key followed by the plaintext.',
    ['autokey cipher encoder'],
    [textField('HELLO WORLD'), keyField('KEY')],
    ({ text, key }) => {
      const keyLetters = lettersOnly(String(key));
      const plain = lettersOnly(requireText(text));
      if (!keyLetters) throw new Error('Enter a key made of letters A–Z.');
      if (!plain) throw new Error('Enter text with letters A–Z.');
      const stream = keyLetters + plain;
      const result = [...plain].map((ch, i) =>
        String.fromCharCode(65 + ((ch.charCodeAt(0) - 65 + (stream.charCodeAt(i) - 65)) % 26))).join('');
      return { formattedResult: result, detailText: `Key stream: ${keyLetters} + plaintext` };
    }, 'Autokey: key stream is primer key + plaintext'),

  mk('braille-translator', 'Braille Translator', 'بریل مترجم (Braille Translator)',
    'Convert English text to Unicode Braille patterns.',
    ['text to braille', 'braille converter'],
    [textField('hello world')],
    ({ text }) => {
      const value = requireText(text).toLowerCase();
      const result = [...value].map((ch) => BRAILLE[ch] ?? ch).join('');
      return { formattedResult: result, detailText: 'Grade-1 (uncontracted) Braille, letters a–z' };
    }, 'Grade-1 Braille mapping'),

  mk('braille-to-text-translator', 'Braille to Text Translator', 'بریل سے متن (Braille to Text)',
    'Convert Unicode Braille patterns back to English text.',
    ['braille to text', 'braille decoder'],
    [textField('⠓⠑⠇⠇⠕')],
    ({ text }) => {
      const value = requireText(text, 'Braille');
      const result = [...value].map((ch) => BRAILLE_REV[ch] ?? ch).join('');
      return { formattedResult: result, detailText: 'Grade-1 (uncontracted) Braille decoded' };
    }, 'Grade-1 Braille mapping, reversed'),

  mk('leetspeak-converter', 'Leetspeak Converter', 'لیٹ اسپیچ کنورٹر (Leetspeak Converter)',
    'Convert text to leetspeak (1337) style.',
    ['leet speak generator', '1337 converter'],
    [textField('elite hacker')],
    ({ text }) => {
      const result = [...requireText(text).toLowerCase()].map((ch) => LEET[ch] ?? ch).join('');
      return { formattedResult: result, detailText: 'a→4 e→3 i/l→1 o→0 s→5 t→7 g→9 b→8 z→2' };
    }, 'Leet substitution map'),

  mk('leetspeak-decoder', 'Leetspeak Decoder', 'لیٹ اسپیچ ڈیکوڈر (Leetspeak Decoder)',
    'Decode leetspeak (1337) back to plain text.',
    ['leet speak decoder', '1337 decoder'],
    [textField('31173 h4ck3r')],
    ({ text }) => {
      const result = [...requireText(text).toLowerCase()].map((ch) => LEET_REV[ch] ?? ch).join('');
      return { formattedResult: result, detailText: '1 decodes as i (also used for l in leet)' };
    }, 'Leet substitution map, reversed'),

  mk('zalgo-text-generator', 'Zalgo Text Generator', 'زالگو ٹیکسٹ جنریٹر (Zalgo Text Generator)',
    'Add glitchy combining marks above and below your text.',
    ['zalgo generator', 'glitch text'],
    [textField('hello'), numField('intensity', 'Intensity (1–5)', 2)],
    ({ text, intensity }) => {
      const n = Number(intensity);
      if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error('Intensity must be a whole number from 1 to 5.');
      const above = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0344'];
      const below = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c'];
      const result = [...requireText(text)].map((ch) => {
        if (ch === ' ') return ch;
        let out = ch;
        for (let i = 0; i < n; i += 1) out += cryptoPick(above);
        for (let i = 0; i < n; i += 1) out += cryptoPick(below);
        return out;
      }).join('');
      return { formattedResult: result, detailText: `Intensity ${n} — run again for a new glitch pattern` };
    }, 'Random combining diacritics above/below each letter'),

  mk('vaporwave-text-generator', 'Vaporwave Text Generator', 'ویپر ویو ٹیکسٹ (Vaporwave Text)',
    'Convert text to fullwidth vaporwave style.',
    ['vaporwave text', 'fullwidth text generator'],
    [textField('aesthetic vibes')],
    ({ text }) => {
      const result = [...requireText(text)].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        if (code === 32) return '\u3000';
        if (code >= 33 && code <= 126) return String.fromCodePoint(code - 33 + 0xff01);
        return ch;
      }).join('');
      return { formattedResult: result, detailText: 'Fullwidth forms (U+FF01–U+FF5E)' };
    }, 'ASCII mapped to fullwidth Unicode'),

  mk('aesthetic-text-generator', 'Aesthetic Text Generator', 'ایستھیٹک ٹیکسٹ (Aesthetic Text)',
    'Space out your text with aesthetic letter spacing.',
    ['aesthetic text', 'spaced text generator'],
    [textField('aesthetic')],
    ({ text }) => {
      const result = [...requireText(text).trim()].join(' ');
      return { formattedResult: result, detailText: 'One space between every character' };
    }, 'Letter-spacing with single spaces'),

  mk('emoji-picker', 'Emoji Picker', 'ایموجی پکر (Emoji Picker)',
    'Browse and copy popular emojis grouped by mood.',
    ['emoji list copy', 'emoji keyboard'],
    [textField('happy', 'Mood (happy, love, food, animals, nature, objects)', 'موڈ')],
    ({ text }) => {
      const mood = String(text).trim().toLowerCase();
      const groups: Record<string, string> = {
        happy: '😀 😁 😂 🤣 😊 😍 🤩 😎 🥳 😇 🙂 😉 😌 🤗 🫡',
        love: '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💖 💘 💝 💕 💞 💓',
        food: '🍎 🍌 🍇 🍓 🍕 🍔 🍟 🌮 🍜 🍣 🍩 🍪 ☕ 🧋',
        animals: '🐶 🐱 🐰 🦊 🐼 🐨 🦁 🐯 🐸 🐵 🦄 🐝 🦋 🐢',
        nature: '🌸 🌻 🌹 🌷 🌿 🍀 🌳 🌲 🌊 🔥 ⭐ 🌙 ☀️ 🌈',
        objects: '📱 💻 ⌚ 📷 🎧 🎸 ⚽ 🏀 🚗 ✈️ 🏠 💡 📚 ✂️',
      };
      const result = groups[mood];
      if (!result) throw new Error('Choose a mood: happy, love, food, animals, nature or objects.');
      return { formattedResult: result, detailText: `Copy any ${mood} emoji from the result` };
    }, 'Curated emoji groups by mood'),

  mk('random-paragraph-generator', 'Random Paragraph Generator', 'بے ترتیب پیراگراف (Random Paragraph)',
    'Generate placeholder paragraphs of random sentences.',
    ['random paragraph', 'placeholder text generator'],
    [numField('count', 'Paragraphs (1–10)', 2)],
    ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 10) throw new Error('Paragraphs must be a whole number from 1 to 10.');
      const sentence = () => {
        const words = Array.from({ length: 6 + (cryptoPick([0, 1, 2, 3, 4, 5])) }, () => cryptoPick(PARAGRAPH_WORDS));
        return `${words[0][0].toUpperCase()}${words[0].slice(1)} ${words.slice(1).join(' ')}.`;
      };
      const result = Array.from({ length: n }, () =>
        Array.from({ length: 4 }, sentence).join(' ')).join('\n\n');
      return { formattedResult: result, detailText: `${n} paragraph(s), 4 sentences each — run again for new text` };
    }, 'Random sentences from a built-in word bank'),

  mk('text-to-ascii-art', 'Text to ASCII Art', 'متن سے آسکی آرٹ (Text to ASCII Art)',
    'Turn short text into big ASCII banner art.',
    ['ascii art generator', 'text banner'],
    [textField('HELLO')],
    ({ text }) => {
      const value = requireText(text).toUpperCase().slice(0, 12);
      const rows = [0, 1, 2, 3, 4].map((row) =>
        [...value].map((ch) => (ASCII_FONT[ch] ?? ASCII_FONT[' '])[row]).join(' '));
      return { formattedResult: rows.join('\n'), detailText: 'Letters A–Z, digits and ! supported; first 12 characters used' };
    }, '5-row block font rendering'),

  mk('ascii-to-text-converter', 'ASCII to Text Converter', 'آسکی سے متن (ASCII to Text)',
    'Convert ASCII codes (decimal, space or comma separated) to text.',
    ['ascii codes to text', 'ascii decoder'],
    [textField('72 101 108 108 111')],
    ({ text }) => {
      const parts = requireText(text, 'ASCII codes').split(/[\s,]+/).filter(Boolean);
      const codes = parts.map((p) => {
        const n = Number(p);
        if (!Number.isInteger(n) || n < 0 || n > 0x10ffff) throw new Error(`"${p}" is not a valid character code.`);
        return n;
      });
      return { formattedResult: String.fromCodePoint(...codes), detailText: `${codes.length} code(s) decoded` };
    }, 'Decimal character codes to Unicode text'),

  mk('text-to-unicode-converter', 'Text to Unicode Converter', 'متن سے یونیکوڈ (Text to Unicode)',
    'Convert text to Unicode code points (U+XXXX).',
    ['text to unicode', 'unicode code points'],
    [textField('Hello')],
    ({ text }) => {
      const result = [...requireText(text)]
        .map((ch) => `U+${(ch.codePointAt(0) ?? 0).toString(16).toUpperCase().padStart(4, '0')}`)
        .join(' ');
      return { formattedResult: result, detailText: 'One code point per character' };
    }, 'Unicode code point listing'),

  mk('unicode-to-text-converter', 'Unicode to Text Converter', 'یونیکوڈ سے متن (Unicode to Text)',
    'Convert Unicode code points (U+XXXX) back to text.',
    ['unicode to text', 'unicode decoder'],
    [textField('U+0048 U+0065 U+006C U+006C U+006F')],
    ({ text }) => {
      const parts = requireText(text, 'Code points').split(/[\s,]+/).filter(Boolean);
      const chars = parts.map((p) => {
        const m = /^(?:U\+|\\u)?([0-9a-fA-F]{1,6})$/.exec(p);
        if (!m) throw new Error(`"${p}" is not a valid code point like U+0048.`);
        return String.fromCodePoint(parseInt(m[1], 16));
      });
      return { formattedResult: chars.join(''), detailText: `${chars.length} code point(s) decoded` };
    }, 'Unicode code points to text'),

  mk('text-encryptor', 'Text Encryptor', 'متن انکرپٹر (Text Encryptor)',
    'Encrypt text with a password using AES-256-GCM, fully in your browser.',
    ['encrypt text password', 'aes text encryption'],
    [textField('Secret message'), keyField('my-password', 'Password')],
    async ({ text, key }) => {
      const password = String(key);
      if (password.length < 4) throw new Error('Password must be at least 4 characters.');
      const salt = globalThis.crypto.getRandomValues(new Uint8Array(16));
      const iv = globalThis.crypto.getRandomValues(new Uint8Array(12));
      const aes = await aesKey(password, salt);
      const cipher = new Uint8Array(await globalThis.crypto.subtle.encrypt(
        { name: 'AES-GCM', iv: iv as BufferSource }, aes, new TextEncoder().encode(requireText(text))));
      const packed = new Uint8Array(salt.length + iv.length + cipher.length);
      packed.set(salt); packed.set(iv, salt.length); packed.set(cipher, salt.length + iv.length);
      return {
        formattedResult: b64encode(packed),
        detailText: 'AES-256-GCM, PBKDF2-SHA256 (100k rounds). Keep the password safe — it cannot be recovered.',
      };
    }, 'AES-256-GCM with PBKDF2 password key'),

  mk('text-decryptor', 'Text Decryptor', 'متن ڈیکرپٹر (Text Decryptor)',
    'Decrypt AES-256-GCM text encrypted with the Text Encryptor.',
    ['decrypt text password', 'aes text decryption'],
    [textField('iJnAto8xMJdEVkEs7rdObT+UbOWH6QPlGOnYTXS4jVleS8YMN8KDPyqqDpTnOp3FkpvyCFY9/Tjs8A=='), keyField('my-password', 'Password')],
    async ({ text, key }) => {
      let packed: Uint8Array;
      try { packed = b64decode(requireText(text, 'Encrypted text')); }
      catch { throw new Error('That is not valid encrypted text (Base64 expected).'); }
      if (packed.length < 29) throw new Error('Encrypted text is too short.');
      const salt = packed.slice(0, 16); const iv = packed.slice(16, 28); const cipher = packed.slice(28);
      const aes = await aesKey(String(key), salt);
      try {
        const plain = await globalThis.crypto.subtle.decrypt(
          { name: 'AES-GCM', iv: iv as BufferSource }, aes, cipher as BufferSource);
        return { formattedResult: new TextDecoder().decode(plain), detailText: 'Decrypted successfully' };
      } catch {
        throw new Error('Decryption failed — wrong password or damaged text.');
      }
    }, 'AES-256-GCM with PBKDF2 password key'),

  mk('text-hasher', 'Text Hasher', 'متن ہیشر (Text Hasher)',
    'Hash text with SHA-1, SHA-256 and SHA-512 at once.',
    ['text hash generator', 'sha256 of text'],
    [textField('hello world')],
    async ({ text }) => {
      const value = requireText(text);
      const [s1, s256, s512] = await Promise.all([
        shaHex(value, 'SHA-1'), shaHex(value, 'SHA-256'), shaHex(value, 'SHA-512'),
      ]);
      return {
        formattedResult: `SHA-1:   ${s1}\nSHA-256: ${s256}\nSHA-512: ${s512}`,
        detailText: 'Web Crypto digests of the exact text (UTF-8)',
      };
    }, 'SHA-1/256/512 via Web Crypto'),

  mk('resignation-letter-generator', 'Resignation Letter Generator', 'استعفے کا خط (Resignation Letter)',
    'Generate a polite resignation letter from your details.',
    ['resignation letter format', 'istifa letter'],
    [
      { name: 'name', labelEn: 'Your name', labelUr: 'آپ کا نام', kind: 'text', defaultValue: 'Zainab Fatima' },
      { name: 'role', labelEn: 'Your job title', labelUr: 'عہدہ', kind: 'text', defaultValue: 'Web Developer' },
      { name: 'company', labelEn: 'Company name', labelUr: 'کمپنی', kind: 'text', defaultValue: 'Example Company' },
      { name: 'lastDay', labelEn: 'Last working day', labelUr: 'آخری دن', kind: 'text', defaultValue: '31 December 2026' },
    ],
    ({ name, role, company, lastDay }) => {
      const result = [
        'Dear Manager,',
        '',
        `Please accept this letter as formal notice of my resignation from my position as ${role} at ${company}. My last working day will be ${lastDay}.`,
        '',
        'Thank you for the opportunities for professional and personal development that you have provided me. I have enjoyed working with the team and I appreciate the support I have received.',
        '',
        'I will do everything possible to ensure a smooth handover of my duties before my last day.',
        '',
        'Sincerely,',
        String(name),
      ].join('\n');
      return { formattedResult: result, detailText: 'Edit names and dates before sending' };
    }, 'Standard polite resignation template'),

  mk('leave-letter-generator', 'Leave Letter Generator', 'چھٹی کا خط (Leave Letter)',
    'Generate a leave application letter for school or office.',
    ['leave application format', 'chutti ki application'],
    [
      { name: 'name', labelEn: 'Your name', labelUr: 'آپ کا نام', kind: 'text', defaultValue: 'Zainab Fatima' },
      { name: 'days', labelEn: 'Number of days', labelUr: 'دنوں کی تعداد', kind: 'number', defaultValue: 2 },
      { name: 'reason', labelEn: 'Reason', labelUr: 'وجہ', kind: 'text', defaultValue: 'a family function at home' },
      { name: 'from', labelEn: 'Starting date', labelUr: 'شروع کی تاریخ', kind: 'text', defaultValue: 'Monday, 14 December 2026' },
    ],
    ({ name, days, reason, from }) => {
      const n = Number(days);
      if (!Number.isInteger(n) || n < 1 || n > 365) throw new Error('Days must be a whole number from 1 to 365.');
      const result = [
        'Respected Sir/Madam,',
        '',
        `With due respect, I request leave for ${n} day${n === 1 ? '' : 's'} starting from ${from} because of ${reason}.`,
        '',
        'I shall be very thankful to you for granting me leave. I will complete all pending work after I return.',
        '',
        'Yours obediently,',
        String(name),
      ].join('\n');
      return { formattedResult: result, detailText: 'Edit details before submitting' };
    }, 'Standard leave application template'),
];
