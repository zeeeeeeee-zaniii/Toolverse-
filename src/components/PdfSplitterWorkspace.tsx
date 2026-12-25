import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  FileText,
  RefreshCw,
  Scissors,
  Trash2,
  Upload,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { dropFileProps } from '../lib/dropFiles';
import { TrustGauge } from './TrustGauge';

interface PdfSplitterWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const PdfSplitterWorkspace: React.FC<PdfSplitterWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<number>(0);
  const [splitMode, setSplitMode] = useState<'all' | 'range'>('all');
  const [rangeStr, setRangeStr] = useState<string>('1-2');
  const [splitting, setSplitting] = useState<boolean>(false);
  const [splitUrl, setSplitUrl] = useState<string | null>(null);
  const [fileBytes, setFileBytes] = useState<Uint8Array | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [error, setError] = useState<string>('');
  const [isZip, setIsZip] = useState<boolean>(false);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "Browser PDF Splitter", "براؤزر پی ڈی ایف اسپلٹر"));
  const toolSummary = loc(tool.summary, lang) || 'Split PDF pages locally in your browser with zero server uploads.';

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setSplitUrl(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const doc = await (await import('../lib/pdfTools')).loadPdf(bytes);
      setFileBytes(bytes);
      setPageCount(doc.getPageCount());
      setFileName(file.name);
      setFileSize(file.size);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open this PDF.');
    }
  };

  const handleSplit = async () => {
    if (!fileBytes) return;
    setSplitting(true);
    setError('');
    try {
      if (splitMode === 'all') {
        const parts: Array<{ name: string; bytes: Uint8Array }> = [];
        for (let i = 0; i < pageCount; i++) {
          const part = await (await import('../lib/pdfTools')).extractPages(fileBytes, [i]);
          parts.push({ name: `page-${i + 1}.pdf`, bytes: part.bytes });
        }
        const zip = (await import('../lib/pdfTools')).zipStore(parts);
        setIsZip(true);
        setSplitUrl(URL.createObjectURL(new Blob([zip as BlobPart], { type: 'application/zip' })));
      } else {
        const indexes = (await import('../lib/pdfTools')).parsePageRange(rangeStr, pageCount);
        const result = await (await import('../lib/pdfTools')).extractPages(fileBytes, indexes);
        setIsZip(false);
        setSplitUrl(URL.createObjectURL(new Blob([result.bytes as BlobPart], { type: 'application/pdf' })));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not split this PDF.');
    } finally {
      setSplitting(false);
    }
  };

  const handleDownload = () => {
    if (!splitUrl) return;
    const link = document.createElement('a');
    link.href = splitUrl;
    link.download = `split-pages-${fileName.replace(/\.[^/.]+$/, '')}.${isZip ? 'zip' : 'pdf'}`;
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
        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Source PDF", "پی ڈی ایف فائل")}</h2>
            {fileName && (
              <button type="button" onClick={() => { setFileName(''); setSplitUrl(null); }} className="tv-control px-3 py-1.5 border text-xs" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
                <Trash2 className="w-3.5 h-3.5 inline mr-1" /> {t.clearText}
              </button>
            )}
          </div>

          {!fileName ? (
            <label {...dropFileProps(handleFileSelect)} className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[220px]" style={{ borderColor: 'var(--tv-hairline-strong)', backgroundColor: 'var(--tv-ground)' }}>
              <input type="file" accept=".pdf" onChange={handleFileSelect} className="sr-only" />
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}>
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Drop PDF here to split", "پی ڈی ایف یہاں ڈراپ کریں")}</p>
              <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "PDF · processed in your browser, not uploaded · keep the original file", "PDF · براؤزر میں پراسیس ہوتی ہے، اپلوڈ نہیں ہوتی · اصل فائل رکھیں")}</p>
            </label>
          ) : (
            <div className="space-y-4">
              <div className="tv-recess p-3 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
                  <span className="truncate font-medium" style={{ color: 'var(--tv-ink)' }}>{fileName}</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <label className="block text-xs font-medium" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Split Mode", "اسپلٹ طریقہ")}</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: tr(lang, "All pages separately", "تمام صفحات الگ کریں"), val: 'all' },
                    { label: tr(lang, "Page range", "صفحات کی حد (Range)"), val: 'range' },
                  ].map((m) => (
                    <button
                      key={m.val}
                      type="button"
                      onClick={() => setSplitMode(m.val as any)}
                      className={`tv-control py-2.5 text-xs font-semibold border rounded-lg ${
                        splitMode === m.val ? 'border-[var(--tv-gold)]' : ''
                      }`}
                      style={{
                        backgroundColor: splitMode === m.val ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                        borderColor: splitMode === m.val ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {splitMode === 'range' && (
                  <div>
                    <label className="block text-xs font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Page Range (e.g. 1-3)", "رینج (مثلاً 1-3)")}</label>
                    <input
                      type="text"
                      value={rangeStr}
                      onChange={(e) => setRangeStr(e.target.value)}
                      className="tv-control w-full p-2.5 border text-sm rounded-lg"
                      style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                    />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Split Result", "اسپلٹ نتیجہ")}</h2>

          <div className="tv-recess p-5 rounded-xl flex flex-col items-center justify-center min-h-[240px] text-center space-y-4" style={{ backgroundColor: 'var(--tv-surface-lift)' }}>
            {splitting ? (
              <div className="space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto" style={{ color: 'var(--tv-gold-ink)' }} />
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "Splitting PDF locally...", "پی ڈی ایف اسپلٹ ہو رہی ہے...")}</p>
              </div>
            ) : splitUrl ? (
              <div className="space-y-3">
                <Scissors className="w-10 h-10 mx-auto" style={{ color: 'var(--tv-sage-ink)' }} />
                <p className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "PDF split successfully!", "صفحات کامیابی سے الگ ہو گئے!")}</p>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2"
                  style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
                >
                  <Download className="w-4 h-4" />
                  <span>{isZip ? 'Download ZIP of pages' : tr(lang, "Download Split PDF", "اسپلٹ پی ڈی ایف ڈاؤن لوڈ کریں")}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {error ? <p className="text-xs" style={{ color: 'var(--tv-alarm)' }}>{error}</p> : null}
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{!fileName ? (tr(lang, "Select a PDF to begin splitting", "شروع کرنے کے لیے پی ڈی ایف منتخب کریں")) : `Ready — ${pageCount} pages`}</p>
                {fileName && (
                  <button
                    type="button"
                    onClick={handleSplit}
                    className="tv-control min-h-[44px] px-6 text-xs font-semibold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}
                  >
                    <span>{tr(lang, "Split PDF", "پی ڈی ایف اسپلٹ کریں")}</span>
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
