import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Download,
  FileCode2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { runEngineTool } from '../engine/defineTool';
import type { EngineToolDefinition, ToolResult } from '../engine/types';
import {
  DATA_FORMATS,
  DATA_FORMAT_MAP,
  type DataFormatId,
} from '../tools/data-format/formatEngine';
import type { FormatConversionOutput } from '../tools/data-format/template';
import { TrustGauge } from './TrustGauge';

interface FormatConverterShellProps {
  lang: Lang;
  toolDef: EngineToolDefinition;
  benchTool: BenchToolItem;
  allEngineTools: EngineToolDefinition[];
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onBackCategory?: () => void;
  onToggleSave: () => void;
  onNavigateTool: (categorySlug: string, slug: string) => void;
}

const MAX_FORMAT_BYTES = 524_288;

function formatLocalBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const FormatConverterShell: React.FC<FormatConverterShellProps> = ({
  lang,
  toolDef,
  benchTool,
  allEngineTools,
  isPublished,
  isSaved,
  onBackHome,
  onBackCategory,
  onToggleSave,
  onNavigateTool,
}) => {
  const t = UI_COPY[lang];
  const fromSelectId = useId();
  const toSelectId = useId();
  const inputAreaId = useId();
  const outputAreaId = useId();
  const fileInputId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const initialFrom =
    (toolDef.metadata.defaultFromUnit as DataFormatId | undefined) ?? 'json';
  const initialTo =
    (toolDef.metadata.defaultToUnit as DataFormatId | undefined) ?? 'csv';

  const [fromFormatId, setFromFormatId] = useState<DataFormatId>(initialFrom);
  const [toFormatId, setToFormatId] = useState<DataFormatId>(initialTo);
  const [inputText, setInputText] = useState<string>(
    DATA_FORMAT_MAP[initialFrom]?.sampleInput ?? '',
  );
  const [localFileInfo, setLocalFileInfo] = useState<{
    name: string;
    size: number;
  } | null>(null);
  const [fileReadError, setFileReadError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [executionResult, setExecutionResult] = useState<ToolResult<unknown> | null>(
    null,
  );

  // Sync defaults whenever route switches to a different data-format pair
  useEffect(() => {
    const nextFrom =
      (toolDef.metadata.defaultFromUnit as DataFormatId | undefined) ?? 'json';
    const nextTo =
      (toolDef.metadata.defaultToUnit as DataFormatId | undefined) ?? 'csv';
    setFromFormatId(nextFrom);
    setToFormatId(nextTo);
    setInputText(DATA_FORMAT_MAP[nextFrom]?.sampleInput ?? '');
    setLocalFileInfo(null);
    setFileReadError(null);
    setCopied(false);
  }, [toolDef]);

  // Execute conversion locally in memory on input or format change
  useEffect(() => {
    let active = true;
    void runEngineTool(toolDef, {
      text: inputText,
      fromFormatId,
      toFormatId,
    }).then((res) => {
      if (active) {
        setExecutionResult(res);
      }
    });
    return () => {
      active = false;
    };
  }, [toolDef, inputText, fromFormatId, toFormatId]);

  const formatOutput =
    executionResult?.ok ? (executionResult.data as FormatConversionOutput) : null;

  const activeFromMeta = DATA_FORMAT_MAP[fromFormatId] ?? DATA_FORMATS[0];
  const activeToMeta = DATA_FORMAT_MAP[toFormatId] ?? DATA_FORMATS[1];

  const relatedTools = useMemo(() => {
    const baseFrom = toolDef.metadata.defaultFromUnit ?? fromFormatId;
    return allEngineTools
      .filter(
        (candidate) =>
          candidate.categorySlug === 'data-format' &&
          candidate.slug !== toolDef.slug &&
          (candidate.metadata.defaultFromUnit === baseFrom ||
            candidate.metadata.defaultToUnit === baseFrom),
      )
      .slice(0, 6);
  }, [allEngineTools, toolDef, fromFormatId]);

  const handleFromChange = (nextFrom: DataFormatId) => {
    const prevSample = activeFromMeta.sampleInput;
    const nextSample = DATA_FORMAT_MAP[nextFrom]?.sampleInput ?? '';
    setFromFormatId(nextFrom);
    setFileReadError(null);
    if (!inputText.trim() || inputText === prevSample) {
      setInputText(nextSample);
      setLocalFileInfo(null);
    }
  };

  const handleSwap = () => {
    const prevFrom = fromFormatId;
    const prevTo = toFormatId;
    setFromFormatId(prevTo);
    setToFormatId(prevFrom);
    setFileReadError(null);
    if (formatOutput?.outputText) {
      setInputText(formatOutput.outputText);
      setLocalFileInfo(null);
    } else {
      setInputText(DATA_FORMAT_MAP[prevTo]?.sampleInput ?? '');
      setLocalFileInfo(null);
    }
  };

  const handleLocalFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileReadError(null);

    if (file.size > MAX_FORMAT_BYTES) {
      setFileReadError(
        lang === 'ur'
          ? `فائل کا حجم 512 KB کی مقامی حد سے زیادہ ہے (${formatLocalBytes(file.size)})۔ براہِ کرم چھوٹی ٹیکسٹ فائل منتخب کریں۔`
          : `Selected file (${formatLocalBytes(file.size)}) exceeds the 512 KB safe browser limit.`,
      );
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const content = typeof reader.result === 'string' ? reader.result : '';
      setInputText(content);
      setLocalFileInfo({ name: file.name, size: file.size });
      setFileReadError(null);
    };
    reader.onerror = () => {
      setFileReadError(
        lang === 'ur'
          ? 'فائل براؤزر میں پڑھی نہیں جا سکی۔ براہِ کرم سادہ ٹیکسٹ یا UTF-8 فائل آزمائیں۔'
          : 'Could not read this file inside your browser. Try a plain UTF-8 text or data file.',
      );
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleCopyOutput = async () => {
    if (!formatOutput?.outputText) return;
    try {
      await navigator.clipboard.writeText(formatOutput.outputText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard restriction cleanly
    }
  };

  const handleDownloadOutput = () => {
    if (!formatOutput?.outputText) return;
    const blob = new Blob([formatOutput.outputText], {
      type: formatOutput.targetMimeType || 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement('a');
    link.href = url;
    link.download = `${fromFormatId}-to-${toFormatId}${formatOutput.targetExt || activeToMeta.ext}`;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 500);
  };

  const inputBytes = useMemo(
    () => new TextEncoder().encode(inputText).length,
    [inputText],
  );

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
            {lang === 'ur' ? 'ادارتی جائزہ' : 'Editorial review'}
          </p>
          <h1 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-heading-ink)' }}>
            {loc(benchTool.title, lang)}
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
            {lang === 'ur'
              ? 'یہ فارمیٹ کنورٹر اس وقت عارضی جائزے کے تحت موقوف ہے۔'
              : 'This format converter is temporarily paused for editorial review.'}
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="tv-control min-h-[44px] px-5 py-2.5 text-sm font-semibold"
            style={{ backgroundColor: 'var(--tv-ink)', color: 'var(--tv-ground)' }}
          >
            {t.backToBench}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8 pb-16 space-y-8">
      {/* Top Bar: Back + Save */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackHome}
          className="tv-control inline-flex items-center gap-2 min-h-[44px] px-4 border text-sm font-medium transition-colors"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <ArrowLeft
            className={`w-4 h-4 ${isRtlLang(lang) ? 'rotate-180' : ''}`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>{t.backToBench}</span>
        </button>

        <button
          type="button"
          onClick={onToggleSave}
          aria-pressed={isSaved}
          className="tv-control inline-flex items-center gap-2 min-h-[44px] px-4 border text-sm font-medium transition-colors"
          style={{
            backgroundColor: isSaved ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: isSaved ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: isSaved ? 'var(--tv-gold-ink)' : 'var(--tv-ink)',
          }}
        >
          {isSaved ? (
            <BookmarkCheck className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Bookmark className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          )}
          <span>{isSaved ? t.savedLabel : t.saveLabel}</span>
        </button>
      </div>

      {/* Hero Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tv-smallcaps text-xs tracking-wider" style={{ color: 'var(--tv-gold-ink)' }}>
            {loc(benchTool.category, lang)}
          </span>
          <span aria-hidden="true" style={{ color: 'var(--tv-hairline-strong)' }}>·</span>
          <span className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-sage-ink)' }}>
            0 B {lang === 'ur' ? 'اپلوڈ' : 'uploaded'}
          </span>
        </div>
        <h1 className="tv-display text-3xl sm:text-4xl leading-tight" style={{ color: 'var(--tv-heading-ink)' }}>
          {loc(benchTool.title, lang)}
        </h1>
        <p className="text-base leading-relaxed max-w-3xl" style={{ color: 'var(--tv-ink-muted)' }}>
          {loc(benchTool.summary, lang)}
        </p>
      </header>

      {/* FormatConverterShell Main Workspace */}
      <section
        aria-label={loc(benchTool.title, lang)}
        className="tv-stage p-5 sm:p-8 space-y-6"
        style={{ borderColor: 'var(--tv-hairline-strong)' }}
      >
        {/* Source Format / Swap / Target Format Controls */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-end">
          <div className="md:col-span-5 space-y-2">
            <label htmlFor={fromSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'بنیادی فارمیٹ (Source)' : 'From format'}
            </label>
            <select
              id={fromSelectId}
              value={fromFormatId}
              onChange={(e) => handleFromChange(e.target.value as DataFormatId)}
              className="tv-control w-full min-h-[48px] px-3.5 border text-sm font-medium"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            >
              {DATA_FORMATS.map((fmt) => (
                <option key={fmt.id} value={fmt.id}>
                  {loc(fmt.label, lang)} ({fmt.ext})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <button
              type="button"
              onClick={handleSwap}
              aria-label={lang === 'ur' ? 'فارمیٹ آپس میں بدلیں' : 'Swap formats'}
              className="tv-control w-full min-h-[48px] px-3 border inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors hover:border-[var(--tv-gold)]"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-gold-ink)',
              }}
            >
              <ArrowRightLeft className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="md:col-span-5 space-y-2">
            <label htmlFor={toSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'مطلوبہ فارمیٹ (Target)' : 'To format'}
            </label>
            <select
              id={toSelectId}
              value={toFormatId}
              onChange={(e) => setToFormatId(e.target.value as DataFormatId)}
              className="tv-control w-full min-h-[48px] px-3.5 border text-sm font-medium"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            >
              {DATA_FORMATS.map((fmt) => (
                <option key={fmt.id} value={fmt.id}>
                  {loc(fmt.label, lang)} ({fmt.ext})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Local File Picker + Sample + Clear Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              id={fileInputId}
              type="file"
              accept=".json,.csv,.tsv,.xml,.yaml,.yml,.toml,.sql,.html,.htm,.md,.markdown,.txt,text/*"
              onChange={handleLocalFileChange}
              className="sr-only"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="tv-control inline-flex items-center gap-2 min-h-[42px] px-4 border text-xs font-semibold transition-colors hover:border-[var(--tv-gold)]"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            >
              <Upload className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
              <span>
                {lang === 'ur'
                  ? `مقامی ${activeFromMeta.ext} فائل منتخب کریں`
                  : `Open local ${activeFromMeta.ext} file`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setInputText(activeFromMeta.sampleInput);
                setLocalFileInfo(null);
                setFileReadError(null);
              }}
              className="tv-control inline-flex items-center gap-1.5 min-h-[42px] px-3.5 border text-xs font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <FileCode2 className="w-3.5 h-3.5" style={{ color: 'var(--tv-accent-ink)' }} aria-hidden="true" />
              <span>{lang === 'ur' ? 'نمونہ لوڈ کریں' : 'Load sample'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setInputText('');
                setLocalFileInfo(null);
                setFileReadError(null);
              }}
              className="tv-control inline-flex items-center gap-1.5 min-h-[42px] px-3.5 border text-xs font-semibold transition-colors"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink-muted)',
              }}
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.clearText}</span>
            </button>
          </div>

          <div className="tv-mono text-xs flex flex-wrap items-center gap-2" style={{ color: 'var(--tv-ink-muted)' }}>
            {localFileInfo && (
              <span
                className="px-2.5 py-1 rounded border"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-sage-ink)',
                }}
                dir="ltr"
              >
                {localFileInfo.name} ({formatLocalBytes(localFileInfo.size)} · 0 B uploaded)
              </span>
            )}
            <span dir="ltr">
              {formatLocalBytes(inputBytes)} / 512 KB
            </span>
          </div>
        </div>

        {/* Two-Pane Paste Input -> Live Parsed Output */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Input Pane */}
          <div className="space-y-2 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={inputAreaId} className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur'
                  ? `ان پٹ (${activeFromMeta.label.ur})`
                  : `Input (${activeFromMeta.shortName})`}
              </label>
              <span className="tv-mono text-xs" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                {activeFromMeta.ext}
              </span>
            </div>
            <textarea
              id={inputAreaId}
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setFileReadError(null);
              }}
              dir="ltr"
              spellCheck={false}
              rows={11}
              placeholder={activeFromMeta.sampleInput}
              className="tv-control tv-mono w-full flex-1 min-h-[260px] p-4 border text-xs sm:text-sm leading-relaxed resize-y"
              style={{
                backgroundColor: 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            />
          </div>

          {/* Output Pane */}
          <div className="space-y-2 flex flex-col">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor={outputAreaId} className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur'
                  ? `نتیجہ (${activeToMeta.label.ur})`
                  : `Converted output (${activeToMeta.shortName})`}
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!formatOutput?.outputText}
                  onClick={handleCopyOutput}
                  className="tv-control inline-flex items-center gap-1.5 min-h-[34px] px-3 border text-xs font-semibold transition-colors disabled:opacity-40"
                  style={{
                    backgroundColor: 'var(--tv-surface-lift)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: copied ? 'var(--tv-sage-ink)' : 'var(--tv-ink)',
                  }}
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copied ? t.copiedSummary : lang === 'ur' ? 'کاپی' : 'Copy'}</span>
                </button>

                <button
                  type="button"
                  disabled={!formatOutput?.outputText}
                  onClick={handleDownloadOutput}
                  className="tv-control inline-flex items-center gap-1.5 min-h-[34px] px-3 text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-40"
                  style={{
                    backgroundColor: 'var(--tv-primary)',
                    color: 'var(--tv-primary-contrast)',
                  }}
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {lang === 'ur'
                      ? `ڈاؤن لوڈ ${activeToMeta.ext}`
                      : `Download ${activeToMeta.ext}`}
                  </span>
                </button>
              </div>
            </div>

            {fileReadError ? (
              <div
                role="alert"
                className="tv-recess flex-1 min-h-[260px] p-5 border flex items-start gap-3 text-sm"
                style={{
                  borderColor: 'var(--tv-alarm)',
                  color: 'var(--tv-alarm)',
                }}
              >
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{fileReadError}</span>
              </div>
            ) : executionResult && !executionResult.ok ? (
              <div
                role="alert"
                className="tv-recess flex-1 min-h-[260px] p-5 border flex items-start gap-3 text-sm"
                style={{
                  borderColor: 'var(--tv-alarm)',
                  color: 'var(--tv-alarm)',
                }}
              >
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{executionResult.error}</span>
              </div>
            ) : (
              <textarea
                id={outputAreaId}
                readOnly
                value={formatOutput?.outputText ?? ''}
                dir="ltr"
                spellCheck={false}
                rows={11}
                className="tv-control tv-mono w-full flex-1 min-h-[260px] p-4 border text-xs sm:text-sm leading-relaxed resize-y"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            )}
          </div>
        </div>

        {/* Convention & Execution Footer */}
        <div
          className="tv-recess p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
          style={{ borderColor: 'var(--tv-hairline)' }}
        >
          <div className="space-y-1 min-w-0">
            <span className="font-semibold block" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'فارمیٹ قواعد:' : 'Format rules applied:'}
            </span>
            <span className="block leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {lang === 'ur'
                ? 'XML میں <root>، SQL میں INSERT INTO data (...) VALUES (...);، YAML میں 2-اسپیس انڈینٹ، CSV/TSV قدریں سٹرنگ رہتی ہیں، اور TXT ↔ MD متن جوں کا توں رہتا ہے۔'
                : 'XML root is <root>; SQL generates INSERT INTO data (...); YAML uses 2-space indent; CSV & TSV values remain strings in JSON; TXT ↔ MD keeps exact text.'}
            </span>
          </div>

          <div className="tv-mono flex flex-wrap items-center gap-3 shrink-0" dir="ltr" style={{ color: 'var(--tv-sage-ink)' }}>
            {formatOutput && (
              <span>
                {formatOutput.recordCount} {formatOutput.recordCount === 1 ? 'record' : 'records'} · {formatLocalBytes(formatOutput.outputBytes)}
              </span>
            )}
            <span>
              {executionResult?.meta.durationMs ?? 0} ms · 0 B network
            </span>
          </div>
        </div>
      </section>

      {/* Related Converters */}
      {relatedTools.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
              <h2 className="tv-display text-xl sm:text-2xl m-0" style={{ color: 'var(--tv-heading-ink)' }}>
                {lang === 'ur' ? 'متعلقہ فارمیٹ کنورٹرز' : 'Related format converters'}
              </h2>
            </div>

            {onBackCategory && (
              <button
                type="button"
                onClick={onBackCategory}
                className="tv-control min-h-[38px] px-3.5 border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors hover:border-[var(--tv-accent)]"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-accent-ink)',
                }}
              >
                <span>
                  {lang === 'ur'
                    ? `تمام ${loc(benchTool.category, lang)}`
                    : `View all ${loc(benchTool.category, lang)}`}
                </span>
                <ArrowRight className={`w-3.5 h-3.5 ${isRtlLang(lang) ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedTools.map((rel) => (
              <a
                key={rel.slug}
                href={`/${lang}/${rel.categorySlug}/${rel.slug}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateTool(rel.categorySlug, rel.slug);
                }}
                className="tv-tool-card p-4 flex items-center justify-between gap-3 transition-colors hover:border-[var(--tv-gold)]"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold truncate" style={{ color: 'var(--tv-ink)' }}>
                    {loc(rel.metadata.title, lang)}
                  </div>
                  <div className="tv-mono text-xs truncate" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {rel.metadata.defaultFromUnit?.toUpperCase()} → {rel.metadata.defaultToUnit?.toUpperCase()}
                  </div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 ${isRtlLang(lang) ? 'rotate-180' : ''}`}
                  style={{ color: 'var(--tv-gold-ink)' }}
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Privacy Check & Trust Gauge */}
      <section className="tv-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 min-w-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-sage-ink)' }} aria-hidden="true" />
            <h2 className="text-sm font-bold uppercase tracking-wider m-0" style={{ color: 'var(--tv-heading-ink)' }}>
              {t.privacyBoxTitle}
            </h2>
          </div>
          <p className="text-sm m-0 leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
            {lang === 'ur'
              ? 'فائل اور متن صرف آپ کے براؤزر کی مقامی میموری میں پڑھے اور تبدیل کیے جاتے ہیں — صفر سرور کالز اور صفر بائٹس اپلوڈ۔'
              : 'Your text and local files are parsed and serialized strictly inside your browser — zero server calls and zero bytes uploaded.'}
          </p>
        </div>
        <div className="shrink-0">
          <TrustGauge lang={lang} compact />
        </div>
      </section>

      <noscript>
        <div className="tv-card p-5 border text-sm" style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}>
          {loc(benchTool.title, lang)} — {loc(benchTool.summary, lang)}
        </div>
      </noscript>
    </div>
  );
};
