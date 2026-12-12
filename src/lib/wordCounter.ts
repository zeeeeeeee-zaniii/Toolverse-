import type { Lang } from '../data/benchData.ts';

export interface TextMetrics {
  words: number;
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  utf8Bytes: number;
  readingSeconds: number;
  speakingSeconds: number;
  topWords: Array<{ word: string; count: number }>;
}

export interface CounterOptions {
  wpm: number;
  keepHyphenatedSingle: boolean;
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'you', 'your', 'are', 'was',
  'were', 'have', 'has', 'had', 'not', 'but', 'from', 'they', 'their', 'can',
  'will', 'all', 'one', 'our', 'out', 'about', 'into', 'more', 'when', 'what',
  'اور', 'کے', 'کی', 'کا', 'کو', 'میں', 'سے', 'ہے', 'ہیں', 'پر', 'نے', 'یہ', 'وہ',
  'جو', 'ایک', 'تھا', 'تھی', 'بھی', 'تو', 'اس', 'ان', 'کر', 'ہو', 'نہیں', 'اگر'
]);

export function analyzeText(
  input: string,
  options: Partial<CounterOptions> = {}
): TextMetrics {
  const wpm = options.wpm ?? 220;
  const keepHyphenatedSingle = options.keepHyphenatedSingle ?? true;
  const normalized = input.replace(/\r\n?/g, '\n');
  const charactersWithSpaces = Array.from(normalized).length;
  const charactersWithoutSpaces = Array.from(normalized.replace(/\s/g, '')).length;
  const utf8Bytes = new TextEncoder().encode(normalized).length;

  const trimmed = normalized.trim();
  const lines = normalized.length === 0 ? 0 : normalized.split('\n').length;
  const paragraphs =
    trimmed.length === 0
      ? 0
      : trimmed
          .split(/\n\s*\n+/)
          .map((p) => p.trim())
          .filter(Boolean).length;

  // Match Unicode letters/marks/digits across Latin, Urdu, Arabic, Hindi, Bengali, etc.
  const wordPattern = keepHyphenatedSingle
    ? /[\p{L}\p{M}\p{N}]+(?:[-'’][\p{L}\p{M}\p{N}]+)*/gu
    : /[\p{L}\p{M}\p{N}]+(?:'[\p{L}\p{M}\p{N}]+)*/gu;

  const matchedWords = trimmed.length === 0 ? [] : trimmed.match(wordPattern) ?? [];
  const words = matchedWords.length;

  // Sentence boundaries supporting Latin (.!?), Urdu/Arabic (۔ ؟), and Devanagari (। ॥)
  const sentenceParts =
    trimmed.length === 0
      ? []
      : trimmed
          .split(/[.!?۔؟।॥\n]+/)
          .map((s) => s.trim())
          .filter((s) => /[\p{L}\p{M}\p{N}]/u.test(s));
  const sentences = sentenceParts.length;

  const readingWpm = Math.max(60, wpm);
  const speakingWpm = 135;
  const readingSeconds = words === 0 ? 0 : Math.ceil((words / readingWpm) * 60);
  const speakingSeconds = words === 0 ? 0 : Math.ceil((words / speakingWpm) * 60);

  const freqMap = new Map<string, number>();
  for (const raw of matchedWords) {
    const clean = raw.toLowerCase();
    if (clean.length < 2 || STOP_WORDS.has(clean)) continue;
    freqMap.set(clean, (freqMap.get(clean) ?? 0) + 1);
  }

  const topWords = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 6)
    .map(([word, count]) => ({ word, count }));

  return {
    words,
    charactersWithSpaces,
    charactersWithoutSpaces,
    sentences,
    paragraphs,
    lines,
    utf8Bytes,
    readingSeconds,
    speakingSeconds,
    topWords,
  };
}

function getLocaleTag(lang: Lang): string {
  if (lang === 'ur') return 'ur-PK';
  if (lang === 'hi') return 'hi-IN';
  if (lang === 'ar') return 'ar';
  if (lang === 'bn') return 'bn-BD';
  return 'en-US';
}

export function formatDuration(seconds: number, lang: Lang): string {
  const fmt = new Intl.NumberFormat(getLocaleTag(lang));
  if (seconds === 0) {
    if (lang === 'ur') return `${fmt.format(0)} سیکنڈ`;
    if (lang === 'hi') return `${fmt.format(0)} सेकंड`;
    if (lang === 'ar') return `${fmt.format(0)} ثانية`;
    if (lang === 'bn') return `${fmt.format(0)} সেকেন্ড`;
    return '0 sec';
  }
  if (seconds < 60) {
    if (lang === 'ur') return `${fmt.format(seconds)} سیکنڈ`;
    if (lang === 'hi') return `${fmt.format(seconds)} सेकंड`;
    if (lang === 'ar') return `${fmt.format(seconds)} ثانية`;
    if (lang === 'bn') return `${fmt.format(seconds)} সেকেন্ড`;
    return `${fmt.format(seconds)} sec`;
  }
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (lang === 'ur') {
    return secs === 0
      ? `${fmt.format(mins)} منٹ`
      : `${fmt.format(mins)} منٹ ${fmt.format(secs)} سیکنڈ`;
  }
  if (lang === 'hi') {
    return secs === 0
      ? `${fmt.format(mins)} मिनट`
      : `${fmt.format(mins)} मिनट ${fmt.format(secs)} सेकंड`;
  }
  if (lang === 'ar') {
    return secs === 0
      ? `${fmt.format(mins)} دقيقة`
      : `${fmt.format(mins)} دقيقة ${fmt.format(secs)} ثانية`;
  }
  if (lang === 'bn') {
    return secs === 0
      ? `${fmt.format(mins)} মিনিট`
      : `${fmt.format(mins)} মিনিট ${fmt.format(secs)} সেকেন্ড`;
  }
  return secs === 0
    ? `${fmt.format(mins)} min`
    : `${fmt.format(mins)} min ${fmt.format(secs)} sec`;
}

export function formatBytes(bytes: number, lang: Lang): string {
  const fmt = new Intl.NumberFormat(getLocaleTag(lang), {
    maximumFractionDigits: 1,
  });
  if (bytes < 1024) {
    return `${fmt.format(bytes)} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${fmt.format(bytes / 1024)} KB`;
  }
  return `${fmt.format(bytes / (1024 * 1024))} MB`;
}
