import {
  createTextTool,
  requireText,
  textField,
  GENERATORS_CATEGORY,
  type TextToolSpec,
} from '../text-utilities/template.ts';
import { specsBatch2 } from './batch2.ts';
import { specsBatch3 } from './batch3.ts';
import { generatorMega2 } from '../mega-depth/specs2.ts';
import { generatorMega3 } from '../mega-depth/specs3.ts';

// Step 63 mega expansion — 23 Generators from the verified CSV
// (TV-T-7953–7956, 7958–7960, 7990–7994, 7997, 7999–8001, 8004–8005,
// 8007–8008, 8010, 8025–8026). Crypto randomness throughout, browser-only.

function randomInt(maxExclusive: number): number {
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  do {
    globalThis.crypto.getRandomValues(buf);
  } while (buf[0] >= limit);
  return buf[0] % maxExclusive;
}

function pick<T>(items: readonly T[]): T {
  return items[randomInt(items.length)];
}

function randomString(alphabet: string, length: number): string {
  return Array.from({ length }, () => alphabet[randomInt(alphabet.length)]).join('');
}

function uniqueNumbers(count: number, min: number, max: number): number[] {
  const pool = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count).sort((a, b) => a - b);
}

const WORDS = [
  'river', 'garden', 'silver', 'bridge', 'coffee', 'winter', 'summer', 'market',
  'journey', 'mountain', 'village', 'morning', 'library', 'kitchen', 'harbour',
  'meadow', 'lantern', 'compass', 'velvet', 'orchard', 'breeze', 'canvas',
  'diamond', 'ember', 'forest', 'glacier', 'harvest', 'island', 'jasmine',
  'kingdom', 'lagoon', 'marble', 'nectar', 'ocean', 'prairie', 'quartz',
  'rainbow', 'saffron', 'tulip', 'umbrella', 'valley', 'willow', 'yonder', 'zephyr',
];

const NAME_PARTS = {
  start: ['Nova', 'Pixel', 'Golden', 'Swift', 'Bright', 'Urban', 'Royal', 'Prime', 'Echo', 'Luna', 'Aero', 'Velvet', 'Crystal', 'Metro', 'Summit', 'Willow'],
  end: ['Nest', 'Hub', 'Works', 'Studio', 'Labs', 'Point', 'Wave', 'Forge', 'Bloom', 'Craft', 'Sphere', 'Bridge', 'Garden', 'Market', 'House', 'Line'],
};

function nameIdeas(keyword: string, count: number): string[] {
  const base = keyword.trim().replace(/\s+/g, ' ');
  const titled = base.replace(/\b\w/g, (c) => c.toUpperCase());
  const ideas = new Set<string>();
  let guard = 0;
  while (ideas.size < count && guard < 200) {
    guard += 1;
    const pattern = randomInt(4);
    const idea = pattern === 0
      ? `${titled} ${pick(NAME_PARTS.end)}`
      : pattern === 1
        ? `${pick(NAME_PARTS.start)} ${titled}`
        : pattern === 2
          ? `${pick(NAME_PARTS.start)}${titled.replace(/\s/g, '')}`
          : `${titled} ${pick(NAME_PARTS.start)} ${pick(NAME_PARTS.end)}`;
    ideas.add(idea);
  }
  return [...ideas];
}

function usernameIdeas(keyword: string, count: number): string[] {
  const base = keyword.trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
  if (!base) throw new Error('Enter a name or word using letters A–Z.');
  const extras = ['official', 'daily', 'vibes', 'hub', 'zone', 'life', 'world', 'club', 'point', 'studio'];
  const ideas = new Set<string>();
  let guard = 0;
  while (ideas.size < count && guard < 200) {
    guard += 1;
    const pattern = randomInt(5);
    const idea = pattern === 0
      ? `${base}.${pick(extras)}`
      : pattern === 1
        ? `${base}_${pick(extras)}`
        : pattern === 2
          ? `the.${base}`
          : pattern === 3
            ? `${base}${randomInt(900) + 10}`
            : `${pick(extras)}.${base}`;
    ideas.add(idea);
  }
  return [...ideas];
}

