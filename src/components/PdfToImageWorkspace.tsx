import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  FileImage,
  FileText,
  RefreshCw,
  Trash2,
  Upload,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { dropFileProps } from '../lib/dropFiles';
import { TrustGauge } from './TrustGauge';

interface PdfToImageWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const PdfToImageWorkspace: React.FC<PdfToImageWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [fileName, setFileName] = useState<string>('');
  const [converting, setConverting] = useState<boolean>(false);
  const [imageResultUrl, setImageResultUrl] = useState<string | null>(null);
  const [fileBytes, setFileBytes] = useState<Uint8Array | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [error, setError] = useState<string>('');
  const [isZip, setIsZip] = useState<boolean>(false);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "Browser PDF to Image Converter", "پی ڈی ایف سے تصویر کنورٹر"));
  const toolSummary = loc(tool.summary, lang) || 'Convert PDF pages into high-resolution PNG or JPG images locally in your browser.';

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setImageResultUrl(null);
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const doc = await (await import('../lib/pdfTools')).loadPdf(bytes);
      setFileBytes(bytes);
      setPageCount(doc.getPageCount());
      setFileName(file.name);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not open this PDF.');
    }
  };

  const handleConvert = async () => {
    if (!fileBytes) return;
    setConverting(true);
    setError('');
    try {
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      if (!pdfjs.GlobalWorkerOptions.workerSrc) {
        const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
      }
      const pdf = await pdfjs.getDocument({ data: fileBytes.slice() }).promise;
      const images: Array<{ name: string; bytes: Uint8Array }> = [];
      let firstUrl = '';
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale: 2 });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas is not available in this browser.');
        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
        if (!blob) throw new Error('Could not create the PNG image.');
        const bytes = new Uint8Array(await blob.arrayBuffer());
        images.push({ name: `page-${pageNumber}.png`, bytes });
        if (pageNumber === 1) firstUrl = URL.createObjectURL(blob);
      }
      if (images.length > 1) {
        const zip = (await import('../lib/pdfTools')).zipStore(images);
        setIsZip(true);
        setImageResultUrl(URL.createObjectURL(new Blob([zip as BlobPart], { type: 'application/zip' })));
        void firstUrl;
      } else {
        setIsZip(false);
        setImageResultUrl(firstUrl);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not render this PDF.');
    } finally {
      setConverting(false);
    }
  };

  const handleDownload = () => {
    if (!imageResultUrl) return;
    const link = document.createElement('a');
    link.href = imageResultUrl;
    link.download = isZip ? `pages-${fileName.replace(/\.[^/.]+$/, '')}.zip` : `page-${fileName.replace(/\.[^/.]+$/, '')}.png`;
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
              <button type="button" onClick={() => { setFileName(''); setImageResultUrl(null); }} className="tv-control px-3 py-1.5 border text-xs" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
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
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Drop PDF here to convert to image", "پی ڈی ایف یہاں ڈراپ کریں")}</p>
              <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "PDF · processed in your browser, not uploaded", "PDF · براؤزر میں پراسیس ہوتی ہے، اپلوڈ نہیں ہوتی")}</p>
            </label>
          ) : (
            <div className="tv-recess p-3 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 truncate">
                <FileText className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
                <span className="truncate font-medium" style={{ color: 'var(--tv-ink)' }}>{fileName}</span>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Converted Image", "تصویر کا نتیجہ")}</h2>

          <div className="tv-recess p-4 rounded-xl flex flex-col items-center justify-center min-h-[240px] text-center space-y-4" style={{ backgroundColor: 'var(--tv-surface-lift)' }}>
            {converting ? (
              <div className="space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto" style={{ color: 'var(--tv-gold-ink)' }} />
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "Rendering PDF page to image...", "تصویر میں تبدیل ہو رہا ہے...")}</p>
              </div>
            ) : imageResultUrl ? (
              <div className="space-y-3 w-full">
                {!isZip ? (
                  <div className="max-h-[180px] overflow-hidden rounded border inline-block" style={{ borderColor: 'var(--tv-hairline)' }}>
                    <img src={imageResultUrl} alt="PDF page preview" className="max-h-[160px] object-contain mx-auto" />
                  </div>
                ) : (
                  <p className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{pageCount} pages rendered as PNG images</p>
                )}
                <button
                  type="button"
                  onClick={handleDownload}
                  className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2 mx-auto"
                  style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
                >
                  <Download className="w-4 h-4" />
                  <span>{isZip ? 'Download ZIP of PNG pages' : tr(lang, "Download Image (PNG)", "تصویر ڈاؤن لوڈ کریں (PNG)")}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                {error ? <p className="text-xs" style={{ color: 'var(--tv-alarm)' }}>{error}</p> : null}
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{!fileName ? (tr(lang, "Select a PDF to convert", "کنورٹ کرنے کے لیے پی ڈی ایف منتخب کریں")) : `Ready — ${pageCount} page(s) will render as PNG`}</p>
                {fileName && (
                  <button
                    type="button"
                    onClick={handleConvert}
                    className="tv-control min-h-[44px] px-6 text-xs font-semibold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}
                  >
                    <span>{tr(lang, "Convert PDF to Image", "تصویر میں تبدیل کریں")}</span>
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
