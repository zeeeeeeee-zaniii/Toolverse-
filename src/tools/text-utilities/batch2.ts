import { requireText, textField, type TextToolSpec } from './template.ts';

// Step 63 mega expansion — 24 more Text Utilities from the verified CSV
// (TV-T-7687–7688, 7691–7696, 7710–7711, 7714–7715, 7718–7719, 7721–7722,
// 7740–7743, 7748–7749, 7751–7752). All real browser-side transforms.

function caesar(text: string, shift: number): string {
  const s = ((shift % 26) + 26) % 26;
  return [...text].map((ch) => {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 65 && code <= 90) return String.fromCharCode(65 + ((code - 65 + s) % 26));
    if (code >= 97 && code <= 122) return String.fromCharCode(97 + ((code - 97 + s) % 26));
    return ch;
  }).join('');
}

function vigenere(text: string, key: string, direction: 1 | -1): string {
  const keyLetters = key.toLowerCase().replace(/[^a-z]/g, '');
  if (!keyLetters) throw new Error('Enter a key made of letters A–Z.');
  let ki = 0;
  return [...text].map((ch) => {
    const code = ch.codePointAt(0) ?? 0;
    const isUpper = code >= 65 && code <= 90;
    const isLower = code >= 97 && code <= 122;
    if (!isUpper && !isLower) return ch;
    const shift = (keyLetters.charCodeAt(ki % keyLetters.length) - 97) * direction;
    ki += 1;
    const base = isUpper ? 65 : 97;
    return String.fromCharCode(base + (((code - base + shift) % 26) + 26) % 26);
  }).join('');
}

const NATO: Record<string, string> = {
  a: 'Alfa', b: 'Bravo', c: 'Charlie', d: 'Delta', e: 'Echo', f: 'Foxtrot',
  g: 'Golf', h: 'Hotel', i: 'India', j: 'Juliett', k: 'Kilo', l: 'Lima',
  m: 'Mike', n: 'November', o: 'Oscar', p: 'Papa', q: 'Quebec', r: 'Romeo',
  s: 'Sierra', t: 'Tango', u: 'Uniform', v: 'Victor', w: 'Whiskey',
  x: 'Xray', y: 'Yankee', z: 'Zulu',
  '0': 'Zero', '1': 'One', '2': 'Two', '3': 'Three', '4': 'Four', '5': 'Five',
  '6': 'Six', '7': 'Seven', '8': 'Eight', '9': 'Nine',
};
const NATO_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(NATO).map(([ch, word]) => [word.toLowerCase(), ch]),
);
NATO_REVERSE.alpha = 'a';
NATO_REVERSE.xray = 'x';

const UPSIDE_DOWN: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ',
  j: 'ɾ', k: 'ʞ', l: 'ꞁ', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ',
  S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '0': '0', '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9',
  '7': 'ㄥ', '8': '8', '9': '6', '.': '˙', ',': "'", '?': '¿', '!': '¡',
  "'": ',', '"': '„', '(': ')', ')': '(', '[': ']', ']': '[', '{': '}', '}': '{',
  '<': '>', '>': '<', '&': '⅋', '_': '‾',
};

function mapRange(text: string, upperBase: number, lowerBase: number, digitBase?: number): string {
  return [...text].map((ch) => {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 65 && code <= 90) return String.fromCodePoint(upperBase + code - 65);
    if (code >= 97 && code <= 122) return String.fromCodePoint(lowerBase + code - 97);
    if (digitBase !== undefined && code >= 48 && code <= 57) {
      return String.fromCodePoint(digitBase + code - 48);
    }
    return ch;
  }).join('');
}

const SUPERSCRIPT: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷',
  '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', r: 'ʳ', s: 'ˢ',
  t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
};
const SUBSCRIPT: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇',
  '8': '₈', '9': '₉', '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
  a: 'ₐ', e: 'ₑ', h: 'ₕ', i: 'ᵢ', j: 'ⱼ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ',
  o: 'ₒ', p: 'ₚ', r: 'ᵣ', s: 'ₛ', t: 'ₜ', u: 'ᵤ', v: 'ᵥ', x: 'ₓ',
};

export function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const trimmed = w.replace(/(?:[^laeiouy]e|ed|es)$/, '');
  const groups = trimmed.match(/[aeiouy]+/g);
  return Math.max(1, groups ? groups.length : 1);
}

