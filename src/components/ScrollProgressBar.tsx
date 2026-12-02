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
        className="h-full w-full"
        style={{
          background: 'linear-gradient(90deg, #3B82F6, var(--tv-primary), var(--tv-accent), #EC4899, #10B981)',
          transformOrigin: isRtlLang(lang) ? 'right center' : 'left center',
          transform: 'scaleX(0)',
          willChange: 'transform',
          boxShadow: '0 0 12px var(--tv-accent)',
        }}
      />
    </div>
  );
};
