import { createTextTool, requireText, textField, type TextToolSpec } from './template.ts';
import { specsBatch2 } from './batch2.ts';
import { specsBatch3 } from './batch3.ts';
import { specsBatch4 } from './batch4.ts';
import { letterMega } from '../mega-depth/specs.ts';
import { textMega3 } from '../mega-depth/specs3.ts';
import { textResearch } from '../mega-depth/specs5.ts';
import { studentTraffic, languageTraffic } from '../mega-depth/specs6.ts';
import { textMega95 } from '../mega-depth/specs8.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Step 63 — Mega tools first (owner direction, 2026-12-12): tools people must visit the
// site for, not ones Google answers at the top of search. 24 Text Utilities
// from the verified 10,000-tool CSV (TV-T-7675–7679, 7682–7684, 7686,
// 7689–7690, 7716–7717, 7720, 7723, 7728–7731, 7733, 7739, 7745–7747).
// Every tool really transforms the pasted text in the browser — 0 bytes
// uploaded, no placeholder/filler tools.

const LOREM_SENTENCES = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.',
  'Nisi ut aliquip ex ea commodo consequat.',
  'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.',
  'Eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident.',
  'Sunt in culpa qui officia deserunt mollit anim id est laborum.',
  'Curabitur pretium tincidunt lacus, nulla gravida orci a odio.',
];

const MORSE: Record<string, string> = {
  a: '.-', b: '-...', c: '-.-.', d: '-..', e: '.', f: '..-.', g: '--.', h: '....',
  i: '..', j: '.---', k: '-.-', l: '.-..', m: '--', n: '-.', o: '---', p: '.--.',
  q: '--.-', r: '.-.', s: '...', t: '-', u: '..-', v: '...-', w: '.--', x: '-..-',
  y: '-.--', z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....',
  '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.', '!': '-.-.--',
  '/': '-..-.', '(': '-.--.', ')': '-.--.-', '&': '.-...', ':': '---...',
  ';': '-.-.-.', '=': '-...-', '+': '.-.-.', '-': '-....-', '_': '..--.-',
  '"': '.-..-.', '@': '.--.-.',
};
const MORSE_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE).map(([ch, code]) => [code, ch]),
);

function mapAscii(text: string, upperBase: number, lowerBase: number, digitBase?: number): string {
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

const SMALL_CAPS: Record<string, string> = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ',
  k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ',
  u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
};

const VOID_TAGS = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
  'param', 'source', 'track', 'wbr',
]);

/** Indent XML/HTML markup tag by tag; text nodes keep their content. */
function formatMarkup(source: string): string {
  const tokens = source.match(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<![^>]*>|<\/?[^>]+>|[^<]+/g) ?? [];
  const lines: string[] = [];
  let depth = 0;
  for (const raw of tokens) {
    const token = raw.trim();
    if (!token) continue;
    if (/^<\//.test(token)) {
      depth = Math.max(0, depth - 1);
      lines.push('  '.repeat(depth) + token);
    } else if (/^</.test(token)) {
      lines.push('  '.repeat(depth) + token);
      const tagName = (token.match(/^<\s*([a-zA-Z][\w:.-]*)/)?.[1] ?? '').toLowerCase();
      const selfClosing = /\/>$/.test(token) || VOID_TAGS.has(tagName) || /^<[!?]/.test(token);
      if (!selfClosing) depth += 1;
    } else {
      lines.push('  '.repeat(depth) + token.replace(/\s+/g, ' '));
    }
  }
  return lines.join('\n');
}

function formatCss(source: string): string {
  const cleaned = source.replace(/\s+/g, ' ').trim();
  const lines: string[] = [];
  let depth = 0;
  let buffer = '';
  const flush = (suffix: string) => {
    const text = buffer.trim();
    if (text) lines.push('  '.repeat(depth) + text + suffix);
    buffer = '';
  };
  for (const ch of cleaned) {
    if (ch === '{') {
      flush(' {');
      depth += 1;
    } else if (ch === '}') {
      flush(';');
      depth = Math.max(0, depth - 1);
      lines.push('  '.repeat(depth) + '}');
    } else if (ch === ';') {
      flush(';');
    } else {
      buffer += ch;
    }
  }
  flush('');
  return lines.join('\n');
}