function textStats(text: string) {
  const words = text.match(/[\p{L}\p{N}']+/gu) ?? [];
  const sentences = text.split(/[.!?؟۔]+/).filter((s) => s.trim() !== '').length;
  const paragraphs = text.split(/\n\s*\n/).filter((s) => s.trim() !== '').length;
  const lines = text.replace(/\r\n?/g, '\n').split('\n').length;
  const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
  return { words: words.length, sentences, paragraphs, lines, syllables, chars: [...text].length };
}

const WORD_BANK = [
  'river', 'garden', 'window', 'planet', 'silver', 'bridge', 'coffee', 'winter',
  'summer', 'market', 'letter', 'journey', 'mountain', 'village', 'morning',
  'evening', 'library', 'kitchen', 'harbour', 'meadow', 'lantern', 'compass',
  'velvet', 'orchard', 'breeze', 'canvas', 'diamond', 'ember', 'forest', 'glacier',
];

function cryptoPick<T>(items: T[]): T {
  const buf = new Uint32Array(1);
  globalThis.crypto.getRandomValues(buf);
  return items[buf[0] % items.length];
}

export const specsBatch2: TextToolSpec[] = [
  {
    slug: 'binary-to-text-converter',
    titleEn: 'Binary to Text Converter',
    titleUr: 'بائنری سے متن کنورٹر (Binary to Text Converter)',
    summaryEn: 'Decode binary code (01001000…) back into readable text.',
    summaryUr: 'بائنری کوڈ کو واپس پڑھنے کے قابل متن میں بدلیں۔',
    methodText: 'Each 8-bit byte becomes one UTF-8 character',
    keywords: ['binary to text', 'binary decoder', 'binary se text'],
    fields: [textField('01001000 01101001', 'Binary code', 'بائنری کوڈ')],
    compute: ({ text }) => {
      const value = requireText(text, 'Binary code').replace(/\s+/g, '');
      if (!/^[01]+$/.test(value) || value.length % 8 !== 0) {
        throw new Error('Enter binary in whole bytes — groups of 8 bits (0 and 1 only).');
      }
      const bytes = new Uint8Array(value.length / 8);
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = parseInt(value.slice(i * 8, i * 8 + 8), 2);
      }
      return {
        formattedResult: new TextDecoder().decode(bytes),
        detailText: `${bytes.length} byte(s) decoded as UTF-8`,
      };
    },
  },
  {
    slug: 'hex-to-text-converter',
    titleEn: 'Hex to Text Converter',
    titleUr: 'ہیکس سے متن کنورٹر (Hex to Text Converter)',
    summaryEn: 'Decode hexadecimal bytes back into readable text.',
    summaryUr: 'ہیکساڈیسیمل کو واپس پڑھنے کے قابل متن میں بدلیں۔',
    methodText: 'Each pair of hex digits becomes one UTF-8 byte',
    keywords: ['hex to text', 'hex decoder', 'hex se text'],
    fields: [textField('48 69 21', 'Hex code', 'ہیکس کوڈ')],
    compute: ({ text }) => {
      const value = requireText(text, 'Hex code').replace(/0x/gi, '').replace(/[\s,]+/g, '');
      if (!/^[0-9a-fA-F]+$/.test(value) || value.length % 2 !== 0) {
        throw new Error('Enter hex in whole bytes — pairs of digits 0–9 and A–F.');
      }
      const bytes = new Uint8Array(value.length / 2);
      for (let i = 0; i < bytes.length; i += 1) {
        bytes[i] = parseInt(value.slice(i * 2, i * 2 + 2), 16);
      }
      return {
        formattedResult: new TextDecoder().decode(bytes),
        detailText: `${bytes.length} byte(s) decoded as UTF-8`,
      };
    },
  },
  {
    slug: 'rot13-encoder',
    titleEn: 'ROT13 Encoder',
    titleUr: 'روٹ 13 انکوڈر (ROT13 Encoder)',
    summaryEn: 'Shift every letter 13 places — encode and decode with the same tool.',
    summaryUr: 'ہر حرف کو 13 جگہ آگے بڑھائیں — انکوڈ اور ڈیکوڈ ایک ہی اوزار سے۔',
    methodText: 'Caesar shift of 13; applying it twice returns the original',
    keywords: ['rot13 encoder', 'rot13 decoder', 'rot13 karo'],
    fields: [textField('Hello World')],
    compute: ({ text }) => ({
      formattedResult: caesar(requireText(text), 13),
      detailText: 'Run the result through again to get the original back',
    }),
  },
  {
    slug: 'caesar-cipher-encoder',
    titleEn: 'Caesar Cipher Encoder',
    titleUr: 'قیصر سائفر انکوڈر (Caesar Cipher Encoder)',
    summaryEn: 'Encode text with a Caesar shift you choose.',
    summaryUr: 'اپنی پسند کی شفٹ سے متن کو قیصر سائفر میں بدلیں۔',
    methodText: 'Each letter shifted forward by your chosen number',
    keywords: ['caesar cipher encoder', 'caesar shift', 'cipher banao'],
    fields: [
      textField('Attack at dawn'),
      { name: 'shift', labelEn: 'Shift (1–25)', labelUr: 'شفٹ (1–25)', kind: 'number', defaultValue: 3 },
    ],
    compute: ({ text, shift }) => {
      const s = Number(shift);
      if (!Number.isInteger(s) || s < 1 || s > 25) throw new Error('Shift must be a whole number from 1 to 25.');
      return { formattedResult: caesar(requireText(text), s), detailText: `Shifted forward by ${s}` };
    },
  },
  {
    slug: 'caesar-cipher-decoder',
    titleEn: 'Caesar Cipher Decoder',
    titleUr: 'قیصر سائفر ڈیکوڈر (Caesar Cipher Decoder)',
    summaryEn: 'Decode Caesar-cipher text when you know the shift.',
    summaryUr: 'شفٹ معلوم ہو تو قیصر سائفر متن کو واپس اصل میں بدلیں۔',
    methodText: 'Each letter shifted backward by your chosen number',
    keywords: ['caesar cipher decoder', 'decode caesar', 'cipher parho'],
    fields: [
      textField('Dwwdfn dw gdzq', 'Cipher text', 'سائفر متن'),
      { name: 'shift', labelEn: 'Shift used (1–25)', labelUr: 'استعمال شدہ شفٹ (1–25)', kind: 'number', defaultValue: 3 },
    ],
    compute: ({ text, shift }) => {
      const s = Number(shift);
      if (!Number.isInteger(s) || s < 1 || s > 25) throw new Error('Shift must be a whole number from 1 to 25.');
      return { formattedResult: caesar(requireText(text, 'Cipher text'), -s), detailText: `Shifted backward by ${s}` };
    },
  },
  {
    slug: 'atbash-cipher',
    titleEn: 'Atbash Cipher',
    titleUr: 'اٹباش سائفر (Atbash Cipher)',
    summaryEn: 'Mirror the alphabet: A becomes Z, B becomes Y, and back again.',
    summaryUr: 'حروف تہجی کا آئینہ: A سے Z اور B سے Y، اور واپس بھی۔',
    methodText: 'Alphabet reversed (A↔Z, B↔Y…); same tool encodes and decodes',
    keywords: ['atbash cipher', 'atbash encoder decoder'],
    fields: [textField('Hello World')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        if (code >= 65 && code <= 90) return String.fromCharCode(90 - (code - 65));
        if (code >= 97 && code <= 122) return String.fromCharCode(122 - (code - 97));
        return ch;
      }).join('');
      return { formattedResult: result, detailText: 'Run the result through again to decode' };
    },
  },
  {
    slug: 'vigenere-cipher-encoder',
    titleEn: 'Vigenère Cipher Encoder',
    titleUr: 'وجنیر سائفر انکوڈر (Vigenère Cipher Encoder)',
    summaryEn: 'Encode text with a Vigenère keyword cipher.',
    summaryUr: 'کلیدی لفظ کے ساتھ وجنیر سائفر میں متن بدلیں۔',
    methodText: 'Keyword letters set the shift for each message letter',
    keywords: ['vigenere cipher encoder', 'vigenere encode'],
    fields: [
      textField('Attack at dawn'),
      { name: 'key', labelEn: 'Keyword', labelUr: 'کلیدی لفظ', kind: 'text', defaultValue: 'lemon' },
    ],
    compute: ({ text, key }) => ({
      formattedResult: vigenere(requireText(text), String(key ?? ''), 1),
      detailText: `Encoded with keyword "${String(key ?? '').trim()}"`,
    }),
  },
  {
    slug: 'vigenere-cipher-decoder',
    titleEn: 'Vigenère Cipher Decoder',
    titleUr: 'وجنیر سائفر ڈیکوڈر (Vigenère Cipher Decoder)',
    summaryEn: 'Decode Vigenère cipher text with its keyword.',
    summaryUr: 'کلیدی لفظ سے وجنیر سائفر متن واپس اصل میں بدلیں۔',
    methodText: 'Keyword shifts removed letter by letter',
    keywords: ['vigenere cipher decoder', 'vigenere decode'],
    fields: [
      textField('Lxfopv ef rnhr', 'Cipher text', 'سائفر متن'),
      { name: 'key', labelEn: 'Keyword', labelUr: 'کلیدی لفظ', kind: 'text', defaultValue: 'lemon' },
    ],
    compute: ({ text, key }) => ({
      formattedResult: vigenere(requireText(text, 'Cipher text'), String(key ?? ''), -1),
      detailText: `Decoded with keyword "${String(key ?? '').trim()}"`,
    }),
  },
  {
    slug: 'nato-phonetic-converter',
    titleEn: 'NATO Phonetic Converter',
    titleUr: 'نیٹو صوتی کنورٹر (NATO Phonetic Converter)',
    summaryEn: 'Spell text in the NATO phonetic alphabet — Alfa, Bravo, Charlie.',
    summaryUr: 'متن کو نیٹو صوتی حروف میں لکھیں — الفا، براوو، چارلی۔',
    methodText: 'Each letter/digit becomes its NATO code word',
    keywords: ['nato phonetic converter', 'phonetic alphabet', 'alfa bravo charlie'],
    fields: [textField('SOS 123')],
    compute: ({ text }) => {
      const value = requireText(text).toLowerCase();
      const words: string[] = [];
      for (const ch of value) {
        if (ch === ' ') { words.push('/'); continue; }
        const word = NATO[ch];
        if (!word) throw new Error(`No NATO word for "${ch}" — use letters and numbers.`);
        words.push(word);
      }
      return { formattedResult: words.join(' '), detailText: 'Read it aloud letter by letter' };
    },
  },
  {
    slug: 'nato-phonetic-decoder',
    titleEn: 'NATO Phonetic Decoder',
    titleUr: 'نیٹو صوتی ڈیکوڈر (NATO Phonetic Decoder)',
    summaryEn: 'Turn NATO code words back into plain letters.',
    summaryUr: 'نیٹو کوڈ الفاظ کو واپس عام حروف میں بدلیں۔',
    methodText: 'Each code word becomes its letter; / becomes a space',
    keywords: ['nato phonetic decoder', 'phonetic to text'],
    fields: [textField('Sierra Oscar Sierra / One Two Three', 'NATO words', 'نیٹو الفاظ')],
    compute: ({ text }) => {
      const value = requireText(text, 'NATO words');
      const out: string[] = [];
      for (const token of value.trim().split(/\s+/)) {
        if (token === '/') { out.push(' '); continue; }
        const ch = NATO_REVERSE[token.toLowerCase()];
        if (!ch) throw new Error(`"${token}" is not a NATO code word.`);
        out.push(ch);
      }
      return { formattedResult: out.join(''), detailText: 'Decoded to plain text' };
    },
  },
  {
    slug: 'upside-down-text-generator',
    titleEn: 'Upside Down Text Generator',
    titleUr: 'الٹا متن جنریٹر (Upside Down Text Generator)',
    summaryEn: 'Flip text upside down with Unicode, ready to copy and paste.',
    summaryUr: 'متن کو الٹا کر کے کاپی پیسٹ کے لیے تیار کریں۔',
    methodText: 'Characters replaced with turned Unicode forms and reversed',
    keywords: ['upside down text generator', 'flipped text', 'ulta text generator'],
    fields: [textField('Hello World')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].reverse().map((ch) => UPSIDE_DOWN[ch] ?? ch).join('');
      return { formattedResult: result, detailText: 'Copy and paste anywhere' };
    },
  },
  {
    slug: 'bubble-text-generator',
    titleEn: 'Bubble Text Generator',
    titleUr: 'بلبلہ متن جنریٹر (Bubble Text Generator)',
    summaryEn: 'Make circled bubble letters you can paste anywhere.',
    summaryUr: 'گول بلبلہ حروف بنائیں جو کہیں بھی چسپاں ہو سکیں۔',
    methodText: 'Letters mapped to circled Unicode forms Ⓐ–ⓩ',
    keywords: ['bubble text generator', 'circled text', 'bubble font'],
    fields: [textField('Hello 123')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => {
        const code = ch.codePointAt(0) ?? 0;
        if (code >= 65 && code <= 90) return String.fromCodePoint(0x24b6 + code - 65);
        if (code >= 97 && code <= 122) return String.fromCodePoint(0x24d0 + code - 97);
        if (ch === '0') return '⓪';
        if (code >= 49 && code <= 57) return String.fromCodePoint(0x2460 + code - 49);
        return ch;
      }).join('');
      return { formattedResult: result, detailText: 'Copy and paste anywhere' };
    },
  },
  {
    slug: 'cursive-text-generator',
    titleEn: 'Cursive Text Generator',
    titleUr: 'خطاطی متن جنریٹر (Cursive Text Generator)',
    summaryEn: 'Make flowing script Unicode text for bios and captions.',
    summaryUr: 'بائیو اور کیپشن کے لیے رواں خطاطی متن بنائیں۔',
    methodText: 'Letters mapped to Unicode mathematical script forms',
    keywords: ['cursive text generator', 'script font copy paste', 'fancy cursive text'],
    fields: [textField('Hello World')],
    compute: ({ text }) => {
      const value = requireText(text);
      const exceptions: Record<string, string> = {
        B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
        e: 'ℯ', g: 'ℊ', o: 'ℴ',
      };
      const result = [...value].map((ch) => exceptions[ch] ?? mapRange(ch, 0x1d49c, 0x1d4b6)).join('');
      return { formattedResult: result, detailText: 'Copy and paste anywhere' };
    },
  },
  {
    slug: 'gothic-text-generator',
    titleEn: 'Gothic Text Generator',
    titleUr: 'گوتھک متن جنریٹر (Gothic Text Generator)',
    summaryEn: 'Make blackletter Gothic Unicode text for names and bios.',
    summaryUr: 'ناموں اور بائیو کے لیے گوتھک متن بنائیں۔',
    methodText: 'Letters mapped to Unicode Fraktur forms',
    keywords: ['gothic text generator', 'fraktur font', 'blackletter text'],
    fields: [textField('Hello World')],
    compute: ({ text }) => {
      const value = requireText(text);
      const exceptions: Record<string, string> = {
        C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ',
      };
      const result = [...value].map((ch) => exceptions[ch] ?? mapRange(ch, 0x1d504, 0x1d51e)).join('');
      return { formattedResult: result, detailText: 'Copy and paste anywhere' };
    },
  },
  {
    slug: 'superscript-generator',
    titleEn: 'Superscript Generator',
    titleUr: 'سپر اسکرپٹ جنریٹر (Superscript Generator)',
    summaryEn: 'Raise text into superscript Unicode characters.',
    summaryUr: 'متن کو اوپر اٹھے ہوئے سپر اسکرپٹ حروف میں بدلیں۔',
    methodText: 'Letters and digits mapped to superscript Unicode forms',
    keywords: ['superscript generator', 'superscript text copy paste'],
    fields: [textField('x2 + y3')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => SUPERSCRIPT[ch.toLowerCase()] ?? ch).join('');
      return { formattedResult: result, detailText: 'Copy and paste anywhere' };
    },
  },
  {
    slug: 'subscript-generator',
    titleEn: 'Subscript Generator',
    titleUr: 'سب اسکرپٹ جنریٹر (Subscript Generator)',
    summaryEn: 'Lower text into subscript Unicode characters.',
    summaryUr: 'متن کو نیچے اترے ہوئے سب اسکرپٹ حروف میں بدلیں۔',
    methodText: 'Supported letters and digits mapped to subscript Unicode forms',
    keywords: ['subscript generator', 'subscript text copy paste'],
    fields: [textField('H2O')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => SUBSCRIPT[ch.toLowerCase()] ?? ch).join('');
      return {
        formattedResult: result,
        detailText: 'Letters without a subscript form stay unchanged',
      };
    },
  },
  {
    slug: 'syllable-counter',
    titleEn: 'Syllable Counter',
    titleUr: 'حروف علت گروپ گننے والا (Syllable Counter)',
    summaryEn: 'Estimate the syllables in English text, word by word.',
    summaryUr: 'انگریزی متن کے سلیبل کا اندازہ لگائیں۔',
    methodText: 'Vowel-group estimate per word (standard heuristic)',
    keywords: ['syllable counter', 'count syllables'],
    fields: [textField('The quick brown fox jumps over the lazy dog')],
    compute: ({ text }) => {
      const value = requireText(text);
      const stats = textStats(value);
      if (stats.words === 0) throw new Error('No words found in that text.');
      return {
        formattedResult: `${stats.syllables} syllables`,
        detailText: `${stats.words} words · ${(stats.syllables / stats.words).toFixed(2)} syllables per word (estimate)`,
      };
    },
  },
  {
    slug: 'sentence-counter',
    titleEn: 'Sentence Counter',
    titleUr: 'جملے گننے والا (Sentence Counter)',
    summaryEn: 'Count the sentences in your text instantly.',
    summaryUr: 'اپنے متن کے جملے فوراً گنیں۔',
    methodText: 'Sentences split on . ! ? and Urdu full stop ۔',
    keywords: ['sentence counter', 'count sentences', 'jumle gino'],
    fields: [textField('Hello world. How are you? I am fine!')],
    compute: ({ text }) => {
      const stats = textStats(requireText(text));
      return {
        formattedResult: `${stats.sentences} sentence${stats.sentences === 1 ? '' : 's'}`,
        detailText: `${stats.words} words · ${stats.words && stats.sentences ? (stats.words / stats.sentences).toFixed(1) : 0} words per sentence`,
      };
    },
  },
  {
    slug: 'paragraph-counter',
    titleEn: 'Paragraph Counter',
    titleUr: 'پیراگراف گننے والا (Paragraph Counter)',
    summaryEn: 'Count the paragraphs in your text instantly.',
    summaryUr: 'اپنے متن کے پیراگراف فوراً گنیں۔',
    methodText: 'Paragraphs separated by a blank line',
    keywords: ['paragraph counter', 'count paragraphs'],
    fields: [textField('First paragraph here.\n\nSecond paragraph here.\n\nThird one.')],
    compute: ({ text }) => {
      const stats = textStats(requireText(text));
      return {
        formattedResult: `${stats.paragraphs} paragraph${stats.paragraphs === 1 ? '' : 's'}`,
        detailText: `${stats.words} words across ${stats.lines} line(s)`,
      };
    },
  },
  {
    slug: 'line-counter',
    titleEn: 'Line Counter',
    titleUr: 'لائنیں گننے والا (Line Counter)',
    summaryEn: 'Count the lines in pasted text or a list instantly.',
    summaryUr: 'چسپاں متن یا فہرست کی لائنیں فوراً گنیں۔',
    methodText: 'Lines split on line breaks; blank lines counted separately',
    keywords: ['line counter', 'count lines', 'lines gino'],
    fields: [textField('one\ntwo\nthree\n\nfive')],
    compute: ({ text }) => {
      const value = requireText(text);
      const lines = value.replace(/\r\n?/g, '\n').split('\n');
      const blank = lines.filter((l) => l.trim() === '').length;
      return {
        formattedResult: `${lines.length} lines`,
        detailText: `${lines.length - blank} with text · ${blank} blank`,
      };
    },
  },
  {
    slug: 'random-word-generator',
    titleEn: 'Random Word Generator',
    titleUr: 'بے ترتیب لفظ جنریٹر (Random Word Generator)',
    summaryEn: 'Generate random English words for games, prompts and ideas.',
    summaryUr: 'کھیل، اشاروں اور خیالات کے لیے بے ترتیب انگریزی الفاظ بنائیں۔',
    methodText: 'Crypto-random picks from a built-in word bank',
    keywords: ['random word generator', 'random words'],
    fields: [{ name: 'count', labelEn: 'How many words (1–50)', labelUr: 'کتنے الفاظ (1–50)', kind: 'number', defaultValue: 5 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 50) throw new Error('Words must be a whole number from 1 to 50.');
      const words = Array.from({ length: n }, () => cryptoPick(WORD_BANK));
      return { formattedResult: words.join(' '), detailText: `${n} random word(s)` };
    },
  },
  {
    slug: 'random-sentence-generator',
    titleEn: 'Random Sentence Generator',
    titleUr: 'بے ترتیب جملہ جنریٹر (Random Sentence Generator)',
    summaryEn: 'Generate random practice sentences in English.',
    summaryUr: 'انگریزی میں مشق کے بے ترتیب جملے بنائیں۔',
    methodText: 'Crypto-random subject, verb and object combinations',
    keywords: ['random sentence generator', 'practice sentences'],
    fields: [{ name: 'count', labelEn: 'How many sentences (1–20)', labelUr: 'کتنے جملے (1–20)', kind: 'number', defaultValue: 3 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 20) throw new Error('Sentences must be a whole number from 1 to 20.');
      const subjects = ['The teacher', 'A traveller', 'My friend', 'The gardener', 'A student', 'The baker'];
      const verbs = ['found', 'painted', 'carried', 'opened', 'watched', 'built'];
      const objects = ['a silver key', 'the old bridge', 'a quiet garden', 'the morning train', 'a wooden lantern', 'the village market'];
      const endings = ['before sunrise', 'near the river', 'with great care', 'on a rainy day', 'for the whole village', 'without making a sound'];
      const sentences = Array.from({ length: n }, () =>
        `${cryptoPick(subjects)} ${cryptoPick(verbs)} ${cryptoPick(objects)} ${cryptoPick(endings)}.`);
      return { formattedResult: sentences.join(' '), detailText: `${n} random sentence(s)` };
    },
  },
  {
    slug: 'text-analyser',
    titleEn: 'Text Analyser',
    titleUr: 'متن تجزیہ کار (Text Analyser)',
    summaryEn: 'Full text report: words, characters, sentences, reading time and more.',
    summaryUr: 'مکمل متن رپورٹ: الفاظ، حروف، جملے، پڑھنے کا وقت اور مزید۔',
    methodText: 'Counts plus reading time at 200 words per minute',
    keywords: ['text analyser', 'text analyzer', 'text report', 'reading time calculator'],
    fields: [textField('ToolKoraHub makes free tools for everyone. They run in your browser, so your text never leaves your device.')],
    compute: ({ text }) => {
      const value = requireText(text);
      const stats = textStats(value);
      const readingSeconds = Math.round((stats.words / 200) * 60);
      const result = [
        `Words: ${stats.words}`,
        `Characters: ${stats.chars}`,
        `Sentences: ${stats.sentences}`,
        `Paragraphs: ${stats.paragraphs}`,
        `Lines: ${stats.lines}`,
        `Syllables (estimate): ${stats.syllables}`,
        `Reading time: ${readingSeconds < 60 ? `${readingSeconds} seconds` : `${(readingSeconds / 60).toFixed(1)} minutes`}`,
      ].join('\n');
      return { formattedResult: result, detailText: 'Analysed locally — 0 bytes uploaded' };
    },
  },
  {
    slug: 'readability-checker',
    titleEn: 'Readability Checker',
    titleUr: 'پڑھنے کی آسانی جانچنے والا (Readability Checker)',
    summaryEn: 'Flesch reading-ease score and grade level for English text.',
    summaryUr: 'انگریزی متن کے لیے فلیش پڑھنے کی آسانی کا اسکور اور درجہ۔',
    methodText: 'Flesch Reading Ease = 206.835 − 1.015×(words/sentences) − 84.6×(syllables/words)',
    keywords: ['readability checker', 'flesch reading ease', 'reading level'],
    fields: [textField('The cat sat on the mat. The dog ran in the park. Birds sing in the morning light.')],
    compute: ({ text }) => {
      const stats = textStats(requireText(text));
      if (stats.words < 10 || stats.sentences === 0) {
        throw new Error('Enter at least 10 words in complete sentences for a fair score.');
      }
      const score = 206.835
        - 1.015 * (stats.words / stats.sentences)
        - 84.6 * (stats.syllables / stats.words);
      const grade = 0.39 * (stats.words / stats.sentences)
        + 11.8 * (stats.syllables / stats.words) - 15.59;
      const label = score >= 80 ? 'Very easy' : score >= 60 ? 'Easy' : score >= 50
        ? 'Fairly difficult' : score >= 30 ? 'Difficult' : 'Very difficult';
      return {
        formattedResult: `${score.toFixed(1)} — ${label}`,
        detailText: `Grade level ≈ ${Math.max(1, grade).toFixed(1)} · ${stats.words} words · ${stats.sentences} sentences`,
      };
    },
  },
];
