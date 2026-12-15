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

interface TextCleanerWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const TextCleanerWorkspace: React.FC<TextCleanerWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [text, setText] = useState('');
  const [trimLines, setTrimLines] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [removeBlankLines, setRemoveBlankLines] = useState(false);
  const [stripPunctuation, setStripPunctuation] = useState(false);
  const [copied, setCopied] = useState(false);

  const toolTitle = loc(tool.title, lang) || (lang === 'ur' ? 'متن صاف کرنے والا اور اضافی فاصلے ہٹانے والا' : 'Text Cleaner & Whitespace Remover');
  const toolSummary = loc(tool.summary, lang);

  const cleanedText = useMemo(() => {
    let s = text;
    if (!s) return '';

    if (trimLines) {
      s = s
        .split('\n')
        .map((line) => line.trim())
        .join('\n');
    }

    if (collapseSpaces) {
      s = s.replace(/[ \t]+/g, ' ');
    }

    if (removeBlankLines) {
      s = s
        .split('\n')
        .filter((line) => line.trim().length > 0)
        .join('\n');
    }

    if (stripPunctuation) {
      s = s.replace(/[~`@#$%^&*()_+={}\[\]|\\:;"'<>,.?\/]/g, '');
    }

    return s;
  }, [text, trimLines, collapseSpaces, removeBlankLines, stripPunctuation]);

  const stats = useMemo(() => {
    const origChars = text.length;
    const cleanChars = cleanedText.length;
    const savedChars = Math.max(0, origChars - cleanChars);
    return { origChars, cleanChars, savedChars };
  }, [text, cleanedText]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(cleanedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([cleanedText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'toolkorahub-cleaned-text.txt';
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
            <label htmlFor="cleaner-input" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'گندا یا ناخالص متن' : 'Raw text input'}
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
            id="cleaner-input"
            rows={10}
            dir="auto"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={lang === 'ur' ? 'یہاں بے قاعدہ فاصلوں والا متن پیسٹ کریں...' : 'Paste raw text with extra spaces, duplicate breaks, or messy formatting here...'}
            className="tv-control w-full p-4 border text-base leading-relaxed bg-transparent resize-y min-h-[220px]"
            style={{
              backgroundColor: 'var(--tv-ground)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          />

          <div className="space-y-2.5 pt-2">
            {[
              { label: lang === 'ur' ? 'لائن کے شروع اور آخر کے فاصلے صاف کریں' : 'Trim leading & trailing whitespace per line', val: trimLines, set: setTrimLines },
              { label: lang === 'ur' ? 'متعدد فاصلوں کو ایک فاصلے میں تبدیل کریں' : 'Collapse multiple consecutive spaces', val: collapseSpaces, set: setCollapseSpaces },
              { label: lang === 'ur' ? 'خالی سطریں ہٹا دیں' : 'Remove blank / empty lines', val: removeBlankLines, set: setRemoveBlankLines },
              { label: lang === 'ur' ? 'علاماتِ ترقیم (Punctuation) ہٹا دیں' : 'Strip unwanted symbols & punctuation', val: stripPunctuation, set: setStripPunctuation },
            ].map((opt, idx) => (
              <label key={idx} className="flex items-center gap-2.5 text-xs min-h-[36px] cursor-pointer">
                <input
                  type="checkbox"
                  checked={opt.val}
                  onChange={(e) => opt.set(e.target.checked)}
                  className="w-4 h-4 rounded"
                  style={{ accentColor: 'var(--tv-sage)' }}
                />
                <span style={{ color: 'var(--tv-ink)' }}>{opt.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="tv-stage p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'صاف شدہ نتیجہ' : 'Cleaned Output'}
              </h2>
              <span className="tv-mono text-xs font-medium" style={{ color: 'var(--tv-sage-ink)' }}>
                {lang === 'ur' ? `${stats.savedChars} حروف کم کیے گئے` : `Removed ${stats.savedChars} redundant chars`}
              </span>
            </div>

            <textarea
              rows={10}
              dir="auto"
              readOnly
              value={cleanedText}
              placeholder={lang === 'ur' ? 'نتیجہ یہاں ظاہر ہوگا...' : 'Cleaned result appears here instantly...'}
              className="tv-control w-full p-4 border text-base leading-relaxed bg-transparent resize-y min-h-[220px]"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            />

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleCopy}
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
                onClick={handleDownload}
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
