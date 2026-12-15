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

interface TextDiffCheckerWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const TextDiffCheckerWorkspace: React.FC<TextDiffCheckerWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [textA, setTextA] = useState('');
  const [textB, setTextB] = useState('');
  const [copied, setCopied] = useState(false);

  const toolTitle = loc(tool.title, lang) || (lang === 'ur' ? 'متن کا موازنہ اور فرق جانچنے والا' : 'Side-by-Side Text Diff & Comparison');
  const toolSummary = loc(tool.summary, lang);

  const diffLines = useMemo(() => {
    const linesA = textA.split('\n');
    const linesB = textB.split('\n');
    const maxLen = Math.max(linesA.length, linesB.length);
    const result: Array<{ type: 'same' | 'added' | 'removed' | 'modified'; lineA: string; lineB: string; num: number }> = [];

    for (let i = 0; i < maxLen; i++) {
      const a = linesA[i] ?? '';
      const b = linesB[i] ?? '';
      let type: 'same' | 'added' | 'removed' | 'modified' = 'same';
      if (a === b) {
        type = 'same';
      } else if (a === '') {
        type = 'added';
      } else if (b === '') {
        type = 'removed';
      } else {
        type = 'modified';
      }
      result.push({ type, lineA: a, lineB: b, num: i + 1 });
    }
    return result;
  }, [textA, textB]);

  const stats = useMemo(() => {
    let added = 0;
    let removed = 0;
    let modified = 0;
    let same = 0;
    for (const d of diffLines) {
      if (d.type === 'added') added++;
      else if (d.type === 'removed') removed++;
      else if (d.type === 'modified') modified++;
      else same++;
    }
    return { added, removed, modified, same };
  }, [diffLines]);

  const buildDiffReport = () => {
    return [
      `${t.brand} — ${toolTitle}`,
      `Added lines: ${stats.added}`,
      `Removed lines: ${stats.removed}`,
      `Modified lines: ${stats.modified}`,
      `Unchanged lines: ${stats.same}`,
      '----------------------------------------',
      ...diffLines.map((d) => `[${d.type.toUpperCase()}] L${d.num} | A: ${d.lineA} || B: ${d.lineB}`),
    ].join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildDiffReport());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([buildDiffReport()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'toolkorahub-diff-report.txt';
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

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">
        <div className="tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="diff-a" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'اصل متن (متن A)' : 'Original Text (Text A)'}
            </label>
            {textA.length > 0 && (
              <button
                type="button"
                onClick={() => setTextA('')}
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
            id="diff-a"
            rows={8}
            dir="auto"
            value={textA}
            onChange={(e) => setTextA(e.target.value)}
            placeholder={lang === 'ur' ? 'پہلا متن یہاں درج کریں...' : 'Paste original text version here...'}
            className="tv-control w-full p-4 border text-base leading-relaxed bg-transparent resize-y min-h-[180px]"
            style={{
              backgroundColor: 'var(--tv-ground)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          />
        </div>

        <div className="tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="diff-b" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'نظرثانی شدہ متن (متن B)' : 'Modified Text (Text B)'}
            </label>
            {textB.length > 0 && (
              <button
                type="button"
                onClick={() => setTextB('')}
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
            id="diff-b"
            rows={8}
            dir="auto"
            value={textB}
            onChange={(e) => setTextB(e.target.value)}
            placeholder={lang === 'ur' ? 'دوسرا متن یہاں درج کریں...' : 'Paste modified text version here...'}
            className="tv-control w-full p-4 border text-base leading-relaxed bg-transparent resize-y min-h-[180px]"
            style={{
              backgroundColor: 'var(--tv-ground)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          />
        </div>
      </section>

      {/* Comparison Diff Readout */}
      <section className="tv-stage p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="tv-mono px-2.5 py-1 rounded border font-semibold" style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}>
              {stats.added} {lang === 'ur' ? 'اضافہ' : 'added'}
            </span>
            <span className="tv-mono px-2.5 py-1 rounded border font-semibold" style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}>
              {stats.removed} {lang === 'ur' ? 'خارج' : 'removed'}
            </span>
            <span className="tv-mono px-2.5 py-1 rounded border font-semibold" style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}>
              {stats.modified} {lang === 'ur' ? 'تبدیل شدہ' : 'modified'}
            </span>
            <span className="tv-mono px-2.5 py-1 rounded border font-semibold" style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}>
              {stats.same} {lang === 'ur' ? 'یکساں' : 'unchanged'}
            </span>
          </div>

          <div className="flex items-center gap-2">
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

        <div className="space-y-1.5 font-mono text-xs overflow-x-auto">
          {diffLines.map((d) => {
            let bg = 'transparent';
            let fg = 'var(--tv-ink)';
            if (d.type === 'added') {
              bg = 'color-mix(in srgb, #22c55e 12%, var(--tv-surface))';
              fg = '#15803d';
            } else if (d.type === 'removed') {
              bg = 'color-mix(in srgb, #ef4444 12%, var(--tv-surface))';
              fg = '#b91c1c';
            } else if (d.type === 'modified') {
              bg = 'color-mix(in srgb, #eab308 12%, var(--tv-surface))';
              fg = '#a16207';
            }

            return (
              <div
                key={d.num}
                className="p-2 rounded flex items-center justify-between gap-4 border"
                style={{ backgroundColor: bg, borderColor: 'var(--tv-hairline)', color: fg }}
              >
                <span className="shrink-0 w-8 text-right opacity-60">{d.num}</span>
                <div className="grid grid-cols-2 gap-4 flex-1 min-w-0">
                  <div className="truncate" dir="auto">{d.lineA || '(empty)'}</div>
                  <div className="truncate border-s ps-3" style={{ borderColor: 'var(--tv-hairline)' }} dir="auto">
                    {d.lineB || '(empty)'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