const SQL_KEYWORDS = [
  'SELECT', 'FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET',
  'INSERT INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE FROM', 'CREATE TABLE',
  'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'JOIN', 'ON', 'AND', 'OR',
  'UNION ALL', 'UNION', 'AS', 'DISTINCT', 'COUNT', 'SUM', 'AVG', 'MAX', 'MIN',
  'IN', 'IS NULL', 'IS NOT NULL', 'LIKE', 'BETWEEN', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
];

function formatSql(source: string): string {
  // Protect string literals from keyword rewriting.
  const literals: string[] = [];
  let work = source.replace(/'(?:[^']|'')*'/g, (m) => {
    literals.push(m);
    return `\u0000${literals.length - 1}\u0000`;
  });
  work = work.replace(/\s+/g, ' ').trim();
  for (const kw of SQL_KEYWORDS) {
    const pattern = new RegExp(`\\b${kw.replace(/ /g, '\\s+')}\\b`, 'gi');
    work = work.replace(pattern, kw);
  }
  for (const clause of ['FROM', 'WHERE', 'GROUP BY', 'ORDER BY', 'HAVING', 'LIMIT', 'OFFSET',
    'VALUES', 'SET', 'INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL JOIN', 'JOIN',
    'UNION ALL', 'UNION']) {
    work = work.replace(new RegExp(`\\s+${clause.replace(/ /g, '\\s+')}\\b`, 'g'), `\n${clause}`);
  }
  work = work.replace(/,\s*/g, ',\n  ');
  return work.replace(/\u0000(\d+)\u0000/g, (_, i) => literals[Number(i)]);
}

const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '©',
  reg: '®', trade: '™', hellip: '…', mdash: '—', ndash: '–', lsquo: '‘',
  rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', deg: '°',
  plusmn: '±', times: '×', divide: '÷', frac12: '½', sup2: '²', sup3: '³',
  micro: 'µ', para: '¶', middot: '·', bull: '•', euro: '€', pound: '£',
  yen: '¥', cent: '¢', rupee: '₹',
};

function linesOf(text: string): string[] {
  return text.replace(/\r\n?/g, '\n').split('\n');
}

