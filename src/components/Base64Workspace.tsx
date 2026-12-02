import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Copy,
  Download,
  Repeat,
  Trash2,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface Base64WorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const Base64Workspace: React.FC<Base64WorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [input, setInput] = useState('');
  const [copied, setCopied] = useState(false);

  const toolTitle = loc(tool.title, lang) || (lang === 'ur' ? 'بیس 64 انکوڈر اور ڈिकोڈر' : 'Base64 Encoder & Decoder');
  const toolSummary = loc(tool.summary, lang) || 'Encode text to Base64 or decode Base64 strings locally in your browser with zero server uploads.';

  const output = useMemo(() => {
    if (!input) return { text: '', error: null };
    try {
      if (mode === 'encode') {
        // Safe UTF-8 Base64 encode
        const encoded = btoa(
          encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, (_, p1) =>
            String.fromCharCode(parseInt(p1, 16)),
          ),
        );
        return { text: encoded, error: null };
      } else {
        // Safe UTF-8 Base64 decode
        const decoded = decodeURIComponent(
          Array.prototype.map
            .call(atob(input), (c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
            .join(''),
        );
        return { text: decoded, error: null };
      }
    } catch (err: any) {
      return { text: '', error: err.message || 'Invalid Base64 string for decoding' };
    }
  }, [input, mode]);

  const handleCopy = async () => {
    if (!output.text) return;
    try {
      await navigator.clipboard.writeText(output.text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    if (!output.text) return;
    const blob = new Blob([output.text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `base64-${mode}-result.txt`;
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
            <div className="flex items-center gap-2">
              <label htmlFor="b64-input" className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {mode === 'encode' ? (lang === 'ur' ? 'انکوڈ کرنے کے لیے متن' : 'Text to Encode') : (lang === 'ur' ? 'ڈیکوڈ کرنے کے لیے بیس 64' : 'Base64 to Decode')}
              </label>
            </div>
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
            id="b64-input"
            rows={10}
            dir="ltr"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'encode' ? 'Type or paste plain text here...' : 'Paste Base64 encoded string here...'}
            className="tv-control w-full p-4 border text-sm font-mono leading-relaxed bg-transparent resize-y min-h-[220px]"
            style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline-strong)', color: 'var(--tv-ink)' }}
          />

          <div className="flex items-center gap-2 pt-2">
            {[
              { id: 'encode', label: lang === 'ur' ? 'انکوڈ (Encode)' : 'Encode to Base64' },
              { id: 'decode', label: lang === 'ur' ? 'ڈیکوڈ (Decode)' : 'Decode from Base64' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => { setMode(m.id as any); setInput(''); }}
                className={`tv-control px-4 py-2 text-xs font-semibold border rounded-lg ${mode === m.id ? 'border-[var(--tv-gold)]' : ''}`}
                style={{ backgroundColor: mode === m.id ? 'var(--tv-surface-lift)' : 'var(--tv-ground)', borderColor: mode === m.id ? 'var(--tv-gold)' : 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{lang === 'ur' ? 'نتیجہ' : 'Result'}</h2>
            {output.text && (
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

          {output.error ? (
            <div
              className="tv-recess p-4 rounded-xl border font-mono text-xs min-h-[220px] flex flex-col justify-center"
              style={{
                borderColor: 'var(--tv-alarm)',
                backgroundColor: 'var(--tv-alarm-surface)',
                color: 'var(--tv-alarm)',
              }}
            >
              <p className="font-bold mb-1">Decoding Error:</p>
              <p>{output.error}</p>
            </div>
          ) : (
            <textarea
              rows={10}
              dir="ltr"
              readOnly
              value={output.text}
              placeholder={lang === 'ur' ? 'نتیجہ یہاں ظاہر ہوگا...' : 'Result appears here...'}
              className="tv-control w-full p-4 border text-sm font-mono leading-relaxed bg-transparent resize-y min-h-[220px]"
              style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
            />
          )}
        </div>
      </section>
    </div>
  );
};
