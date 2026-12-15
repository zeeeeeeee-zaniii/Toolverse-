import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowRightLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Clock,
  Copy,
  Gauge,
  HardDrive,
  Maximize2,
  Monitor,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Thermometer,
  WifiOff,
  Wind,
  Zap,
  Waves,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { runEngineTool } from '../engine/defineTool';
import type { EngineToolDefinition, ToolResult } from '../engine/types';
import {
  COLOR_FORMATS,
  COLOR_FORMAT_MAP,
  type ColorFormatId,
} from '../tools/colour/colorMath';
import type { ColorConversionOutput } from '../tools/colour/template';
import { UNIT_TABLES } from '../tools/unit-converter/lengthUnits';
import { type PaperSizeUnitEntry } from '../tools/unit-converter/paperSizeUnits';
import { type TemperatureUnitEntry } from '../tools/unit-converter/temperatureUnits';
import {
  computeLiveCurrencyPairRate,
  loadLiveOrCachedCurrencyRates,
  readCachedCurrencyRates,
  type CurrencyRateSnapshot,
} from '../tools/unit-converter/currencyUnits';
import {
  getTodayDateTimeInZone,
  TIME_ZONE_UNITS,
  type TimeZoneUnitEntry,
} from '../tools/unit-converter/timeZoneUnits';
import type {
  CurrencyConversionOutput,
  TimeZoneConversionOutput,
  UnitConversionOutput,
} from '../tools/unit-converter/template';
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
const TEMP_PRESET_VALUES = ['-40', '0', '20', '37', '100'];

