import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  SAMPLE_TEXTS,
  UI_COPY,
  isRtlLang,
  loc,
  type BenchToolItem,
  type Lang,
} from '../data/benchData';
import { analyzeText, formatBytes, formatDuration } from '../lib/wordCounter';
import { TrustGauge } from './TrustGauge';

interface WordCounterWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

/**
 * Isolated Word & Character Counter Workspace (Dial 1 Still).
 * Zero parallax, zero 3D tilt, zero cube distraction — immediate input & instant local counts.
 */
export const WordCounterWorkspace: React.FC<WordCounterWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const rtl = isRtlLang(lang);
  const [text, setText] = useState('');
  const [wpm, setWpm] = useState(220);
  const [keepHyphenatedSingle, setKeepHyphenatedSingle] = useState(true);
  const [gaugeFlickKey, setGaugeFlickKey] = useState(0);
  const [copied, setCopied] = useState(false);
  const [loadedFileName, setLoadedFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [reportText, setReportText] = useState('');
  const [reportError, setReportError] = useState<string | null>(null);
  const [reportRef, setReportRef] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const metrics = useMemo(
    () => analyzeText(text, { wpm, keepHyphenatedSingle }),
    [text, wpm, keepHyphenatedSingle]
  );

  const fmt = useMemo(
    () =>
      new Intl.NumberFormat(
        ({ ur: 'ur-PK', hi: 'hi-IN', ar: 'ar', bn: 'bn-BD', es: 'es', fr: 'fr', pt: 'pt', id: 'id', ru: 'ru', de: 'de', ja: 'ja', vi: 'vi', tr: 'tr', ko: 'ko', zh: 'zh-CN', th: 'th', fa: 'fa', tl: 'fil', sw: 'sw', pa: 'pa-PK', ps: 'ps', sd: 'sd', ms: 'ms', it: 'it', nl: 'nl', pl: 'pl', uk: 'uk', ta: 'ta', te: 'te', en: 'en-US' } as Record<Lang, string>)[lang],
      ),
    [lang],
  );

  const handleLoadSample = (sampleLang: Lang) => {
    setText(SAMPLE_TEXTS[sampleLang]);
    setLoadedFileName(null);
    setFileError(null);
    setGaugeFlickKey((k) => k + 1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileError(null);

    if (file.size > 10 * 1024 * 1024) {
      setFileError(
        lang === 'ur'
          ? 'فائل 10 MB سے بڑی ہے۔ براہِ کرم چھوٹی ٹیکسٹ فائل منتخب کریں۔'
          : lang === 'hi'
            ? 'फ़ाइल 10 MB से बड़ी है। कृपया छोटी टेक्स्ट फ़ाइल चुनें।'
            : lang === 'ar'
              ? 'يتجاوز حجم الملف 10 ميغابايت. يرجى اختيار ملف نصي أصغر.'
              : lang === 'bn'
                ? 'ফাইলটির আকার ১০ MB-এর বেশি। অনুগ্রহ করে ছোট টেক্সট ফাইল বেছে নিন।'
                : 'File exceeds 10 MB. Please select a smaller text file.'
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setText(reader.result);
        setLoadedFileName(file.name);
        setGaugeFlickKey((k) => k + 1);
      }
    };
    reader.onerror = () => {
      setFileError(
        lang === 'ur'
          ? 'فائل براؤزر میں نہیں پڑھی جا سکی۔ براہِ کرم .txt یا .md فائل منتخب کریں۔'
          : lang === 'hi'
            ? 'फ़ाइल स्थानीय रूप से पढ़ी नहीं जा सकी। कृपया .txt या .md फ़ाइल चुनें।'
            : lang === 'ar'
              ? 'تعذر قراءة هذا الملف محلياً. يرجى اختيار ملف .txt أو .md نصي.'
              : lang === 'bn'
                ? 'ফাইলটি স্থানীয়ভাবে পড়া যায়নি। অনুগ্রহ করে একটি .txt বা .md ফাইল নির্বাচন করুন।'
                : 'Could not read that file locally. Please choose a plain .txt or .md file.'
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const toolTitle = loc(tool.title, lang) || t.toolTitle;
  const toolSummary = loc(tool.summary, lang) || t.toolJob;

  const buildSummaryText = () => {
    return [
      `${t.brand} — ${toolTitle}`,
      `${t.statWords}: ${metrics.words}`,
      `${t.statCharsWith}: ${metrics.charactersWithSpaces}`,
      `${t.statCharsNo}: ${metrics.charactersWithoutSpaces}`,
      `${t.statSentences}: ${metrics.sentences}`,
      `${t.statParagraphs}: ${metrics.paragraphs}`,
      `${t.statLines}: ${metrics.lines}`,
      `${t.statReadTime}: ${formatDuration(metrics.readingSeconds, lang)}`,
      `${t.statSpeakTime}: ${formatDuration(metrics.speakingSeconds, lang)}`,
      `${t.statBytes}: ${formatBytes(metrics.utf8Bytes, lang)}`,
      `Network upload: 0 B`,
    ].join('\n');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadReport = () => {
    const blob = new Blob([buildSummaryText()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'toolkorahub-word-count.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = reportText.trim();
    if (!cleaned) {
      setReportError(t.reportErrorEmpty);
      setReportRef(null);
      return;
    }
    setReportError(null);
    const refCode = `TV-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    try {
      const existing = JSON.parse(localStorage.getItem('tv-error-reports') || '[]');
      existing.unshift({ ref: refCode, note: cleaned, tool: 'word-counter', at: new Date().toISOString() });
      localStorage.setItem('tv-error-reports', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // Ignore storage restrictions
    }
    setReportText('');
    setReportRef(refCode);
  };

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
            {lang === 'ur'
              ? 'ادارتی جائزہ'
              : lang === 'bn'
                ? 'সম্পাদকীয় পর্যালোচনা'
                : 'Editorial review'}
          </p>
          <h1 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-heading-ink)' }}>
            {toolTitle}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
            {lang === 'ur'
              ? 'یہ آلہ اس وقت مرکزی بینچ پر عارضی طور پر بند ہے اور دوبارہ اشاعت سے قبل جانچ کے مرحلے میں ہے۔'
              : lang === 'bn'
                ? 'সম্পাদকীয় পর্যালোচনার জন্য এই টুলটি সাময়িকভাবে মূল পাতা থেকে বিরত রাখা হয়েছে।'
                : 'This instrument is temporarily paused from the public bench while an editorial update is under review.'}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBackHome}
              className="tv-control min-h-[44px] px-5 text-sm font-semibold inline-flex items-center gap-2"
              style={{
                backgroundColor: 'var(--tv-ink)',
                color: 'var(--tv-ground)',
              }}
            >
              <ArrowLeft
                className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`}
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <span>{t.backToBench}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-12">
      {/* Tool Header Chrome (Dial 1 Still — focused workspace) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center gap-2 transition-colors hover:border-[var(--tv-gold)]"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            <ArrowLeft
              className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`}
              style={{ color: 'var(--tv-gold-ink)' }}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{t.backToBench}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={isSaved}
            className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center gap-2 transition-colors hover:border-[var(--tv-gold)]"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            {isSaved ? (
              <BookmarkCheck
                className="w-4 h-4"
                style={{ color: 'var(--tv-gold-ink)' }}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            ) : (
              <Bookmark className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{isSaved ? t.savedLabel : t.saveLabel}</span>
          </button>
        </div>

        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b"
          style={{ borderColor: 'var(--tv-hairline)' }}
        >
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="tv-smallcaps font-semibold" style={{ color: 'var(--tv-gold-ink)' }}>
                {t.statusLive}
              </span>
              <span aria-hidden="true" style={{ color: 'var(--tv-ink-faint)' }}>
                ·
              </span>
              <span style={{ color: 'var(--tv-sage-ink)' }}>{t.freeForever}</span>
              <span aria-hidden="true" style={{ color: 'var(--tv-ink-faint)' }}>
                ·
              </span>
              <span style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur'
                  ? 'بغیر لاگ ان'
                  : lang === 'hi'
                    ? 'लॉगिन की आवश्यकता नहीं'
                    : lang === 'ar'
                      ? 'بدون تسجيل دخول'
                      : lang === 'bn'
                        ? 'লগইন নেই'
                        : 'No login'}
              </span>
              {tool.formats && tool.formats.length > 0 && (
                <>
                  <span aria-hidden="true" style={{ color: 'var(--tv-ink-faint)' }}>
                    ·
                  </span>
                  <span className="tv-mono text-[11px]" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {tool.formats.slice(0, 4).join(' ')}
                  </span>
                </>
              )}
            </div>
            <h1 className="tv-display text-3xl sm:text-4xl text-balance" style={{ color: 'var(--tv-heading-ink)' }}>
              {toolTitle}
            </h1>
            <p className="text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {toolSummary}
            </p>
          </div>

          <div className="w-full lg:w-auto lg:max-w-md min-w-0">
            <TrustGauge lang={lang} compact triggerKey={gaugeFlickKey} />
          </div>
        </div>
      </section>

      {/* Isolated Working Bench: Input & Calibrated Readout Plate */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Input Column */}
        <div className="lg:col-span-7 min-w-0 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label htmlFor="word-counter-input" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {t.inputLabel}
            </label>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleLoadSample('en')}
                className="tv-control min-h-[44px] px-3 border text-xs font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                {t.loadEnSample}
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample(lang === 'en' ? 'ur' : lang)}
                className="tv-control min-h-[44px] px-3 border text-xs font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                {t.loadUrSample}
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="tv-control min-h-[44px] px-3 border text-xs font-medium inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                <Upload className="w-3.5 h-3.5" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} aria-hidden="true" />
                <span>{t.loadLocalFile}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.csv,.json,.log,text/plain"
                onChange={handleFileChange}
                className="hidden"
              />
              {text.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setText('');
                    setLoadedFileName(null);
                    setFileError(null);
                  }}
                  className="tv-control min-h-[44px] px-3 border text-xs font-medium inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--tv-ground)',
                    borderColor: 'var(--tv-hairline)',
                    color: 'var(--tv-ink-muted)',
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  <span>{t.clearText}</span>
                </button>
              )}
            </div>
          </div>

          {loadedFileName && (
            <div
              className="tv-control px-3 py-2 text-xs flex items-center gap-2 border"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} aria-hidden="true" />
              <span className="truncate">{loadedFileName}</span>
            </div>
          )}

          {fileError && (
            <div
              role="alert"
              className="tv-control px-3 py-2 text-xs border font-medium"
              style={{
                backgroundColor: 'var(--tv-alarm-surface)',
                borderColor: 'var(--tv-alarm)',
                color: 'var(--tv-ink)',
              }}
            >
              {fileError}
            </div>
          )}

          <textarea
            id="word-counter-input"
            rows={12}
            dir="auto"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={t.inputPlaceholder}
            className="tv-control w-full p-4 border text-base leading-relaxed bg-transparent resize-y min-h-[260px]"
            style={{
              backgroundColor: 'var(--tv-ground)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          />

          {/* Calibration Controls */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <label className="inline-flex items-center gap-2.5 min-h-[44px] cursor-pointer">
              <input
                type="checkbox"
                checked={keepHyphenatedSingle}
                onChange={(e) => setKeepHyphenatedSingle(e.target.checked)}
                className="w-4 h-4"
                style={{ accentColor: 'var(--tv-sage)' }}
              />
              <span style={{ color: 'var(--tv-ink)' }}>{t.hyphenLabel}</span>
            </label>

            <div className="flex items-center gap-2">
              <label htmlFor="wpm-select" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.readingSpeedLabel}:
              </label>
              <select
                id="wpm-select"
                value={wpm}
                onChange={(e) => setWpm(Number(e.target.value))}
                className="tv-control min-h-[44px] px-3 border text-xs"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                <option value={180}>{t.wpmSlow}</option>
                <option value={220}>{t.wpmStandard}</option>
                <option value={260}>{t.wpmFast}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Readout Column */}
        <div className="lg:col-span-5 min-w-0 space-y-5">
          <div className="tv-stage p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="tv-recess p-4 space-y-1">
                <div className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                  {t.statWords}
                </div>
                <div
                  className="tv-mono text-3xl sm:text-4xl font-medium"
                  style={{ color: 'var(--tv-ink)' }}
                  aria-live="polite"
                >
                  {fmt.format(metrics.words)}
                </div>
              </div>
              <div className="tv-recess p-4 space-y-1">
                <div className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                  {t.statCharsWith}
                </div>
                <div
                  className="tv-mono text-3xl sm:text-4xl font-medium"
                  style={{ color: 'var(--tv-ink)' }}
                  aria-live="polite"
                >
                  {fmt.format(metrics.charactersWithSpaces)}
                </div>
              </div>
            </div>

            <dl className="divide-y text-sm" style={{ borderColor: 'var(--tv-hairline)' }}>
              {[
                { label: t.statCharsNo, val: fmt.format(metrics.charactersWithoutSpaces) },
                { label: t.statSentences, val: fmt.format(metrics.sentences) },
                { label: t.statParagraphs, val: fmt.format(metrics.paragraphs) },
                { label: t.statLines, val: fmt.format(metrics.lines) },
                { label: t.statReadTime, val: formatDuration(metrics.readingSeconds, lang) },
                { label: t.statSpeakTime, val: formatDuration(metrics.speakingSeconds, lang) },
                { label: t.statBytes, val: formatBytes(metrics.utf8Bytes, lang) },
              ].map((row) => (
                <div key={row.label} className="py-2.5 flex items-center justify-between gap-4">
                  <dt style={{ color: 'var(--tv-ink-muted)' }}>{row.label}</dt>
                  <dd className="tv-mono font-medium" style={{ color: 'var(--tv-ink)' }}>
                    {row.val}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleCopySummary}
                className="tv-control min-h-[44px] px-4 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--tv-sage)',
                  color: 'var(--tv-sage-contrast)',
                }}
              >
                {copied ? (
                  <Check className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                )}
                <span>{copied ? t.copiedSummary : t.copySummary}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadReport}
                className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center justify-center gap-2"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                <Download className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} aria-hidden="true" />
                <span>{t.downloadReport}</span>
              </button>
            </div>
          </div>

          <div className="tv-card p-5 space-y-3">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-heading-ink)' }}>
              {t.topWordsTitle}
            </h2>
            {metrics.topWords.length > 0 ? (
              <div className="divide-y text-sm" style={{ borderColor: 'var(--tv-hairline)' }}>
                {metrics.topWords.map((entry) => (
                  <div key={entry.word} className="py-2 flex items-center justify-between gap-3">
                    <span dir="auto" style={{ color: 'var(--tv-ink)' }}>
                      {entry.word}
                    </span>
                    <span className="tv-mono text-xs font-medium" style={{ color: 'var(--tv-gold-ink)' }}>
                      {fmt.format(entry.count)}×
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.topWordsEmpty}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Honest Limits + Privacy Statement + FAQ + Error Report */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="tv-card p-5 space-y-2">
              <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-heading-ink)' }}>
                {t.limitsTitle}
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.limitsBody}
              </p>
            </div>
            <div className="tv-card p-5 space-y-2">
              <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-heading-ink)' }}>
                {t.privacyBoxTitle}
              </h2>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.privacyBoxBody}
              </p>
            </div>
          </div>

          <div className="tv-card overflow-hidden">
            <div
              className="px-5 py-3.5 border-b text-sm font-semibold"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              {t.faqTitle}
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--tv-hairline)' }}>
              {t.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full text-start px-5 py-3.5 min-h-[48px] flex items-center justify-between gap-4 text-sm font-medium"
                      style={{ color: 'var(--tv-ink)' }}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        style={{ color: 'var(--tv-gold-ink)' }}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div id="report" className="lg:col-span-5 scroll-mt-24">
          <div className="tv-card p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-alarm)' }} strokeWidth={1.75} aria-hidden="true" />
              <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-heading-ink)' }}>
                {t.reportErrorTitle}
              </h2>
            </div>
            <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
              {t.reportErrorPrompt}
            </p>
            <form onSubmit={handleReportSubmit} className="space-y-3">
              <textarea
                rows={3}
                dir="auto"
                value={reportText}
                onChange={(e) => {
                  setReportText(e.target.value);
                  if (reportError) setReportError(null);
                }}
                placeholder={t.reportErrorPlaceholder}
                aria-label={t.reportErrorPrompt}
                className="tv-control w-full p-3 border text-sm bg-transparent"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: reportError ? 'var(--tv-alarm)' : 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
              {reportError && (
                <p role="alert" className="text-xs font-medium" style={{ color: 'var(--tv-ink)' }}>
                  {reportError}
                </p>
              )}
              {reportRef && (
                <p role="status" className="text-xs font-medium" style={{ color: 'var(--tv-sage-ink)' }}>
                  {t.reportErrorThanks}{' '}
                  <span className="tv-mono font-semibold" dir="ltr">
                    {reportRef}
                  </span>
                </p>
              )}
              <button
                type="submit"
                className="tv-control min-h-[44px] px-4 border text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--tv-alarm-surface)',
                  borderColor: 'var(--tv-alarm)',
                  color: 'var(--tv-ink)',
                }}
              >
                {t.reportErrorSubmit}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
