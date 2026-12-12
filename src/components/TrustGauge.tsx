import React, { useEffect, useId, useRef, useState } from 'react';
import { benchMotionLoop } from '../lib/motionLoop';
import { isRtlLang, type Lang } from '../data/benchData';

interface TrustGaugeProps {
  lang: Lang;
  compact?: boolean;
  triggerKey?: number;
}

/**
 * Inline SVG Damped-Spring Analogue Trust Gauge.
 * Needle rests truthfully on 0 B uploaded. Tapping/clicking flicks the spring
 * needle before settling back on 0 B. Wired to the single shared rAF loop.
 */
export const TrustGauge: React.FC<TrustGaugeProps> = ({
  lang,
  compact = false,
  triggerKey = 0,
}) => {
  const id = useId();
  const needleRef = useRef<SVGGElement | null>(null);
  const [statusNote, setStatusNote] = useState<'settled' | 'calibrating'>('settled');
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true,
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const updateNeedleTransform = (val: number) => {
    if (!needleRef.current) return;
    const clamped = Math.max(-0.08, Math.min(1.05, val));
    const angleDeg = -112 + clamped * 224;
    needleRef.current.style.transform = `rotate(${angleDeg.toFixed(2)}deg)`;
  };

  useEffect(() => {
    const startVal = benchMotionLoop.isReducedMotion() ? 0 : 0.26;
    const unregister = benchMotionLoop.register({
      id: `trust-gauge-${id}`,
      target: 0,
      value: startVal,
      velocity: 0,
      stiffness: 182.25,
      damping: 4.32,
      tremorAmplitude: 0.004,
      onUpdate: updateNeedleTransform,
    });

    const timer = window.setTimeout(() => {
      setStatusNote('settled');
    }, 900);

    return () => {
      window.clearTimeout(timer);
      unregister();
    };
  }, [id]);

  useEffect(() => {
    if (triggerKey === 0) return;
    setStatusNote('calibrating');
    benchMotionLoop.impulse(`trust-gauge-${id}`, 3.8, 0);
    const t = window.setTimeout(() => setStatusNote('settled'), 950);
    return () => window.clearTimeout(t);
  }, [triggerKey, id]);

  const handleFlick = () => {
    setStatusNote('calibrating');
    benchMotionLoop.impulse(`trust-gauge-${id}`, 4.6, 0);
    window.setTimeout(() => setStatusNote('settled'), 950);
  };

  const rtl = isRtlLang(lang);

  const labelLead =
    lang === 'ur'
      ? '0 بائٹس اپلوڈ'
      : lang === 'ar'
        ? '0 بايت مرفوع'
        : lang === 'hi'
          ? '0 बाइट अपलोड'
          : lang === 'bn'
            ? '0 বাইট আপলোড'
            : '0 B Uploaded';
  const labelTail =
    lang === 'ur'
      ? isOnline
        ? 'آف لائن تیار'
        : 'وائی فائی بند (آف لائن فعال)'
      : lang === 'ar'
        ? isOnline
          ? 'جاهز دون اتصال'
          : 'وضع عدم الاتصال نشط'
        : lang === 'hi'
          ? isOnline
            ? 'ऑफ़लाइन तैयार'
            : 'ऑफ़लाइन मोड सक्रिय'
          : lang === 'bn'
            ? isOnline
              ? 'অফলাইনে প্রস্তুত'
              : 'অফলাইন মোড চালু'
            : isOnline
              ? 'Offline Ready'
              : 'Offline Mode Active';
  const labelText = `${labelLead} · ${labelTail}`;

  const subLead =
    lang === 'ur'
      ? statusNote === 'calibrating'
        ? 'جانچ جاری'
        : 'مقامی براؤزر میموری'
      : lang === 'ar'
        ? statusNote === 'calibrating'
          ? 'جارٍ الفحص'
          : 'ذاكرة المتصفح فقط'
        : lang === 'hi'
          ? statusNote === 'calibrating'
            ? 'जाँच जारी'
            : 'केवल ब्राउज़र मेमोरी'
          : lang === 'bn'
            ? statusNote === 'calibrating'
              ? 'যাচাই চলছে'
              : 'শুধু ব্রাউজার মেমোরি'
            : statusNote === 'calibrating'
              ? 'CHECKING'
              : 'BROWSER MEMORY ONLY';
  const subTail =
    lang === 'ur'
      ? statusNote === 'calibrating'
        ? '0 B پر مستحکم'
        : 'کوئی سرور نہیں'
      : lang === 'ar'
        ? statusNote === 'calibrating'
          ? 'يستقر عند 0 B'
          : 'لا رفع للخادم'
        : lang === 'hi'
          ? statusNote === 'calibrating'
            ? '0 B पर स्थिर'
            : 'कोई अपलोड नहीं'
          : lang === 'bn'
            ? statusNote === 'calibrating'
              ? '0 B-তে স্থির'
              : 'আপলোড নেই'
            : statusNote === 'calibrating'
              ? 'SETTLING ON 0 B'
              : 'NO UPLOAD';
  const subText = `${subLead} · ${subTail}`;

  const flickHint =
    lang === 'ur'
      ? 'سوئی چیک کرنے کے لیے دبائیں'
      : lang === 'ar'
        ? 'اضغط لفحص المؤشر'
        : lang === 'hi'
          ? 'सुई जांचने के लिए टैप करें'
          : lang === 'bn'
            ? 'সূচক পরীক্ষা করতে ট্যাপ করুন'
            : 'Tap gauge to test needle';

  if (compact) {
    return (
      <div
        className="tv-recess w-full flex flex-col sm:flex-row items-center text-center sm:text-start gap-3 px-4 py-3"
        style={{ borderColor: 'var(--tv-hairline)' }}
      >
        <button
          type="button"
          onClick={handleFlick}
          title={flickHint}
          aria-label={flickHint}
          className="relative flex items-center justify-center w-11 h-11 rounded-full shrink-0"
          style={{
            backgroundColor: 'var(--tv-surface)',
            border: '1.5px solid var(--tv-gold)',
          }}
        >
          <svg viewBox="0 0 80 80" className="w-9 h-9 overflow-visible" aria-hidden="true">
            <path
              d="M 14 58 A 30 30 0 1 1 66 58"
              fill="none"
              stroke="var(--tv-hairline-strong)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <text
              x="16"
              y="66"
              fontSize="9"
              fontFamily="var(--tv-font-mono)"
              fill="var(--tv-ink)"
              fontWeight="600"
            >
              0B
            </text>
            <g
              ref={needleRef}
              style={{
                transformOrigin: '40px 40px',
                transform: 'rotate(-112deg)',
              }}
            >
              <line
                x1="40"
                y1="44"
                x2="40"
                y2="14"
                stroke="var(--tv-gold-lit)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <circle cx="40" cy="40" r="4" fill="var(--tv-ink)" />
            </g>
          </svg>
        </button>
        <div className="min-w-0 w-full sm:w-auto space-y-0.5">
          <div
            className="tv-mono text-xs font-medium tracking-wide flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5"
            style={{ color: 'var(--tv-ink)' }}
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <span className="whitespace-nowrap">{labelLead}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{labelTail}</span>
          </div>
          <div
            className="tv-mono text-[11px] flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5"
            style={{ color: 'var(--tv-sage-ink)' }}
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <span className="whitespace-nowrap">{subLead}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{subTail}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="tv-recess p-5 flex flex-col sm:flex-row items-center gap-5"
      aria-label={labelText}
    >
      <button
        type="button"
        onClick={handleFlick}
        aria-label={flickHint}
        title={flickHint}
        className="relative flex items-center justify-center w-32 h-32 rounded-full shrink-0 transition-transform active:scale-[0.98]"
        style={{
          backgroundColor: 'var(--tv-surface)',
          border: '2px solid var(--tv-gold)',
          boxShadow: 'var(--tv-shadow-soft)',
        }}
      >
        <svg viewBox="0 0 160 160" className="w-28 h-28" aria-hidden="true">
          <path
            d="M 28 118 A 62 62 0 1 1 132 118"
            fill="none"
            stroke="var(--tv-hairline-strong)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {[-112, -84, -56, -28, 0, 28, 56, 84, 112].map((deg, idx) => {
            const rad = ((deg - 90) * Math.PI) / 180;
            const r1 = idx === 0 ? 50 : 54;
            const r2 = 62;
            const x1 = 80 + Math.cos(rad) * r1;
            const y1 = 80 + Math.sin(rad) * r1;
            const x2 = 80 + Math.cos(rad) * r2;
            const y2 = 80 + Math.sin(rad) * r2;
            return (
              <line
                key={deg}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={idx === 0 ? 'var(--tv-gold)' : 'var(--tv-ink-faint)'}
                strokeWidth={idx === 0 ? 2.5 : 1.5}
              />
            );
          })}
          <text
            x="31"
            y="132"
            fontSize="11"
            fontFamily="var(--tv-font-mono)"
            fontWeight="600"
            fill="var(--tv-ink)"
          >
            0 B
          </text>
          <text
            x="110"
            y="132"
            fontSize="10"
            fontFamily="var(--tv-font-mono)"
            fill="var(--tv-ink-faint)"
          >
            MAX
          </text>
          <text
            x="80"
            y="108"
            textAnchor="middle"
            fontSize="9"
            fontFamily="var(--tv-font-mono)"
            fill="var(--tv-ink-muted)"
          >
            NETWORK TX
          </text>
          <g
            ref={needleRef}
            style={{
              transformOrigin: '80px 80px',
              transform: 'rotate(-112deg)',
            }}
          >
            <polygon
              points="78,88 82,88 80.7,26 79.3,26"
              fill="var(--tv-gold-lit)"
              stroke="var(--tv-ink)"
              strokeWidth="0.6"
            />
            <circle cx="80" cy="80" r="7" fill="var(--tv-ink)" />
            <circle cx="80" cy="80" r="2.5" fill="var(--tv-gold)" />
          </g>
        </svg>
      </button>

      <div className="min-w-0 w-full flex-1 text-center sm:text-start space-y-1.5">
        <div className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }} dir="ltr">
          Tolerance ±0.00 B · Class Local
        </div>
        <div
          className="tv-mono text-base sm:text-lg font-medium flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5"
          style={{ color: 'var(--tv-ink)' }}
          dir={rtl ? 'rtl' : 'ltr'}
        >
          <span className="whitespace-nowrap">{labelLead}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">{labelTail}</span>
        </div>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
          {lang === 'ur'
            ? 'آپ کی تحریر اور فائلیں صرف براؤزر کے اندر پروسیس ہوتی ہیں۔'
            : lang === 'ar'
              ? 'تُنفَّذ جميع فحوصات النص وقراءات الملفات المحلية داخل متصفحك فقط.'
              : lang === 'hi'
                ? 'सभी टेक्स्ट जाँच और स्थानीय फ़ाइल रीड केवल आपके ब्राउज़र के भीतर चलते हैं।'
                : lang === 'bn'
                  ? 'সব লেখা পরীক্ষা ও স্থানীয় ফাইল পড়া শুধু আপনার ব্রাউজারের ভেতরেই চলে।'
                  : 'All text checks and local file reads execute strictly inside your browser.'}
        </p>
        <div className="pt-0.5">
          <span
            className="tv-mono text-[11px] font-medium inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-1.5 gap-y-0.5"
            style={{ color: 'var(--tv-sage-ink)' }}
            dir={rtl ? 'rtl' : 'ltr'}
          >
            <span className="whitespace-nowrap">{subLead}</span>
            <span aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{subTail}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
