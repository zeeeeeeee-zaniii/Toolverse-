import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  FileImage,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { dropFileProps } from '../lib/dropFiles';
import { TrustGauge } from './TrustGauge';

interface ImageToPdfWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const ImageToPdfWorkspace: React.FC<ImageToPdfWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [images, setImages] = useState<Array<{ name: string; src: string; size: number }>>([]);
  const [generating, setGenerating] = useState<boolean>(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "Browser Image to PDF Converter", "تصویر سے پی ڈی ایف کنورٹر"));
  const toolSummary = loc(tool.summary, lang) || 'Convert JPG, PNG, or WebP images into a structured PDF document locally with zero uploads.';

  const handleImagesSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (!selected || selected.length === 0) return;

    const newImgs: Array<{ name: string; src: string; size: number }> = [];
    Array.from(selected).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (evt) => {
        const result = evt.target?.result as string;
        if (result) {
          newImgs.push({
            name: file.name,
            src: result,
            size: file.size,
          });
          if (newImgs.length === selected.length) {
            setImages((prev) => [...prev, ...newImgs]);
          }
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== index));
    setPdfUrl(null);
  };

  const handleGeneratePdf = () => {
    if (images.length === 0) return;
    setGenerating(true);
    window.setTimeout(() => {
      try {
        const doc = new jsPDF();
        images.forEach((img, idx) => {
          if (idx > 0) doc.addPage();
          doc.setFontSize(14);
          doc.text(`Image Page ${idx + 1}: ${img.name}`, 20, 20);
          try {
            doc.addImage(img.src, 'JPEG', 20, 30, 170, 140);
          } catch {
            doc.text('(Image rendering fallback)', 20, 100);
          }
        });
        const output = doc.output('blob');
        const url = URL.createObjectURL(output);
        setPdfUrl(url);
      } catch {
        alert('Error generating PDF from images.');
      } finally {
        setGenerating(false);
      }
    }, 500);
  };

  const handleDownload = () => {
    if (!pdfUrl) return;
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = `images-document-${Date.now()}.pdf`;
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
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Select Images", "تصاویر منتخب کریں")}</h2>
            {images.length > 0 && (
              <button type="button" onClick={() => { setImages([]); setPdfUrl(null); }} className="tv-control px-3 py-1.5 border text-xs" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
                <Trash2 className="w-3.5 h-3.5 inline mr-1" /> {t.clearText}
              </button>
            )}
          </div>

          <label {...dropFileProps(handleImagesSelect)} className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[200px]" style={{ borderColor: 'var(--tv-hairline-strong)', backgroundColor: 'var(--tv-ground)' }}>
            <input type="file" multiple accept="image/*" onChange={handleImagesSelect} className="sr-only" />
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}>
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Drop images here to convert to PDF", "تصاویر یہاں ڈراپ کریں")}</p>
            <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "One or more JPG, PNG or WebP images · processed in your browser, not uploaded", "ایک یا زیادہ JPG، PNG یا WebP تصاویر · براؤزر میں پراسیس ہوتی ہیں، اپلوڈ نہیں ہوتیں")}</p>
          </label>

          {images.length > 0 && (
            <div className="space-y-2 max-h-[220px] overflow-y-auto">
              {images.map((img, idx) => (
                <div key={idx} className="tv-recess p-3 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <FileImage className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} />
                    <span className="truncate font-medium" style={{ color: 'var(--tv-ink)' }}>{img.name}</span>
                  </div>
                  <button type="button" onClick={() => handleRemoveImage(idx)} aria-label="Remove image" className="p-1.5 rounded transition-colors hover:text-[var(--tv-alarm)]" style={{ color: 'var(--tv-ink-muted)' }}>
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "PDF Document Result", "پی ڈی ایف نتیجہ")}</h2>

          <div className="tv-recess p-5 rounded-xl flex flex-col items-center justify-center min-h-[240px] text-center space-y-4" style={{ backgroundColor: 'var(--tv-surface-lift)' }}>
            {generating ? (
              <div className="space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto" style={{ color: 'var(--tv-gold-ink)' }} />
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "Generating PDF from images locally...", "پی ڈی ایف تیار ہو رہی ہے...")}</p>
              </div>
            ) : pdfUrl ? (
              <div className="space-y-3">
                <p className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "PDF Document is ready!", "پی ڈی ایف دستاویز تیار ہے!")}</p>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2"
                  style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
                >
                  <Download className="w-4 h-4" />
                  <span>{tr(lang, "Download PDF Document", "پی ڈی ایف ڈاؤن لوڈ کریں")}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{images.length === 0 ? (tr(lang, "Select images to create PDF", "پی ڈی ایف کے لیے تصاویر منتخب کریں")) : `${images.length} images queued`}</p>
                {images.length > 0 && (
                  <button
                    type="button"
                    onClick={handleGeneratePdf}
                    className="tv-control min-h-[44px] px-6 text-xs font-semibold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}
                  >
                    <span>{tr(lang, "Generate PDF", "پی ڈی ایف بنائیں")}</span>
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
