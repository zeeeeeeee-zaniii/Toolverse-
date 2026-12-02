import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  Bookmark,
  BookmarkCheck,
  Check,
  Copy,
  Ruler,
  Scale,
  Thermometer,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface UnitConverterWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

type ConverterCategory = 'length' | 'weight' | 'temperature';

interface UnitOption {
  id: string;
  nameEn: string;
  nameUr: string;
  symbol: string;
  factorToStandard?: number; // Base unit: meter (length), gram (weight)
}

const LENGTH_UNITS: UnitOption[] = [
  { id: 'm', nameEn: 'Meters', nameUr: 'میٹر', symbol: 'm', factorToStandard: 1 },
  { id: 'km', nameEn: 'Kilometers', nameUr: 'کلومیٹر', symbol: 'km', factorToStandard: 1000 },
  { id: 'cm', nameEn: 'Centimeters', nameUr: 'سینٹی میٹر', symbol: 'cm', factorToStandard: 0.01 },
  { id: 'mm', nameEn: 'Millimeters', nameUr: 'ملی میٹر', symbol: 'mm', factorToStandard: 0.001 },
  { id: 'in', nameEn: 'Inches', nameUr: 'انچ', symbol: 'in', factorToStandard: 0.0254 },
  { id: 'ft', nameEn: 'Feet', nameUr: 'فٹ', symbol: 'ft', factorToStandard: 0.3048 },
  { id: 'yd', nameEn: 'Yards', nameUr: 'گز / یارڈ', symbol: 'yd', factorToStandard: 0.9144 },
  { id: 'mi', nameEn: 'Miles', nameUr: 'میل', symbol: 'mi', factorToStandard: 1609.344 },
];

const WEIGHT_UNITS: UnitOption[] = [
  { id: 'kg', nameEn: 'Kilograms', nameUr: 'کلوگرام', symbol: 'kg', factorToStandard: 1000 },
  { id: 'g', nameEn: 'Grams', nameUr: 'گرام', symbol: 'g', factorToStandard: 1 },
  { id: 'mg', nameEn: 'Milligrams', nameUr: 'ملی گرام', symbol: 'mg', factorToStandard: 0.001 },
  { id: 'lb', nameEn: 'Pounds', nameUr: 'پاؤنڈ', symbol: 'lb', factorToStandard: 453.59237 },
  { id: 'oz', nameEn: 'Ounces', nameUr: 'اونس', symbol: 'oz', factorToStandard: 28.349523125 },
  { id: 't', nameEn: 'Metric Tons', nameUr: 'میٹرک ٹن', symbol: 't', factorToStandard: 1000000 },
];

const TEMP_UNITS: UnitOption[] = [
  { id: 'c', nameEn: 'Celsius', nameUr: 'سیلسیس', symbol: '°C' },
  { id: 'f', nameEn: 'Fahrenheit', nameUr: 'فارن ہائٹ', symbol: '°F' },
  { id: 'k', nameEn: 'Kelvin', nameUr: 'کیلون', symbol: 'K' },
];