// DEC-117: generic field defaults must exist on the very first render.
// Initialising them in an effect made the first execution run with an
// empty payload, flashing a schema error (e.g. QR Code Generator showed
// "File must be plain text.") before the defaults landed.
function genericFieldDefaults(toolDef: EngineToolDefinition): Record<string, string> {
  const defaults: Record<string, string> = {
    fileBase64: '',
    fileName: '',
    file2Base64: '',
    file2Name: '',
  };
  for (const field of toolDef.fields) {
    defaults[field.name] = String(field.defaultValue ?? '');
  }
  return defaults;
}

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
  const dateInputId = useId();
  const timeInputId = useId();
  const fromSelectId = useId();
  const toSelectId = useId();

  const manualRateInputId = useId();
  const isColorTool = toolDef.layout === 'color-converter';
  const unitTable = toolDef.metadata.unitTableId
    ? UNIT_TABLES[toolDef.metadata.unitTableId]
    : undefined;
  const isTimeZoneTool = unitTable?.id === 'time-zone';
  const isCurrencyTool = unitTable?.id === 'currency';
  const isTemperatureTool = unitTable?.id === 'unit-conversion-temperature';

  const initialColorExample =
    COLOR_FORMAT_MAP[(toolDef.metadata.defaultFromUnit as ColorFormatId) ?? 'hex']?.example ?? '#FF0000';
  const initialTzZone =
    TIME_ZONE_UNITS.find((u) => u.id === toolDef.metadata.defaultFromUnit)?.timeZone ?? 'UTC';
  const initialNowTz = getTodayDateTimeInZone(initialTzZone);

  const [inputValue, setInputValue] = useState<string>(isTemperatureTool ? '0' : '1');
  const [inputDate, setInputDate] = useState<string>(initialNowTz.date);
  const [inputTime, setInputTime] = useState<string>(initialNowTz.time);
  const [inputColorText, setInputColorText] = useState<string>(initialColorExample);
  const [fromUnitId, setFromUnitId] = useState<string>(
    toolDef.metadata.defaultFromUnit ?? (isColorTool ? COLOR_FORMATS[0].id : unitTable?.units[0]?.id ?? ''),
  );
  const [toUnitId, setToUnitId] = useState<string>(
    toolDef.metadata.defaultToUnit ?? (isColorTool ? COLOR_FORMATS[1].id : unitTable?.units[1]?.id ?? ''),
  );
  const [copied, setCopied] = useState(false);

  // Currency live-rate state (fetched only for currency tools; typed amounts stay local)
  const [currencySnapshot, setCurrencySnapshot] = useState<CurrencyRateSnapshot | null>(() =>
    readCachedCurrencyRates(),
  );
  const [currencyLoading, setCurrencyLoading] = useState(false);
  const [currencyError, setCurrencyError] = useState(false);
  const [manualRateText, setManualRateText] = useState('');
  const [isOnline, setIsOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  // Generic standard-io fallback field values for future non-unit tools
  const [genericFields, setGenericFields] = useState<Record<string, string>>(() =>
    genericFieldDefaults(toolDef),
  );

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
    setInputValue(unitTable?.id === 'unit-conversion-temperature' ? '0' : '1');
    setManualRateText('');
    if (unitTable?.id === 'time-zone') {
      const tz = TIME_ZONE_UNITS.find((u) => u.id === nextFrom)?.timeZone ?? 'UTC';
      const nowTz = getTodayDateTimeInZone(tz);
      setInputDate(nowTz.date);
      setInputTime(nowTz.time);
    }
    setInputColorText(COLOR_FORMAT_MAP[nextFrom as ColorFormatId]?.example ?? '#FF0000');
    setCopied(false);

    setGenericFields(genericFieldDefaults(toolDef));
  }, [toolDef, unitTable]);

  // Track online/offline state + load daily cached or live exchange rates for currency tools
  useEffect(() => {
    if (!isCurrencyTool || typeof window === 'undefined') return;
    let active = true;

    const loadRates = async (forceRefresh = false) => {
      setCurrencyLoading(true);
      setCurrencyError(false);
      const snap = await loadLiveOrCachedCurrencyRates({ forceRefresh });
      if (!active) return;
      setCurrencyLoading(false);
      if (snap) {
        setCurrencySnapshot(snap);
        setCurrencyError(false);
      } else {
        setCurrencyError(true);
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      setCurrencySnapshot((prev) =>
        prev ? { ...prev, isStale: true, staleReason: 'offline' } : prev,
      );
    };

    const handleOnline = () => {
      setIsOnline(true);
      void loadRates(false);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);
    void loadRates(false);

    return () => {
      active = false;
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, [isCurrencyTool, toolDef.id]);

  const parsedManualRate = manualRateText.trim() !== '' ? Number(manualRateText.trim()) : Number.NaN;
  const hasValidManualRate = Number.isFinite(parsedManualRate) && parsedManualRate > 0;
  const livePairRate =
    isCurrencyTool && currencySnapshot
      ? computeLiveCurrencyPairRate(fromUnitId, toUnitId, currencySnapshot.rates)
      : Number.NaN;
  const effectiveCurrencyRate =
    fromUnitId === toUnitId ? 1 : hasValidManualRate ? parsedManualRate : livePairRate;
  const effectiveCurrencyStale =
    !hasValidManualRate && Boolean(currencySnapshot?.isStale || !isOnline);

  const [executionResult, setExecutionResult] = useState<ToolResult<unknown> | null>(null);

  useEffect(() => {
    let active = true;

    if (isCurrencyTool && (!Number.isFinite(effectiveCurrencyRate) || effectiveCurrencyRate <= 0)) {
      setExecutionResult(null);
      return () => {
        active = false;
      };
    }

    const payload =
      toolDef.layout === 'unit-converter' && isTimeZoneTool
        ? {
            date: inputDate,
            time: inputTime,
            fromUnitId,
            toUnitId,
          }
        : toolDef.layout === 'unit-converter' && isCurrencyTool
          ? {
              value: inputValue.trim() === '' ? Number.NaN : Number(inputValue),
              fromUnitId,
              toUnitId,
              exchangeRate: effectiveCurrencyRate,
              rateSourceLabel: hasValidManualRate
                ? lang === 'ur'
                  ? 'دستی مقرر کردہ ریٹ'
                  : 'Manual rate override'
                : lang === 'ur'
                  ? currencySnapshot?.sourceLabelUr ?? ''
                  : currencySnapshot?.sourceLabelEn ?? '',
              rateDate: currencySnapshot?.rateDate ?? '',
              isManualRate: hasValidManualRate,
              isStale: effectiveCurrencyStale,
            }
          : toolDef.layout === 'unit-converter'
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

    if ((toolDef.layout === 'pdf-file' || toolDef.layout === 'image-file' || toolDef.layout === 'generic-file') && !genericFields.fileBase64 && toolDef.fields.some((f) => f.kind === 'file')) {
      setExecutionResult(null);
      return () => {
        active = false;
      };
    }

    void runEngineTool(toolDef, payload).then((res) => {
      if (active) {
        setExecutionResult(res);
      }
    });

    return () => {
      active = false;
    };
  }, [
    toolDef,
    unitTable,
    isTimeZoneTool,
    isCurrencyTool,
    effectiveCurrencyRate,
    effectiveCurrencyStale,
    hasValidManualRate,
    currencySnapshot,
    lang,
    inputValue,
    inputDate,
    inputTime,
    inputColorText,
    fromUnitId,
    toUnitId,
    genericFields,
  ]);

  const tzOutput =
    isTimeZoneTool && executionResult?.ok
      ? (executionResult.data as TimeZoneConversionOutput)
      : null;

  const currencyOutput =
    isCurrencyTool && executionResult?.ok
      ? (executionResult.data as CurrencyConversionOutput)
      : null;

  const unitOutput =
    toolDef.layout === 'unit-converter' && !isTimeZoneTool && !isCurrencyTool && executionResult?.ok
      ? (executionResult.data as UnitConversionOutput)
      : null;

  const colorOutput =
    toolDef.layout === 'color-converter' && executionResult?.ok
      ? (executionResult.data as ColorConversionOutput)
      : null;

  const genericOutput =
    (toolDef.layout === 'standard-io' || toolDef.layout === 'pdf-file' || toolDef.layout === 'image-file' || toolDef.layout === 'generic-file') && executionResult?.ok
      ? (executionResult.data as {
          formattedResult?: string;
          formulaText?: string;
          detailText?: string;
          downloadBase64?: string;
          downloadName?: string;
          downloadMime?: string;
        })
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
  const activeFromTz = isTimeZoneTool ? (activeFromUnit as TimeZoneUnitEntry | undefined) : undefined;
  const activeToTz = isTimeZoneTool ? (activeToUnit as TimeZoneUnitEntry | undefined) : undefined;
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

  const handleRefreshCurrencyRates = async () => {
    setCurrencyLoading(true);
    setCurrencyError(false);
    const snap = await loadLiveOrCachedCurrencyRates({ forceRefresh: true });
    setCurrencyLoading(false);
    if (snap) {
      setCurrencySnapshot(snap);
      setCurrencyError(false);
    } else {
      setCurrencyError(true);
    }
  };

  const handleCopy = async () => {
    const summaryText = tzOutput
      ? `${tzOutput.sourceTime24} (${tzOutput.sourceDisplayDate}, ${activeFromUnit ? loc(activeFromUnit.name, lang) : tzOutput.fromSymbol} ${tzOutput.sourceOffsetLabel}) = ${tzOutput.targetTime24} (${tzOutput.targetDisplayDate}, ${activeToUnit ? loc(activeToUnit.name, lang) : tzOutput.toSymbol} ${tzOutput.targetOffsetLabel})`
      : currencyOutput
        ? `${inputValue} ${currencyOutput.fromCode} = ${currencyOutput.formattedResult} ${currencyOutput.toCode} (${currencyOutput.formulaText})`
        : unitOutput
          ? `${inputValue} ${unitOutput.fromSymbol} = ${unitOutput.formattedResult} ${unitOutput.toSymbol}`
          : colorOutput
            ? colorOutput.formattedResult
            : genericOutput?.formattedResult
              ? genericOutput.formattedResult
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
            {loc(benchTool.title, lang)}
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

      {/* Hero Header (Dial 1 Still) */}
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

      {/* Shared Schema-Driven Workspace */}
      {toolDef.layout === 'unit-converter' && unitTable && isTimeZoneTool ? (
        <section
          aria-label={loc(benchTool.title, lang)}
          className="tv-stage p-5 sm:p-8 space-y-6"
          style={{ borderColor: 'var(--tv-hairline-strong)' }}
        >
          {/* Quick Date/Time Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-ink-muted)' }}>
              {lang === 'ur' ? 'فوری اوقات:' : 'Quick presets:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const nowTz = getTodayDateTimeInZone(activeFromTz?.timeZone ?? 'UTC');
                  setInputDate(nowTz.date);
                  setInputTime(nowTz.time);
                }}
                className="tv-control tv-mono min-h-[40px] px-3 border text-xs font-semibold transition-colors"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                {lang === 'ur' ? 'موجودہ وقت' : 'Current time'}
              </button>
              {[
                { label: lang === 'ur' ? 'سردی · 15 جنوری 12:00' : 'Winter · 15 Jan 12:00', date: '2026-01-15', time: '12:00' },
                { label: lang === 'ur' ? 'گرمی · 15 جولائی 12:00' : 'Summer · 15 Jul 12:00', date: '2026-07-15', time: '12:00' },
                { label: '09:00', date: inputDate, time: '09:00' },
                { label: '18:00', date: inputDate, time: '18:00' },
              ].map((preset) => {
                const active = inputDate === preset.date && inputTime === preset.time;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setInputDate(preset.date);
                      setInputTime(preset.time);
                    }}
                    className="tv-control tv-mono min-h-[40px] px-3 border text-xs font-semibold transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--tv-burgundy)' : 'var(--tv-surface-lift)',
                      borderColor: active ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                      color: active ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
                    }}
                    dir="ltr"
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Date + Time + From City + Swap + To City */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-3 space-y-2">
              <label htmlFor={dateInputId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'تاریخ (پہلا شہر)' : 'Date'}
              </label>
              <input
                id={dateInputId}
                type="date"
                dir="ltr"
                value={inputDate}
                onChange={(e) => setInputDate(e.target.value)}
                className="tv-control tv-mono w-full min-h-[48px] px-3.5 border text-sm font-semibold bg-transparent"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label htmlFor={timeInputId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'وقت' : 'Time'}
              </label>
              <input
                id={timeInputId}
                type="time"
                dir="ltr"
                value={inputTime}
                onChange={(e) => setInputTime(e.target.value)}
                className="tv-control tv-mono w-full min-h-[48px] px-3.5 border text-base font-semibold bg-transparent"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              />
            </div>

            <div className="md:col-span-3 space-y-2">
              <label htmlFor={fromSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'اس شہر سے' : 'From city'}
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
                    {loc(u.name, lang)} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                aria-label={lang === 'ur' ? 'شہر آپس میں بدلیں' : 'Swap cities'}
                className="tv-control w-full min-h-[48px] px-3 border inline-flex items-center justify-center gap-2 text-sm font-semibold transition-colors hover:border-[var(--tv-gold)]"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-gold-ink)',
                }}
              >
                <ArrowRightLeft className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="md:hidden">{lang === 'ur' ? 'شہر بدلیں' : 'Swap'}</span>
              </button>
            </div>

            <div className="md:col-span-3 space-y-2">
              <label htmlFor={toSelectId} className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                {lang === 'ur' ? 'اس شہر میں' : 'To city'}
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
                    {loc(u.name, lang)} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Time Zone Result or Validation Error */}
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
                ? 'براہِ کرم درست تاریخ اور وقت درج کریں۔'
                : executionResult.error}
            </div>
          ) : tzOutput ? (
            <div
              className="tv-recess p-5 sm:p-6 border space-y-5"
              style={{ borderColor: 'var(--tv-gold)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5 min-w-0">
                  <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                    {lang === 'ur' ? `${activeToUnit?.name.ur ?? tzOutput.toSymbol} میں وقت` : `Local time in ${activeToUnit?.name.en ?? tzOutput.toSymbol}`}
                  </p>
                  <div className="flex flex-wrap items-baseline gap-3" dir="ltr">
                    <span className="tv-mono text-3xl sm:text-4xl font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {tzOutput.targetTime24}
                    </span>
                    <span className="tv-mono text-base sm:text-lg font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                      ({tzOutput.targetTime12})
                    </span>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full border"
                      style={{
                        backgroundColor: 'var(--tv-surface-raised)',
                        borderColor: 'var(--tv-gold)',
                        color: 'var(--tv-gold-ink)',
                      }}
                    >
                      {lang === 'ur' ? tzOutput.dayDeltaLabelUr : tzOutput.dayDeltaLabelEn}
                    </span>
                  </div>
                  <p className="text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }}>
                    <span className="tv-mono" dir="ltr">
                      {tzOutput.targetDisplayDate} ({tzOutput.targetDate})
                    </span>{' '}
                    · {lang === 'ur' ? tzOutput.diffLabelUr : tzOutput.diffLabelEn}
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

              {/* Dynamic Per-Date Offsets for Both Cities */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  className="p-3.5 rounded-lg border space-y-1"
                  style={{ backgroundColor: 'var(--tv-surface-raised)', borderColor: 'var(--tv-hairline)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {activeFromUnit ? loc(activeFromUnit.name, lang) : ''} ({tzOutput.fromSymbol})
                    </span>
                    <span className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-gold-ink)' }} dir="ltr">
                      {tzOutput.sourceOffsetLabel} ({tzOutput.sourceZoneAbbr})
                    </span>
                  </div>
                  <div className="tv-mono text-xs" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {tzOutput.sourceDisplayDate} · {tzOutput.sourceTime24} ({tzOutput.sourceTime12})
                  </div>
                  {activeFromTz && (
                    <div className="text-xs" style={{ color: 'var(--tv-ink-faint)' }}>
                      {loc(activeFromTz.zoneNotes, lang)}
                    </div>
                  )}
                </div>

                <div
                  className="p-3.5 rounded-lg border space-y-1"
                  style={{ backgroundColor: 'var(--tv-surface-raised)', borderColor: 'var(--tv-hairline)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {activeToUnit ? loc(activeToUnit.name, lang) : ''} ({tzOutput.toSymbol})
                    </span>
                    <span className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-gold-ink)' }} dir="ltr">
                      {tzOutput.targetOffsetLabel} ({tzOutput.targetZoneAbbr})
                    </span>
                  </div>
                  <div className="tv-mono text-xs" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {tzOutput.targetDisplayDate} · {tzOutput.targetTime24} ({tzOutput.targetTime12})
                  </div>
                  {activeToTz && (
                    <div className="text-xs" style={{ color: 'var(--tv-ink-faint)' }}>
                      {loc(activeToTz.zoneNotes, lang)}
                    </div>
                  )}
                </div>
              </div>

              <div
                className="pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
                style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}
              >
                <div className="flex flex-wrap items-center gap-3 tv-mono" dir="ltr">
                  <span>{tzOutput.formulaText}</span>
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
              <div>{loc(toolDef.metadata.summary, lang)}</div>
              <div className="text-xs opacity-80">
                {lang === 'ur'
                  ? 'یہ کنورٹر منتخب تاریخ کے مطابق خودکار DST اور معیاری UTC فرق لاگو کرتا ہے۔'
                  : 'Automatically applies winter standard time and summer daylight saving time (DST) rules for any chosen date.'}
              </div>
            </div>
          </noscript>
        </section>
      ) : toolDef.layout === 'unit-converter' && unitTable ? (
        <section
          aria-label={loc(benchTool.title, lang)}
          className="tv-stage p-5 sm:p-8 space-y-6"
          style={{ borderColor: 'var(--tv-hairline-strong)' }}
        >
          {/* Presets */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-ink-muted)' }}>
              {lang === 'ur' ? 'فوری نمونے:' : 'Quick values:'}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {(isTemperatureTool ? TEMP_PRESET_VALUES : PRESET_VALUES).map((preset) => (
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
                placeholder={isTemperatureTool ? '0' : '1'}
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
                    {loc(u.name, lang)} ({u.symbol})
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
                    {loc(u.name, lang)} ({u.symbol})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Currency Manual Rate Override + Refresh Bar */}
          {isCurrencyTool && (
            <div
              className="p-4 rounded-xl border flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              style={{
                backgroundColor: 'var(--tv-surface-raised)',
                borderColor: hasValidManualRate ? 'var(--tv-gold)' : 'var(--tv-hairline)',
              }}
            >
              <div className="flex-1 space-y-1.5">
                <label
                  htmlFor={manualRateInputId}
                  className="block text-xs font-semibold uppercase tracking-wider"
                  style={{ color: 'var(--tv-ink-muted)' }}
                >
                  {lang === 'ur'
                    ? `دستی ریٹ مقرر کریں (1 ${fromUnitId.toUpperCase()} = ? ${toUnitId.toUpperCase()})`
                    : `Manual rate override (1 ${fromUnitId.toUpperCase()} = ? ${toUnitId.toUpperCase()})`}
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id={manualRateInputId}
                    type="number"
                    step="any"
                    min="0"
                    inputMode="decimal"
                    dir="ltr"
                    value={manualRateText}
                    onChange={(e) => setManualRateText(e.target.value)}
                    placeholder={
                      Number.isFinite(livePairRate)
                        ? String(Number(livePairRate.toPrecision(8)))
                        : lang === 'ur'
                          ? 'مثال: 280'
                          : 'e.g. 280'
                    }
                    className="tv-control tv-mono w-full sm:w-52 min-h-[42px] px-3.5 border text-sm font-semibold bg-transparent"
                    style={{
                      backgroundColor: 'var(--tv-ground)',
                      borderColor: 'var(--tv-hairline-strong)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                  {manualRateText.trim() !== '' && (
                    <button
                      type="button"
                      onClick={() => setManualRateText('')}
                      className="tv-control min-h-[42px] px-3 border text-xs font-semibold"
                      style={{
                        backgroundColor: 'var(--tv-surface-lift)',
                        borderColor: 'var(--tv-hairline)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      {lang === 'ur' ? 'لائیو ریٹ بحال کریں' : 'Use live rate'}
                    </button>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleRefreshCurrencyRates()}
                disabled={currencyLoading || !isOnline}
                className="tv-control min-h-[42px] px-4 border inline-flex items-center justify-center gap-2 text-xs font-semibold disabled:opacity-50"
                style={{
                  backgroundColor: 'var(--tv-surface-lift)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-ink)',
                }}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${currencyLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
                <span>
                  {currencyLoading
                    ? lang === 'ur'
                      ? 'تازہ ہو رہا ہے...'
                      : 'Refreshing...'
                    : lang === 'ur'
                      ? 'ریٹ تازہ کریں'
                      : 'Refresh rate'}
                </span>
              </button>
            </div>
          )}

          {/* Result or Validation Failure State */}
          {isCurrencyTool && !hasValidManualRate && !currencySnapshot ? (
            <div
              role="status"
              className="tv-recess p-5 border text-sm space-y-2"
              style={{
                borderColor: currencyError ? 'var(--tv-alarm)' : 'var(--tv-gold)',
                color: 'var(--tv-ink)',
              }}
            >
              <div className="font-semibold">
                {currencyLoading
                  ? lang === 'ur'
                    ? 'لائیو کرنسی ریٹ لوڈ ہو رہا ہے...'
                    : 'Loading live market exchange rates...'
                  : lang === 'ur'
                    ? 'لائیو کرنسی ریٹ دستیاب نہیں — انٹرنیٹ چیک کریں یا اوپر دستی ریٹ درج کریں۔'
                    : 'Live exchange rate is currently unavailable — check your connection or enter a manual rate override above.'}
              </div>
            </div>
          ) : executionResult && !executionResult.ok ? (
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
          ) : currencyOutput ? (
            <div
              className="tv-recess p-5 sm:p-6 border space-y-4"
              style={{ borderColor: currencyOutput.isStale ? 'var(--tv-alarm)' : 'var(--tv-gold)' }}
            >
              {currencyOutput.isStale && !currencyOutput.isManualRate && (
                <div
                  role="status"
                  className="p-3 rounded-lg border flex items-start gap-2.5 text-xs font-semibold"
                  style={{
                    backgroundColor: 'var(--tv-alarm-surface)',
                    borderColor: 'var(--tv-alarm)',
                    color: 'var(--tv-alarm)',
                  }}
                >
                  <WifiOff className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {lang === 'ur'
                      ? `پرانا / آف لائن محفوظ شدہ ریٹ (STALE — لائیو نہیں): ${currencyOutput.rateDate} کا محفوظ ریٹ استعمال ہو رہا ہے۔`
                      : `STALE · Offline cached rate from ${currencyOutput.rateDate} — not guaranteed live while disconnected.`}
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                    {lang === 'ur' ? 'تبدیل شدہ رقم' : 'Converted amount'}
                  </p>
                  <div
                    className="tv-mono text-2xl sm:text-4xl font-bold break-all"
                    style={{ color: 'var(--tv-ink)' }}
                    dir="ltr"
                  >
                    {currencyOutput.formattedResult}{' '}
                    <span className="text-lg sm:text-2xl font-medium" style={{ color: 'var(--tv-gold-ink)' }}>
                      {currencyOutput.toCode}
                    </span>
                  </div>
                  <p className="text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {inputValue} {activeFromUnit ? loc(activeFromUnit.name, lang) : ''} ({currencyOutput.fromCode}) ={' '}
                    {currencyOutput.formattedResult} {activeToUnit ? loc(activeToUnit.name, lang) : ''} ({currencyOutput.toCode})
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

              {/* Rate, Source & Date/Time Attribution */}
              <div
                className="p-3.5 rounded-lg border grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs"
                style={{
                  backgroundColor: 'var(--tv-surface-raised)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
              >
                <div className="space-y-0.5">
                  <span className="block font-semibold uppercase tracking-wider text-[11px]" style={{ color: 'var(--tv-ink-faint)' }}>
                    {lang === 'ur' ? 'استعمال شدہ ریٹ' : 'Rate used'}
                  </span>
                  <span className="tv-mono font-bold block" dir="ltr">
                    {currencyOutput.formulaText}
                  </span>
                  <span className="tv-mono text-[11px] block" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                    {currencyOutput.inverseFormulaText}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <span className="block font-semibold uppercase tracking-wider text-[11px]" style={{ color: 'var(--tv-ink-faint)' }}>
                    {lang === 'ur' ? 'ذریعہ اور حیثیت' : 'Source & status'}
                  </span>
                  <span className="font-semibold block">{currencyOutput.rateSourceLabel}</span>
                  <span
                    className="inline-block tv-mono text-[11px] font-semibold"
                    style={{
                      color: currencyOutput.isManualRate
                        ? 'var(--tv-gold-ink)'
                        : currencyOutput.isStale
                          ? 'var(--tv-alarm)'
                          : 'var(--tv-sage-ink)',
                    }}
                  >
                    {currencyOutput.isManualRate
                      ? lang === 'ur'
                        ? 'دستی ریٹ'
                        : 'Manual override'
                      : currencyOutput.isStale
                        ? lang === 'ur'
                          ? 'پرانا / آف لائن محفوظ شدہ'
                          : 'STALE (cached offline)'
                        : lang === 'ur'
                          ? 'لائیو (روزانہ اپڈیٹ)'
                          : 'Live (daily cache)'}
                  </span>
                </div>

                <div className="space-y-0.5">
                  <span className="block font-semibold uppercase tracking-wider text-[11px]" style={{ color: 'var(--tv-ink-faint)' }}>
                    {lang === 'ur' ? 'ریٹ کی تاریخ و وقت' : 'Rate date & time'}
                  </span>
                  <span className="tv-mono font-semibold block" dir="ltr">
                    {currencySnapshot?.rateDate || currencyOutput.rateDate || '—'}
                  </span>
                  {currencySnapshot?.fetchedAtIso && (
                    <span className="tv-mono text-[11px] block" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                      {new Date(currencySnapshot.fetchedAtIso).toLocaleString(
                        lang === 'ar'
                          ? 'ar'
                          : lang === 'hi'
                            ? 'hi-IN'
                            : lang === 'ur'
                              ? 'ur-PK'
                              : lang === 'bn'
                                ? 'bn-BD'
                                : 'en-US',
                      )}
                    </span>
                  )}
                </div>
              </div>

              {/* Privacy & Local Execution Footer */}
              <div
                className="pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs"
                style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}
              >
                <span>
                  {lang === 'ur'
                    ? 'آپ کی درج کردہ رقم آپ کے آلے پر ہی رہتی ہے (صرف عمومی مارکیٹ ریٹ حاصل کیے جاتے ہیں)۔'
                    : 'Your entered amount never leaves this device — calculations run locally in browser memory.'}
                </span>
                <div className="flex items-center gap-3 tv-mono" dir="ltr" style={{ color: 'var(--tv-sage-ink)' }}>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {executionResult?.meta.durationMs ?? 0} ms
                  </span>
                  <span>·</span>
                  <span>0 B amount uploaded</span>
                </div>
              </div>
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
                    {inputValue} {activeFromUnit ? loc(activeFromUnit.name, lang) : ''} ({unitOutput.fromSymbol}) ={' '}
                    {unitOutput.formattedResult} {activeToUnit ? loc(activeToUnit.name, lang) : ''} ({unitOutput.toSymbol})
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

              {unitTable?.id === 'unit-conversion-paper-size' &&
                activeFromUnit &&
                activeToUnit &&
                (() => {
                  const fromPaper = activeFromUnit as PaperSizeUnitEntry;
                  const toPaper = activeToUnit as PaperSizeUnitEntry;
                  return (
                    <div
                      className="p-3.5 text-xs rounded-lg border space-y-2.5"
                      style={{
                        backgroundColor: 'var(--tv-surface-raised)',
                        borderColor: 'var(--tv-gold)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      <div className="flex items-center gap-2 font-bold">
                        <Maximize2 className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                        <span>
                          {lang === 'ur'
                            ? 'کاغذ کی پیمائش (ملی میٹر اور انچ) اور تعریفی رقبہ:'
                            : 'Paper Sheet Dimensions (mm & inches) & Definition Area:'}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div
                          className="p-2.5 rounded border space-y-0.5"
                          style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                        >
                          <div className="font-bold">
                            {loc(fromPaper.name, lang)} ({fromPaper.paperSeries})
                          </div>
                          <div className="tv-mono font-semibold" dir="ltr" style={{ color: 'var(--tv-gold-ink)' }}>
                            {fromPaper.dimensionsMm} · {fromPaper.dimensionsIn}
                          </div>
                          <div style={{ color: 'var(--tv-ink-muted)' }}>{loc(fromPaper.areaNote, lang)}</div>
                        </div>
                        <div
                          className="p-2.5 rounded border space-y-0.5"
                          style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                        >
                          <div className="font-bold">
                            {loc(toPaper.name, lang)} ({toPaper.paperSeries})
                          </div>
                          <div className="tv-mono font-semibold" dir="ltr" style={{ color: 'var(--tv-gold-ink)' }}>
                            {toPaper.dimensionsMm} · {toPaper.dimensionsIn}
                          </div>
                          <div style={{ color: 'var(--tv-ink-muted)' }}>{loc(toPaper.areaNote, lang)}</div>
                        </div>
                      </div>
                      <div style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur'
                          ? 'نوٹ: A-سیریز کا رقبہ 1 مربع میٹر (A0 = 1، ہر قدم نصف) کے قطعی حصوں پر مبنی ہے — گول کیے گئے ملی میٹر سے ضرب نہیں دیا جاتا۔ امریکی سائز قطعی انچ (1 انچ = 25.4 ملی میٹر) استعمال کرتے ہیں۔'
                          : 'Note: A-series factors use exact ISO fractions of 1 m² (A0 = 1, each step halves); printed whole-mm dimensions are rounded and are not multiplied to calculate area. US sizes use exact inches (1 in = 25.4 mm).'}
                      </div>
                    </div>
                  );
                })()}

              {unitTable?.id === 'electric-current' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'gilbert' ||
                  activeToUnit.id === 'gilbert' ||
                  activeFromUnit.id === 'biot' ||
                  activeToUnit.id === 'biot' ||
                  activeFromUnit.id === 'abampere' ||
                  activeToUnit.id === 'abampere' ||
                  activeFromUnit.id === 'statampere' ||
                  activeToUnit.id === 'statampere' ||
                  activeFromUnit.id === 'franklin-per-second' ||
                  activeToUnit.id === 'franklin-per-second') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Zap className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div className="font-bold">
                        {lang === 'ur'
                          ? 'برقی رو (Electric Current) کا معیار اور وضاحت:'
                          : 'Electric Current Unit Standard & Note:'}
                      </div>
                      {(activeFromUnit.id === 'gilbert' || activeToUnit.id === 'gilbert') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'گلبرٹ (Gi) دراصل مقناطیسی محرک قوت (Magnetomotive Force) کی اکائی ہے، جسے روایتی کنورٹر قدر 1 Gilbert = 0.795774715 A کے مطابق شامل کیا گیا ہے۔'
                            : 'Gilbert (Gi) is strictly a magnetomotive-force unit, listed here at the conventional converter equivalence 1 Gilbert = 0.795774715 A.'}
                        </div>
                      )}
                      {(activeFromUnit.id === 'biot' ||
                        activeToUnit.id === 'biot' ||
                        activeFromUnit.id === 'abampere' ||
                        activeToUnit.id === 'abampere') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'بایوٹ (Bi) اور ایب ایمپیئر (abA) برابر ہیں: 1 Biot = 1 Abampere = 10 A۔'
                            : 'Biot (Bi) and Abampere (abA) represent the same CGS electromagnetic current magnitude: 1 Biot = 1 Abampere = 10 A.'}
                        </div>
                      )}
                      {(activeFromUnit.id === 'statampere' ||
                        activeToUnit.id === 'statampere' ||
                        activeFromUnit.id === 'franklin-per-second' ||
                        activeToUnit.id === 'franklin-per-second') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'قطعی نسبت: 1 ایمپیئر = 2,997,924,580 اسٹیٹ ایمپیئر = 2,997,924,580 فرینکلن فی سیکنڈ (1 statA = 1 Fr/s = 3.3356409519815205e-10 A)۔'
                            : 'Exact CGS electrostatic relation: 1 A = 2,997,924,580 Statampere = 2,997,924,580 Franklin per Second (1 statA = 1 Fr/s = 3.3356409519815205e-10 A).'}
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {unitTable?.id === 'unit-conversion-frequency' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'rpm' ||
                  activeToUnit.id === 'rpm' ||
                  activeFromUnit.id === 'radians-per-second' ||
                  activeToUnit.id === 'radians-per-second' ||
                  activeFromUnit.id === 'degrees-per-second' ||
                  activeToUnit.id === 'degrees-per-second') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Activity className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div className="font-bold">
                        {lang === 'ur'
                          ? 'زاویائی تعدد (Angular Frequency) کا معیار اور وضاحت:'
                          : 'Angular Frequency Unit Note:'}
                      </div>
                      <div style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur'
                          ? 'RPM، ریڈین فی سیکنڈ (rad/s) اور ڈگری فی سیکنڈ (°/s) گردشی / زاویائی تعدد (Angular Frequency) کی اکائیاں ہیں:'
                          : 'RPM, Radians per Second (rad/s), and Degrees per Second (°/s) are angular-frequency units linked directly to cycles per second (Hz):'}
                      </div>
                      {(activeFromUnit.id === 'rpm' || activeToUnit.id === 'rpm') && (
                        <div className="tv-mono" dir="ltr" style={{ color: 'var(--tv-gold-ink)' }}>
                          1 RPM = 1/60 Hz (60 RPM = 1 Hz exact)
                        </div>
                      )}
                      {(activeFromUnit.id === 'radians-per-second' || activeToUnit.id === 'radians-per-second') && (
                        <div className="tv-mono" dir="ltr" style={{ color: 'var(--tv-gold-ink)' }}>
                          1 rad/s = 1/(2π) Hz (1 Hz = 6.283185307179586 rad/s)
                        </div>
                      )}
                      {(activeFromUnit.id === 'degrees-per-second' || activeToUnit.id === 'degrees-per-second') && (
                        <div className="tv-mono" dir="ltr" style={{ color: 'var(--tv-gold-ink)' }}>
                          1 °/s = 1/360 Hz (360 °/s = 1 Hz exact)
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {isTemperatureTool &&
                activeFromUnit &&
                activeToUnit &&
                (() => {
                  const fromTemp = activeFromUnit as TemperatureUnitEntry;
                  const toTemp = activeToUnit as TemperatureUnitEntry;
                  const celsiusVal = fromTemp.toCelsius(unitOutput.inputValue);
                  const hasAbsZeroScale =
                    fromTemp.id === 'kelvin' ||
                    toTemp.id === 'kelvin' ||
                    fromTemp.id === 'rankine' ||
                    toTemp.id === 'rankine';
                  const hasDelisleScale = fromTemp.id === 'delisle' || toTemp.id === 'delisle';
                  const isBelowAbsZero = Number.isFinite(celsiusVal) && celsiusVal < -273.15 - 1e-9;

                  return (
                    <div
                      className="p-3.5 text-xs rounded-lg border flex items-start gap-2.5"
                      style={{
                        backgroundColor: 'var(--tv-surface-raised)',
                        borderColor: isBelowAbsZero ? 'var(--tv-alarm)' : 'var(--tv-gold)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      <Thermometer
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: isBelowAbsZero ? 'var(--tv-alarm)' : 'var(--tv-gold-ink)' }}
                        aria-hidden="true"
                      />
                      <div className="space-y-1.5 w-full">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-bold">
                            {lang === 'ur'
                              ? 'درجہ حرارت فارمولا اور پیمانے کا نوٹ:'
                              : 'Temperature Formula Mode & Scale Note:'}
                          </span>
                          {fromTemp.id !== 'celsius' && toTemp.id !== 'celsius' && Number.isFinite(celsiusVal) && (
                            <span className="tv-mono" dir="ltr" style={{ color: 'var(--tv-sage-ink)' }}>
                              via Celsius: {Number(celsiusVal.toPrecision(13))} °C
                            </span>
                          )}
                        </div>
                        <div className="tv-mono font-semibold" dir="ltr" style={{ color: 'var(--tv-gold-ink)' }}>
                          {unitOutput.formulaText}
                        </div>
                        {hasAbsZeroScale && (
                          <div style={{ color: isBelowAbsZero ? 'var(--tv-alarm)' : 'var(--tv-ink-muted)' }}>
                            {lang === 'ur'
                              ? 'مطلق صفر (Absolute zero): −273.15°C = 0 K = 0°R (فزکس میں اس سے کم درجہ حرارت ممکن نہیں)۔'
                              : 'Absolute zero is −273.15°C = 0 K = 0°R (lowest theoretical thermodynamic temperature).'}
                          </div>
                        )}
                        {hasDelisleScale && (
                          <div style={{ color: 'var(--tv-ink-muted)' }}>
                            {lang === 'ur'
                              ? 'ڈیلائل (Delisle) الٹا پیمانہ ہے: زیادہ گرمی پر عدد کم ہوتا ہے (100°C = 0°De، 0°C = 150°De)۔'
                              : 'Delisle is a reversed scale — hotter temperatures produce a smaller number (100°C = 0°De, 0°C = 150°De).'}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()}

              {unitTable?.id === 'unit-conversion-force' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'ton-force' || activeToUnit.id === 'ton-force') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Gauge className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div className="font-bold">
                        {lang === 'ur'
                          ? 'ٹن فورس کا معیار (Metric Tonne-Force):'
                          : 'Ton Force Convention Note:'}
                      </div>
                      <div style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur'
                          ? 'اس صفحے پر Ton Force سے مراد metric tonne-force (1,000 kgf) = 9,806.65 N ہے (امریکی شارٹ ٹن فورس 8,896.44 N یا برطانوی لانگ ٹن فورس 9,964.02 N نہیں)۔'
                          : 'Ton Force on this converter uses metric tonne-force (1,000 kgf) = 9,806.65 N exactly (not US short ton-force 8,896.44 N or UK long ton-force 9,964.02 N).'}
                      </div>
                    </div>
                  </div>
                )}

              {unitTable?.id === 'unit-conversion-density' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'lb-per-gallon' ||
                  activeToUnit.id === 'lb-per-gallon' ||
                  activeFromUnit.id === 'slug-per-cubic-foot' ||
                  activeToUnit.id === 'slug-per-cubic-foot') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Gauge className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div className="font-bold">
                        {lang === 'ur'
                          ? 'کثافت کے پیمانے کا معیار (Density Unit Note):'
                          : 'Density Scale & Gallon Note:'}
                      </div>
                      {(activeFromUnit.id === 'lb-per-gallon' || activeToUnit.id === 'lb-per-gallon') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'lb per Gallon سے مراد US gallon (3.785411784 L) ہے: 1 lb/gal (US) = 119.82642731689663 kg/m³ (امپیریل گیلن نہیں)۔'
                            : 'lb per Gallon uses the US gallon (3.785411784 L): 1 lb/gal = 119.82642731689663 kg/m³ (not the imperial gallon 99.776 kg/m³).'}
                        </div>
                      )}
                      {(activeFromUnit.id === 'slug-per-cubic-foot' || activeToUnit.id === 'slug-per-cubic-foot') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'slug per Cubic Foot کثافت کی امپیریل (imperial) اکائی ہے: 1 slug = 14.5939029372 kg، 1 slug/ft³ = 515.3788183929714 kg/m³۔'
                            : 'slug per Cubic Foot is the imperial mass-density unit (1 slug = 14.5939029372 kg; 1 slug/ft³ = 515.3788183929714 kg/m³).'}
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {unitTable?.id === 'unit-conversion-flow-rate' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'barrels-per-day' ||
                  activeToUnit.id === 'barrels-per-day' ||
                  activeFromUnit.id === 'gallons-per-minute' ||
                  activeFromUnit.id === 'gallons-per-minute') && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Waves className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div className="font-bold">
                        {lang === 'ur'
                          ? 'فلو ریٹ کا معیار اور تیل کا بیرل (Flow Rate & Oil Barrel Note):'
                          : 'Flow Rate & Oil Barrel Scale Note:'}
                      </div>
                      {(activeFromUnit.id === 'barrels-per-day' || activeToUnit.id === 'barrels-per-day') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'بیرل فی دن (bbl/day) تیل کے معیار کے مطابق 42 امریکی گیلن = 158.987294928 لیٹر پر سختی سے طے ہے۔'
                            : 'Barrels per Day is pinned strictly to the oil barrel = 42 US gallons = 158.987294928 L exactly.'}
                        </div>
                      )}
                      {(activeFromUnit.id === 'gallons-per-minute' || activeToUnit.id === 'gallons-per-minute') && (
                        <div style={{ color: 'var(--tv-ink-muted)' }}>
                          {lang === 'ur'
                            ? 'گیلن فی منٹ میں US gallon (3.785411784 L) استعمال ہوتا ہے (برطانوی امپیریل گیلن نہیں)۔'
                            : 'Gallons per Minute uses the US gallon (3.785411784 L), not the imperial gallon.'}
                        </div>
                      )}
                    </div>
                  </div>
                )}

              {unitTable?.id === 'unit-conversion-screen-size' &&
                activeFromUnit &&
                activeToUnit && (
                  <div
                    className="p-3 text-xs rounded-lg border flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--tv-surface-raised)',
                      borderColor: 'var(--tv-gold)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <Monitor className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--tv-gold-ink)' }} aria-hidden="true" />
                    <div className="space-y-1">
                      <div className="font-bold">
                        {lang === 'ur'
                          ? 'طے شدہ مفروضات اور اضافی اکائیوں کا نوٹ (Screen Size Assumptions):'
                          : 'Stated Assumptions & Relative Unit Note:'}
                      </div>
                      <div style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur'
                          ? 'یہ تبدیلی 96 DPI اور 16px root font size کے طے شدہ معیار پر مبنی ہے (1 in = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem)۔'
                          : 'Calculated using stated assumptions: 96 DPI and 16px root font size (1 in = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem).'}
                      </div>
                      <div style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur'
                          ? 'اہم نوٹ: px، em اور rem اضافی (relative) CSS/ٹائپوگرافک اکائیاں ہیں، اصل جسمانی اسکرین سائز نہیں (اصل جسمانی پیمائش ڈسپلے DPI اور فونٹ سائز پر منحصر ہوتی ہے)۔'
                          : 'Important: px, em, and rem are relative CSS/typographic units, not physical screen size — actual physical rendering depends on display pixel density and inherited font size.'}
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
              <div>{loc(toolDef.metadata.summary, lang)}</div>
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
              {isCurrencyTool && (
                <div className="text-xs opacity-80">
                  {lang === 'ur'
                    ? 'کرنسی ریٹ روزانہ محفوظ کیے جاتے ہیں؛ آف لائن ہونے پر پرانا ریٹ واضح انتباہ کے ساتھ دکھایا جاتا ہے۔'
                    : 'Live currency exchange rates update daily in your browser, with offline cached fallback and manual rate override.'}
                </div>
              )}
              {unitTable?.id === 'unit-conversion-paper-size' && activeFromUnit && activeToUnit && (
                <div className="text-xs opacity-80">
                  {`${loc(activeFromUnit.name, lang)}: ${(activeFromUnit as PaperSizeUnitEntry).dimensionsMm} (${(activeFromUnit as PaperSizeUnitEntry).dimensionsIn}) · ${loc(activeToUnit.name, lang)}: ${(activeToUnit as PaperSizeUnitEntry).dimensionsMm} (${(activeToUnit as PaperSizeUnitEntry).dimensionsIn})`}
                </div>
              )}
              {unitTable?.id === 'electric-current' && activeFromUnit && activeToUnit && (
                <div className="text-xs opacity-80">
                  {lang === 'ur'
                    ? '1 ایمپیئر = 2,997,924,580 اسٹیٹ ایمپیئر (1 Bi = 1 abA = 10 A)؛ گلبرٹ مقناطیسی محرک قوت کی اکائی ہے جو روایتی قدر 0.795774715 A پر شامل ہے۔'
                    : '1 A = 2,997,924,580 Statampere = 2,997,924,580 Fr/s; 1 Biot = 1 Abampere = 10 A; Gilbert is a magnetomotive-force unit included at 0.795774715 A.'}
                </div>
              )}
              {unitTable?.id === 'unit-conversion-frequency' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'rpm' ||
                  activeToUnit.id === 'rpm' ||
                  activeFromUnit.id === 'radians-per-second' ||
                  activeToUnit.id === 'radians-per-second' ||
                  activeFromUnit.id === 'degrees-per-second' ||
                  activeToUnit.id === 'degrees-per-second') && (
                  <div className="text-xs opacity-80">
                    {lang === 'ur'
                      ? 'RPM (60 RPM = 1 Hz)، ریڈین فی سیکنڈ (1 Hz = 6.283185307179586 rad/s) اور ڈگری فی سیکنڈ (360 °/s = 1 Hz) زاویائی تعدد کی اکائیاں ہیں۔'
                      : 'Angular-frequency units: 60 RPM = 1 Hz; 1 Hz = 6.283185307179586 rad/s (1/(2π) Hz); 360 Degrees per Second = 1 Hz.'}
                  </div>
                )}
              {isTemperatureTool && activeFromUnit && activeToUnit && (
                <div className="text-xs opacity-80">
                  {lang === 'ur'
                    ? 'تمام تبدیلیاں سیلسیئس (°C) فارمولوں سے گزرتی ہیں؛ مطلق صفر −273.15°C = 0 K = 0°R اور ڈیلائل الٹا پیمانہ ہے (100°C = 0°De، 0°C = 150°De)۔'
                    : 'Formula mode routed via Celsius; absolute zero is −273.15°C = 0 K = 0°R, and Delisle is reversed (100°C = 0°De, 0°C = 150°De).'}
                </div>
              )}
              {unitTable?.id === 'unit-conversion-force' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'ton-force' || activeToUnit.id === 'ton-force') && (
                  <div className="text-xs opacity-80">
                    {lang === 'ur'
                      ? 'ٹن فورس = metric tonne-force (1,000 kgf) = 9,806.65 N (امریکی شارٹ یا برطانوی لانگ ٹن فورس نہیں)۔'
                      : 'Ton Force = metric tonne-force (1,000 kgf) = 9,806.65 N exactly.'}
                  </div>
                )}
              {unitTable?.id === 'unit-conversion-density' &&
                activeFromUnit &&
                activeToUnit &&
                (activeFromUnit.id === 'lb-per-gallon' ||
                  activeToUnit.id === 'lb-per-gallon' ||
                  activeFromUnit.id === 'slug-per-cubic-foot' ||
                  activeToUnit.id === 'slug-per-cubic-foot') && (
                  <div className="text-xs opacity-80">
                    {lang === 'ur'
                      ? 'lb per Gallon میں US gallon (3.785411784 L) استعمال ہوتا ہے اور slug/ft³ امپیریل (imperial) کثافت کی اکائی ہے۔'
                      : 'lb per Gallon uses the US gallon (3.785411784 L); slug per Cubic Foot is the imperial mass-density unit.'}
                  </div>
                )}
              {unitTable?.id === 'unit-conversion-screen-size' && (
                <div className="text-xs opacity-80">
                  {lang === 'ur'
                    ? 'طے شدہ مفروضات: 96 DPI اور 16px root font size (1 in = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem)۔ px، em اور rem اضافی (relative) CSS اکائیاں ہیں، جسمانی اسکرین سائز نہیں۔'
                    : 'Stated assumptions: 96 DPI and 16px root font size (1 in = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem). Note: px, em, and rem are relative CSS/typographic units, not physical screen size.'}
                </div>
              )}
            </div>
          </noscript>
        </section>
      ) : toolDef.layout === 'color-converter' && activeFromColor && activeToColor ? (
        <section
          aria-label={loc(benchTool.title, lang)}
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
                    {loc(fmtItem.label, lang)}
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
                    {loc(fmtItem.label, lang)}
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
              {loc(toolDef.metadata.summary, lang)}
            </div>
          </noscript>
        </section>
      ) : (
        /* Generic Standard Input -> Output Shell Layout (auto-detected from schema) */
        <section
          aria-label={loc(benchTool.title, lang)}
          className="tv-stage p-5 sm:p-8 space-y-5"
          style={{ borderColor: 'var(--tv-hairline-strong)' }}
        >
          <div className="grid grid-cols-1 gap-4">
            {toolDef.fields.map((field) => (
              <div key={field.name} className="space-y-1.5">
                <label className="block text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {loc(field.label, lang)}
                </label>
                {field.kind === 'file' ? (
                  <label
                    className="border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer min-h-[180px]"
                    style={{ borderColor: 'var(--tv-hairline-strong)', backgroundColor: 'var(--tv-ground)' }}
                  >
                    <input
                      type="file"
                      accept={toolDef.layout === 'image-file' ? 'image/*,.svg' : toolDef.layout === 'generic-file' ? undefined : '.pdf,application/pdf'}
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => {
                          const result = String(reader.result ?? '');
                          setGenericFields((prev) => ({
                            ...prev,
                            [field.name]: result.replace(/^data:[^;]+;base64,/, ''),
                            [field.name === 'file2Base64' ? 'file2Name' : 'fileName']: file.name,
                          }));
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                    <p className="text-sm font-medium mb-1" style={{ color: 'var(--tv-ink)' }}>
                      {(field.name === 'file2Base64' ? genericFields.file2Name : genericFields.fileName)
                        ? (field.name === 'file2Base64' ? genericFields.file2Name : genericFields.fileName)
                        : lang === 'ur'
                          ? 'فائل منتخب کریں'
                          : toolDef.layout === 'image-file' ? 'Click to choose an image file' : toolDef.layout === 'generic-file' ? 'Click to choose a file' : 'Click to choose a PDF file'}
                    </p>
                    <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                      {lang === 'ur'
                        ? 'فائل براؤزر میں ہی رہتی ہے — 0 بائٹس اپلوڈ'
                        : 'Stays in your browser — 0 bytes uploaded'}
                    </p>
                  </label>
                ) : field.kind === 'textarea' ? (
                  <textarea
                    rows={6}
                    value={genericFields[field.name] ?? ''}
                    onChange={(e) =>
                      setGenericFields((prev) => ({ ...prev, [field.name]: e.target.value }))
                    }
                    className="tv-control w-full min-h-[44px] px-3.5 py-2.5 border text-sm bg-transparent"
                    style={{
                      backgroundColor: 'var(--tv-ground)',
                      borderColor: 'var(--tv-hairline-strong)',
                      color: 'var(--tv-ink)',
                    }}
                  />
                ) : (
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
                )}
              </div>
            ))}
          </div>
          {executionResult && (
            <div className="tv-recess p-4 sm:p-5 border space-y-3" style={{ borderColor: 'var(--tv-hairline)' }}>
              {executionResult.ok && genericOutput?.formattedResult ? (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <p className="tv-smallcaps text-xs m-0" style={{ color: 'var(--tv-gold-ink)' }}>
                        {lang === 'ur' ? 'نتیجہ' : 'Result'}
                      </p>
                      <div className="tv-mono text-xl sm:text-3xl font-bold break-words whitespace-pre-wrap" style={{ color: 'var(--tv-ink)' }} dir="ltr">
                        {genericOutput.formattedResult}
                      </div>
                      {genericOutput.detailText ? (
                        <p className="text-xs sm:text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }} dir="ltr">
                          {genericOutput.detailText}
                        </p>
                      ) : null}
                      {genericOutput.downloadBase64 && genericOutput.downloadMime?.startsWith('image/') ? (
                        <img
                          src={`data:${genericOutput.downloadMime};base64,${genericOutput.downloadBase64}`}
                          alt={lang === 'ur' ? 'نتیجہ تصویر' : 'Result image preview'}
                          className="max-w-full max-h-80 rounded-lg border"
                          style={{ borderColor: 'var(--tv-hairline)' }}
                        />
                      ) : null}
                      {genericOutput.downloadBase64 ? (
                        <button
                          type="button"
                          onClick={() => {
                            const binary = atob(genericOutput.downloadBase64 ?? '');
                            const bytes = new Uint8Array(binary.length);
                            for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
                            const url = URL.createObjectURL(
                              new Blob([bytes], { type: genericOutput.downloadMime || 'application/pdf' }),
                            );
                            const link = document.createElement('a');
                            link.href = url;
                            link.download = genericOutput.downloadName || 'toolkorahub.pdf';
                            document.body.appendChild(link);
                            link.click();
                            link.remove();
                            window.setTimeout(() => URL.revokeObjectURL(url), 4000);
                          }}
                          className="tv-control min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-bold transition-opacity hover:opacity-90"
                          style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}
                        >
                          <span>{lang === 'ur' ? 'ڈاؤن لوڈ کریں' : 'Download result'}</span>
                        </button>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="tv-control min-h-[44px] px-5 inline-flex items-center justify-center gap-2 text-sm font-bold shrink-0 transition-opacity hover:opacity-90"
                      style={{ backgroundColor: 'var(--tv-burgundy)', color: 'var(--tv-burgundy-contrast)' }}
                    >
                      {copied ? (
                        <Check className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      )}
                      <span>{copied ? t.copiedSummary : lang === 'ur' ? 'نتیجہ کاپی کریں' : 'Copy result'}</span>
                    </button>
                  </div>
                  <div className="pt-3 border-t flex flex-wrap items-center justify-between gap-3 text-xs" style={{ borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink-muted)' }}>
                    <span className="font-medium" dir="ltr">{genericOutput.formulaText}</span>
                    <div className="flex items-center gap-3 tv-mono" dir="ltr" style={{ color: 'var(--tv-sage-ink)' }}>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {executionResult.meta.durationMs} ms
                      </span>
                      <span>·</span>
                      <span>0 B network</span>
                    </div>
                  </div>
                </>
              ) : executionResult.ok ? (
                <pre className="tv-mono text-xs overflow-x-auto m-0" dir="ltr">
                  {JSON.stringify(executionResult.data, null, 2)}
                </pre>
              ) : (
                <p className="m-0 text-sm" style={{ color: 'var(--tv-alarm)' }}>{executionResult.error}</p>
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
                    {rel.metadata.defaultFromUnit} → {rel.metadata.defaultToUnit}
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