const specs: TextToolSpec[] = [
  {
    slug: 'lorem-ipsum-generator',
    titleEn: 'Lorem Ipsum Generator',
    titleUr: 'لورم اپسم جنریٹر (Lorem Ipsum Generator)',
    summaryEn: 'Generate placeholder Lorem Ipsum paragraphs for designs and mockups, free in your browser.',
    summaryUr: 'ڈیزائن اور خاکوں کے لیے لورم اپسم پیراگراف بنائیں، مفت براؤزر میں۔',
    methodText: 'Classic Lorem Ipsum sentences, cycled into paragraphs',
    keywords: ['lorem ipsum generator', 'placeholder text', 'dummy text generator', 'lorem text banao'],
    fields: [{ name: 'paragraphs', labelEn: 'Paragraphs (1–20)', labelUr: 'پیراگراف (1–20)', kind: 'number', defaultValue: 3 }],
    compute: ({ paragraphs }) => {
      const count = Number(paragraphs);
      if (!Number.isInteger(count) || count < 1 || count > 20) {
        throw new Error('Paragraphs must be a whole number between 1 and 20.');
      }
      const out: string[] = [];
      for (let p = 0; p < count; p += 1) {
        const sentences: string[] = [];
        for (let s = 0; s < 4; s += 1) {
          sentences.push(LOREM_SENTENCES[(p * 4 + s) % LOREM_SENTENCES.length]);
        }
        out.push(sentences.join(' '));
      }
      const result = out.join('\n\n');
      return { formattedResult: result, detailText: `${count} paragraph(s) · ${result.split(/\s+/).length} words` };
    },
  },
  {
    slug: 'text-reverser',
    titleEn: 'Text Reverser',
    titleUr: 'متن الٹا کرنے والا (Text Reverser)',
    summaryEn: 'Reverse any text character by character, free in your browser.',
    summaryUr: 'کسی بھی متن کو حرف بہ حرف الٹا کریں، مفت براؤزر میں۔',
    methodText: 'Characters reversed in order (Unicode-safe)',
    keywords: ['text reverser', 'reverse text', 'ulta text', 'text ulta karo'],
    fields: [textField('ToolKoraHub makes free tools')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].reverse().join('');
      return { formattedResult: result, detailText: `${[...value].length} characters reversed` };
    },
  },
  {
    slug: 'remove-duplicate-lines',
    titleEn: 'Remove Duplicate Lines',
    titleUr: 'دہری لائنیں ختم کریں (Remove Duplicate Lines)',
    summaryEn: 'Remove repeated lines from a list, keeping the first copy of each line.',
    summaryUr: 'فہرست سے دہری لائنیں ختم کریں، ہر لائن کی پہلی نقل باقی رہے گی۔',
    methodText: 'First occurrence of each line kept, repeats removed',
    keywords: ['remove duplicate lines', 'dedupe list', 'duplicate lines khatam', 'unique lines'],
    fields: [textField('apple\nbanana\napple\nmango\nbanana')],
    compute: ({ text }) => {
      const value = requireText(text);
      const seen = new Set<string>();
      const kept: string[] = [];
      for (const line of linesOf(value)) {
        const key = line.trimEnd();
        if (!seen.has(key)) {
          seen.add(key);
          kept.push(line);
        }
      }
      const removed = linesOf(value).length - kept.length;
      return {
        formattedResult: kept.join('\n'),
        detailText: `${kept.length} unique line(s) kept · ${removed} duplicate(s) removed`,
      };
    },
  },
  {
    slug: 'slug-generator',
    titleEn: 'Slug Generator',
    titleUr: 'سلگ جنریٹر (Slug Generator)',
    summaryEn: 'Turn a title into a clean URL slug with hyphens, free in your browser.',
    summaryUr: 'عنوان کو صاف یو آر ایل سلگ میں بدلیں، مفت براؤزر میں۔',
    methodText: 'Lowercase, accents stripped, spaces and symbols become hyphens',
    keywords: ['slug generator', 'url slug', 'permalink generator', 'slug banao'],
    fields: [textField('My First Blog Post: 10 Tips!')],
    compute: ({ text }) => {
      const value = requireText(text, 'Title');
      const result = value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^\p{L}\p{N}]+/gu, '-')
        .replace(/^-+|-+$/g, '');
      if (!result) throw new Error('That title has no letters or numbers to make a slug from.');
      return { formattedResult: result, detailText: `${result.length} characters · URL-ready` };
    },
  },
  {
    slug: 'remove-extra-spaces',
    titleEn: 'Remove Extra Spaces',
    titleUr: 'اضافی خالی جگہ ختم کریں (Remove Extra Spaces)',
    summaryEn: 'Collapse repeated spaces and blank lines in pasted text, free in your browser.',
    summaryUr: 'چسپاں متن میں اضافی خالی جگہ اور خالی لائنیں صاف کریں، مفت براؤزر میں۔',
    methodText: 'Runs of spaces/tabs become one space; 3+ blank lines become one',
    keywords: ['remove extra spaces', 'extra spaces khatam', 'clean spaces', 'whitespace remover'],
    fields: [textField('Too    many     spaces   here.\n\n\n\nAnd  blank   lines.')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = linesOf(value)
        .map((line) => line.replace(/[ \t]+/g, ' ').trim())
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      return {
        formattedResult: result,
        detailText: `${value.length} → ${result.length} characters`,
      };
    },
  },
  {
    slug: 'xml-formatter',
    titleEn: 'XML Formatter',
    titleUr: 'ایکس ایم ایل فارمیٹر (XML Formatter)',
    summaryEn: 'Indent and beautify XML markup so it is easy to read, free in your browser.',
    summaryUr: 'ایکس ایم ایل کو ترتیب دے کر پڑھنے کے قابل بنائیں، مفت براؤزر میں۔',
    methodText: 'Tags indented by nesting depth (2 spaces per level)',
    keywords: ['xml formatter', 'xml beautifier', 'xml pretty print', 'xml format karo'],
    fields: [textField('<note><to>Zainab</to><from>Monkey</from><body>Hello</body></note>', 'XML', 'ایکس ایم ایل')],
    compute: ({ text }) => {
      const value = requireText(text, 'XML');
      if (!value.includes('<')) throw new Error('That does not look like XML — no tags found.');
      const result = formatMarkup(value);
      return { formattedResult: result, detailText: `${result.split('\n').length} lines after formatting` };
    },
  },
  {
    slug: 'html-formatter',
    titleEn: 'HTML Formatter',
    titleUr: 'ایچ ٹی ایم ایل فارمیٹر (HTML Formatter)',
    summaryEn: 'Indent and beautify HTML code so it is easy to read, free in your browser.',
    summaryUr: 'ایچ ٹی ایم ایل کوڈ کو ترتیب دے کر پڑھنے کے قابل بنائیں، مفت براؤزر میں۔',
    methodText: 'Tags indented by nesting depth; void tags (br, img…) stay inline',
    keywords: ['html formatter', 'html beautifier', 'html pretty print', 'html format karo'],
    fields: [textField('<div><h1>Hello</h1><p>Welcome<br>friend</p></div>', 'HTML', 'ایچ ٹی ایم ایل')],
    compute: ({ text }) => {
      const value = requireText(text, 'HTML');
      if (!value.includes('<')) throw new Error('That does not look like HTML — no tags found.');
      const result = formatMarkup(value);
      return { formattedResult: result, detailText: `${result.split('\n').length} lines after formatting` };
    },
  },
  {
    slug: 'css-formatter',
    titleEn: 'CSS Formatter',
    titleUr: 'سی ایس ایس فارمیٹر (CSS Formatter)',
    summaryEn: 'Indent and beautify CSS rules so they are easy to read, free in your browser.',
    summaryUr: 'سی ایس ایس رولز کو ترتیب دے کر پڑھنے کے قابل بنائیں، مفت براؤزر میں۔',
    methodText: 'One declaration per line, indented inside each rule',
    keywords: ['css formatter', 'css beautifier', 'css pretty print', 'css format karo'],
    fields: [textField('.card{color:red;padding:10px}.title{font-size:20px;font-weight:bold}', 'CSS', 'سی ایس ایس')],
    compute: ({ text }) => {
      const value = requireText(text, 'CSS');
      if (!value.includes('{')) throw new Error('That does not look like CSS — no { } rule found.');
      const result = formatCss(value);
      return { formattedResult: result, detailText: `${result.split('\n').length} lines after formatting` };
    },
  },
  {
    slug: 'sql-formatter',
    titleEn: 'SQL Formatter',
    titleUr: 'ایس کیو ایل فارمیٹر (SQL Formatter)',
    summaryEn: 'Format SQL queries with uppercase keywords and one clause per line.',
    summaryUr: 'ایس کیو ایل کوئری کو بڑے حروف اور الگ الگ شقوں کے ساتھ ترتیب دیں۔',
    methodText: 'Keywords uppercased; FROM/WHERE/JOIN clauses on new lines; quoted text untouched',
    keywords: ['sql formatter', 'sql beautifier', 'format sql query', 'sql format karo'],
    fields: [textField("select id, name from users where city = 'Lahore' order by name", 'SQL query', 'ایس کیو ایل کوئری')],
    compute: ({ text }) => {
      const value = requireText(text, 'SQL');
      const result = formatSql(value);
      return { formattedResult: result, detailText: `${result.split('\n').length} lines after formatting` };
    },
  },
  {
    slug: 'morse-code-encoder',
    titleEn: 'Morse Code Encoder',
    titleUr: 'مورس کوڈ انکوڈر (Morse Code Encoder)',
    summaryEn: 'Convert text into Morse code dots and dashes, free in your browser.',
    summaryUr: 'متن کو مورس کوڈ کے نقطوں اور لکیروں میں بدلیں، مفت براؤزر میں۔',
    methodText: 'Letters separated by spaces, words by / (ITU Morse)',
    keywords: ['morse code encoder', 'text to morse', 'morse code banao'],
    fields: [textField('SOS hello')],
    compute: ({ text }) => {
      const value = requireText(text);
      const words = value.toLowerCase().trim().split(/\s+/);
      const encoded = words.map((word) =>
        [...word].map((ch) => {
          const code = MORSE[ch];
          if (!code) throw new Error(`No Morse code for "${ch}" — use letters, numbers and basic punctuation.`);
          return code;
        }).join(' '),
      );
      return { formattedResult: encoded.join(' / '), detailText: `${words.length} word(s) encoded` };
    },
  },
  {
    slug: 'morse-code-decoder',
    titleEn: 'Morse Code Decoder',
    titleUr: 'مورس کوڈ ڈیکوڈر (Morse Code Decoder)',
    summaryEn: 'Convert Morse code dots and dashes back into text, free in your browser.',
    summaryUr: 'مورس کوڈ کو واپس متن میں بدلیں، مفت براؤزر میں۔',
    methodText: 'Space between letters, / between words (ITU Morse)',
    keywords: ['morse code decoder', 'morse to text', 'morse code parho'],
    fields: [textField('... --- ... / .... . .-.. .-.. ---', 'Morse code', 'مورس کوڈ')],
    compute: ({ text }) => {
      const value = requireText(text, 'Morse code');
      const words = value.trim().split(/\s*\/\s*/);
      const decoded = words.map((word) =>
        word.trim().split(/\s+/).filter(Boolean).map((code) => {
          const ch = MORSE_REVERSE[code];
          if (!ch) throw new Error(`"${code}" is not a valid Morse letter.`);
          return ch;
        }).join(''),
      );
      return { formattedResult: decoded.join(' '), detailText: `${words.length} word(s) decoded` };
    },
  },
  {
    slug: 'bold-text-generator',
    titleEn: 'Bold Text Generator',
    titleUr: 'موٹا متن جنریٹر (Bold Text Generator)',
    summaryEn: 'Make bold Unicode text you can paste into Instagram, WhatsApp and bios.',
    summaryUr: 'موٹا یونیکوڈ متن بنائیں جو انسٹاگرام، واٹس ایپ اور بائیو میں چسپاں ہو سکے۔',
    methodText: 'Letters and digits mapped to Unicode mathematical bold',
    keywords: ['bold text generator', 'bold font copy paste', 'instagram bold text', 'mota text'],
    fields: [textField('Hello World 123')],
    compute: ({ text }) => {
      const value = requireText(text);
      return {
        formattedResult: mapAscii(value, 0x1d400, 0x1d41a, 0x1d7ce),
        detailText: 'Copy and paste anywhere — it is real Unicode text, not an image',
      };
    },
  },
  {
    slug: 'italic-text-generator',
    titleEn: 'Italic Text Generator',
    titleUr: 'ترچھا متن جنریٹر (Italic Text Generator)',
    summaryEn: 'Make italic Unicode text you can paste into Instagram, WhatsApp and bios.',
    summaryUr: 'ترچھا یونیکوڈ متن بنائیں جو انسٹاگرام، واٹس ایپ اور بائیو میں چسپاں ہو سکے۔',
    methodText: 'Letters mapped to Unicode mathematical italic',
    keywords: ['italic text generator', 'italic font copy paste', 'instagram italic text', 'tircha text'],
    fields: [textField('Hello World')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) =>
        ch === 'h' ? 'ℎ' : mapAscii(ch, 0x1d434, 0x1d44e),
      ).join('');
      return {
        formattedResult: result,
        detailText: 'Copy and paste anywhere — it is real Unicode text, not an image',
      };
    },
  },
  {
    slug: 'small-caps-generator',
    titleEn: 'Small Caps Generator',
    titleUr: 'چھوٹے بڑے حروف جنریٹر (Small Caps Generator)',
    summaryEn: 'Convert text into small-caps Unicode letters for bios and captions.',
    summaryUr: 'متن کو چھوٹے بڑے حروف میں بدلیں، بائیو اور کیپشن کے لیے۔',
    methodText: 'Letters mapped to Unicode small-capital forms',
    keywords: ['small caps generator', 'small caps font', 'tiny caps text', 'chhote caps'],
    fields: [textField('Hello World')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => SMALL_CAPS[ch.toLowerCase()] ?? ch).join('');
      return {
        formattedResult: result,
        detailText: 'Copy and paste anywhere — it is real Unicode text, not an image',
      };
    },
  },
  {
    slug: 'strikethrough-text-generator',
    titleEn: 'Strikethrough Text Generator',
    titleUr: 'کٹا ہوا متن جنریٹر (Strikethrough Text Generator)',
    summaryEn: 'Add a line through your text with Unicode, ready to copy and paste.',
    summaryUr: 'اپنے متن پر لکیر لگائیں، کاپی پیسٹ کے لیے تیار۔',
    methodText: 'Combining long stroke overlay (U+0336) after each character',
    keywords: ['strikethrough text generator', 'crossed out text', 'line through text', 'kata hua text'],
    fields: [textField('Old price 5000')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = [...value].map((ch) => (ch === '\n' ? ch : ch + '\u0336')).join('');
      return {
        formattedResult: result,
        detailText: 'Copy and paste anywhere — it is real Unicode text, not an image',
      };
    },
  },
  {
    slug: 'url-encoder',
    titleEn: 'URL Encoder',
    titleUr: 'یو آر ایل انکوڈر (URL Encoder)',
    summaryEn: 'Percent-encode text so it is safe to put inside a URL.',
    summaryUr: 'متن کو فیصد انکوڈنگ میں بدلیں تاکہ یو آر ایل میں محفوظ رہے۔',
    methodText: 'encodeURIComponent — spaces become %20, Urdu becomes UTF-8 percent codes',
    keywords: ['url encoder', 'percent encoding', 'encode url', 'url encode karo'],
    fields: [textField('hello world & friends?')],
    compute: ({ text }) => {
      const value = requireText(text);
      return { formattedResult: encodeURIComponent(value), detailText: 'Safe to paste into a URL query' };
    },
  },
  {
    slug: 'url-decoder',
    titleEn: 'URL Decoder',
    titleUr: 'یو آر ایل ڈیکوڈر (URL Decoder)',
    summaryEn: 'Decode a percent-encoded URL back into readable text.',
    summaryUr: 'فیصد انکوڈ شدہ یو آر ایل کو واپس پڑھنے کے قابل متن میں بدلیں۔',
    methodText: 'decodeURIComponent — %20 becomes a space again',
    keywords: ['url decoder', 'percent decoding', 'decode url', 'url decode karo'],
    fields: [textField('hello%20world%20%26%20friends%3F', 'Encoded URL text', 'انکوڈ شدہ متن')],
    compute: ({ text }) => {
      const value = requireText(text, 'Encoded text');
      try {
        return { formattedResult: decodeURIComponent(value.trim()), detailText: 'Decoded successfully' };
      } catch {
        throw new Error('That is not valid percent-encoding — check the % codes.');
      }
    },
  },
  {
    slug: 'html-entity-encoder',
    titleEn: 'HTML Entity Encoder',
    titleUr: 'ایچ ٹی ایم ایل اینٹیٹی انکوڈر (HTML Entity Encoder)',
    summaryEn: 'Encode <, >, & and quotes into HTML entities so code shows as text.',
    summaryUr: 'کوڈ کے خاص نشانات کو ایچ ٹی ایم ایل اینٹیٹی میں بدلیں تاکہ متن کے طور پر دکھیں۔',
    methodText: '& < > " \' become &amp; &lt; &gt; &quot; &#39;',
    keywords: ['html entity encoder', 'html encode', 'escape html', 'entity encode karo'],
    fields: [textField('<p>Tom & "Jerry"</p>')],
    compute: ({ text }) => {
      const value = requireText(text);
      const result = value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
      return { formattedResult: result, detailText: 'Safe to paste into HTML as visible text' };
    },
  },
  {
    slug: 'html-entity-decoder',
    titleEn: 'HTML Entity Decoder',
    titleUr: 'ایچ ٹی ایم ایل اینٹیٹی ڈیکوڈر (HTML Entity Decoder)',
    summaryEn: 'Decode HTML entities like &amp; and &#169; back into normal characters.',
    summaryUr: 'ایچ ٹی ایم ایل اینٹیٹی کو واپس عام حروف میں بدلیں۔',
    methodText: 'Named, decimal (&#169;) and hex (&#xA9;) entities decoded',
    keywords: ['html entity decoder', 'html decode', 'unescape html', 'entity decode karo'],
    fields: [textField('&lt;p&gt;Tom &amp; Jerry &#169; 2026&lt;/p&gt;', 'Encoded text', 'انکوڈ شدہ متن')],
    compute: ({ text }) => {
      const value = requireText(text, 'Encoded text');
      let count = 0;
      const result = value.replace(/&(#x[0-9a-fA-F]+|#\d+|[a-zA-Z][a-zA-Z0-9]+);/g, (whole, body: string) => {
        count += 1;
        if (body.startsWith('#x') || body.startsWith('#X')) {
          return String.fromCodePoint(parseInt(body.slice(2), 16));
        }
        if (body.startsWith('#')) return String.fromCodePoint(parseInt(body.slice(1), 10));
        return NAMED_ENTITIES[body] ?? whole;
      });
      return { formattedResult: result, detailText: `${count} entit${count === 1 ? 'y' : 'ies'} decoded` };
    },
  },
  {
    slug: 'emoji-remover',
    titleEn: 'Emoji Remover',
    titleUr: 'ایموجی ختم کرنے والا (Emoji Remover)',
    summaryEn: 'Strip emojis out of text and keep the clean words, free in your browser.',
    summaryUr: 'متن سے ایموجی نکال کر صاف الفاظ باقی رکھیں، مفت براؤزر میں۔',
    methodText: 'Unicode pictographs, skin tones and joiners removed; spaces tidied',
    keywords: ['emoji remover', 'remove emojis from text', 'emoji khatam karo', 'strip emoji'],
    fields: [textField('I love it 😍🔥 so much 🎉!')],
    compute: ({ text }) => {
      const value = requireText(text);
      const stripped = value
        .replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D]/gu, '')
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/ +([,.!?;:])/g, '$1')
        .trim();
      const removed = [...value].length - [...stripped].length;
      return {
        formattedResult: stripped,
        detailText: removed > 0 ? 'Emojis removed, clean text kept' : 'No emojis found in that text',
      };
    },
  },
  {
    slug: 'word-frequency-counter',
    titleEn: 'Word Frequency Counter',
    titleUr: 'لفظ کی تکرار گننے والا (Word Frequency Counter)',
    summaryEn: 'Count how often each word appears in your text, most frequent first.',
    summaryUr: 'گنیں کہ آپ کے متن میں ہر لفظ کتنی بار آیا، سب سے زیادہ پہلے۔',
    methodText: 'Words counted case-insensitively (Urdu and English), top 20 shown',
    keywords: ['word frequency counter', 'word count frequency', 'lafz kitni bar', 'keyword density'],
    fields: [textField('the cat sat on the mat and the cat slept')],
    compute: ({ text }) => {
      const value = requireText(text);
      const words = value.toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];
      if (words.length === 0) throw new Error('No words found in that text.');
      const counts = new Map<string, number>();
      for (const word of words) counts.set(word, (counts.get(word) ?? 0) + 1);
      const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const result = sorted.slice(0, 20).map(([word, n]) => `${word} — ${n}`).join('\n');
      return {
        formattedResult: result,
        detailText: `${words.length} total words · ${counts.size} unique`,
      };
    },
  },
  {
    slug: 'find-and-replace',
    titleEn: 'Find and Replace',
    titleUr: 'تلاش اور تبدیلی (Find and Replace)',
    summaryEn: 'Find every occurrence of a word or phrase and replace it, free in your browser.',
    summaryUr: 'کسی لفظ یا جملے کی ہر جگہ تلاش کر کے بدل دیں، مفت براؤزر میں۔',
    methodText: 'Exact literal match (not regex), all occurrences replaced',
    keywords: ['find and replace', 'replace text online', 'lafz badlo', 'text replace karo'],
    fields: [
      textField('The cat sat. The cat slept.'),
      { name: 'find', labelEn: 'Find', labelUr: 'تلاش کریں', kind: 'text', defaultValue: 'cat' },
      { name: 'replace', labelEn: 'Replace with', labelUr: 'اس سے بدلیں', kind: 'text', defaultValue: 'dog' },
    ],
    compute: ({ text, find, replace }) => {
      const value = requireText(text);
      const needle = String(find ?? '');
      if (needle === '') throw new Error('Enter the word or phrase to find.');
      const parts = value.split(needle);
      const count = parts.length - 1;
      return {
        formattedResult: parts.join(String(replace ?? '')),
        detailText: count === 0 ? `"${needle}" not found — text unchanged` : `${count} replacement(s) made`,
      };
    },
  },
  {
    slug: 'sort-lines-alphabetically',
    titleEn: 'Sort Lines Alphabetically',
    titleUr: 'لائنیں حروف تہجی سے ترتیب دیں (Sort Lines Alphabetically)',
    summaryEn: 'Sort a list of lines A to Z, with numbers in natural order.',
    summaryUr: 'لائنوں کی فہرست کو الف سے ی تک ترتیب دیں، اعداد قدرتی ترتیب میں۔',
    methodText: 'Alphabetical sort, case-insensitive, natural number order',
    keywords: ['sort lines alphabetically', 'sort list a to z', 'lines sort karo', 'alphabetical order'],
    fields: [textField('banana\nApple\nmango\ncherry')],
    compute: ({ text }) => {
      const value = requireText(text);
      const sorted = linesOf(value)
        .filter((line) => line.trim() !== '')
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
      return {
        formattedResult: sorted.join('\n'),
        detailText: `${sorted.length} line(s) sorted A → Z`,
      };
    },
  },
  {
    slug: 'shuffle-lines',
    titleEn: 'Shuffle Lines',
    titleUr: 'لائنیں الٹ پلٹ کریں (Shuffle Lines)',
    summaryEn: 'Randomly shuffle the lines of a list — fair draws, names and questions.',
    summaryUr: 'فہرست کی لائنوں کو بے ترتیب الٹ پلٹ کریں — قرعہ، نام اور سوالات کے لیے۔',
    methodText: 'Fisher–Yates shuffle with crypto-grade randomness',
    keywords: ['shuffle lines', 'random list order', 'lines shuffle karo', 'random name picker list'],
    fields: [textField('Ali\nFatima\nHassan\nAyesha\nBilal')],
    compute: ({ text }) => {
      const value = requireText(text);
      const lines = linesOf(value).filter((line) => line.trim() !== '');
      if (lines.length < 2) throw new Error('Enter at least two lines to shuffle.');
      const random = new Uint32Array(lines.length);
      globalThis.crypto.getRandomValues(random);
      for (let i = lines.length - 1; i > 0; i -= 1) {
        const j = random[i] % (i + 1);
        [lines[i], lines[j]] = [lines[j], lines[i]];
      }
      return {
        formattedResult: lines.join('\n'),
        detailText: `${lines.length} line(s) shuffled — run again for a new order`,
      };
    },
  },
];

export const tools = [...specs, ...specsBatch2, ...specsBatch3, ...specsBatch4, ...letterMega, ...textMega3, ...textResearch, ...studentTraffic, ...languageTraffic, ...textMega95].map((spec) => createTextTool(spec));
export default tools;