export const UnitConverterWorkspace: React.FC<UnitConverterWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [category, setCategory] = useState<ConverterCategory>('length');

  // Input value
  const [inputValue, setInputValue] = useState<string>('1');

  // Length Units
  const [fromLength, setFromLength] = useState('m');
  const [toLength, setToLength] = useState('ft');

  // Weight Units
  const [fromWeight, setFromWeight] = useState('kg');
  const [toWeight, setToWeight] = useState('lb');

  // Temperature Units
  const [fromTemp, setFromTemp] = useState('c');
  const [toTemp, setToTemp] = useState('f');

  const [copied, setCopied] = useState(false);

  const toolTitle =
    loc(tool.title, lang) || (lang === 'ur' ? 'یونٹ کنورٹر (پیمائشوں کی تبدیلی)' : 'Unit Converter');
  const toolSummary =
    loc(tool.summary, lang) ||
    'Convert length, weight, and temperature measurements locally in your browser with zero server uploads.';

  // Conversion Logic
  const conversionResult = useMemo(() => {
    const val = parseFloat(inputValue);
    if (isNaN(val)) return null;

    if (category === 'length') {
      const fromObj = LENGTH_UNITS.find((u) => u.id === fromLength)!;
      const toObj = LENGTH_UNITS.find((u) => u.id === toLength)!;
      const valInMeters = val * fromObj.factorToStandard!;
      const converted = valInMeters / toObj.factorToStandard!;
      const formatted =
        Math.abs(converted) < 0.000001 && converted !== 0
          ? converted.toExponential(4)
          : parseFloat(converted.toFixed(8)).toString();

      return {
        value: formatted,
        fromSymbol: fromObj.symbol,
        toSymbol: toObj.symbol,
        fromName: lang === 'ur' ? fromObj.nameUr : fromObj.nameEn,
        toName: lang === 'ur' ? toObj.nameUr : toObj.nameEn,
        formula: `1 ${fromObj.symbol} = ${(fromObj.factorToStandard! / toObj.factorToStandard!).toFixed(6)} ${toObj.symbol}`,
      };
    }

    if (category === 'weight') {
      const fromObj = WEIGHT_UNITS.find((u) => u.id === fromWeight)!;
      const toObj = WEIGHT_UNITS.find((u) => u.id === toWeight)!;
      const valInGrams = val * fromObj.factorToStandard!;
      const converted = valInGrams / toObj.factorToStandard!;
      const formatted =
        Math.abs(converted) < 0.000001 && converted !== 0
          ? converted.toExponential(4)
          : parseFloat(converted.toFixed(8)).toString();

      return {
        value: formatted,
        fromSymbol: fromObj.symbol,
        toSymbol: toObj.symbol,
        fromName: lang === 'ur' ? fromObj.nameUr : fromObj.nameEn,
        toName: lang === 'ur' ? toObj.nameUr : toObj.nameEn,
        formula: `1 ${fromObj.symbol} = ${(fromObj.factorToStandard! / toObj.factorToStandard!).toFixed(6)} ${toObj.symbol}`,
      };
    }

    if (category === 'temperature') {
      const fromObj = TEMP_UNITS.find((u) => u.id === fromTemp)!;
      const toObj = TEMP_UNITS.find((u) => u.id === toTemp)!;

      // First convert to Celsius
      let valInC = val;
      if (fromTemp === 'f') {
        valInC = ((val - 32) * 5) / 9;
      } else if (fromTemp === 'k') {
        valInC = val - 273.15;
      }

      // Convert from Celsius to target
      let targetVal = valInC;
      if (toTemp === 'f') {
        targetVal = (valInC * 9) / 5 + 32;
      } else if (toTemp === 'k') {
        targetVal = valInC + 273.15;
      }

      const formatted = parseFloat(targetVal.toFixed(4)).toString();

      let formulaStr = '';
      if (fromTemp === 'c' && toTemp === 'f') formulaStr = '°F = (°C × 9/5) + 32';
      else if (fromTemp === 'f' && toTemp === 'c') formulaStr = '°C = (°F - 32) × 5/9';
      else if (fromTemp === 'c' && toTemp === 'k') formulaStr = 'K = °C + 273.15';
      else if (fromTemp === 'k' && toTemp === 'c') formulaStr = '°C = K - 273.15';
      else if (fromTemp === 'f' && toTemp === 'k') formulaStr = 'K = (°F - 32) × 5/9 + 273.15';
      else if (fromTemp === 'k' && toTemp === 'f') formulaStr = '°F = (K - 273.15) × 9/5 + 32';
      else formulaStr = '1:1 identical unit';

      return {
        value: formatted,
        fromSymbol: fromObj.symbol,
        toSymbol: toObj.symbol,
        fromName: lang === 'ur' ? fromObj.nameUr : fromObj.nameEn,
        toName: lang === 'ur' ? toObj.nameUr : toObj.nameEn,
        formula: formulaStr,
      };
    }

    return null;
  }, [category, inputValue, fromLength, toLength, fromWeight, toWeight, fromTemp, toTemp, lang]);

  const handleSwap = () => {
    if (category === 'length') {
      const prevFrom = fromLength;
      setFromLength(toLength);
      setToLength(prevFrom);
    } else if (category === 'weight') {
      const prevFrom = fromWeight;
      setFromWeight(toWeight);
      setToWeight(prevFrom);
    } else if (category === 'temperature') {
      const prevFrom = fromTemp;
      setFromTemp(toTemp);
      setToTemp(prevFrom);
    }
  };

  const handleCopy = async () => {
    if (!conversionResult) return;
    try {
      await navigator.clipboard.writeText(
        `${inputValue} ${conversionResult.fromSymbol} = ${conversionResult.value} ${conversionResult.toSymbol}`,
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Ignore
    }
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

  const currentUnits =
    category === 'length' ? LENGTH_UNITS : category === 'weight' ? WEIGHT_UNITS : TEMP_UNITS;
  const currentFrom =
    category === 'length' ? fromLength : category === 'weight' ? fromWeight : fromTemp;
  const currentTo =
    category === 'length' ? toLength : category === 'weight' ? toWeight : toTemp;

  const setCurrentFrom = (val: string) => {
    if (category === 'length') setFromLength(val);
    else if (category === 'weight') setFromWeight(val);
    else setFromTemp(val);
  };

  const setCurrentTo = (val: string) => {
    if (category === 'length') setToLength(val);
    else if (category === 'weight') setToWeight(val);
    else setToTemp(val);
  };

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

      {/* Category Tabs: Length, Weight, Temperature */}
      <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'var(--tv-hairline)' }}>
        <button
          type="button"
          onClick={() => setCategory('length')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            category === 'length' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: category === 'length' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: category === 'length' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <Ruler className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'لمبائی (Length)' : 'Length'}</span>
        </button>
        <button
          type="button"
          onClick={() => setCategory('weight')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            category === 'weight' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: category === 'weight' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: category === 'weight' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <Scale className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'وزن (Weight)' : 'Weight'}</span>
        </button>
        <button
          type="button"
          onClick={() => setCategory('temperature')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            category === 'temperature' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: category === 'temperature' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: category === 'temperature' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <Thermometer className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'درجہ حرارت (Temperature)' : 'Temperature'}</span>
        </button>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Converter Inputs & Selectors */}
        <div className="lg:col-span-6 tv-stage p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div>
              <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'مقدار درج کریں' : 'Enter Value'}
              </label>
              <input
                type="number"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="tv-control w-full p-3.5 border rounded-xl text-lg font-mono"
                style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 items-center gap-3 pt-2">
              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs block font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'کس سے (From)' : 'From Unit'}
                </label>
                <select
                  value={currentFrom}
                  onChange={(e) => setCurrentFrom(e.target.value)}
                  className="tv-control w-full p-3 border rounded-xl text-sm font-medium"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
                >
                  {currentUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {lang === 'ur' ? u.nameUr : u.nameEn} ({u.symbol})
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-1 flex justify-center pt-4">
                <button
                  type="button"
                  onClick={handleSwap}
                  title="Swap units"
                  className="tv-control p-3 border rounded-full"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  <ArrowRightLeft className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
                </button>
              </div>

              <div className="sm:col-span-2 space-y-1">
                <label className="text-xs block font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'کس میں (To)' : 'To Unit'}
                </label>
                <select
                  value={currentTo}
                  onChange={(e) => setCurrentTo(e.target.value)}
                  className="tv-control w-full p-3 border rounded-xl text-sm font-medium"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}
                >
                  {currentUnits.map((u) => (
                    <option key={u.id} value={u.id}>
                      {lang === 'ur' ? u.nameUr : u.nameEn} ({u.symbol})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick unit presets */}
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'فوری پیمائشیں:' : 'Quick Presets:'}
              </span>
              <div className="flex flex-wrap gap-2">
                {category === 'length' && (
                  <>
                    <button
                      type="button"
                      onClick={() => { setFromLength('m'); setToLength('ft'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      m → ft
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFromLength('km'); setToLength('mi'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      km → mi
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFromLength('in'); setToLength('cm'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      in → cm
                    </button>
                  </>
                )}
                {category === 'weight' && (
                  <>
                    <button
                      type="button"
                      onClick={() => { setFromWeight('kg'); setToWeight('lb'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      kg → lb
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFromWeight('g'); setToWeight('oz'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      g → oz
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFromWeight('lb'); setToWeight('kg'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      lb → kg
                    </button>
                  </>
                )}
                {category === 'temperature' && (
                  <>
                    <button
                      type="button"
                      onClick={() => { setFromTemp('c'); setToTemp('f'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      °C → °F
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFromTemp('f'); setToTemp('c'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      °F → °C
                    </button>
                    <button
                      type="button"
                      onClick={() => { setFromTemp('c'); setToTemp('k'); }}
                      className="tv-control px-2.5 py-1 text-xs border rounded"
                      style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                    >
                      °C → K
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Results Screen */}
        <div className="lg:col-span-6 tv-stage p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
            <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'تبدیل شدہ نتیجہ' : 'Conversion Output'}
            </h2>
            {conversionResult && (
              <button
                type="button"
                onClick={handleCopy}
                className="tv-control px-3 py-1.5 border text-xs font-semibold inline-flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
              >
                {copied ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--tv-sage-ink)' }} /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.copiedSummary : t.copySummary}</span>
              </button>
            )}
          </div>

          {conversionResult ? (
            <div className="space-y-6">
              <div className="tv-recess p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
                <span className="text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                  {inputValue} {conversionResult.fromSymbol} ({conversionResult.fromName}) =
                </span>
                <span className="text-3xl sm:text-4xl font-mono font-bold tracking-tight" style={{ color: 'var(--tv-gold-ink)' }}>
                  {conversionResult.value} {conversionResult.toSymbol}
                </span>
                <span className="text-sm font-medium" style={{ color: 'var(--tv-ink)' }}>
                  {conversionResult.toName}
                </span>
              </div>

              <div className="tv-recess p-4 rounded-xl space-y-1.5 text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                <div className="flex justify-between items-center">
                  <span>{lang === 'ur' ? 'تبدیلی کا فارمولا:' : 'Conversion Formula:'}</span>
                  <span className="font-semibold" style={{ color: 'var(--tv-ink)' }}>{conversionResult.formula}</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <span>{lang === 'ur' ? 'حساب کی جگہ:' : 'Execution Context:'}</span>
                  <span className="font-semibold" style={{ color: 'var(--tv-sage-ink)' }}>{lang === 'ur' ? '100% مقامی براؤزر میموری' : '100% Local In-Browser'}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
              {lang === 'ur' ? 'براہِ کرم درست عددی مقدار درج کریں۔' : 'Please enter a valid numeric value.'}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
