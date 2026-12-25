import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Copy,
  Download,
  FileCode,
  Trash2,
  XCircle,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface JsonFormatterWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const JsonFormatterWorkspace: React.FC<JsonFormatterWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [input, setInput] = useState('');
  const [indent, setIndent] = useState<number>(2);
  const [copied, setCopied] = useState(false);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "JSON Formatter & Validator", "جے سون فارمیٹر اور جانچ کار"));
  const toolSummary = loc(tool.summary, lang) || 'Inspect, format, and validate structured JSON text locally in your browser with zero server uploads.';

  const result = useMemo(() => {
    if (!input.trim()) {
      return { formatted: '', error: null, isValid: true };
    }
    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indent);
      return { formatted, error: null, isValid: true };
    } catch (err: any) {
      const message = err.message || 'Invalid JSON syntax';
      const posMatch = /position (\d+)/i.exec(message);
      let detail = message;
      if (posMatch) {
        const pos = Math.min(Number(posMatch[1]), input.length);
        const before = input.slice(0, pos);
        const line = before.split('\n').length;
        const column = pos - before.lastIndexOf('\n');
        detail = `${message} — line ${line}, column ${column}`;
      }
      return { formatted: '', error: detail, isValid: false };
    }
  }, [input, indent]);

  const handleMinify = () => {
    if (!result.isValid || !input.trim()) return;
    try {
      const parsed = JSON.parse(input);
      setInput(JSON.stringify(parsed));
    } catch {
      // Ignore
    }
  };

  const handleCopy = async () => {
    if (!result.formatted) return;
    try {
      await navigator.clipboard.writeText(result.formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!result.formatted) return;
    const blob = new Blob([result.formatted], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'formatted-data.json';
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

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="json-input" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {tr(lang, "Raw JSON Input", "جے سون ان پٹ")}
            </label>
            {input.length > 0 && (
              <button
                type="button"
                onClick={() => setInput('')}
                className="tv-control px-3 py-1.5 border text-xs inline-flex items-center gap-1"
                style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t.clearText}</span>
              </button>
            )}
          </div>

          <textarea
            id="json-input"
            rows={12}
            dir="ltr"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={tr(lang, "Paste raw or minified JSON here...", "یہاں جے سون پیسٹ کریں...")}
            className="tv-control w-full p-4 border text-sm font-mono leading-relaxed bg-transparent resize-y min-h-[240px]"
            style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline-strong)', color: 'var(--tv-ink)' }}
          />

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "Indent:", "انڈینٹ:")}</span>
              {[2, 4].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setIndent(sp)}
                  className={`tv-control px-3 py-1 text-xs font-semibold border rounded ${indent === sp ? 'border-[var(--tv-gold)]' : ''}`}
                  style={{ backgroundColor: indent === sp ? 'var(--tv-surface-lift)' : 'var(--tv-ground)', borderColor: indent === sp ? 'var(--tv-gold)' : 'var(--tv-hairline)' }}
                >
                  {sp} {tr(lang, "spaces", "اسپیس")}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleMinify}
              disabled={!result.isValid || !input.trim()}
              className="tv-control px-3 py-1.5 border text-xs font-medium disabled:opacity-50"
              style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
            >
              {tr(lang, "Minify", "منیفائی کریں")}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Formatted Output", "فارمیٹڈ آؤٹ پٹ")}</h2>
              {input.trim() && (
                result.isValid ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--tv-sage-ink)' }}>
                    <CheckCircle2 className="w-3.5 h-3.5" /> {tr(lang, "Valid", "درست")}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: 'var(--tv-alarm)' }}>
                    <XCircle className="w-3.5 h-3.5" /> {tr(lang, "Syntax Error", "غلطی")}
                  </span>
                )
              )}
            </div>

            {result.isValid && result.formatted && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="tv-control px-3 py-1.5 border text-xs font-semibold inline-flex items-center gap-1"
                  style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copied ? t.copiedSummary : t.copySummary}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="tv-control px-3 py-1.5 border text-xs font-medium inline-flex items-center gap-1"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t.downloadReport}</span>
                </button>
              </div>
            )}
          </div>

          {result.error ? (
            <div
              className="tv-recess p-4 rounded-xl border font-mono text-xs min-h-[240px] flex flex-col justify-center"
              style={{
                borderColor: 'var(--tv-alarm)',
                backgroundColor: 'var(--tv-alarm-surface)',
                color: 'var(--tv-alarm)',
              }}
            >
              <p className="font-bold mb-1">JSON Syntax Error:</p>
              <p>{result.error}</p>
            </div>
          ) : (
            <textarea
              rows={12}
              dir="ltr"
              readOnly
              value={result.formatted}
              placeholder={tr(lang, "Formatted JSON result appears here...", "فارمیٹ شدہ جے سون یہاں ظاہر ہوگی...")}
              className="tv-control w-full p-4 border text-sm font-mono leading-relaxed bg-transparent resize-y min-h-[240px]"
              style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
            />
          )}
        </div>
      </section>
    </div>
  );
};
