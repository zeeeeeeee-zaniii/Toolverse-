import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Calendar,
  CalendarPlus,
  Check,
  Clock,
  Copy,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface DateCalculatorWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

export const DateCalculatorWorkspace: React.FC<DateCalculatorWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [activeTab, setActiveTab] = useState<'diff' | 'offset'>('diff');

  const todayStr = useMemo(() => new Date().toISOString().split('T')[0], []);
  const nextMonthStr = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().split('T')[0];
  }, []);

  // Tab 1: Days Between Dates State
  const [startDate, setStartDate] = useState(todayStr);
  const [endDate, setEndDate] = useState(nextMonthStr);
  const [copiedDiff, setCopiedDiff] = useState(false);

  // Tab 2: Add / Subtract Days State
  const [baseDate, setBaseDate] = useState(todayStr);
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [offsetDays, setOffsetDays] = useState('14');
  const [copiedOffset, setCopiedOffset] = useState(false);

  const toolTitle =
    loc(tool.title, lang) || (lang === 'ur' ? 'تاریخ اور دنوں کا کیلکولیٹر' : 'Date Calculator');
  const toolSummary =
    loc(tool.summary, lang) ||
    'Calculate days between two dates, or add and subtract days from any date locally with zero server uploads.';

  // Calculation for Difference
  const diffResult = useMemo(() => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate + 'T00:00:00');
    const end = new Date(endDate + 'T00:00:00');

    if (isNaN(start.getTime()) || isNaN(end.getTime())) return null;

    const diffMs = end.getTime() - start.getTime();
    const totalDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    const absDays = Math.abs(totalDays);

    const weeks = Math.floor(absDays / 7);
    const remainingDays = absDays % 7;

    // Calculate working days (Mon-Fri) vs weekend days
    let workdays = 0;
    let weekends = 0;
    const minTime = Math.min(start.getTime(), end.getTime());
    const maxTime = Math.max(start.getTime(), end.getTime());
    const cur = new Date(minTime);

    while (cur.getTime() < maxTime) {
      const dayOfWeek = cur.getDay(); // 0 is Sun, 6 is Sat
      if (dayOfWeek === 0 || dayOfWeek === 6) {
        weekends++;
      } else {
        workdays++;
      }
      cur.setDate(cur.getDate() + 1);
    }

    return {
      totalDays,
      absDays,
      weeks,
      remainingDays,
      workdays,
      weekends,
      isFuture: totalDays >= 0,
    };
  }, [startDate, endDate]);

  // Calculation for Add / Subtract
  const offsetResult = useMemo(() => {
    if (!baseDate) return null;
    const base = new Date(baseDate + 'T00:00:00');
    const days = parseInt(offsetDays, 10);
    if (isNaN(base.getTime()) || isNaN(days)) return null;

    const target = new Date(base);
    if (operation === 'add') {
      target.setDate(target.getDate() + days);
    } else {
      target.setDate(target.getDate() - days);
    }

    const weekdaysEn = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const weekdaysUr = ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'];

    const monthsEn = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    const monthsUr = [
      'جنوری', 'فروری', 'مارچ', 'اپریل', 'مئی', 'جون',
      'جولائی', 'اگست', 'ستمبر', 'اکتوبر', 'نومبر', 'دسمبر'
    ];

    const dayName = lang === 'ur' ? weekdaysUr[target.getDay()] : weekdaysEn[target.getDay()];
    const monthName = lang === 'ur' ? monthsUr[target.getMonth()] : monthsEn[target.getMonth()];
    const dateNum = target.getDate();
    const yearNum = target.getFullYear();

    const formattedTarget = lang === 'ur'
      ? `${dayName}، ${dateNum} ${monthName} ${yearNum}`
      : `${dayName}, ${monthName} ${dateNum}, ${yearNum}`;

    const isoDate = target.toISOString().split('T')[0];

    return {
      isoDate,
      formattedTarget,
      dayName,
      days,
    };
  }, [baseDate, operation, offsetDays, lang]);

  const handleCopy = async (text: string, type: 'diff' | 'offset') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'diff') {
        setCopiedDiff(true);
        setTimeout(() => setCopiedDiff(false), 1500);
      } else {
        setCopiedOffset(true);
        setTimeout(() => setCopiedOffset(false), 1500);
      }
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

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'var(--tv-hairline)' }}>
        <button
          type="button"
          onClick={() => setActiveTab('diff')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            activeTab === 'diff' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: activeTab === 'diff' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: activeTab === 'diff' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <Calendar className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'دو تاریخوں کے درمیان دن' : 'Days Between Dates'}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('offset')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            activeTab === 'offset' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: activeTab === 'offset' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: activeTab === 'offset' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <CalendarPlus className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'دن جمع یا منہا کریں' : 'Add or Subtract Days'}</span>
        </button>
      </div>

      {activeTab === 'diff' ? (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Inputs */}
          <div className="lg:col-span-5 tv-stage p-6 sm:p-8 space-y-6">
            <h2 className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'تاریخیں منتخب کریں' : 'Select Date Range'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'ابتدائی تاریخ (Start Date)' : 'Start Date'}
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="tv-control w-full px-3 py-2.5 border rounded-lg text-sm font-mono"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                />
              </div>

              <div>
                <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'آخری تاریخ (End Date)' : 'End Date'}
                </label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="tv-control w-full px-3 py-2.5 border rounded-lg text-sm font-mono"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setStartDate(todayStr);
                    const d = new Date();
                    d.setDate(d.getDate() + 7);
                    setEndDate(d.toISOString().split('T')[0]);
                  }}
                  className="tv-control px-3 py-1.5 border text-xs rounded"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  {lang === 'ur' ? '+1 ہفتہ' : '+1 Week'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStartDate(todayStr);
                    const d = new Date();
                    d.setDate(d.getDate() + 30);
                    setEndDate(d.toISOString().split('T')[0]);
                  }}
                  className="tv-control px-3 py-1.5 border text-xs rounded"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  {lang === 'ur' ? '+1 ماہ' : '+30 Days'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStartDate(todayStr);
                    const d = new Date();
                    d.setFullYear(d.getFullYear() + 1);
                    setEndDate(d.toISOString().split('T')[0]);
                  }}
                  className="tv-control px-3 py-1.5 border text-xs rounded"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  {lang === 'ur' ? '+1 سال' : '+1 Year'}
                </button>
              </div>
            </div>
          </div>

          {/* Results Display */}
          <div className="lg:col-span-7 tv-stage p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
                <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {lang === 'ur' ? 'دنوں کا تجزیہ' : 'Calculated Duration'}
                </h2>
              </div>
              {diffResult && (
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `${diffResult.absDays} days (${diffResult.weeks} weeks and ${diffResult.remainingDays} days)`,
                      'diff',
                    )
                  }
                  className="tv-control px-3 py-1.5 border text-xs font-semibold inline-flex items-center gap-1.5"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  {copiedDiff ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--tv-sage-ink)' }} /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedDiff ? t.copiedSummary : t.copySummary}</span>
                </button>
              )}
            </div>

            {diffResult ? (
              <div className="space-y-5">
                {/* Primary Metric */}
                <div className="tv-recess p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-1">
                  <span className="text-4xl sm:text-5xl font-mono font-bold tracking-tight" style={{ color: 'var(--tv-gold-ink)' }}>
                    {diffResult.absDays}
                  </span>
                  <span className="text-sm font-medium" style={{ color: 'var(--tv-ink)' }}>
                    {lang === 'ur' ? 'کل دن' : 'Total Days'}
                  </span>
                  <p className="text-xs font-mono pt-1" style={{ color: 'var(--tv-ink-muted)' }}>
                    {diffResult.weeks} {lang === 'ur' ? 'ہفتے اور' : 'weeks and'} {diffResult.remainingDays} {lang === 'ur' ? 'دن' : 'days'}
                  </p>
                </div>

                {/* Submetrics Breakdown */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="tv-recess p-4 rounded-xl space-y-1">
                    <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                      {lang === 'ur' ? 'کاروباری دن (پیر تا جمعہ)' : 'Business Days (Mon-Fri)'}
                    </span>
                    <p className="text-2xl font-mono font-semibold" style={{ color: 'var(--tv-ink)' }}>
                      {diffResult.workdays}
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--tv-ink-faint)' }}>{lang === 'ur' ? 'چھٹیوں کے بغیر' : 'Work days'}</p>
                  </div>

                  <div className="tv-recess p-4 rounded-xl space-y-1">
                    <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                      {lang === 'ur' ? 'ویک اینڈ کے دن (ہفتہ و اتوار)' : 'Weekend Days (Sat-Sun)'}
                    </span>
                    <p className="text-2xl font-mono font-semibold" style={{ color: 'var(--tv-ink)' }}>
                      {diffResult.weekends}
                    </p>
                    <p className="text-[11px]" style={{ color: 'var(--tv-ink-faint)' }}>{lang === 'ur' ? 'ہفتہ اور اتوار' : 'Saturday & Sunday'}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'براہِ کرم درست تاریخیں منتخب کریں۔' : 'Please select valid start and end dates.'}
              </div>
            )}
          </div>
        </section>
      ) : (
        /* Offset Tab: Add or Subtract Days */
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-5 tv-stage p-6 sm:p-8 space-y-6">
            <h2 className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
              {lang === 'ur' ? 'بنیادی تاریخ اور دن' : 'Base Date & Operation'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'بنیادی تاریخ (Base Date)' : 'Base Date'}
                </label>
                <input
                  type="date"
                  value={baseDate}
                  onChange={(e) => setBaseDate(e.target.value)}
                  className="tv-control w-full px-3 py-2.5 border rounded-lg text-sm font-mono"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                />
              </div>

              <div>
                <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'عمل (Operation)' : 'Operation'}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setOperation('add')}
                    className={`tv-control py-2 text-xs font-semibold border rounded-lg ${
                      operation === 'add' ? 'border-[var(--tv-gold)]' : ''
                    }`}
                    style={{
                      backgroundColor: operation === 'add' ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                      borderColor: operation === 'add' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    + {lang === 'ur' ? 'دن جمع کریں (Add)' : 'Add Days'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOperation('subtract')}
                    className={`tv-control py-2 text-xs font-semibold border rounded-lg ${
                      operation === 'subtract' ? 'border-[var(--tv-gold)]' : ''
                    }`}
                    style={{
                      backgroundColor: operation === 'subtract' ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                      borderColor: operation === 'subtract' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    - {lang === 'ur' ? 'دن منہا کریں (Subtract)' : 'Subtract Days'}
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                  {lang === 'ur' ? 'دنوں کی تعداد' : 'Number of Days'}
                </label>
                <input
                  type="number"
                  min="0"
                  value={offsetDays}
                  onChange={(e) => setOffsetDays(e.target.value)}
                  className="tv-control w-full px-3 py-2.5 border rounded-lg text-sm font-mono"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                {[7, 14, 30, 60, 90].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setOffsetDays(d.toString())}
                    className="tv-control px-3 py-1.5 border text-xs rounded"
                    style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                  >
                    {d} {lang === 'ur' ? 'دن' : 'days'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 tv-stage p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
                <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {lang === 'ur' ? 'نتیجہ تاریخ' : 'Resulting Date'}
                </h2>
              </div>
              {offsetResult && (
                <button
                  type="button"
                  onClick={() => handleCopy(offsetResult.formattedTarget, 'offset')}
                  className="tv-control px-3 py-1.5 border text-xs font-semibold inline-flex items-center gap-1.5"
                  style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
                >
                  {copiedOffset ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--tv-sage-ink)' }} /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedOffset ? t.copiedSummary : t.copySummary}</span>
                </button>
              )}
            </div>

            {offsetResult ? (
              <div className="space-y-5">
                <div className="tv-recess p-6 rounded-2xl flex flex-col items-center justify-center text-center space-y-2">
                  <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-ink-muted)' }}>
                    {offsetResult.dayName}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: 'var(--tv-gold-ink)', fontFamily: 'var(--tv-font-display)' }}>
                    {offsetResult.formattedTarget}
                  </span>
                  <span className="text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                    ISO: {offsetResult.isoDate}
                  </span>
                </div>

                <div className="tv-recess p-4 rounded-xl space-y-2 text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                  <div className="flex justify-between items-center">
                    <span>{lang === 'ur' ? 'بنیادی تاریخ:' : 'Base Date:'}</span>
                    <span className="font-mono" style={{ color: 'var(--tv-ink)' }}>{baseDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>{lang === 'ur' ? 'تبدیلی:' : 'Adjustment:'}</span>
                    <span className="font-mono" style={{ color: 'var(--tv-ink)' }}>
                      {operation === 'add' ? '+' : '-'} {offsetResult.days} {lang === 'ur' ? 'دن' : 'days'}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'براہِ کرم درست بنیادی تاریخ درج کریں۔' : 'Please provide a valid base date.'}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
