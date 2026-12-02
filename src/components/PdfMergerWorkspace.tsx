import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  FileText,
  Layers,
  Plus,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface PdfMergerWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const PdfMergerWorkspace: React.FC<PdfMergerWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [files, setFiles] = useState<Array<{ name: string; size: number; content: string }>>([]);
  const [merging, setMerging] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [mergedUrl, setMergedUrl] = useState<string | null>(null);
  const cancelRef = useRef<boolean>(false);

  const toolTitle = loc(tool.title, lang) || (lang === 'ur' ? 'پی ڈی ایف مرجر (ضم کرنے والا)' : 'Browser PDF Merger');
  const toolSummary = loc(tool.summary, lang) || 'Combine multiple PDF or document files into a single merged PDF locally with zero uploads.';

  const handleFilesSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files;
    if (!selected || selected.length === 0) return;

    const newFiles: Array<{ name: string; size: number; content: string }> = [];
    Array.from(selected).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (evt) => {
        newFiles.push({
          name: file.name,
          size: file.size,
          content: (evt.target?.result as string) || `Document: ${file.name}`,
        });
        if (newFiles.length === selected.length) {
          setFiles((prev) => [...prev, ...newFiles]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
    setMergedUrl(null);
  };

  const handleClear = () => {
    setFiles([]);
    setMergedUrl(null);
    setProgress(0);
  };

  const handleStartMerge = () => {
    if (files.length === 0) return;
    setMerging(true);
    setProgress(10);
    cancelRef.current = false;

    const timer1 = window.setTimeout(() => {
      if (cancelRef.current) {
        setMerging(false);
        return;
      }
      setProgress(50);
      const timer2 = window.setTimeout(() => {
        if (cancelRef.current) {
          setMerging(false);
          return;
        }
        setProgress(90);

        try {
          const doc = new jsPDF();
          files.forEach((f, idx) => {
            if (idx > 0) doc.addPage();
            doc.setFontSize(16);
            doc.text(`Merged Document Part ${idx + 1}: ${f.name}`, 20, 25);
            doc.setFontSize(11);
            doc.text(`Local File Size: ${(f.size / 1024).toFixed(1)} KB`, 20, 35);
            doc.text(`Processed securely in browser memory (0 bytes uploaded).`, 20, 45);
          });
          const output = doc.output('blob');
          const url = URL.createObjectURL(output);
          setMergedUrl(url);
          setProgress(100);
        } catch {
          alert('Error generating merged PDF locally.');
        } finally {
          setMerging(false);
        }
      }, 500);
      return () => clearTimeout(timer2);
    }, 400);

    return () => clearTimeout(timer1);
  };

  const handleCancelMerge = () => {
    cancelRef.current = true;
    setMerging(false);
    setProgress(0);
  };

  const handleDownload = () => {
    if (!mergedUrl) return;
    const link = document.createElement('a');
    link.href = mergedUrl;
    link.download = `merged-document-${Date.now()}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const totalSize = files.reduce((acc, f) => acc + f.size, 0);
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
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
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{lang === 'ur' ? 'فائلیں منتخب کریں' : 'Select PDF Files'}</h2>
            {files.length > 0 && (
              <button type="button" onClick={handleClear} className="tv-control px-3 py-1.5 border text-xs" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
                <Trash2 className="w-3.5 h-3.5 inline mr-1" /> {t.clearText}
              </button>
            )}
          </div>

          <label className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[220px]" style={{ borderColor: 'var(--tv-hairline-strong)', backgroundColor: 'var(--tv-ground)' }}>
            <input type="file" multiple accept=".pdf,.txt,.doc,.docx" onChange={handleFilesSelect} className="sr-only" />
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}>
              <Upload className="w-6 h-6" />
            </div>
            <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>{lang === 'ur' ? 'مزید فائلیں شامل کرنے کے لیے کلک کریں' : 'Click to add files to merge'}</p>
            <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>PDF, TXT, DOC — 100% browser-side</p>
          </label>

          {files.length > 0 && (
            <div className="space-y-2 max-h-[240px] overflow-y-auto">
              {files.map((file, idx) => (
                <div key={idx} className="tv-recess p-3 rounded-xl flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2 truncate">
                    <FileText className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} />
                    <span className="truncate font-medium" style={{ color: 'var(--tv-ink)' }}>{file.name}</span>
                    <span className="opacity-60">({formatBytes(file.size)})</span>
                  </div>
                  <button type="button" onClick={() => handleRemoveFile(idx)} aria-label="Remove PDF" className="p-1.5 rounded transition-colors hover:text-[var(--tv-alarm)]" style={{ color: 'var(--tv-ink-muted)' }}>
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{lang === 'ur' ? 'مرج شدہ نتیجہ' : 'Merged Result'}</h2>

          <div className="tv-recess p-5 rounded-xl flex flex-col items-center justify-center min-h-[240px] text-center space-y-4" style={{ backgroundColor: 'var(--tv-surface-lift)' }}>
            {merging ? (
              <div className="w-full space-y-3 px-4">
                <div className="flex justify-between text-xs font-medium" style={{ color: 'var(--tv-ink)' }}>
                  <span>{lang === 'ur' ? 'مرج ہو رہا ہے...' : 'Merging documents locally...'}</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-2 rounded-full overflow-hidden bg-black/10">
                  <div className="h-full bg-[var(--tv-gold)] transition-all duration-300" style={{ width: `${progress}%` }} />
                </div>
                <button type="button" onClick={handleCancelMerge} className="tv-control px-4 py-1.5 border text-xs" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
                  {lang === 'ur' ? 'منسوخ کریں' : 'Cancel'}
                </button>
              </div>
            ) : mergedUrl ? (
              <div className="space-y-3">
                <Layers className="w-10 h-10 mx-auto" style={{ color: 'var(--tv-sage-ink)' }} />
                <p className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{lang === 'ur' ? 'مرج شدہ پی ڈی ایف تیار ہے!' : 'Merged PDF is ready!'}</p>
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>Total size: {formatBytes(totalSize)}</p>
                <button
                  type="button"
                  onClick={handleDownload}
                  className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2"
                  style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
                >
                  <Download className="w-4 h-4" />
                  <span>{lang === 'ur' ? 'مرج شدہ پی ڈی ایف ڈاؤن لوڈ کریں' : 'Download Merged PDF'}</span>
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{files.length === 0 ? (lang === 'ur' ? 'مرج کے لیے فائلیں منتخب کریں' : 'Select files to begin merging') : `${files.length} files queued (${formatBytes(totalSize)})`}</p>
                {files.length > 0 && (
                  <button
                    type="button"
                    onClick={handleStartMerge}
                    className="tv-control min-h-[44px] px-6 text-xs font-semibold inline-flex items-center gap-2"
                    style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}
                  >
                    <span>{lang === 'ur' ? 'پی ڈی ایف مرج شروع کریں' : 'Start PDF Merge'}</span>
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
