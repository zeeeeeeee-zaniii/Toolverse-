import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Download,
  FileText,
  Trash2,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface CaseConverterWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const CaseConverterWorkspace: React.FC<CaseConverterWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const toolTitle = loc(tool.title, lang) || (lang === 'ur' ? 'حروف کی ترتیب اور سلیگ کنورٹر' : 'Text Case Converter & Slug Formatter');
  const toolSummary = loc(tool.summary, lang);

  const conversions = useMemo(() => {
    const s = text;
    if (!s) {
      return {
        upper: '',
        lower: '',
        titleCase: '',
        sentenceCase: '',
        camelCase: '',
        snakeCase: '',
        kebabCase: '',
        slug: '',
      };
    }

    const upper = s.toUpperCase();
    const lower = s.toLowerCase();

    const titleCase = s
      .toLowerCase()
      .replace(/(^|\s)\S/g, (match) => match.toUpperCase());

    const sentenceCase = s
      .toLowerCase()
      .replace(/(^\s*\w|[.?!]\s*\w)/g, (match) => match.toUpperCase());

    const words = s
      .replace(/[^a-zA-Z0-9\s-_]/g, '')
      .trim()
      .split(/[\s-_]+/)
      .filter(Boolean);

    const camelCase = words
      .map((w, idx) =>
        idx === 0
          ? w.toLowerCase()
          : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(),
      )
      .join('');

    const snakeCase = words.map((w) => w.toLowerCase()).join('_');
    const kebabCase = words.map((w) => w.toLowerCase()).join('-');
    const slug = words.map((w) => w.toLowerCase()).join('-');

    return {
      upper,
      lower,
      titleCase,
      sentenceCase,
      camelCase,
      snakeCase,
      kebabCase,
      slug,
    };
  }, [text]);

  const handleApply = (val: string) => {
    setText(val);
  };

  const handleCopy = async (val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = (val: string, name: string) => {
    const blob = new Blob([val], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `toolkorahub-${name}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
            {lang === 'ur' ? 'ادارتی جائزہ' : 'Editorial review'}
          </p>
          <h1 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-ink)' }}>
            {toolTitle}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
            {lang === 'ur'
              ? 'یہ آلہ اس وقت مرکزی بینچ پر عارضی طور پر بند ہے اور دوبارہ اشاعت سے قبل جانچ کے مرحلے میں ہے۔'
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
                className={`w-4 h-4 ${isRtlLang(lang) ? 'rotate-180' : ''}`}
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 space-y-12">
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
              className={`w-4 h-4 ${isRtlLang(lang) ? 'rotate-180' : ''}`}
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
              <span aria-hidden="true" style={{ color: 'var(--tv-ink-faint)' }}>·</span>
              <span style={{ color: 'var(--tv-sage-ink)' }}>{t.freeForever}</span>
              <span aria-hidden="true" style={{ color: 'var(--tv-ink-faint)' }}>·</span>
              <span style={{ color: 'var(--tv-ink-muted)' }}>{lang === 'ur' ? 'بغیر لاگ ان' : 'No login'}</span>
            </div>
            <h1 className="tv-display text-3xl sm:text-4xl text-balance" style={{ color: 'var(--tv-ink)' }}>
              {toolTitle}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {toolSummary}
            </p>
          </div>

          <TrustGauge lang={lang} compact />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="case-input" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'آپ کا متن' : 'Input text'}
            </label>
            {text.length > 0 && (
              <button
                type="button"
                onClick={() => setText('')}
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

          <textarea
            id="case-input"
            rows={10}
            dir="auto"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={lang === 'ur' ? 'یہاں متن درج کریں یا پیسٹ کریں...' : 'Type or paste text here to convert casing instantly...'}
            className="tv-control w-full p-4 border text-base leading-relaxed bg-transparent resize-y min-h-[220px]"
            style={{
              backgroundColor: 'var(--tv-ground)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {[
              { label: 'UPPERCASE', val: conversions.upper },
              { label: 'lowercase', val: conversions.lower },
              { label: 'Title Case', val: conversions.titleCase },
              { label: 'Sentence case', val: conversions.sentenceCase },
            ].map((btn) => (
              <button
                key={btn.label}
                type="button"
                onClick={() => handleApply(btn.val)}
                className="tv-control min-h-[44px] px-3 border text-xs font-semibold transition-colors hover:border-[var(--tv-gold)]"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="tv-stage p-5 sm:p-6 space-y-4">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'تبدیل شدہ نتائج' : 'Live Formats'}
            </h2>

            <div className="space-y-3">
              {[
                { label: 'camelCase', val: conversions.camelCase, key: 'camel' },
                { label: 'snake_case', val: conversions.snakeCase, key: 'snake' },
                { label: 'kebab-case', val: conversions.kebabCase, key: 'kebab' },
                { label: 'URL Slug', val: conversions.slug, key: 'slug' },
              ].map((item) => (
                <div key={item.key} className="tv-recess p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold" style={{ color: 'var(--tv-gold-ink)' }}>
                    <span>{item.label}</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleApply(item.val)}
                        className="underline"
                      >
                        {lang === 'ur' ? 'استعمال کریں' : 'Apply'}
                      </button>
                      <span>·</span>
                      <button
                        type="button"
                        onClick={() => handleCopy(item.val)}
                        className="underline"
                      >
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <div
                    className="tv-mono text-sm p-2.5 rounded border truncate select-all"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                    dir="ltr"
                  >
                    {item.val || (lang === 'ur' ? '(خالی)' : '(empty)')}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => handleCopy(conversions.titleCase)}
                className="tv-control min-h-[44px] px-4 text-xs font-semibold inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: 'var(--tv-sage)',
                  color: 'var(--tv-sage-contrast)',
                }}
              >
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{copied ? t.copiedSummary : t.copySummary}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownload(conversions.titleCase, 'case-converted')}
                className="tv-control min-h-[44px] px-4 border text-xs font-medium inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                <Download className="w-3.5 h-3.5" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.5} aria-hidden="true" />
                <span>{t.downloadReport}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
