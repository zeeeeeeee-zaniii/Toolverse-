import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Clock,
  Copy,
  HardDrive,
  ShieldCheck,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react';
import { UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { runEngineTool } from '../engine/defineTool';
import type { EngineToolDefinition, ToolResult } from '../engine/types';
import {
  COLOR_FORMATS,
  COLOR_FORMAT_MAP,
  type ColorFormatId,
} from '../tools/colour/colorMath';
import type { ColorConversionOutput } from '../tools/colour/template';
import { UNIT_TABLES } from '../tools/unit-converter/lengthUnits';
import type { UnitConversionOutput } from '../tools/unit-converter/template';
import { TrustGauge } from './TrustGauge';

interface EngineToolShellProps {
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

const PRESET_VALUES = ['1', '10', '100', '1000'];

export const EngineToolShell: React.FC<EngineToolShellProps> = ({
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
  const valueInputId = useId();
  const fromSelectId = useId();
  const toSelectId = useId();

  const isColorTool = toolDef.layout === 'color-converter';
  const unitTable = toolDef.metadata.unitTableId
    ? UNIT_TABLES[toolDef.metadata.unitTableId]
    : undefined;

  const initialColorExample =
    COLOR_FORMAT_MAP[(toolDef.metadata.defaultFromUnit as ColorFormatId) ?? 'hex']?.example ?? '#FF0000';

  const [inputValue, setInputValue] = useState<string>('1');
  const [inputColorText, setInputColorText] = useState<string>(initialColorExample);
  const [fromUnitId, setFromUnitId] = useState<string>(
    toolDef.metadata.defaultFromUnit ?? (isColorTool ? COLOR_FORMATS[0].id : unitTable?.units[0]?.id ?? ''),
  );
  const [toUnitId, setToUnitId] = useState<string>(
    toolDef.metadata.defaultToUnit ?? (isColorTool ? COLOR_FORMATS[1].id : unitTable?.units[1]?.id ?? ''),
  );
  const [copied, setCopied] = useState(false);

  // Generic standard-io fallback field values for future non-unit tools
  const [genericFields, setGenericFields] = useState<Record<string, string>>({});

  // Sync default from/to units whenever route switches to a different pair tool
  useEffect(() => {
    const nextFrom =
      toolDef.metadata.defaultFromUnit ??
      (toolDef.layout === 'color-converter' ? COLOR_FORMATS[0].id : unitTable?.units[0]?.id ?? '');
    const nextTo =
      toolDef.metadata.defaultToUnit ??
      (toolDef.layout === 'color-converter' ? COLOR_FORMATS[1].id : unitTable?.units[1]?.id ?? '');

    setFromUnitId(nextFrom);
    setToUnitId(nextTo);
    setInputValue('1');
    setInputColorText(COLOR_FORMAT_MAP[nextFrom as ColorFormatId]?.example ?? '#FF0000');
    setCopied(false);

    const defaults: Record<string, string> = {};
    for (const field of toolDef.fields) {
      defaults[field.name] = String(field.defaultValue ?? '');
    }
    setGenericFields(defaults);
  }, [toolDef, unitTable]);

  const [executionResult, setExecutionResult] = useState<ToolResult<unknown> | null>(null);

  useEffect(() => {
    let active = true;
    const payload =
      toolDef.layout === 'unit-converter'
        ? {
            value: inputValue.trim() === '' ? Number.NaN : Number(inputValue),
            fromUnitId,
            toUnitId,
          }
        : toolDef.layout === 'color-converter'
          ? {
              value: inputColorText,
              fromFormatId: fromUnitId,
              toFormatId: toUnitId,
            }
          : genericFields;

    void runEngineTool(toolDef, payload).then((res) => {
      if (active) {
        setExecutionResult(res);
      }
    });

    return () => {
      active = false;
    };
  }, [toolDef, inputValue, inputColorText, fromUnitId, toUnitId, genericFields]);

  const unitOutput =
    toolDef.layout === 'unit-converter' && executionResult?.ok
      ? (executionResult.data as UnitConversionOutput)
      : null;

  const colorOutput =
    toolDef.layout === 'color-converter' && executionResult?.ok
      ? (executionResult.data as ColorConversionOutput)
      : null;

  const relatedTools = useMemo(() => {
    if (
      (toolDef.layout !== 'unit-converter' && toolDef.layout !== 'color-converter') ||
      !toolDef.metadata.defaultFromUnit
    ) {
      return [];
    }
    const baseFrom = toolDef.metadata.defaultFromUnit;
    return allEngineTools
      .filter(
        (candidate) =>
          candidate.categorySlug === toolDef.categorySlug &&
          candidate.slug !== toolDef.slug &&
          (candidate.metadata.defaultFromUnit === baseFrom ||
            candidate.metadata.defaultToUnit === baseFrom),
      )
      .slice(0, 6);
  }, [allEngineTools, toolDef]);

  const activeFromUnit = unitTable?.units.find((u) => u.id === fromUnitId);
  const activeToUnit = unitTable?.units.find((u) => u.id === toUnitId);
  const activeFromColor = COLOR_FORMAT_MAP[fromUnitId as ColorFormatId];
  const activeToColor = COLOR_FORMAT_MAP[toUnitId as ColorFormatId];

  const handleSwap = () => {
    const prevFrom = fromUnitId;
    const prevTo = toUnitId;
    setFromUnitId(prevTo);
    setToUnitId(prevFrom);
    if (isColorTool) {
      if (colorOutput?.formattedResult) {
        setInputColorText(colorOutput.formattedResult);
      } else {
        setInputColorText(COLOR_FORMAT_MAP[prevTo as ColorFormatId]?.example ?? '#FF0000');
      }
    }
  };

  const handleFromColorSelectChange = (nextFromId: string) => {
    const prevMeta = COLOR_FORMAT_MAP[fromUnitId as ColorFormatId];
    const nextMeta = COLOR_FORMAT_MAP[nextFromId as ColorFormatId];
    const currentTrimmed = inputColorText.trim();
    const isUsingKnownPresetOrEmpty =
      !currentTrimmed ||
      (prevMeta && (currentTrimmed === prevMeta.example || prevMeta.presets.includes(currentTrimmed)));
    setFromUnitId(nextFromId);
    if (isUsingKnownPresetOrEmpty && nextMeta) {
      setInputColorText(nextMeta.example);
    }
  };

  const handleCopy = async () => {
    const summaryText = unitOutput
      ? `${inputValue} ${unitOutput.fromSymbol} = ${unitOutput.formattedResult} ${unitOutput.toSymbol}`
      : colorOutput
        ? colorOutput.formattedResult
        : '';
    if (!summaryText) return;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure cleanly
    }
  };

  if (!isPublished) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-12 pb-16 space-y-6">
        <div className="tv-stage p-6 sm:p-8 space-y-4">
          <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
            {lang === 'ur' ? 'ادارتی جائزہ' : 'Editorial review'}
          </p>
          <h1 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-heading-ink)' }}>
            {benchTool.title[lang]}
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
            {lang === 'ur'
              ? 'یہ آلہ اس وقت عارضی جائزے کے تحت موقوف ہے۔'
              : 'This converter is temporarily paused for editorial review.'}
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
            className={`w-4 h-4 ${lang === 'ur' ? 'rotate-180' : ''}`}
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

      {/* Hero Header (Dial 1 Still) */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tv-smallcaps text-xs tracking-wider" style={{ color: 'var(--tv-gold-ink)' }}>
            {benchTool.category[lang]}
          </span>
          <span aria-hidden="true" style={{ color: 'var(--tv-hairline-strong)' }}>·</span>
          <span className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-sage-ink)' }}>
            0 B {lang === 'ur' ? 'اپلوڈ' : 'uploaded'}
          </span>
        </div>
        <h1 className="tv-display text-3xl sm:text-4xl leading-tight" style={{ color: 'var(--tv-heading-ink)' }}>
          {benchTool.title[lang]}
        </h1>
        <p className="text-base leading-relaxed max-w-3xl" style={{ color: 'var(--tv-ink-muted)' }}>
          {benchTool.summary[lang]}
        </p>
      </header>

      {/* Shared Schema-Driven Workspace */}
      {toolDef.layout === 'unit-converter' && unitTable ? (
        <section
          aria-label={benchTool.title[lang]}
          className="tv-stage p-5 sm:p-8 space-y-6"
          style={{ borderColor: 'var(--tv-hairline-strong)' }}
        >
          {/* Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-ink-muted)' }}>
              {lang === 'ur' ? 'فوری نمونے:' : 'Quick values:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_VALUES.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInputValue(preset)}
                  className="tv-control tv-mono min-h-[44px] min-w-[52px] px-3 border text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: inputValue === preset ? 'var(--tv-burgundy)' : 'var(--tv-surface-lift)',
                    borderColor: inputValue === preset ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                    color: inputValue === preset ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
                  }}
                  dir="ltr"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Value + From + Swap + To Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4 space-y-2">
              <label htmlFor={valueInputId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'مقدار درج کریں' : 'Enter value'}
              </label>
              <input
                id={valueInputId}
                type="number"
                step="any"
                inputMode="decimal"
                dir="ltr"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="1"
                className="tv-control tv-mono w-full min-h-[48px] px-4 border text-lg font-semibold bg-transparent"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div className="md:col-span-3 space-y-2">
              <label htmlFor={fromSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'اس اکائی سے' : 'From'}
              </label>
              <select
                id={fromSelectId}
                value={fromUnitId}
                onChange={(e) => setFromUnitId(e.target.value)}
                className="tv-control w-full min-h-[48px] px-3.5 border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                {unitTable.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name[lang]} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                aria-label={lang === 'ur' ? 'اکائیاں آپس میں بدلیں' : 'Swap units'}
                className="tv-control w-full md:w-auto min-h-[48px] px-4 border inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors hover:border-[var(--tv-gold)]"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-gold-ink)',
                }}
              >
                <ArrowRightLeft className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="md:hidden">{lang === 'ur' ? 'اکائیاں بدلیں' : 'Swap'}</span>
              </button>
            </div>

            <div className="md:col-span-3 space-y-2">
              <label htmlFor={toSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'اس اکائی میں' : 'To'}
              </label>
              <select
                id={toSelectId}
                value={toUnitId}
                onChange={(e) => setToUnitId(e.target.value)}
                className="tv-control w-full min-h-[48px] px-3.5 border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                {unitTable.units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name[lang]} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result or Validation Failure State */}
          {executionResult && !executionResult.ok ? (
            <div
              role="alert"
              className="tv-control p-4 border text-sm font-medium"
              style={{
                backgroundColor: 'var(--tv-alarm-surface)',
                borderColor: 'var(--tv-alarm)',
                color: 'var(--tv-alarm)',
              }}
            >
              {(activeFromUnit?.paceNumerator !== undefined || activeToUnit?.paceNumerator !== undefined) &&
              Number(inputValue) <= 0
                ? lang === 'ur'
                  ? 'پیس (time per distance) کی تبدیلی کے لیے 0 سے بڑا مثبت عدد درج کریں۔'
                  : 'Pace conversions require a positive number greater than 0.'
                : lang === 'ur'
                  ? 'براہِ کرم درست عددی مقدار درج کریں۔'
                  : executionResult.error}
            </div>
          ) : unitOutput ? (
            <div
              className="tv-recess p-5 sm:p-6 border space-y-4"
              style={{ borderColor: 'var(--tv-gold)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                    {lang === 'ur' ? 'تبدیل شدہ نتیجہ' : 'Converted result'}
                  </p>
                  <div
                    className="tv-mono text-2xl sm:text-4xl font-bold break-all"
                    style={{ color: 'var(--tv-ink)' }}
                    dir="ltr"
                  >
                    {unitOutput.formattedResult}{' '}
                    <span className="text-lg sm:text-2xl font-medium" style={{ color: 'var(--tv-gold-ink)' }}>
                      {unitOutput.toSymbol}
                    </span>
                  </div>
                  <p className="text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {inputValue} {activeFromUnit?.name[lang]} ({unitOutput.fromSymbol}) ={' '}
                    {unitOutput.formattedResult} {activeToUnit?.name[lang]} ({unitOutput.toSymbol})
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="tv-control min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-bold shrink-0 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--tv-burgundy)',
                    color: 'var(--tv-burgundy-contrast)',
                  }}
                >
                  {copied ? (
                    <Check className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied ? t.copiedSummary : lang === 'ur' ? 'نتیجہ کاپی کریں' : 'Copy result'}</span>
                </button>
              </div>

              {unitTable?.id === 'time' && (
                <div
                  className="p-3 text-xs rounded-lg border flex items-start gap-2"
                  style={{
                    backgroundColor: 'var(--tv-surface-raised)',
                    borderColor: 'var(--tv-gold)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                  <div>
                    <span className="font-bold">
                      {lang === 'ur' ? 'مہینہ اور سال کا اوسط کنونشن:' : 'Month & Year Convention Note:'}
                    </span>{' '}
                    {lang === 'ur'
                      ? '1 سال = 365.25 دن (جولیئن سال، 31,557,600 سیکنڈ)۔ اوسط مہینہ = سال ÷ 12 = 30.4375 دن (2,629,800 سیکنڈ)۔ یہ اوسط اقدار ہیں، قطعی تقویمی لمبائیاں نہیں۔'
                      : '1 year = 365.25 days (Julian year, 31,557,600 s); Average month = year ÷ 12 = 30.4375 days (2,629,800 s). Month and Year are averages, not exact calendar lengths.'}
                  </div>
                </div>
              )}

              {unitTable?.id === 'data-storage' && (
                <div
                  className="p-3 text-xs rounded-lg border flex items-start gap-2"
                  style={{
                    backgroundColor: 'var(--tv-surface-raised)',
                    borderColor: 'var(--tv-gold)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  <HardDrive className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                  <div>
                    <span className="font-bold">
                      {lang === 'ur' ? 'اسٹوریج سسٹم (اعشاری SI بمقابلہ بائنری IEC):' : 'Storage System (Decimal SI vs. Binary IEC):'}
                    </span>{' '}
                    {(() => {
                      const describeSystem = (unitId?: string) => {
                        if (unitId === 'kibibyte' || unitId === 'mebibyte' || unitId === 'gibibyte' || unitId === 'tebibyte') {
                          return lang === 'ur' ? 'بائنری (IEC، 1024 کی طاقت)' : 'Binary (IEC, powers of 1024)';
                        }
                        if (unitId === 'kilobyte' || unitId === 'megabyte' || unitId === 'gigabyte' || unitId === 'terabyte' || unitId === 'petabyte' || unitId === 'exabyte') {
                          return lang === 'ur' ? 'اعشاری (SI، 1000 کی طاقت)' : 'Decimal (SI, powers of 1000)';
                        }
                        return lang === 'ur' ? 'بنیادی اکائی (اعشاری اور بائنری دونوں میں مشترک)' : 'Base unit (shared by Decimal & Binary)';
                      };
                      return lang === 'ur'
                        ? `${activeFromUnit?.name.ur} (${unitOutput.fromSymbol}): ${describeSystem(activeFromUnit?.id)} · ${activeToUnit?.name.ur} (${unitOutput.toSymbol}): ${describeSystem(activeToUnit?.id)}۔ نوٹ: 1 کلو بائٹ (KB) = 1,000 بائٹس (اعشاری)، جبکہ 1 کیبی بائٹ (KiB) = 1,024 بائٹس (بائنری)۔`
                        : `${activeFromUnit?.name.en} (${unitOutput.fromSymbol}): ${describeSystem(activeFromUnit?.id)} · ${activeToUnit?.name.en} (${unitOutput.toSymbol}): ${describeSystem(activeToUnit?.id)}. Kilobyte (1 KB = 1,000 B) is Decimal SI; Kibibyte (1 KiB = 1,024 B) is Binary IEC.`;
                    })()}
                  </div>
                </div>
              )}

              {unitTable?.id === 'speed' &&
                (activeFromUnit?.id === 'mach' || activeToUnit?.id === 'mach') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Wind className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div>
                      <span className="font-bold">
                        {lang === 'ur' ? 'ماک کا مقررہ معیار:' : 'Mach Convention Note:'}
                      </span>{' '}
                      {lang === 'ur'
                        ? '1 ماک (Mach) = 343 میٹر فی سیکنڈ (سطحِ سمندر اور 20°C پر آواز کی رفتار)۔ درجہ حرارت بدلنے سے ماک کی رفتار بدلتی ہے، اس لیے یہاں یہی مقررہ معیار استعمال کیا گیا ہے۔'
                        : '1 Mach = 343 m/s (speed of sound at sea level, 20°C). Because the speed of sound varies with air temperature, this tool uses the fixed 343 m/s sea-level convention.'}
                    </div>
                  </div>
                )}

              {unitTable?.id === 'speed' &&
                (activeFromUnit?.paceNumerator !== undefined || activeToUnit?.paceNumerator !== undefined) && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div>
                        <span className="font-bold">Pace Note:</span>{' '}
                        This is a <strong>pace (time per distance), not a speed</strong> — faster speed means a lower pace number ({activeFromUnit?.id === 'minutes-per-kilometer' || activeToUnit?.id === 'minutes-per-kilometer' ? 'v = 16.6666667 ÷ min/km' : ''}{activeFromUnit?.id === 'minutes-per-mile' || activeToUnit?.id === 'minutes-per-mile' ? `${activeFromUnit?.id === 'minutes-per-kilometer' || activeToUnit?.id === 'minutes-per-kilometer' ? ' · ' : ''}v = 26.8224 ÷ min/mile` : ''}).
                      </div>
                      <div dir="rtl" className="text-right">
                        <span className="font-bold">پیس نوٹ (اردو):</span>{' '}
                        یہ <strong>پیس (فی فاصلہ وقت یعنی time per distance) ہے، رفتار (speed) نہیں</strong> — زیادہ تیز دوڑنے پر پیس کا عدد کم ہوتا ہے۔
                      </div>
                    </div>
                  </div>
                )}

              {unitTable?.id === 'power' &&
                (activeFromUnit?.id === 'horsepower' ||
                  activeToUnit?.id === 'horsepower' ||
                  activeFromUnit?.id === 'metric-horsepower' ||
                  activeToUnit?.id === 'metric-horsepower') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Zap className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div>
                        <span className="font-bold">
                          {lang === 'ur' ? 'ہارس پاور کا معیار:' : 'Horsepower Standard Note:'}
                        </span>{' '}
                        {(() => {
                          const hasImp = activeFromUnit?.id === 'horsepower' || activeToUnit?.id === 'horsepower';
                          const hasMetric =
                            activeFromUnit?.id === 'metric-horsepower' || activeToUnit?.id === 'metric-horsepower';
                          if (hasImp && hasMetric) {
                            return lang === 'ur'
                              ? 'امپیریل/میکینیکل ہارس پاور (1 hp = 745.699872 W) اور میٹرک ہارس پاور (1 PS = 735.49875 W، یعنی 75 kgf·m/s) دو مختلف معیارات ہیں۔'
                              : 'This tool converts between two different standards: Imperial/mechanical Horsepower (1 hp = 745.699872 W) and Metric Horsepower (1 PS = 735.49875 W, or 75 kgf·m/s).';
                          }
                          if (hasImp) {
                            return lang === 'ur'
                              ? 'یہ آلہ امپیریل/میکینیکل ہارس پاور (1 hp = 745.699872 W) استعمال کرتا ہے — یہ میٹرک ہارس پاور (PS = 735.49875 W) سے مختلف ہے۔'
                              : 'Uses Imperial/mechanical Horsepower (1 hp = 745.699872 W) — note that Metric Horsepower (PS = 735.49875 W) is a different unit.';
                          }
                          return lang === 'ur'
                            ? 'یہ آلہ میٹرک ہارس پاور (1 PS = 735.49875 W، یعنی 75 kgf·m/s) استعمال کرتا ہے — یہ امپیریل ہارس پاور (hp = 745.699872 W) سے مختلف ہے۔'
                            : 'Uses Metric Horsepower (1 PS = 735.49875 W, or 75 kgf·m/s) — note that Imperial/mechanical Horsepower (hp = 745.699872 W) is a different unit.';
                        })()}
                      </div>
                    </div>
                  </div>
                )}

              {/* Exact Factor & Execution Metadata */}
              <div
                className="pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
                style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}
              >
                <div className="flex flex-wrap items-center gap-4 tv-mono" dir="ltr">
                  <span>{unitOutput.formulaText}</span>
                  <span aria-hidden="true">·</span>
                  <span>{unitOutput.inverseFormulaText}</span>
                </div>
                <div className="flex items-center gap-3 tv-mono" dir="ltr" style={{ color: 'var(--tv-sage-ink)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {executionResult?.meta.durationMs ?? 0} ms
                  </span>
                  <span>·</span>
                  <span>0 B network</span>
                </div>
              </div>
            </div>
          ) : null}

          <noscript>
            <div className="tv-recess p-4 border text-sm space-y-1" style={{ borderColor: 'var(--tv-hairline)' }}>
              <div>{toolDef.metadata.summary[lang]}</div>
              {unitTable?.id === 'data-storage' && (
                <div className="text-xs opacity-80">
                  {lang === 'ur'
                    ? 'اعشاری SI اکائیاں (KB, MB, GB, TB, PB, EB) 1000 کی طاقت استعمال کرتی ہیں اور بائنری IEC اکائیاں (KiB, MiB, GiB, TiB) 1024 کی طاقت۔'
                    : 'Decimal SI units (KB, MB, GB, TB, PB, EB) use powers of 1000; Binary IEC units (KiB, MiB, GiB, TiB) use powers of 1024.'}
                </div>
              )}
              {unitTable?.id === 'speed' &&
                (activeFromUnit?.id === 'mach' || activeToUnit?.id === 'mach') && (
                  <div className="text-xs opacity-80">
                    1 Mach = 343 m/s (speed of sound at sea level, 20°C).
                  </div>
                )}
              {unitTable?.id === 'speed' &&
                (activeFromUnit?.paceNumerator !== undefined || activeToUnit?.paceNumerator !== undefined) && (
                  <div className="text-xs opacity-80">
                    Pace (time per distance), not a speed — یہ پیس (فی فاصلہ وقت) ہے، رفتار نہیں۔
                  </div>
                )}
              {unitTable?.id === 'power' &&
                (activeFromUnit?.id === 'horsepower' ||
                  activeToUnit?.id === 'horsepower' ||
                  activeFromUnit?.id === 'metric-horsepower' ||
                  activeToUnit?.id === 'metric-horsepower') && (
                  <div className="text-xs opacity-80">
                    Imperial/mechanical Horsepower (1 hp = 745.699872 W) and Metric Horsepower (1 PS = 735.49875 W) are distinct standards.
                  </div>
                )}
            </div>
          </noscript>
        </section>
      ) : toolDef.layout === 'color-converter' && activeFromColor && activeToColor ? (
        <section
          aria-label={benchTool.title[lang]}
          className="tv-stage p-5 sm:p-8 space-y-6"
          style={{ borderColor: 'var(--tv-hairline-strong)' }}
        >
          {/* Colour Sample Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-ink-muted)' }}>
              {lang === 'ur' ? 'فوری نمونے:' : 'Sample colours:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {activeFromColor.presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInputColorText(preset)}
                  className="tv-control tv-mono min-h-[44px] px-3 border text-xs sm:text-sm font-semibold transition-colors"
                  style={{
                    backgroundColor: inputColorText.trim() === preset ? 'var(--tv-burgundy)' : 'var(--tv-surface-lift)',
                    borderColor: inputColorText.trim() === preset ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                    color: inputColorText.trim() === preset ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
                  }}
                  dir="ltr"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Input + From Format + Swap + To Format Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-4 space-y-2">
              <label htmlFor={valueInputId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'رنگ درج کریں' : 'Enter colour value'}
              </label>
              <input
                id={valueInputId}
                type="text"
                dir="ltr"
                value={inputColorText}
                onChange={(e) => setInputColorText(e.target.value)}
                placeholder={activeFromColor.example}
                className="tv-control tv-mono w-full min-h-[48px] px-4 border text-base sm:text-lg font-semibold bg-transparent"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div className="md:col-span-3 space-y-2">
              <label htmlFor={fromSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'اس فارمیٹ سے' : 'From'}
              </label>
              <select
                id={fromSelectId}
                value={fromUnitId}
                onChange={(e) => handleFromColorSelectChange(e.target.value)}
                className="tv-control w-full min-h-[48px] px-3.5 border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                {COLOR_FORMATS.map((fmtItem) => (
                  <option key={fmtItem.id} value={fmtItem.id}>
                    {fmtItem.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                aria-label={lang === 'ur' ? 'فارمیٹ آپس میں بدلیں' : 'Swap colour formats'}
                className="tv-control w-full md:w-auto min-h-[48px] px-4 border inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors hover:border-[var(--tv-gold)]"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-gold-ink)',
                }}
              >
                <ArrowRightLeft className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="md:hidden">{lang === 'ur' ? 'بدلیں' : 'Swap'}</span>
              </button>
            </div>

            <div className="md:col-span-3 space-y-2">
              <label htmlFor={toSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'اس فارمیٹ میں' : 'To'}
              </label>
              <select
                id={toSelectId}
                value={toUnitId}
                onChange={(e) => setToUnitId(e.target.value)}
                className="tv-control w-full min-h-[48px] px-3.5 border text-sm font-medium"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                {COLOR_FORMATS.map((fmtItem) => (
                  <option key={fmtItem.id} value={fmtItem.id}>
                    {fmtItem.label[lang]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Result with Live Swatch Preview or Validation Failure */}
          {executionResult && !executionResult.ok ? (
            <div
              role="alert"
              className="tv-control p-4 border text-sm font-medium"
              style={{
                backgroundColor: 'var(--tv-alarm-surface)',
                borderColor: 'var(--tv-alarm)',
                color: 'var(--tv-alarm)',
              }}
            >
              {lang === 'ur'
                ? `درست ${activeFromColor.shortName} رنگ درج کریں (مثال: ${activeFromColor.example})`
                : executionResult.error}
            </div>
          ) : colorOutput ? (
            <div
              className="tv-recess p-5 sm:p-6 border space-y-4"
              style={{ borderColor: colorOutput.isApproximate ? 'var(--tv-burgundy)' : 'var(--tv-gold)' }}
            >
              {colorOutput.isApproximate && (
                <div
                  role="note"
                  className="tv-control px-3.5 py-2.5 border flex items-start gap-2.5 text-xs sm:text-sm font-medium"
                  style={{
                    backgroundColor: 'var(--tv-surface)',
                    borderColor: 'var(--tv-burgundy)',
                    color: 'var(--tv-burgundy-ink)',
                  }}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                  <div>
                    <strong className="font-bold">
                      {lang === 'ur' ? 'تخمینہ — قریب ترین رنگ' : 'Approximate — closest match'}
                    </strong>
                    <span className="ms-1.5" style={{ color: 'var(--tv-ink-muted)' }}>
                      {lang === 'ur'
                        ? 'NCS، Pantone اور RAL رنگوں کا کوئی حتمی ریاضیاتی فارمولا نہیں ہوتا؛ یہ قریب ترین دستیاب سواچ دکھا رہا ہے۔'
                        : 'NCS, Pantone, and RAL are proprietary swatch systems with no exact conversion formula — shown here as the closest CIELAB match.'}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  {/* Live Colour Swatch Preview */}
                  <div
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl border shrink-0 relative overflow-hidden shadow-xs"
                    style={{
                      borderColor: 'var(--tv-hairline-strong)',
                      backgroundImage:
                        'linear-gradient(45deg, #d4d4d8 25%, transparent 25%), linear-gradient(-45deg, #d4d4d8 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d4d4d8 75%), linear-gradient(-45deg, transparent 75%, #d4d4d8 75%)',
                      backgroundSize: '12px 12px',
                      backgroundPosition: '0 0, 0 6px, 6px -6px, -6px 0',
                    }}
                    role="img"
                    aria-label={
                      lang === 'ur'
                        ? `رنگ کا نمونہ ${colorOutput.swatchHex}`
                        : `Live colour preview ${colorOutput.swatchHex}`
                    }
                  >
                    <div
                      className="absolute inset-0"
                      style={{ backgroundColor: colorOutput.swatchCss }}
                    />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                      {lang === 'ur' ? 'تبدیل شدہ رنگ' : 'Converted colour'}
                      {colorOutput.isApproximate
                        ? lang === 'ur'
                          ? ' · تخمینہ'
                          : ' · Approximate'
                        : ''}
                    </p>
                    <div
                      className="tv-mono text-xl sm:text-3xl font-bold break-words"
                      style={{ color: 'var(--tv-ink)' }}
                      dir="ltr"
                    >
                      {colorOutput.formattedResult}
                    </div>
                    <p className="text-xs sm:text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                      {colorOutput.sourceSwatchLabel
                        ? `${colorOutput.sourceSwatchLabel} → `
                        : `${colorOutput.inputValue} (${colorOutput.fromLabel}) → `}
                      {colorOutput.targetSwatchLabel || `${colorOutput.toLabel} · Preview ${colorOutput.swatchHex}`}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="tv-control min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-bold shrink-0 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--tv-burgundy)',
                    color: 'var(--tv-burgundy-contrast)',
                  }}
                >
                  {copied ? (
                    <Check className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  )}
                  <span>{copied ? t.copiedSummary : lang === 'ur' ? 'نتیجہ کاپی کریں' : 'Copy result'}</span>
                </button>
              </div>

              <div
                className="pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
                style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}
              >
                <span className="font-medium">
                  {lang === 'ur' ? colorOutput.exactnessLabelUr : colorOutput.exactnessLabelEn}
                </span>
                <div className="flex items-center gap-3 tv-mono" dir="ltr" style={{ color: 'var(--tv-sage-ink)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {executionResult?.meta.durationMs ?? 0} ms
                  </span>
                  <span>·</span>
                  <span>0 B network</span>
                </div>
              </div>
            </div>
          ) : null}

          <noscript>
            <div className="tv-recess p-4 border text-sm" style={{ borderColor: 'var(--tv-hairline)' }}>
              {toolDef.metadata.summary[lang]}
            </div>
          </noscript>
        </section>
      ) : (
        /* Generic Standard Input -> Output Shell Layout (auto-detected from schema) */
        <section
          aria-label={benchTool.title[lang]}
          className="tv-stage p-5 sm:p-8 space-y-5"
          style={{ borderColor: 'var(--tv-hairline-strong)' }}
        >
          <div className="grid grid-cols-1 gap-4">
            {toolDef.fields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <label className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {field.label[lang]}
                </label>
                <input
                  type={field.kind === 'number' ? 'number' : 'text'}
                  value={genericFields[field.name] ?? ''}
                  onChange={(e) =>
                    setGenericFields((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  className="tv-control w-full min-h-[44px] px-3.5 border text-sm bg-transparent"
                  style={{
                    backgroundColor: 'var(--tv-ground)',
                    borderColor: 'var(--tv-hairline-strong)',
                    color: 'var(--tv-ink)',
                  }}
                />
              </div>
            ))}
          </div>
          {executionResult && (
            <div className="tv-recess p-4 border text-sm" style={{ borderColor: 'var(--tv-hairline)' }}>
              {executionResult.ok ? (
                <pre className="tv-mono text-xs overflow-x-auto m-0" dir="ltr">
                  {JSON.stringify(executionResult.data, null, 2)}
                </pre>
              ) : (
                <p className="m-0" style={{ color: 'var(--tv-alarm)' }}>{executionResult.error}</p>
              )}
            </div>
          )}
        </section>
      )}

      {/* Related Converters */}
      {relatedTools.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
              <h2 className="tv-display text-xl sm:text-2xl m-0" style={{ color: 'var(--tv-heading-ink)' }}>
                {toolDef.categorySlug === 'colour'
                  ? lang === 'ur'
                    ? 'متعلقہ رنگ کنورٹرز'
                    : 'Related colour converters'
                  : lang === 'ur'
                    ? 'متعلقہ کنورٹرز'
                    : 'Related converters'}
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
                    ? `تمام ${benchTool.category[lang]}`
                    : `View all ${benchTool.category[lang]}`}
                </span>
                <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ur' ? 'rotate-180' : ''}`} aria-hidden="true" />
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
                    {rel.metadata.title[lang]}
                  </div>
                  <div className="tv-mono text-xs truncate" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {rel.metadata.defaultFromUnit} → {rel.metadata.defaultToUnit}
                  </div>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 ${lang === 'ur' ? 'rotate-180' : ''}`}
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
              ? 'تمام اکائیوں کی تبدیلی خالص ریاضیاتی فارمولے کے تحت براہِ راست آپ کے براؤزر میں ہوتی ہے — صفر بائٹس اپلوڈ کے ساتھ۔'
              : 'Every conversion computes directly inside your browser from exact mathematical factors — zero server calls and zero bytes uploaded.'}
          </p>
        </div>
        <div className="shrink-0">
          <TrustGauge lang={lang} compact />
        </div>
      </section>
    </div>
  );
};
