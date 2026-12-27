import React, { useEffect, useId, useRef } from 'react';
import { benchMotionLoop } from '../lib/motionLoop';
import { isRtlLang, Lang } from '../data/benchData';

interface ScrollProgressBarProps {
  lang: Lang;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({ lang }) => {
  const barRef = useRef<HTMLDivElement | null>(null);
  const scrollId = useId();

  useEffect(() => {
    const unregister = benchMotionLoop.registerScroll(
      `top-scroll-progress-${scrollId}`,
      ({ progress }) => {
        if (!barRef.current) return;
        const clamped = Math.max(0, Math.min(1, progress));
        barRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
      },
    );
    return unregister;
  }, [scrollId]);

  return (
    <div
      className="fixed top-0 inset-x-0 z-[99999] h-[3.5px] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div
        ref={barRef}
        className={`h-full w-full tv-bgg-linear-gradient-90deg-3b82f6-primary-a-1f5275 tv-tf-scalex-0 tv-wc-transform tv-bs-0-0-12px-accent ${isRtlLang(lang) ? 'tv-tfo-right-center' : 'tv-tfo-left-center'}`}
      />
    </div>
  );
};
