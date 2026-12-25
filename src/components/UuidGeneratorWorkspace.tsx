import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Copy,
  Download,
  Fingerprint,
  RefreshCw,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface UuidGeneratorWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const UuidGeneratorWorkspace: React.FC<UuidGeneratorWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [count, setCount] = useState<number>(5);
  const [uuids, setUuids] = useState<string[]>(() => generateUv4Batch(5));
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "UUID v4 Generator", "UUID v4 جنریٹر"));
  const toolSummary = loc(tool.summary, lang) || 'Generate random UUID v4 identifiers locally in your browser with zero server calls.';

  function generateUv4(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    // DEC-140 (F-47): crypto-grade fallback, never Math.random.
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }

  function generateUv4Batch(n: number): string[] {
    const list: string[] = [];
    for (let i = 0; i < n; i++) {
      list.push(generateUv4());
    }
    return list;
  }

  const handleRegenerate = () => {
    setUuids(generateUv4Batch(count));
  };

  const handleCopySingle = async (val: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedIndex(idx);
      window.setTimeout(() => setCopiedIndex(null), 1500);
    } catch {
      // Ignore
    }
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(uuids.join('\n'));
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // Ignore
    }
  };

  const handleDownload = () => {
    const blob = new Blob([uuids.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `uuids-v4-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>Editorial review</p>
          <h1 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-ink)' }}>{toolTitle}</h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>This instrument is temporarily paused under review.</p>
          <button type="button" onClick={onBackHome} className="tv-control px-5 py-2.5 text-sm font-semibold" style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}>{t.backToBench}</button>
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
            className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center gap-2"
            style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
          >
            <ArrowLeft className={`w-4 h-4 ${isRtlLang(lang) ? 'rotate-180' : ''}`} style={{ color: 'var(--tv-gold-ink)' }} />
            <span>{t.backToBench}</span>
          </button>
          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={isSaved}
            className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center gap-2"
            style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} /> : <Bookmark className="w-4 h-4" />}
            <span>{isSaved ? t.savedLabel : t.saveLabel}</span>
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="tv-smallcaps font-semibold" style={{ color: 'var(--tv-gold-ink)' }}>{t.statusLive}</span>
              <span aria-hidden="true">·</span>
              <span style={{ color: 'var(--tv-sage-ink)' }}>{t.freeForever}</span>
            </div>
            <h1 className="tv-display text-3xl sm:text-4xl text-balance" style={{ color: 'var(--tv-ink)' }}>{toolTitle}</h1>
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>{toolSummary}</p>
          </div>
          <TrustGauge lang={lang} compact />
        </div>
      </section>

      <section className="max-w-3xl mx-auto space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <label className="text-xs font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Batch Count:", "تعداد (Count):")}</label>
              <select
                value={count}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  setCount(n);
                  setUuids(generateUv4Batch(n));
                }}
                className="tv-control px-3 py-2 border text-xs font-semibold rounded-lg"
                style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
              >
                {[1, 5, 10, 25, 50].map((num) => (
                  <option key={num} value={num}>{num} {tr(lang, "UUIDs", "UUIDs")}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleRegenerate}
                className="tv-control min-h-[40px] px-4 text-xs font-semibold inline-flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>{tr(lang, "Generate New", "نیا جنریٹ کریں")}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyAll}
                className="tv-control min-h-[40px] px-4 border text-xs font-medium inline-flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedAll ? t.copiedSummary : (tr(lang, "Copy All", "تمام کاپی کریں"))}</span>
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="tv-control min-h-[40px] px-4 border text-xs font-medium inline-flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t.downloadReport}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {uuids.map((id, idx) => (
              <div key={idx} className="tv-recess p-3.5 rounded-xl flex items-center justify-between gap-4 font-mono text-xs sm:text-sm">
                <span className="truncate" style={{ color: 'var(--tv-ink)' }} dir="ltr">{id}</span>
                <button
                  type="button"
                  onClick={() => handleCopySingle(id, idx)}
                  className="tv-control px-3 py-1.5 border text-xs font-medium shrink-0"
                  style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-gold-ink)' }}
                >
                  {copiedIndex === idx ? t.copiedSummary : t.copySummary}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
