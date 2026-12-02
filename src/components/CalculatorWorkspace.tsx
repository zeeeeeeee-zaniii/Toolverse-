import React, { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Calculator as CalcIcon,
  Check,
  Copy,
  Percent,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { isRtlLang, loc, UI_COPY, type BenchToolItem, type Lang } from '../data/benchData';
import { TrustGauge } from './TrustGauge';

interface CalculatorWorkspaceProps {
  lang: Lang;
  tool: BenchToolItem;
  isPublished: boolean;
  isSaved: boolean;
  onBackHome: () => void;
  onToggleSave: () => void;
}

interface HistoryItem {
  expression: string;
  result: string;
}

export const CalculatorWorkspace: React.FC<CalculatorWorkspaceProps> = ({
  lang,
  tool,
  isPublished,
  isSaved,
  onBackHome,
  onToggleSave,
}) => {
  const t = UI_COPY[lang];
  const [activeTab, setActiveTab] = useState<'standard' | 'percentage'>('standard');

  // Standard Calculator State
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copiedStandard, setCopiedStandard] = useState(false);

  // Percentage Mode States
  // Mode 1: What is P% of V?
  const [p1Percent, setP1Percent] = useState('15');
  const [p1Value, setP1Value] = useState('200');

  // Mode 2: V1 is what % of V2?
  const [p2Part, setP2Part] = useState('25');
  const [p2Total, setP2Total] = useState('100');

  // Mode 3: Percentage increase/decrease from V1 to V2
  const [p3Initial, setP3Initial] = useState('80');
  const [p3Final, setP3Final] = useState('120');

  const [copiedPercent, setCopiedPercent] = useState(false);

  const toolTitle =
    loc(tool.title, lang) || (lang === 'ur' ? 'کیلکولیٹر اور فیصد حساب کار' : 'Calculator (Standard & Percentage)');
  const toolSummary =
    loc(tool.summary, lang) ||
    'Perform standard arithmetic and calculate percentages locally in your browser with zero server uploads.';

  // Standard Calculator Logic
  const handleDigit = (digit: string) => {
    setDisplay((prev) => {
      if (prev === '0' && digit !== '.') return digit;
      if (digit === '.' && prev.includes('.')) return prev;
      return prev + digit;
    });
  };

  const handleOperator = (op: string) => {
    setEquation(`${display} ${op}`);
    setDisplay('0');
  };

  const handleEquals = () => {
    if (!equation) return;
    const parts = equation.trim().split(' ');
    if (parts.length < 2) return;

    const num1 = parseFloat(parts[0]);
    const op = parts[1];
    const num2 = parseFloat(display);

    let res = 0;
    if (op === '+') res = num1 + num2;
    else if (op === '-') res = num1 - num2;
    else if (op === '×' || op === '*') res = num1 * num2;
    else if (op === '÷' || op === '/') {
      if (num2 === 0) {
        setDisplay(lang === 'ur' ? 'نا ممکن' : 'Cannot divide by 0');
        setEquation('');
        return;
      }
      res = num1 / num2;
    }

    const resStr = Number.isInteger(res) ? res.toString() : parseFloat(res.toFixed(8)).toString();
    const fullExpr = `${equation} ${display} =`;
    setHistory((prev) => [{ expression: fullExpr, result: resStr }, ...prev.slice(0, 9)]);
    setDisplay(resStr);
    setEquation('');
  };

  const handleClear = () => {
    setDisplay('0');
    setEquation('');
  };

  const handleBackspace = () => {
    setDisplay((prev) => {
      if (prev.length <= 1) return '0';
      return prev.slice(0, -1);
    });
  };

  const handleToggleSign = () => {
    setDisplay((prev) => {
      if (prev === '0') return prev;
      return prev.startsWith('-') ? prev.slice(1) : '-' + prev;
    });
  };

  const handleCopy = async (text: string, type: 'standard' | 'percent') => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === 'standard') {
        setCopiedStandard(true);
        setTimeout(() => setCopiedStandard(false), 1500);
      } else {
        setCopiedPercent(true);
        setTimeout(() => setCopiedPercent(false), 1500);
      }
    } catch {
      // Ignore
    }
  };

  // Keyboard navigation for Standard Calculator
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeTab !== 'standard') return;
      const target = e.target as HTMLElement | null;
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === '.') {
        e.preventDefault();
        handleDigit('.');
      } else if (e.key === '+') {
        e.preventDefault();
        handleOperator('+');
      } else if (e.key === '-') {
        e.preventDefault();
        handleOperator('-');
      } else if (e.key === '*') {
        e.preventDefault();
        handleOperator('×');
      } else if (e.key === '/') {
        e.preventDefault();
        handleOperator('÷');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleEquals();
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTab, display, equation]);

  // Percentage Calculations
  const p1Result = (() => {
    const p = parseFloat(p1Percent);
    const v = parseFloat(p1Value);
    if (isNaN(p) || isNaN(v)) return null;
    return parseFloat(((p / 100) * v).toFixed(6));
  })();

  const p2Result = (() => {
    const part = parseFloat(p2Part);
    const total = parseFloat(p2Total);
    if (isNaN(part) || isNaN(total) || total === 0) return null;
    return parseFloat(((part / total) * 100).toFixed(6));
  })();

  const p3Result = (() => {
    const init = parseFloat(p3Initial);
    const fin = parseFloat(p3Final);
    if (isNaN(init) || isNaN(fin) || init === 0) return null;
    const diff = fin - init;
    const pct = (diff / init) * 100;
    return {
      percentage: parseFloat(Math.abs(pct).toFixed(4)),
      isIncrease: diff >= 0,
      diff: parseFloat(diff.toFixed(6)),
    };
  })();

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

      {/* Mode Navigation Tabs */}
      <div className="flex items-center gap-2 border-b pb-3" style={{ borderColor: 'var(--tv-hairline)' }}>
        <button
          type="button"
          onClick={() => setActiveTab('standard')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            activeTab === 'standard' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: activeTab === 'standard' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: activeTab === 'standard' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <CalcIcon className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'معیاری کیلکولیٹر' : 'Standard Calculator'}</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('percentage')}
          className={`tv-control px-4 py-2 text-xs sm:text-sm font-semibold border rounded-lg inline-flex items-center gap-2 ${
            activeTab === 'percentage' ? 'border-[var(--tv-gold)]' : ''
          }`}
          style={{
            backgroundColor: activeTab === 'percentage' ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
            borderColor: activeTab === 'percentage' ? 'var(--tv-gold)' : 'var(--tv-hairline)',
            color: 'var(--tv-ink)',
          }}
        >
          <Percent className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
          <span>{lang === 'ur' ? 'فیصد کے حسابات' : 'Percentage Calculations'}</span>
        </button>
      </div>

      {activeTab === 'standard' ? (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Main Keypad & Display */}
          <div className="lg:col-span-7 tv-stage p-6 sm:p-8 space-y-6">
            {/* Display screen */}
            <div
              className="tv-recess p-4 sm:p-5 rounded-2xl flex flex-col justify-end text-right min-h-[110px] space-y-1"
              style={{ backgroundColor: 'var(--tv-ground)' }}
            >
              <div className="text-xs font-mono tracking-wide h-5 overflow-hidden text-ellipsis" style={{ color: 'var(--tv-ink-muted)' }}>
                {equation}
              </div>
              <div className="text-3xl sm:text-4xl font-mono font-medium tracking-tight overflow-x-auto whitespace-nowrap" style={{ color: 'var(--tv-ink)' }}>
                {display}
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleCopy(display, 'standard')}
                className="tv-control px-3.5 py-1.5 border text-xs font-semibold inline-flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)' }}
              >
                {copiedStandard ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--tv-sage-ink)' }} /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedStandard ? t.copiedSummary : t.copySummary}</span>
              </button>
              <span className="text-xs font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'کی بورڈ سے بھی ان پٹ دے سکتے ہیں' : 'Keyboard enabled'}
              </span>
            </div>

            {/* Keypad Grid */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={handleClear}
                className="tv-control p-3 sm:p-4 text-sm font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-alarm)' }}
              >
                C
              </button>
              <button
                type="button"
                onClick={handleBackspace}
                className="tv-control p-3 sm:p-4 text-sm font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-ink-muted)' }}
              >
                ⌫
              </button>
              <button
                type="button"
                onClick={handleToggleSign}
                className="tv-control p-3 sm:p-4 text-sm font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-ink-muted)' }}
              >
                ±
              </button>
              <button
                type="button"
                onClick={() => handleOperator('÷')}
                className="tv-control p-3 sm:p-4 text-base font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}
              >
                ÷
              </button>

              {['7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDigit(d)}
                  className="tv-control p-3.5 sm:p-4 text-base font-medium rounded-xl"
                  style={{ backgroundColor: 'var(--tv-surface)', color: 'var(--tv-ink)' }}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleOperator('×')}
                className="tv-control p-3 sm:p-4 text-base font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}
              >
                ×
              </button>

              {['4', '5', '6'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDigit(d)}
                  className="tv-control p-3.5 sm:p-4 text-base font-medium rounded-xl"
                  style={{ backgroundColor: 'var(--tv-surface)', color: 'var(--tv-ink)' }}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleOperator('-')}
                className="tv-control p-3 sm:p-4 text-base font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}
              >
                -
              </button>

              {['1', '2', '3'].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => handleDigit(d)}
                  className="tv-control p-3.5 sm:p-4 text-base font-medium rounded-xl"
                  style={{ backgroundColor: 'var(--tv-surface)', color: 'var(--tv-ink)' }}
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleOperator('+')}
                className="tv-control p-3 sm:p-4 text-base font-semibold rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-gold-ink)' }}
              >
                +
              </button>

              <button
                type="button"
                onClick={() => handleDigit('0')}
                className="tv-control p-3.5 sm:p-4 text-base font-medium rounded-xl col-span-2"
                style={{ backgroundColor: 'var(--tv-surface)', color: 'var(--tv-ink)' }}
              >
                0
              </button>
              <button
                type="button"
                onClick={() => handleDigit('.')}
                className="tv-control p-3.5 sm:p-4 text-base font-medium rounded-xl"
                style={{ backgroundColor: 'var(--tv-surface)', color: 'var(--tv-ink)' }}
              >
                .
              </button>
              <button
                type="button"
                onClick={handleEquals}
                className="tv-control p-3 sm:p-4 text-base font-bold rounded-xl"
                style={{ backgroundColor: 'var(--tv-burgundy)', color: 'var(--tv-burgundy-contrast)' }}
              >
                =
              </button>
            </div>
          </div>

          {/* History Panel */}
          <div className="lg:col-span-5 tv-stage p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} />
                <h2 className="text-sm font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {lang === 'ur' ? 'حالیہ حسابات' : 'Recent Calculations'}
                </h2>
              </div>
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={() => setHistory([])}
                  className="tv-control px-2.5 py-1 text-xs border inline-flex items-center gap-1 rounded"
                  style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{lang === 'ur' ? 'صاف کریں' : 'Clear'}</span>
                </button>
              )}
            </div>

            {history.length === 0 ? (
              <div className="p-8 text-center text-xs font-mono space-y-2" style={{ color: 'var(--tv-ink-muted)' }}>
                <p>{lang === 'ur' ? 'ابھی کوئی حساب نہیں کیا گیا' : 'No calculations yet in this session.'}</p>
                <p className="text-[11px] opacity-75">{lang === 'ur' ? 'تمام حسابات مقامی رہتے ہیں' : 'All history stays in your browser memory.'}</p>
              </div>
            ) : (
              <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                {history.map((h, i) => (
                  <div
                    key={i}
                    onClick={() => setDisplay(h.result)}
                    role="button"
                    tabIndex={0}
                    className="tv-recess p-3 rounded-xl flex items-center justify-between gap-2 cursor-pointer hover:border-[var(--tv-gold)] transition-colors"
                  >
                    <span className="text-xs font-mono truncate" style={{ color: 'var(--tv-ink-muted)' }}>{h.expression}</span>
                    <span className="text-sm font-mono font-semibold shrink-0" style={{ color: 'var(--tv-ink)' }}>
                      {h.result}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      ) : (
        /* Percentage Suite Section */
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Card 1: What is X% of Y? */}
          <div className="tv-stage p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-gold-ink)' }}>
                  {lang === 'ur' ? 'طریقہ 1' : 'Scenario 1'}
                </span>
                <h3 className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {lang === 'ur' ? 'کسی عدد کا فیصد معلوم کریں' : 'What is X% of Y?'}
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                    {lang === 'ur' ? 'فیصد شرح (%)' : 'Percentage (%)'}
                  </label>
                  <input
                    type="number"
                    value={p1Percent}
                    onChange={(e) => setP1Percent(e.target.value)}
                    className="tv-control w-full px-3 py-2 border rounded-lg text-sm font-mono"
                    style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                  />
                </div>
                <div>
                  <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                    {lang === 'ur' ? 'کل مقدار (Y)' : 'Base Number (Y)'}
                  </label>
                  <input
                    type="number"
                    value={p1Value}
                    onChange={(e) => setP1Value(e.target.value)}
                    className="tv-control w-full px-3 py-2 border rounded-lg text-sm font-mono"
                    style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                  />
                </div>
              </div>
            </div>

            <div className="tv-recess p-4 rounded-xl space-y-2">
              <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'نتیجہ:' : 'Result:'}
              </span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold" style={{ color: 'var(--tv-ink)' }}>
                  {p1Result !== null ? p1Result : '—'}
                </span>
                {p1Result !== null && (
                  <button
                    type="button"
                    onClick={() => handleCopy(p1Result.toString(), 'percent')}
                    className="tv-control px-2.5 py-1 text-xs border rounded inline-flex items-center gap-1"
                    style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }}
                  >
                    <Copy className="w-3 h-3" />
                    <span>{t.copySummary}</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                {p1Percent}% × {p1Value} = {p1Result}
              </p>
            </div>
          </div>

          {/* Card 2: X is what % of Y? */}
          <div className="tv-stage p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-gold-ink)' }}>
                  {lang === 'ur' ? 'طریقہ 2' : 'Scenario 2'}
                </span>
                <h3 className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {lang === 'ur' ? 'حصہ کل کا کتنے فیصد ہے؟' : 'X is what % of Y?'}
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                    {lang === 'ur' ? 'جزوی حصہ (X)' : 'Part Value (X)'}
                  </label>
                  <input
                    type="number"
                    value={p2Part}
                    onChange={(e) => setP2Part(e.target.value)}
                    className="tv-control w-full px-3 py-2 border rounded-lg text-sm font-mono"
                    style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                  />
                </div>
                <div>
                  <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                    {lang === 'ur' ? 'کل رقم (Y)' : 'Total Value (Y)'}
                  </label>
                  <input
                    type="number"
                    value={p2Total}
                    onChange={(e) => setP2Total(e.target.value)}
                    className="tv-control w-full px-3 py-2 border rounded-lg text-sm font-mono"
                    style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                  />
                </div>
              </div>
            </div>

            <div className="tv-recess p-4 rounded-xl space-y-2">
              <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'شرح فیصد:' : 'Percentage:'}
              </span>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-mono font-bold" style={{ color: 'var(--tv-gold-ink)' }}>
                  {p2Result !== null ? `${p2Result}%` : '—'}
                </span>
                {p2Result !== null && (
                  <button
                    type="button"
                    onClick={() => handleCopy(`${p2Result}%`, 'percent')}
                    className="tv-control px-2.5 py-1 text-xs border rounded inline-flex items-center gap-1"
                    style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }}
                  >
                    <Copy className="w-3 h-3" />
                    <span>{t.copySummary}</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                ({p2Part} ÷ {p2Total}) × 100 = {p2Result}%
              </p>
            </div>
          </div>

          {/* Card 3: % Increase / Decrease */}
          <div className="tv-stage p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--tv-gold-ink)' }}>
                  {lang === 'ur' ? 'طریقہ 3' : 'Scenario 3'}
                </span>
                <h3 className="text-base font-semibold" style={{ color: 'var(--tv-ink)' }}>
                  {lang === 'ur' ? 'فیصد اضافہ یا کمی' : '% Increase / Decrease'}
                </h3>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                    {lang === 'ur' ? 'ابتدائی قیمت (X)' : 'Initial Value (X)'}
                  </label>
                  <input
                    type="number"
                    value={p3Initial}
                    onChange={(e) => setP3Initial(e.target.value)}
                    className="tv-control w-full px-3 py-2 border rounded-lg text-sm font-mono"
                    style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                  />
                </div>
                <div>
                  <label className="text-xs block mb-1 font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                    {lang === 'ur' ? 'نئی قیمت (Y)' : 'Final Value (Y)'}
                  </label>
                  <input
                    type="number"
                    value={p3Final}
                    onChange={(e) => setP3Final(e.target.value)}
                    className="tv-control w-full px-3 py-2 border rounded-lg text-sm font-mono"
                    style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}
                  />
                </div>
              </div>
            </div>

            <div className="tv-recess p-4 rounded-xl space-y-2">
              <span className="text-xs font-medium" style={{ color: 'var(--tv-ink-muted)' }}>
                {lang === 'ur' ? 'تبدیلی:' : 'Change:'}
              </span>
              <div className="flex items-center justify-between">
                <span
                  className="text-2xl font-mono font-bold"
                  style={{ color: p3Result?.isIncrease ? 'var(--tv-sage-ink)' : 'var(--tv-alarm)' }}
                >
                  {p3Result !== null
                    ? `${p3Result.isIncrease ? '+' : '-'}${p3Result.percentage}%`
                    : '—'}
                </span>
                {p3Result !== null && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `${p3Result.isIncrease ? '+' : '-'}${p3Result.percentage}% (${p3Result.diff})`,
                        'percent',
                      )
                    }
                    className="tv-control px-2.5 py-1 text-xs border rounded inline-flex items-center gap-1"
                    style={{ backgroundColor: 'var(--tv-surface)', borderColor: 'var(--tv-hairline)' }}
                  >
                    <Copy className="w-3 h-3" />
                    <span>{t.copySummary}</span>
                  </button>
                )}
              </div>
              <p className="text-[11px] font-mono" style={{ color: 'var(--tv-ink-muted)' }}>
                {p3Result ? (
                  lang === 'ur' ? (
                    `${p3Result.isIncrease ? 'اضافہ' : 'کمی'}: ${Math.abs(p3Result.diff)}`
                  ) : (
                    `${p3Result.isIncrease ? 'Increase' : 'Decrease'} of ${Math.abs(p3Result.diff)}`
                  )
                ) : (
                  'Enter values above'
                )}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
