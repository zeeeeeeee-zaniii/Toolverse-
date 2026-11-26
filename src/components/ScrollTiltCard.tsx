import React, { useEffect, useId, useRef } from 'react';
import { benchMotionLoop } from '../lib/motionLoop';

interface ScrollTiltCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Homepage-only CSS perspective scroll tilt & lift wrapper.
 * Uses the single shared lerped rAF loop and cached card offsets (zero per-frame layout reads).
 * Opacity stays >= 0.94 so content is never stranded invisible.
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
        const triggerBottom = scrollY + viewportHeight * 0.96;
        const span = Math.max(180, viewportHeight * 0.38);
        const raw = (triggerBottom - cardTopRef.current) / span;
        const progress = Math.max(0, Math.min(1, raw));
        const eased = 1 - Math.pow(1 - progress, 2);
        const liftY = (1 - eased) * 18;
        const tiltX = (1 - eased) * 6.5;
        const opacity = 0.94 + eased * 0.06;

        el.style.transform = `perspective(950px) translate3d(0, ${liftY.toFixed(2)}px, 0) rotateX(${tiltX.toFixed(2)}deg)`;
        el.style.opacity = opacity.toFixed(3);
      }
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