const specs: TextToolSpec[] = [
  {
    slug: 'password-generator',
    titleEn: 'Password Generator',
    titleUr: 'پاس ورڈ جنریٹر (Password Generator)',
    summaryEn: 'Generate a strong random password in your browser — never uploaded.',
    summaryUr: 'براؤزر میں مضبوط بے ترتیب پاس ورڈ بنائیں — کبھی اپلوڈ نہیں ہوتا۔',
    methodText: 'Crypto randomness; every character class guaranteed at least once',
    keywords: ['password generator', 'strong password', 'secure password banao', 'random password'],
    fields: [{ name: 'length', labelEn: 'Length (8–64)', labelUr: 'لمبائی (8–64)', kind: 'number', defaultValue: 16 }],
    compute: ({ length }) => {
      const n = Number(length);
      if (!Number.isInteger(n) || n < 8 || n > 64) throw new Error('Length must be a whole number from 8 to 64.');
      const classes = [
        'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
        'abcdefghijklmnopqrstuvwxyz',
        '0123456789',
        '!@#$%^&*()-_=+[]{}<>?',
      ];
      const all = classes.join('');
      const chars = classes.map((c) => c[randomInt(c.length)]);
      while (chars.length < n) chars.push(all[randomInt(all.length)]);
      for (let i = chars.length - 1; i > 0; i -= 1) {
        const j = randomInt(i + 1);
        [chars[i], chars[j]] = [chars[j], chars[i]];
      }
      const entropy = Math.round(n * Math.log2(all.length));
      return {
        formattedResult: chars.join(''),
        detailText: `${n} characters · about ${entropy} bits of entropy · generated locally`,
      };
    },
  },
  {
    slug: 'memorable-password-generator',
    titleEn: 'Memorable Password Generator',
    titleUr: 'یاد رہنے والا پاس ورڈ جنریٹر (Memorable Password Generator)',
    summaryEn: 'A password made of random words you can actually remember.',
    summaryUr: 'بے ترتیب الفاظ سے بنا پاس ورڈ جو یاد بھی رہے۔',
    methodText: 'Random words joined with hyphens plus a number and symbol',
    keywords: ['memorable password generator', 'easy to remember password'],
    fields: [{ name: 'words', labelEn: 'Words (3–8)', labelUr: 'الفاظ (3–8)', kind: 'number', defaultValue: 4 }],
    compute: ({ words }) => {
      const n = Number(words);
      if (!Number.isInteger(n) || n < 3 || n > 8) throw new Error('Words must be a whole number from 3 to 8.');
      const chosen = Array.from({ length: n }, () => {
        const word = pick(WORDS);
        return word[0].toUpperCase() + word.slice(1);
      });
      return {
        formattedResult: `${chosen.join('-')}-${randomInt(90) + 10}!`,
        detailText: `${n} random words + number + symbol`,
      };
    },
  },
  {
    slug: 'pin-generator',
    titleEn: 'PIN Generator',
    titleUr: 'پن جنریٹر (PIN Generator)',
    summaryEn: 'Generate a random numeric PIN of any length.',
    summaryUr: 'کسی بھی لمبائی کا بے ترتیب عددی پن بنائیں۔',
    methodText: 'Crypto-random digits, leading zeros kept',
    keywords: ['pin generator', 'random pin code'],
    fields: [{ name: 'length', labelEn: 'Digits (4–12)', labelUr: 'ہندسے (4–12)', kind: 'number', defaultValue: 6 }],
    compute: ({ length }) => {
      const n = Number(length);
      if (!Number.isInteger(n) || n < 4 || n > 12) throw new Error('Digits must be a whole number from 4 to 12.');
      return { formattedResult: randomString('0123456789', n), detailText: `${n}-digit PIN · crypto-random` };
    },
  },
  {
    slug: 'passphrase-generator',
    titleEn: 'Passphrase Generator',
    titleUr: 'پاس فریز جنریٹر (Passphrase Generator)',
    summaryEn: 'Generate a long passphrase from random words.',
    summaryUr: 'بے ترتیب الفاظ سے لمبا پاس فریز بنائیں۔',
    methodText: 'Random words separated by spaces',
    keywords: ['passphrase generator', 'diceware passphrase'],
    fields: [{ name: 'words', labelEn: 'Words (4–12)', labelUr: 'الفاظ (4–12)', kind: 'number', defaultValue: 6 }],
    compute: ({ words }) => {
      const n = Number(words);
      if (!Number.isInteger(n) || n < 4 || n > 12) throw new Error('Words must be a whole number from 4 to 12.');
      const chosen = Array.from({ length: n }, () => pick(WORDS));
      return {
        formattedResult: chosen.join(' '),
        detailText: `${n} words · about ${Math.round(n * Math.log2(WORDS.length))} bits from this word list — use more words for stronger passphrases`,
      };
    },
  },
  {
    slug: 'random-colour-generator',
    titleEn: 'Random Colour Generator',
    titleUr: 'بے ترتیب رنگ جنریٹر (Random Colour Generator)',
    summaryEn: 'Generate a random colour with HEX, RGB and HSL values.',
    summaryUr: 'بے ترتیب رنگ بنائیں، ہیکس، آر جی بی اور ایچ ایس ایل کے ساتھ۔',
    methodText: 'Crypto-random RGB; HEX and HSL computed exactly',
    keywords: ['random colour generator', 'random color picker', 'hex color generator'],
    fields: [{ name: 'count', labelEn: 'How many (1–12)', labelUr: 'کتنے (1–12)', kind: 'number', defaultValue: 5 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 12) throw new Error('Count must be a whole number from 1 to 12.');
      const lines = Array.from({ length: n }, () => {
        const r = randomInt(256); const g = randomInt(256); const b = randomInt(256);
        const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
        const rn = r / 255; const gn = g / 255; const bn = b / 255;
        const max = Math.max(rn, gn, bn); const min = Math.min(rn, gn, bn);
        const l = (max + min) / 2;
        const d = max - min;
        const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
        let h = 0;
        if (d !== 0) {
          if (max === rn) h = ((gn - bn) / d) % 6;
          else if (max === gn) h = (bn - rn) / d + 2;
          else h = (rn - gn) / d + 4;
          h *= 60;
          if (h < 0) h += 360;
        }
        return `${hex} · rgb(${r}, ${g}, ${b}) · hsl(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
      });
      return { formattedResult: lines.join('\n'), detailText: `${n} random colour(s)` };
    },
  },
  {
    slug: 'random-letter-generator',
    titleEn: 'Random Letter Generator',
    titleUr: 'بے ترتیب حرف جنریٹر (Random Letter Generator)',
    summaryEn: 'Generate random letters A to Z.',
    summaryUr: 'اے سے زیڈ تک بے ترتیب حروف بنائیں۔',
    methodText: 'Crypto-random letters',
    keywords: ['random letter generator', 'random alphabet'],
    fields: [{ name: 'count', labelEn: 'How many (1–100)', labelUr: 'کتنے (1–100)', kind: 'number', defaultValue: 10 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('Count must be a whole number from 1 to 100.');
      const letters = Array.from({ length: n }, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[randomInt(26)]);
      return { formattedResult: letters.join(' '), detailText: `${n} random letter(s)` };
    },
  },
  {
    slug: 'random-yes-or-no-generator',
    titleEn: 'Random Yes or No Generator',
    titleUr: 'ہاں یا نہ جنریٹر (Random Yes or No Generator)',
    summaryEn: 'Stuck on a decision? Get a fair random Yes or No.',
    summaryUr: 'فیصلے میں پھنسے ہیں؟ منصفانہ بے ترتیب ہاں یا نہ حاصل کریں۔',
    methodText: '50/50 crypto-random answer',
    keywords: ['yes or no generator', 'random yes no', 'decision maker'],
    fields: [{ name: 'question', labelEn: 'Your question (optional)', labelUr: 'آپ کا سوال (اختیاری)', kind: 'text', defaultValue: 'Should I start today?' }],
    compute: ({ question }) => {
      const answer = randomInt(2) === 0 ? 'Yes' : 'No';
      const q = String(question ?? '').trim();
      return {
        formattedResult: answer,
        detailText: q ? `For "${q}" — fair 50/50, run again for a new answer` : 'Fair 50/50 — run again for a new answer',
      };
    },
  },
  {
    slug: 'random-picker',
    titleEn: 'Random Picker',
    titleUr: 'بے ترتیب چننے والا (Random Picker)',
    summaryEn: 'Paste a list and pick a fair random winner.',
    summaryUr: 'فہرست چسپاں کریں اور منصفانہ بے ترتیب فاتح چنیں۔',
    methodText: 'One crypto-random line chosen from your list',
    keywords: ['random picker', 'random name picker', 'winner picker', 'قرعہ اندازی'],
    fields: [textField('Ali\nFatima\nHassan\nAyesha\nBilal', 'Names or items, one per line', 'نام یا اشیاء، ہر لائن میں ایک')],
    compute: ({ text }) => {
      const lines = requireText(text, 'List').split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length < 2) throw new Error('Enter at least two names or items, one per line.');
      return {
        formattedResult: pick(lines),
        detailText: `Picked fairly from ${lines.length} entries`,
      };
    },
  },
  {
    slug: 'dice-roller',
    titleEn: 'Dice Roller',
    titleUr: 'پاسا پھینکنے والا (Dice Roller)',
    summaryEn: 'Roll fair virtual dice — any number, any sides.',
    summaryUr: 'منصفانہ ورچوئل پاسے پھینکیں — جتنے چاہیں، جتنے رخ چاہیں۔',
    methodText: 'Crypto-random rolls, no modulo bias',
    keywords: ['dice roller', 'roll dice online', 'پاسا'],
    fields: [
      { name: 'dice', labelEn: 'Dice (1–20)', labelUr: 'پاسے (1–20)', kind: 'number', defaultValue: 2 },
      { name: 'sides', labelEn: 'Sides per die (2–100)', labelUr: 'ہر پاسے کے رخ (2–100)', kind: 'number', defaultValue: 6 },
    ],
    compute: ({ dice, sides }) => {
      const d = Number(dice); const s = Number(sides);
      if (!Number.isInteger(d) || d < 1 || d > 20) throw new Error('Dice must be a whole number from 1 to 20.');
      if (!Number.isInteger(s) || s < 2 || s > 100) throw new Error('Sides must be a whole number from 2 to 100.');
      const rolls = Array.from({ length: d }, () => randomInt(s) + 1);
      return {
        formattedResult: rolls.join(' + ') + (d > 1 ? ` = ${rolls.reduce((a, b) => a + b, 0)}` : ''),
        detailText: `${d}d${s} rolled fairly`,
      };
    },
  },
  {
    slug: 'coin-flip',
    titleEn: 'Coin Flip',
    titleUr: 'سکہ اچھالنے والا (Coin Flip)',
    summaryEn: 'Flip a fair virtual coin — heads or tails.',
    summaryUr: 'منصفانہ ورچوئل سکہ اچھالیں — چت یا پٹ۔',
    methodText: '50/50 crypto-random flip',
    keywords: ['coin flip', 'flip a coin', 'heads or tails', 'سکہ اچھالو'],
    fields: [{ name: 'flips', labelEn: 'Flips (1–100)', labelUr: 'کتنی بار (1–100)', kind: 'number', defaultValue: 1 }],
    compute: ({ flips }) => {
      const n = Number(flips);
      if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error('Flips must be a whole number from 1 to 100.');
      const results = Array.from({ length: n }, () => (randomInt(2) === 0 ? 'Heads' : 'Tails'));
      const heads = results.filter((r) => r === 'Heads').length;
      return {
        formattedResult: n === 1 ? results[0] : results.join(', '),
        detailText: `${heads} heads · ${n - heads} tails`,
      };
    },
  },
  {
    slug: 'lottery-number-generator',
    titleEn: 'Lottery Number Generator',
    titleUr: 'لاٹری نمبر جنریٹر (Lottery Number Generator)',
    summaryEn: 'Generate a fair set of lottery numbers with no repeats.',
    summaryUr: 'بغیر دہرائے منصفانہ لاٹری نمبر بنائیں۔',
    methodText: 'Crypto-random unique numbers, sorted',
    keywords: ['lottery number generator', 'random lottery numbers'],
    fields: [
      { name: 'count', labelEn: 'Numbers to pick (1–15)', labelUr: 'کتنے نمبر (1–15)', kind: 'number', defaultValue: 6 },
      { name: 'max', labelEn: 'Highest number (10–999)', labelUr: 'سب سے بڑا نمبر (10–999)', kind: 'number', defaultValue: 49 },
    ],
    compute: ({ count, max }) => {
      const c = Number(count); const m = Number(max);
      if (!Number.isInteger(c) || c < 1 || c > 15) throw new Error('Numbers to pick must be from 1 to 15.');
      if (!Number.isInteger(m) || m < 10 || m > 999) throw new Error('Highest number must be from 10 to 999.');
      if (c > m) throw new Error('You cannot pick more numbers than the range allows.');
      return {
        formattedResult: uniqueNumbers(c, 1, m).join(' · '),
        detailText: `${c} unique numbers from 1–${m} · every set is equally likely`,
      };
    },
  },
  {
    slug: 'bingo-number-generator',
    titleEn: 'Bingo Number Generator',
    titleUr: 'بنگو نمبر جنریٹر (Bingo Number Generator)',
    summaryEn: 'Call bingo numbers 1–75 with their B-I-N-G-O letters.',
    summaryUr: 'بنگو نمبر 1–75 ان کے حروف کے ساتھ نکالیں۔',
    methodText: 'Unique crypto-random calls; B=1–15, I=16–30, N=31–45, G=46–60, O=61–75',
    keywords: ['bingo number generator', 'bingo caller'],
    fields: [{ name: 'count', labelEn: 'Numbers to call (1–75)', labelUr: 'کتنے نمبر (1–75)', kind: 'number', defaultValue: 10 }],
    compute: ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 75) throw new Error('Numbers to call must be from 1 to 75.');
      const pool = Array.from({ length: 75 }, (_, i) => i + 1);
      for (let i = pool.length - 1; i > 0; i -= 1) {
        const j = randomInt(i + 1);
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      const letter = (v: number) => 'BINGO'[Math.floor((v - 1) / 15)];
      const calls = pool.slice(0, n).map((v) => `${letter(v)}-${v}`);
      return { formattedResult: calls.join(' · '), detailText: `${n} unique call(s) in draw order` };
    },
  },
  {
    slug: 'magic-8-ball',
    titleEn: 'Magic 8 Ball',
    titleUr: 'جادوئی 8 بال (Magic 8 Ball)',
    summaryEn: 'Ask a yes/no question and shake the Magic 8 Ball.',
    summaryUr: 'ہاں/نہ کا سوال پوچھیں اور جادوئی گیند ہلائیں۔',
    methodText: 'One of the classic 20 answers, crypto-random',
    keywords: ['magic 8 ball', 'magic eight ball online'],
    fields: [{ name: 'question', labelEn: 'Your question', labelUr: 'آپ کا سوال', kind: 'text', defaultValue: 'Will ToolKoraHub launch this year?' }],
    compute: ({ question }) => {
      const answers = [
        'It is certain', 'It is decidedly so', 'Without a doubt', 'Yes definitely',
        'You may rely on it', 'As I see it, yes', 'Most likely', 'Outlook good',
        'Yes', 'Signs point to yes', 'Reply hazy, try again', 'Ask again later',
        'Better not tell you now', 'Cannot predict now', 'Concentrate and ask again',
        "Don't count on it", 'My reply is no', 'My sources say no',
        'Outlook not so good', 'Very doubtful',
      ];
      const q = String(question ?? '').trim();
      return {
        formattedResult: pick(answers),
        detailText: q ? `For "${q}"` : 'The ball has spoken',
      };
    },
  },
  ...([
    ['instagram-username-generator', 'Instagram Username Generator', 'انسٹاگرام صارف نام جنریٹر'],
    ['tiktok-username-generator', 'TikTok Username Generator', 'ٹک ٹاک صارف نام جنریٹر'],
    ['gaming-username-generator', 'Gaming Username Generator', 'گیمنگ صارف نام جنریٹر'],
  ] as const).map(([slug, titleEn, titleUr]) => ({
    slug,
    titleEn,
    titleUr: `${titleUr} (${titleEn})`,
    summaryEn: `Generate ${titleEn.replace(' Generator','').toLowerCase()} ideas from your name or keyword.`,
    summaryUr: 'اپنے نام یا کلیدی لفظ سے صارف نام کے خیالات بنائیں۔',
    methodText: 'Keyword combined with dots, underscores, words and numbers',
    keywords: [titleEn.toLowerCase(), 'username ideas', 'username banao'],
    fields: [{ name: 'keyword', labelEn: 'Your name or keyword', labelUr: 'آپ کا نام یا کلیدی لفظ', kind: 'text' as const, defaultValue: 'zainab' }],
    compute: ({ keyword }: Record<string, string | number>) => ({
      formattedResult: usernameIdeas(String(keyword ?? ''), 10).join('\n'),
      detailText: '10 ideas — check availability on the platform',
    }),
  } satisfies TextToolSpec)),
  ...([
    ['business-name-generator', 'Business Name Generator', 'کاروباری نام جنریٹر', 'bakery'],
    ['brand-name-generator', 'Brand Name Generator', 'برانڈ نام جنریٹر', 'skincare'],
    ['blog-name-generator', 'Blog Name Generator', 'بلاگ نام جنریٹر', 'travel'],
  ] as const).map(([slug, titleEn, titleUr, sample]) => ({
    slug,
    titleEn,
    titleUr: `${titleUr} (${titleEn})`,
    summaryEn: `Generate ${titleEn.replace(' Generator','').toLowerCase()} ideas from your keyword or niche.`,
    summaryUr: 'اپنے کلیدی لفظ یا شعبے سے نام کے خیالات بنائیں۔',
    methodText: 'Keyword combined with strong name words in several patterns',
    keywords: [titleEn.toLowerCase(), 'name ideas', 'naam banao'],
    fields: [{ name: 'keyword', labelEn: 'Keyword or niche', labelUr: 'کلیدی لفظ یا شعبہ', kind: 'text' as const, defaultValue: sample }],
    compute: ({ keyword }: Record<string, string | number>) => {
      const value = requireText(keyword, 'Keyword');
      return {
        formattedResult: nameIdeas(value, 10).join('\n'),
        detailText: '10 ideas — check trademark and domain before using',
      };
    },
  } satisfies TextToolSpec)),
  {
    slug: 'domain-name-generator',
    titleEn: 'Domain Name Generator',
    titleUr: 'ڈومین نام جنریٹر (Domain Name Generator)',
    summaryEn: 'Generate domain name ideas from your keyword.',
    summaryUr: 'اپنے کلیدی لفظ سے ڈومین نام کے خیالات بنائیں۔',
    methodText: 'Keyword combined with prefixes, suffixes and common endings',
    keywords: ['domain name generator', 'domain ideas'],
    fields: [{ name: 'keyword', labelEn: 'Keyword', labelUr: 'کلیدی لفظ', kind: 'text', defaultValue: 'toolkorahub' }],
    compute: ({ keyword }) => {
      const base = String(keyword ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '');
      if (!base) throw new Error('Enter a keyword using letters A–Z.');
      const prefixes = ['get', 'try', 'use', 'go', 'my', 'the'];
      const suffixes = ['hub', 'lab', 'hq', 'app', 'tools', 'zone'];
      const tlds = ['.com', '.io', '.co', '.app', '.online'];
      const ideas = new Set<string>();
      let guard = 0;
      while (ideas.size < 10 && guard < 200) {
        guard += 1;
        const pattern = randomInt(4);
        const name = pattern === 0 ? base
          : pattern === 1 ? `${pick(prefixes)}${base}`
            : pattern === 2 ? `${base}${pick(suffixes)}`
              : `${base}${pick(suffixes)}${randomInt(90) + 10}`;
        ideas.add(name + pick(tlds));
      }
      return {
        formattedResult: [...ideas].join('\n'),
        detailText: '10 ideas — check availability at a registrar',
      };
    },
  },
  {
    slug: 'wedding-hashtag-generator',
    titleEn: 'Wedding Hashtag Generator',
    titleUr: 'شادی ہیش ٹیگ جنریٹر (Wedding Hashtag Generator)',
    summaryEn: 'Create wedding hashtags from the couple’s names.',
    summaryUr: 'جوڑے کے ناموں سے شادی کے ہیش ٹیگ بنائیں۔',
    methodText: 'Names combined with classic wedding hashtag patterns',
    keywords: ['wedding hashtag generator', 'shaadi hashtag'],
    fields: [
      { name: 'name1', labelEn: 'First name', labelUr: 'پہلا نام', kind: 'text', defaultValue: 'Ali' },
      { name: 'name2', labelEn: 'Second name', labelUr: 'دوسرا نام', kind: 'text', defaultValue: 'Fatima' },
    ],
    compute: ({ name1, name2 }) => {
      const clean = (v: string | number) => String(v ?? '').trim().replace(/[^a-zA-Z]+/g, '');
      const a = clean(name1); const b = clean(name2);
      if (!a || !b) throw new Error('Enter both names using letters A–Z.');
      const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
      const ideas = [
        `#${cap(a)}Weds${cap(b)}`,
        `#${cap(a)}And${cap(b)}Forever`,
        `#HappilyEver${cap(a)}${cap(b)}`,
        `#${cap(a)}${cap(b)}Wedding`,
        `#Team${cap(a)}${cap(b)}`,
        `#${cap(b)}FoundHer${cap(a)}`,
        `#${cap(a)}Loves${cap(b)}`,
        `#TwoHearts${cap(a)}${cap(b)}`,
      ];
      return { formattedResult: ideas.join('\n'), detailText: '8 hashtag ideas for the big day' };
    },
  },
  {
    slug: 'slogan-generator',
    titleEn: 'Slogan Generator',
    titleUr: 'نعرہ جنریٹر (Slogan Generator)',
    summaryEn: 'Generate slogan ideas for your business or brand.',
    summaryUr: 'اپنے کاروبار یا برانڈ کے لیے نعرے کے خیالات بنائیں۔',
    methodText: 'Your keyword placed into proven slogan patterns',
    keywords: ['slogan generator', 'business slogan ideas'],
    fields: [{ name: 'keyword', labelEn: 'Business or keyword', labelUr: 'کاروبار یا کلیدی لفظ', kind: 'text', defaultValue: 'fresh bakery' }],
    compute: ({ keyword }) => {
      const value = requireText(keyword, 'Keyword').trim();
      const titled = value.replace(/\b\w/g, (c) => c.toUpperCase());
      const patterns = [
        `${titled} — Made With Love, Served With Pride`,
        `Taste the Difference at ${titled}`,
        `${titled}: Where Quality Meets Care`,
        `Your Day Deserves ${titled}`,
        `${titled} — Fresh, Honest, Unforgettable`,
        `Think ${titled}, Think Quality`,
        `${titled}: Small Moments, Big Smiles`,
        `Experience ${titled} Today`,
      ];
      const shuffled = [...patterns];
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = randomInt(i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return { formattedResult: shuffled.slice(0, 6).join('\n'), detailText: '6 slogan ideas — run again for more' };
    },
  },
  {
    slug: 'tagline-generator',
    titleEn: 'Tagline Generator',
    titleUr: 'ٹیگ لائن جنریٹر (Tagline Generator)',
    summaryEn: 'Generate short tagline ideas for your brand.',
    summaryUr: 'اپنے برانڈ کے لیے مختصر ٹیگ لائن کے خیالات بنائیں۔',
    methodText: 'Your keyword placed into short tagline patterns',
    keywords: ['tagline generator', 'brand tagline ideas'],
    fields: [{ name: 'keyword', labelEn: 'Brand or keyword', labelUr: 'برانڈ یا کلیدی لفظ', kind: 'text', defaultValue: 'ToolKoraHub' }],
    compute: ({ keyword }) => {
      const value = requireText(keyword, 'Keyword').trim();
      const patterns = [
        `${value}. Tools for everyone.`,
        `${value} — simple, free, yours.`,
        `Do more with ${value}.`,
        `${value}: built for real life.`,
        `Start with ${value}.`,
        `${value}. No fuss, just results.`,
        `Your work, easier with ${value}.`,
        `${value} — made to help.`,
      ];
      const shuffled = [...patterns];
      for (let i = shuffled.length - 1; i > 0; i -= 1) {
        const j = randomInt(i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      return { formattedResult: shuffled.slice(0, 6).join('\n'), detailText: '6 tagline ideas — run again for more' };
    },
  },
];

export const tools = [...specs, ...specsBatch2, ...specsBatch3, ...generatorMega2, ...generatorMega3].map((spec) =>
  createTextTool(spec, {
    slug: 'generators',
    categoryId: 'cat-generators',
    filterGroup: 'generators',
    categoryName: GENERATORS_CATEGORY,
  }),
);
export default tools;
