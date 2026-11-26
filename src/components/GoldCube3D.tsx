import React, { useEffect, useId, useRef } from 'react';
import { benchMotionLoop } from '../lib/motionLoop';
import type { Lang } from '../data/benchData';

interface GoldCube3DProps {
  lang: Lang;
}

/**
 * Scroll-scrubbed CSS preserve-3d Gold Cube (homepage/discovery ONLY).
 * Driven purely by compositor transform via the shared lerped rAF scroll loop.
 * Merged with the "0 B Uploaded" Trust Calibration axis; parks statically under reduced motion.
 */
export const GoldCube3D: React.FC<GoldCube3DProps> = ({ lang }) => {
  const id = useId();
  const cubeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unregister = benchMotionLoop.registerScroll(`gold-cube-${id}`, ({ scrollY, reduced }) => {
      if (!cubeRef.current) return;
      if (reduced) {
        cubeRef.current.style.transform = 'rotateX(-22deg) rotateY(34deg)';
        return;
      }
      const rotY = 34 + scrollY * 0.24;
      const rotX = -22 + Math.sin(scrollY * 0.004) * 14 + scrollY * 0.06;
      cubeRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    });

    return unregister;
  }, [id]);

  return (
    <div
      className="flex items-center gap-5 px-5 py-4 tv-recess overflow-hidden"
      aria-label={
        lang === 'ur'
          ? 'صفر بائٹس اپلوڈ کی علامتی سنہری کیوب'
          : '0 bytes uploaded calibration cube'
      }
    >
      <div className="w-28 h-24 shrink-0 flex items-center justify-center" aria-hidden="true">
        <div className="tv-cube-scene flex items-center justify-center">
          <div ref={cubeRef} className="tv-cube">
            <div className="tv-cube-face tv-cube-front" />
            <div className="tv-cube-face tv-cube-back" />
            <div className="tv-cube-face tv-cube-right" />
            <div className="tv-cube-face tv-cube-left" />
            <div className="tv-cube-face tv-cube-top" />
            <div className="tv-cube-face tv-cube-bottom" />
          </div>
        </div>
      </div>

      <div className="space-y-1 min-w-0">
        <div className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
          {lang === 'ur' ? 'مقامی تصدیق · 0 B' : 'Local Seal · 0 B'}
        </div>
        <div className="tv-mono text-sm font-medium" style={{ color: 'var(--tv-ink)' }} dir="ltr">
          0 B TX · IN-BROWSER
        </div>
        <p className="text-xs leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
          {lang === 'ur'
            ? 'اسکرول کے ساتھ گھومتی سنہری کیوب صرف ابتدائی صفحے پر، آلات کے اندر مکمل سکون۔'
            : 'Scroll-linked local seal on discovery; tool workspaces remain still.'}
        </p>
      </div>
    </div>
  );
};
