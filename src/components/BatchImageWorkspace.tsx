import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Download,
  FileArchive,
  Images,
  RefreshCw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang, tr } from '../data/benchData';
import { dropFileProps } from '../lib/dropFiles';
import {
  BATCH_MAX_FILES,
  processBatchItem,
  validateBatch,
  zipBatch,
  type BatchFormat,
  type BatchResult,
} from '../lib/batchImage';
import { TrustGauge } from './TrustGauge';

interface BatchImageWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

interface BatchItem {
  id: number;
  file: File;
  status: 'pending' | 'done' | 'error';
  result?: BatchResult;
  error?: string;
}

const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB'];
  const i = Math.min(sizes.length - 1, Math.floor(Math.log(bytes) / Math.log(k)));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
};

const downloadBytes = (bytes: Uint8Array, name: string, mime: string) => {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: mime }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
};

// DEC-149 (F-96): batch image processing — many images, one set of
// compress/resize/convert settings, individual downloads or one ZIP.
// Same stage/control design as the single-image workspaces; mobile-first.
export const BatchImageWorkspace: React.FC<BatchImageWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [items, setItems] = useState<BatchItem[]>([]);
  const [format, setFormat] = useState<BatchFormat>('jpeg');
  const [quality, setQuality] = useState<number>(80);
  const [maxWidth, setMaxWidth] = useState<string>('');
  const [maxHeight, setMaxHeight] = useState<string>('');
  const [processing, setProcessing] = useState<boolean>(false);
  const [notice, setNotice] = useState<string>('');
  const nextId = useRef(1);

  const toolTitle = loc(tool.title, lang) || tr(lang, 'Batch Image Processor', 'بیچ امیج پروسیسر');
  const toolSummary =
    loc(tool.summary, lang) ||
    'Compress, resize and convert many images at once, locally in your browser with zero uploads.';

  const resetResults = (list: BatchItem[]) =>
    list.map((item) => ({ ...item, status: 'pending' as const, result: undefined, error: undefined }));

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = '';
    if (!picked.length) return;
    const images = picked.filter(
      (f) => f.type.startsWith('image/') || /\.(png|jpe?g|webp|gif|bmp|svg)$/i.test(f.name),
    );
    const skipped = picked.length - images.length;
    const room = BATCH_MAX_FILES - items.length;
    const accepted = images.slice(0, Math.max(0, room));
    setItems((prev) => [
      ...prev,
      ...accepted.map((file) => ({ id: nextId.current++, file, status: 'pending' as const })),
    ]);
    const notes: string[] = [];
    if (skipped > 0)
      notes.push(
        tr(lang, `${skipped} file(s) skipped — not images.`, `${skipped} فائل چھوڑ دی گئیں — تصویریں نہیں تھیں۔`),
      );
    if (images.length > accepted.length)
      notes.push(
        tr(
          lang,
          `Batch limit is ${BATCH_MAX_FILES} images — extra files were not added.`,
          `ایک بیچ میں زیادہ سے زیادہ ${BATCH_MAX_FILES} تصویریں — اضافی فائلیں شامل نہیں ہوئیں۔`,
        ),
      );
    setNotice(notes.join(' '));
  };

  const handleProcess = async () => {
    const problem = validateBatch(items.map((i) => ({ name: i.file.name, size: i.file.size })));
    if (problem) {
      setNotice(problem);
      return;
    }
    setNotice('');
    setProcessing(true);
    const settings = {
      format,
      quality,
      maxWidth: Math.max(0, Math.floor(Number(maxWidth) || 0)),
      maxHeight: Math.max(0, Math.floor(Number(maxHeight) || 0)),
    };
    const taken = new Set<string>();
    const next: BatchItem[] = [];
    // Sequential on purpose: one decoded photo in memory at a time keeps
    // phones from stalling on a 50-image batch.
    for (const item of items) {
      try {
        const bytes = new Uint8Array(await item.file.arrayBuffer());
        const result = await processBatchItem(bytes, item.file.name, settings, taken);
        next.push({ ...item, status: 'done', result, error: undefined });
      } catch (err) {
        next.push({
          ...item,
          status: 'error',
          result: undefined,
          error: err instanceof Error ? err.message : 'This image could not be processed.',
        });
      }
      setItems([...next, ...items.slice(next.length)]);
    }
    setItems(next);
    setProcessing(false);
  };

  const done = items.filter((i) => i.status === 'done' && i.result);
  const totalBefore = done.reduce((s, i) => s + i.file.size, 0);
  const totalAfter = done.reduce((s, i) => s + (i.result?.bytes.length ?? 0), 0);
  const savingsPct =
    totalBefore > 0 ? Math.max(0, Math.round(((totalBefore - totalAfter) / totalBefore) * 100)) : 0;

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs tv-c-gold-ink">
            {tr(lang, 'Editorial review', 'ادارتی جائزہ')}
          </p>
          <h1 className="tv-display text-3xl sm:text-4xl tv-c-ink">
            {toolTitle}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed tv-c-ink-muted">
            {tr(
              lang,
              'This instrument is temporarily paused from the public bench while an editorial update is under review.',
              'یہ آلہ اس وقت مرکزی بینچ پر عارضی طور پر بند ہے اور دوبارہ اشاعت سے قبل جانچ کے مرحلے میں ہے۔',
            )}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBackHome}
              className="tv-control min-h-[44px] px-5 text-sm font-semibold inline-flex items-center gap-2 tv-bg-ink tv-c-ground"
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
            className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center gap-2 transition-colors hover:border-[var(--tv-gold)] tv-bg-surface tv-bc-hairline tv-c-ink"
          >
            <ArrowLeft
              className={`w-4 h-4 ${isRtlLang(lang) ? 'rotate-180' : ''} tv-c-gold-ink`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>{t.backToBench}</span>
          </button>

          <button
            type="button"
            onClick={onToggleSave}
            aria-pressed={isSaved}
            className="tv-control min-h-[44px] px-4 border text-sm font-medium inline-flex items-center gap-2 transition-colors hover:border-[var(--tv-gold)] tv-bg-surface tv-bc-hairline tv-c-ink"
          >
            {isSaved ? (
              <BookmarkCheck className="w-4 h-4 tv-c-gold-ink" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Bookmark className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
            )}
            <span>{isSaved ? t.savedLabel : t.saveLabel}</span>
          </button>
        </div>

        <div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b tv-bc-hairline"
        >
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="tv-smallcaps font-semibold tv-c-gold-ink">
                {t.statusLive}
              </span>
              <span aria-hidden="true" className="tv-c-ink-faint">·</span>
              <span className="tv-c-sage-ink">{t.freeForever}</span>
              <span aria-hidden="true" className="tv-c-ink-faint">·</span>
              <span className="tv-c-ink-muted">{tr(lang, 'No login', 'بغیر لاگ ان')}</span>
            </div>
            <h1 className="tv-display text-3xl sm:text-4xl text-balance tv-c-ink">
              {toolTitle}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed tv-c-ink-muted">
              {toolSummary}
            </p>
          </div>

          <TrustGauge lang={lang} compact />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold tv-c-ink">
              {tr(lang, 'Select Images (many at once)', 'تصویریں منتخب کریں (ایک ساتھ کئی)')}
            </h2>
            {items.length > 0 && (
              <button
                type="button"
                disabled={processing}
                onClick={() => {
                  setItems([]);
                  setNotice('');
                }}
                className="tv-control min-h-[44px] px-3 border text-xs font-medium inline-flex items-center gap-1.5 disabled:opacity-50 tv-bg-ground tv-bc-hairline tv-c-ink-muted"
              >
                <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>{t.clearText}</span>
              </button>
            )}
          </div>

          <label
            {...dropFileProps(handleFiles)}
            className="border-2 border-dashed rounded-xl p-6 sm:p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-colors hover:border-[var(--tv-gold)] min-h-[180px] tv-bc-hairline-strong tv-bg-ground"
          >
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif,image/bmp,image/svg+xml"
              multiple
              onChange={handleFiles}
              className="sr-only"
            />
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4 tv-bg-surface-lift tv-c-gold-ink"
            >
              <Images className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <p className="text-sm font-medium mb-1 tv-c-ink">
              {tr(lang, 'Drop images here or click to browse', 'تصویریں یہاں ڈراپ کریں یا براؤز کریں')}
            </p>
            <p className="text-xs leading-relaxed tv-c-ink-muted">
              {tr(
                lang,
                `PNG, JPG, WebP, GIF, BMP or SVG · up to ${BATCH_MAX_FILES} images, 30 MB each, 200 MB total · processed in your browser, not uploaded · very large batches depend on device memory`,
                `PNG، JPG، WebP، GIF، BMP یا SVG · زیادہ سے زیادہ ${BATCH_MAX_FILES} تصویریں، ہر ایک 30 MB تک، کل 200 MB · براؤزر میں پراسیس ہوتی ہیں، اپلوڈ نہیں ہوتیں`,
              )}
            </p>
          </label>

          {notice && (
            <p className="text-xs leading-relaxed tv-c-gold-ink" role="status">
              {notice}
            </p>
          )}

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium mb-1.5 tv-c-ink">
                {tr(lang, 'Output Format (all images)', 'آؤٹ پٹ فارمیٹ (تمام تصاویر)')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'JPEG', val: 'jpeg' as BatchFormat },
                  { label: 'WebP', val: 'webp' as BatchFormat },
                  { label: 'PNG', val: 'png' as BatchFormat },
                ].map((fmt) => (
                  <button
                    key={fmt.val}
                    type="button"
                    disabled={processing}
                    onClick={() => {
                      setFormat(fmt.val);
                      setItems((prev) => resetResults(prev));
                    }}
                    className={`tv-control min-h-[44px] py-2 text-xs font-semibold border rounded-lg transition-colors disabled:opacity-50 ${
                      format === fmt.val ? 'border-[var(--tv-gold)]' : ''
                    } tv-c-ink ${format === fmt.val ? 'tv-bg-surface-lift' : 'tv-bg-ground'} ${format === fmt.val ? 'tv-bc-gold' : 'tv-bc-hairline'}`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>
              <p className="text-xs mt-1.5 leading-relaxed tv-c-ink-muted">
                {tr(
                  lang,
                  'JPEG/WebP shrink photos most. PNG keeps transparency but a re-encoded PNG can be larger than the original.',
                  'JPEG/WebP سے تصویر سب سے زیادہ چھوٹی ہوتی ہے۔ PNG شفافیت رکھتا ہے مگر دوبارہ بنائی گئی PNG اصل سے بڑی بھی ہو سکتی ہے۔',
                )}
              </p>
            </div>

            {format !== 'png' && (
              <div>
                <div className="flex justify-between text-xs mb-1.5 tv-c-ink">
                  <span className="font-medium">{tr(lang, 'Compression Quality', 'کمپریشن کوالٹی')}</span>
                  <span className="tv-mono font-semibold tv-c-gold-ink">
                    {quality}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={95}
                  value={quality}
                  disabled={processing}
                  onChange={(e) => {
                    setQuality(Number(e.target.value));
                    setItems((prev) => resetResults(prev));
                  }}
                  className="w-full accent-[var(--tv-gold)]"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium mb-1.5 tv-c-ink">
                  {tr(lang, 'Max width (px, optional)', 'زیادہ سے زیادہ چوڑائی (px، اختیاری)')}
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder={tr(lang, 'Keep original', 'اصل سائز')}
                  value={maxWidth}
                  disabled={processing}
                  onChange={(e) => {
                    setMaxWidth(e.target.value);
                    setItems((prev) => resetResults(prev));
                  }}
                  className="tv-control min-h-[44px] w-full px-3 border text-sm rounded-lg tv-bg-ground tv-bc-hairline tv-c-ink"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1.5 tv-c-ink">
                  {tr(lang, 'Max height (px, optional)', 'زیادہ سے زیادہ اونچائی (px، اختیاری)')}
                </label>
                <input
                  type="number"
                  inputMode="numeric"
                  min={0}
                  placeholder={tr(lang, 'Keep original', 'اصل سائز')}
                  value={maxHeight}
                  disabled={processing}
                  onChange={(e) => {
                    setMaxHeight(e.target.value);
                    setItems((prev) => resetResults(prev));
                  }}
                  className="tv-control min-h-[44px] w-full px-3 border text-sm rounded-lg tv-bg-ground tv-bc-hairline tv-c-ink"
                />
              </div>
            </div>
            <p className="text-xs leading-relaxed tv-c-ink-muted">
              {tr(
                lang,
                'Resize only shrinks: images smaller than the maximum keep their size, and aspect ratio is always kept.',
                'ری سائز صرف چھوٹا کرتا ہے: حد سے چھوٹی تصویر ویسے ہی رہتی ہے اور تناسب ہمیشہ برقرار رہتا ہے۔',
              )}
            </p>

            <button
              type="button"
              disabled={!items.length || processing}
              onClick={handleProcess}
              className="tv-control min-h-[44px] w-full px-5 text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-50 tv-bg-sage tv-c-sage-contrast"
            >
              {processing ? (
                <RefreshCw className="w-4 h-4 animate-spin" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Upload className="w-4 h-4 rotate-180" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>
                {processing
                  ? tr(lang, 'Processing locally…', 'مقامی طور پر پراسیس ہو رہا ہے…')
                  : tr(
                      lang,
                      `Process ${items.length || ''} image${items.length === 1 ? '' : 's'}`.trim(),
                      `${items.length} تصویریں پراسیس کریں`,
                    )}
              </span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 tv-stage p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold tv-c-ink">
              {tr(lang, 'Batch Results', 'بیچ کے نتائج')}
            </h2>
            {done.length > 0 && (
              <span
                className="tv-mono text-xs font-semibold px-2.5 py-1 rounded tv-bg-sage tv-c-sage-contrast"
              >
                {formatBytes(totalBefore)} → {formatBytes(totalAfter)}
                {savingsPct > 0 ? ` · ${savingsPct}% ${tr(lang, 'smaller', 'حجم کم ہوا')}` : ''}
              </span>
            )}
          </div>

          {items.length === 0 ? (
            <div
              className="tv-recess p-4 rounded-xl flex flex-col items-center justify-center min-h-[220px] text-center tv-bg-surface-lift"
            >
              <p className="text-xs py-12 tv-c-ink-muted">
                {tr(
                  lang,
                  'Select images on the left, choose one set of settings, and process them all together',
                  'بائیں طرف تصویریں منتخب کریں، ایک سیٹنگ چنیں اور سب کو ایک ساتھ پراسیس کریں',
                )}
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="tv-recess p-3 rounded-xl flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0 flex-1">
                    <span className="font-semibold block truncate tv-c-ink">
                      {item.result?.name ?? item.file.name}
                    </span>
                    <span className={`${item.status === 'error' ? 'tv-c-gold-ink' : 'tv-c-ink-muted'}`}>
                      {item.status === 'done' && item.result
                        ? `${formatBytes(item.file.size)} → ${formatBytes(item.result.bytes.length)} · ${item.result.width}×${item.result.height}`
                        : item.status === 'error'
                          ? item.error
                          : `${formatBytes(item.file.size)} · ${tr(lang, 'waiting', 'انتظار')}`}
                    </span>
                  </div>
                  {item.status === 'done' && item.result ? (
                    <button
                      type="button"
                      onClick={() =>
                        item.result && downloadBytes(item.result.bytes, item.result.name, item.result.mime)
                      }
                      className="tv-control min-h-[44px] px-3.5 inline-flex items-center gap-1.5 border text-xs font-medium rounded-lg shrink-0 tv-bg-surface tv-bc-hairline tv-c-ink"
                    >
                      <Download className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      <span>{tr(lang, 'Download', 'ڈاؤن لوڈ')}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={processing}
                      aria-label={tr(lang, `Remove ${item.file.name}`, `${item.file.name} ہٹائیں`)}
                      onClick={() => setItems((prev) => prev.filter((i) => i.id !== item.id))}
                      className="tv-control min-h-[44px] min-w-[44px] inline-flex items-center justify-center border text-xs rounded-lg shrink-0 disabled:opacity-50 tv-bg-surface tv-bc-hairline tv-c-ink-muted"
                    >
                      <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}

          {done.length > 0 && (
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                disabled={processing}
                onClick={() =>
                  downloadBytes(
                    zipBatch(done.map((i) => i.result as BatchResult)),
                    'toolkorahub-batch-images.zip',
                    'application/zip',
                  )
                }
                className="tv-control min-h-[44px] px-5 text-xs font-semibold inline-flex items-center gap-2 disabled:opacity-50 tv-bg-sage tv-c-sage-contrast"
              >
                <FileArchive className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  {tr(lang, `Download all ${done.length} as ZIP`, `تمام ${done.length} ZIP میں ڈاؤن لوڈ کریں`)}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
