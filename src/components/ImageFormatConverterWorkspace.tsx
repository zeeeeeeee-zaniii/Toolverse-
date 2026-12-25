import React, { useCallback, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  RefreshCw,
  Repeat,
  Trash2,
  Upload,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { dropFileProps } from '../lib/dropFiles';
import { TrustGauge } from './TrustGauge';

interface ImageFormatConverterWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const ImageFormatConverterWorkspace: React.FC<ImageFormatConverterWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string>('');
  const [targetFormat, setTargetFormat] = useState<'image/png' | 'image/jpeg' | 'image/webp'>('image/webp');
  const [convertedDataUrl, setConvertedDataUrl] = useState<string | null>(null);
  const [processing, setProcessing] = useState<boolean>(false);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "Browser Image Format Converter", "براؤزر امیج فارمیٹ کنورٹر"));
  const toolSummary = loc(tool.summary, lang) || 'Convert images between PNG, JPEG, and WebP instantly in your browser with zero server uploads.';

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert(tr(lang, "Please select a valid image file", "براہِ کرم تصویر کی درست فائل منتخب کریں"));
      return;
    }
    setImageName(file.name);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      if (result) {
        setImageSrc(result);
        convertFormat(result, targetFormat);
      }
    };
    reader.readAsDataURL(file);
  };

  const convertFormat = useCallback((src: string, fmt: 'image/png' | 'image/jpeg' | 'image/webp') => {
    setProcessing(true);
    const img = new window.Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setProcessing(false);
        return;
      }
      ctx.drawImage(img, 0, 0);
      const dataUrl = canvas.toDataURL(fmt, 0.92);
      setConvertedDataUrl(dataUrl);
      setProcessing(false);
    };
    img.onerror = () => setProcessing(false);
    img.src = src;
  }, []);

  const handleFormatSelect = (fmt: 'image/png' | 'image/jpeg' | 'image/webp') => {
    setTargetFormat(fmt);
    if (imageSrc) {
      convertFormat(imageSrc, fmt);
    }
  };

  const handleClear = () => {
    setImageSrc(null);
    setImageName('');
    setConvertedDataUrl(null);
  };

  const handleDownload = () => {
    if (!convertedDataUrl) return;
    const link = document.createElement('a');
    link.href = convertedDataUrl;
    const ext = targetFormat === 'image/webp' ? 'webp' : targetFormat === 'image/png' ? 'png' : 'jpg';
    link.download = `converted-${imageName.replace(/\.[^/.]+$/, '')}.${ext}`;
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
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Select Image", "تصویر منتخب کریں")}</h2>
            {imageSrc && (
              <button type="button" onClick={handleClear} className="tv-control px-3 py-1.5 border text-xs" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
                <Trash2 className="w-3.5 h-3.5 inline mr-1" /> {t.clearText}
              </button>
            )}
          </div>

          {!imageSrc ? (
            <label {...dropFileProps(handleFileSelect)} className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[260px]" style={{ borderColor: 'var(--tv-hairline-strong)', backgroundColor: 'var(--tv-ground)' }}>
              <input type="file" accept="image/*" onChange={handleFileSelect} className="sr-only" />
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}>
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Drop image here to convert", "تصویر یہاں ڈراپ کریں")}</p>
              <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "PNG, JPG or WebP · processed in your browser, not uploaded", "PNG، JPG یا WebP · براؤزر میں پراسیس ہوتی ہے، اپلوڈ نہیں ہوتی")}</p>
            </label>
          ) : (
            <div className="space-y-4">
              <div className="tv-recess p-3 rounded-xl flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0 flex-1">
                  <span className="font-semibold block truncate" style={{ color: 'var(--tv-ink)' }}>{imageName}</span>
                </div>
                <label className="tv-control min-h-[44px] px-3.5 inline-flex items-center border text-xs cursor-pointer rounded-lg shrink-0" style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }}>
                  <span>{tr(lang, "Change", "بدلیں")}</span>
                  <input type="file" accept="image/*" onChange={handleFileSelect} className="sr-only" />
                </label>
              </div>

              <div>
                <label className="block text-xs font-medium mb-2" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Target Format", "ہدف فارمیٹ")}</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'WebP', val: 'image/webp' },
                    { label: 'JPEG', val: 'image/jpeg' },
                    { label: 'PNG', val: 'image/png' },
                  ].map((fmt) => (
                    <button
                      key={fmt.val}
                      type="button"
                      onClick={() => handleFormatSelect(fmt.val as any)}
                      className={`tv-control min-h-[44px] py-2.5 text-xs font-semibold border rounded-lg transition-colors ${
                        targetFormat === fmt.val ? 'border-[var(--tv-gold)]' : ''
                      }`}
                      style={{
                        backgroundColor: targetFormat === fmt.val ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                        borderColor: targetFormat === fmt.val ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      {fmt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>{tr(lang, "Converted Preview", "متبادل فارمیٹ پیش منظر")}</h2>

          <div className="tv-recess p-4 rounded-xl flex flex-col items-center justify-center min-h-[220px] text-center" style={{ backgroundColor: 'var(--tv-surface-lift)' }}>
            {processing ? (
              <RefreshCw className="w-6 h-6 animate-spin" style={{ color: 'var(--tv-gold-ink)' }} />
            ) : convertedDataUrl ? (
              <div className="space-y-4 w-full">
                <div className="max-h-[200px] overflow-hidden rounded-lg border inline-block" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <img src={convertedDataUrl} alt="Converted preview" className="max-h-[180px] object-contain mx-auto" />
                </div>
                <p className="tv-mono text-xs font-semibold uppercase" style={{ color: 'var(--tv-sage-ink)' }}>{targetFormat.replace('image/', '')} format ready</p>
              </div>
            ) : (
              <p className="text-xs py-12" style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "Select an image to convert format", "کنورژن کے لیے تصویر منتخب کریں")}</p>
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              disabled={!convertedDataUrl || processing}
              onClick={handleDownload}
              className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50"
              style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
            >
              <Download className="w-4 h-4" />
              <span>{tr(lang, "Download Converted Image", "کنورٹ شدہ تصویر ڈاؤن لوڈ کریں")}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
