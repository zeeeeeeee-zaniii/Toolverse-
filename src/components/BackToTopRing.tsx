import React, { useEffect, useId, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { benchMotionLoop } from '../lib/motionLoop';
import type { Lang } from '../data/benchData';

interface BackToTopRingProps {
  lang: Lang;
}

const RADIUS = 20;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/**
 * Floating Back-to-Top button with circular SVG scroll progress ring
 * driven by the single shared lerped rAF scroll loop.
 */
export const BackToTopRing: React.FC<BackToTopRingProps> = ({ lang }) => {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unregister = benchMotionLoop.registerScroll(
      `back-to-top-${id}`,
      ({ scrollY, progress: p }) => {
        setVisible(scrollY > 260);
        setProgress(p);
      },
    );
    return unregister;
  }, [id]);

  const scrollToTop = () => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const dashOffset = CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, progress)));

  const backToTopLabel =
    lang === 'ur'
      ? 'اوپر واپس جائیں'
      : lang === 'ar'
        ? 'العودة إلى الأعلى'
        : lang === 'hi'
          ? 'ऊपर वापस जाएं'
          : lang === 'bn'
            ? 'উপরে ফিরুন'
            : 'Back to top';

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={backToTopLabel}
      title={backToTopLabel}
      className={`fixed bottom-5 end-5 z-40 w-12 h-12 rounded-full flex items-center justify-center transition-all ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
      style={{
        backgroundColor: 'var(--tv-surface)',
        color: 'var(--tv-ink)',
        boxShadow: 'var(--tv-shadow-lift)',
        border: '1px solid var(--tv-hairline-strong)',
      }}
    >
      <svg
        viewBox="0 0 48 48"
        className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
        aria-hidden="true"
      >
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="var(--tv-hairline)"
          strokeWidth="2.5"
        />
        <circle
          cx="24"
          cy="24"
          r={RADIUS}
          fill="none"
          stroke="var(--tv-gold)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
        />
      </svg>
      <ArrowUp className="w-4 h-4 relative z-10" strokeWidth={2} aria-hidden="true" />
    </button>
  );
};
