import React, { useCallback, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  FileImage,
  RefreshCw,
  Sliders,
  Trash2,
  Upload,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { dropFileProps } from '../lib/dropFiles';
import { TrustGauge } from './TrustGauge';

interface ImageCompressorWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const ImageCompressorWorkspace: React.FC<ImageCompressorWorkspaceProps> = ({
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
  const [originalSize, setOriginalSize] = useState<number>(0);
  const [quality, setQuality] = useState<number>(80);
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp' | 'image/png'>('image/jpeg');
  const [compressedDataUrl, setCompressedDataUrl] = useState<string | null>(null);
  const [compressedSize, setCompressedSize] = useState<number>(0);
  const [processing, setProcessing] = useState<boolean>(false);

  const toolTitle = loc(tool.title, lang) || (tr(lang, "Browser Image Compressor", "براؤزر امیج کمپریسر"));
  const toolSummary = loc(tool.summary, lang) || 'Compress images locally in your browser with zero uploads.';

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      alert(tr(lang, "Please select a valid image file (.jpg, .png, .webp)", "براہِ کرم تصویر کی درست فائل منتخب کریں (.jpg, .png, .webp)"));
      return;
    }
    setImageName(file.name);
    setOriginalSize(file.size);
    const reader = new FileReader();
    reader.onload = (evt) => {
      const result = evt.target?.result as string;
      if (result) {
        setImageSrc(result);
        processImage(result, quality, format);
      }
    };
    reader.readAsDataURL(file);
  };

  const processImage = useCallback((src: string, qual: number, fmt: 'image/jpeg' | 'image/webp' | 'image/png') => {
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
      const dataUrl = canvas.toDataURL(fmt, qual / 100);
      setCompressedDataUrl(dataUrl);

      const base64Length = dataUrl.split(',')[1]?.length || 0;
      const estimatedBytes = Math.round((base64Length * 3) / 4);
      setCompressedSize(estimatedBytes);
      setProcessing(false);
    };
    img.onerror = () => {
      setProcessing(false);
    };
    img.src = src;
  }, []);

  const handleQualityChange = (val: number) => {
    setQuality(val);
    if (imageSrc) {
      processImage(imageSrc, val, format);
    }
  };

  const handleFormatChange = (fmt: 'image/jpeg' | 'image/webp' | 'image/png') => {
    setFormat(fmt);
    if (imageSrc) {
      processImage(imageSrc, quality, fmt);
    }
  };

  const handleClear = () => {
    setImageSrc(null);
    setImageName('');
    setOriginalSize(0);
    setCompressedDataUrl(null);
    setCompressedSize(0);
  };

  const handleDownload = () => {
    if (!compressedDataUrl) return;
    const link = document.createElement('a');
    link.href = compressedDataUrl;
    const ext = format === 'image/webp' ? 'webp' : format === 'image/png' ? 'png' : 'jpg';
    link.download = `compressed-${imageName.replace(/\.[^/.]+$/, '')}.${ext}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  const savingsPct = originalSize > 0 ? Math.max(0, Math.round(((originalSize - compressedSize) / originalSize) * 100)) : 0;

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
            {tr(lang, "Editorial review", "ادارتی جائزہ")}
          </p>
          <h1 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-ink)' }}>
            {toolTitle}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
            {tr(lang, "This instrument is temporarily paused from the public bench while an editorial update is under review.", "یہ آلہ اس وقت مرکزی بینچ پر عارضی طور پر بند ہے اور دوبارہ اشاعت سے قبل جانچ کے مرحلے میں ہے۔")}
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
              <span style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "No login", "بغیر لاگ ان")}</span>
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
        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {tr(lang, "Select Source Image", "تصویر منتخب کریں")}
            </h2>
            {imageSrc && (
              <button
                type="button"
                onClick={handleClear}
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

          {!imageSrc ? (
            <label
              {...dropFileProps(handleFileSelect)}
              className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors hover:border-[var(--tv-gold)] min-h-[260px]"
              style={{
                borderColor: 'var(--tv-hairline-strong)',
                backgroundColor: 'var(--tv-ground)',
              }}
            >
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileSelect}
                className="sr-only"
              />
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}
              >
                <Upload className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>
                {tr(lang, "Drop image here or click to browse", "تصویر یہاں ڈراپ کریں یا براؤز کریں")}
              </p>
              <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                {tr(lang, "PNG, JPG or WebP · processed in your browser, not uploaded · very large photos depend on device memory", "PNG، JPG یا WebP · براؤزر میں پراسیس ہوتی ہے، اپلوڈ نہیں ہوتی")}
              </p>
            </label>
          ) : (
            <div className="space-y-4">
              <div className="tv-recess p-3 rounded-xl flex items-center justify-between gap-3 text-xs">
                <div className="min-w-0 flex-1">
                  <span className="font-semibold block truncate" style={{ color: 'var(--tv-ink)' }}>
                    {imageName}
                  </span>
                  <span style={{ color: 'var(--tv-ink-muted)' }}>
                    {tr(lang, "Original: ", "اصل حجم: ")} {formatBytes(originalSize)}
                  </span>
                </div>
                <label className="tv-control min-h-[44px] px-3.5 inline-flex items-center border text-xs font-medium cursor-pointer rounded-lg shrink-0" style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }}>
                  <span>{tr(lang, "Change", "بدلیں")}</span>
                  <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleFileSelect} className="sr-only" />
                </label>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <div className="flex justify-between text-xs mb-1.5" style={{ color: 'var(--tv-ink)' }}>
                    <span className="font-medium">{tr(lang, "Compression Quality", "کمپریشن کوالٹی")}</span>
                    <span className="tv-mono font-semibold" style={{ color: 'var(--tv-gold-ink)' }}>{quality}%</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={95}
                    value={quality}
                    onChange={(e) => handleQualityChange(Number(e.target.value))}
                    className="w-full accent-[var(--tv-gold)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1.5" style={{ color: 'var(--tv-ink)' }}>
                    {tr(lang, "Output Format", "آؤٹ پٹ فارمیٹ")}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { label: 'JPEG', val: 'image/jpeg' },
                      { label: 'WebP', val: 'image/webp' },
                      { label: 'PNG', val: 'image/png' },
                    ].map((fmt) => (
                      <button
                        key={fmt.val}
                        type="button"
                        onClick={() => handleFormatChange(fmt.val as any)}
                        className={`tv-control min-h-[44px] py-2 text-xs font-semibold border rounded-lg transition-colors ${
                          format === fmt.val ? 'border-[var(--tv-gold)]' : ''
                        }`}
                        style={{
                          backgroundColor: format === fmt.val ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                          borderColor: format === fmt.val ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      >
                        {fmt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {tr(lang, "Compressed Result", "کمپریس شدہ نتیجہ")}
            </h2>
            {compressedSize > 0 && (
              <span className="tv-mono text-xs font-semibold px-2.5 py-1 rounded" style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}>
                {savingsPct}% {tr(lang, "smaller", "حجم کم ہوا")}
              </span>
            )}
          </div>

          <div
            className="tv-recess p-4 rounded-xl flex flex-col items-center justify-center min-h-[220px] text-center"
            style={{ backgroundColor: 'var(--tv-surface-lift)' }}
          >
            {processing ? (
              <div className="flex flex-col items-center gap-2 py-8">
                <RefreshCw className="w-6 h-6 animate-spin" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} />
                <span className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                  {tr(lang, "Compressing locally...", "مقامی طور پر کمپریس ہو رہا ہے...")}
                </span>
              </div>
            ) : compressedDataUrl ? (
              <div className="space-y-4 w-full">
                <div className="max-h-[200px] overflow-hidden rounded-lg border inline-block" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <img src={compressedDataUrl} alt="Compressed preview" className="max-h-[180px] object-contain mx-auto" />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
                  <div>
                    <span style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "New size: ", "نیا حجم: ")}</span>
                    <span className="tv-mono font-bold" style={{ color: 'var(--tv-ink)' }}>{formatBytes(compressedSize)}</span>
                  </div>
                  <span aria-hidden="true" style={{ color: 'var(--tv-ink-faint)' }}>·</span>
                  <div>
                    <span style={{ color: 'var(--tv-ink-muted)' }}>{tr(lang, "Saved: ", "بچت: ")}</span>
                    <span className="tv-mono font-bold" style={{ color: 'var(--tv-sage-ink)' }}>{formatBytes(originalSize - compressedSize)}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs py-12" style={{ color: 'var(--tv-ink-muted)' }}>
                {tr(lang, "Select an image on the left to see compressed preview", "کمپریشن کے لیے تصویر منتخب کریں")}
              </p>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={!compressedDataUrl || processing}
              onClick={handleDownload}
              className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--tv-sage)',
                color: 'var(--tv-sage-contrast)',
              }}
            >
              <Download className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              <span>{tr(lang, "Download Compressed Image", "کمپریس شدہ تصویر ڈاؤن لوڈ کریں")}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
