import React, { useEffect, useId, useRef } from 'react';
import { benchMotionLoop } from '../lib/motionLoop';

interface ScrollTiltCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Subtle, calm viewport entrance settle wrapper for discovery cards.
 * Uses the single shared lerped rAF loop and cached offsets (zero per-frame layout reads).
 * Opacity stays >= 0.96 so content is always readable and never stranded invisible.
 */
export const ScrollTiltCard: React.FC<ScrollTiltCardProps> = ({ children, className = '' }) => {
  const id = useId();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const cardTopRef = useRef<number>(0);

  useEffect(() => {
    const measureTop = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      cardTopRef.current = rect.top + (window.scrollY || 0);
    };

    measureTop();
    window.addEventListener('resize', measureTop, { passive: true });

    const unregister = benchMotionLoop.registerScroll(
      `tilt-card-${id}`,
      ({ scrollY, viewportHeight, reduced }) => {
        const el = wrapperRef.current;
        if (!el) return;
        if (reduced) {
          el.style.transform = 'none';
          el.style.opacity = '1';
          return;
        }
        const triggerBottom = scrollY + viewportHeight * 0.98;
        const span = Math.max(160, viewportHeight * 0.34);
        const raw = (triggerBottom - cardTopRef.current) / span;
        const progress = Math.max(0, Math.min(1, raw));
        const eased = 1 - Math.pow(1 - progress, 2);
        const liftY = (1 - eased) * 10;
        const opacity = 0.96 + eased * 0.04;

        el.style.transform = `translate3d(0, ${liftY.toFixed(2)}px, 0)`;
        el.style.opacity = opacity.toFixed(3);
      },
    );

    return () => {
      window.removeEventListener('resize', measureTop);
      unregister();
    };
  }, [id]);

  return (
    <div ref={wrapperRef} className={`tv-tilt-stage tv-tilt-card ${className}`}>
      {children}
    </div>
  );
};
