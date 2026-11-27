import React, { useEffect, useRef } from 'react';
import {
  ArrowRightLeft,
  Braces,
  Calculator,
  Clock,
  Code,
  FilePlus2,
  FileText,
  Hash,
  Image as ImageIcon,
  Palette,
} from 'lucide-react';
import { benchMotionLoop } from '../lib/motionLoop';

export type BackgroundToolIconVariant = 'page' | 'hero';

interface IconConfig {
  id: string;
  Icon: React.ComponentType<{ className?: string; size?: number; strokeWidth?: number; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  top: string;
  left?: string;
  right?: string;
  size: number;
  blur: 'sm' | 'md';
  drift: 1 | 2 | 3 | 4;
  color: string;
}

// 15 sparsely distributed colorful tool icons for the page-wide fixed background layer
// Icons: PDF (FilePlus2), calculator (Calculator), colour palette (Palette),
// JSON braces (Braces), image (ImageIcon), converter arrows (ArrowRightLeft),
// clock (Clock), text (FileText), code (Code), hash (Hash).
// Sizes scaled to 32px–56px with soft blur and gentle drift.
const PAGE_ICONS: IconConfig[] = [
  { id: 'p1', Icon: FilePlus2, top: '5%', left: '4%', size: 44, blur: 'sm', drift: 1, color: '#E11D48' },
  { id: 'p2', Icon: Calculator, top: '12%', right: '7%', size: 50, blur: 'md', drift: 2, color: '#2563EB' },
  { id: 'p3', Icon: Palette, top: '22%', left: '11%', size: 54, blur: 'md', drift: 3, color: '#D946EF' },
  { id: 'p4', Icon: Braces, top: '28%', right: '5%', size: 40, blur: 'sm', drift: 4, color: '#059669' },
  { id: 'p5', Icon: ImageIcon, top: '39%', left: '5%', size: 48, blur: 'md', drift: 2, color: '#EA580C' },
  { id: 'p6', Icon: ArrowRightLeft, top: '45%', left: '48%', size: 36, blur: 'sm', drift: 1, color: '#0284C7' },
  { id: 'p7', Icon: Clock, top: '51%', right: '10%', size: 52, blur: 'md', drift: 3, color: '#F43F5E' },
  { id: 'p8', Icon: FileText, top: '61%', left: '12%', size: 42, blur: 'sm', drift: 4, color: '#7C3AED' },
  { id: 'p9', Icon: Code, top: '67%', right: '16%', size: 46, blur: 'sm', drift: 1, color: '#0D9488' },
  { id: 'p10', Icon: Hash, top: '75%', left: '22%', size: 38, blur: 'sm', drift: 2, color: '#CA8A04' },
  { id: 'p11', Icon: Calculator, top: '83%', right: '8%', size: 46, blur: 'md', drift: 3, color: '#4F46E5' },
  { id: 'p12', Icon: Palette, top: '87%', left: '7%', size: 56, blur: 'md', drift: 4, color: '#D946EF' },
  { id: 'p13', Icon: FilePlus2, top: '91%', right: '35%', size: 40, blur: 'sm', drift: 1, color: '#E11D48' },
  { id: 'p14', Icon: Clock, top: '17%', left: '52%', size: 36, blur: 'sm', drift: 2, color: '#8B5CF6' },
  { id: 'p15', Icon: ArrowRightLeft, top: '95%', left: '32%', size: 32, blur: 'sm', drift: 3, color: '#0D9488' },
];

// 10 small colorful blurred drifting tool icons for the hero backdrop behind headline & search
// Matching all 10 requested tool classes, sizes 32px to 52px.
const HERO_ICONS: IconConfig[] = [
  { id: 'h1', Icon: FilePlus2, top: '14%', left: '8%', size: 38, blur: 'sm', drift: 1, color: '#E11D48' },
  { id: 'h2', Icon: Calculator, top: '18%', right: '10%', size: 48, blur: 'md', drift: 2, color: '#2563EB' },
  { id: 'h3', Icon: Braces, top: '38%', left: '14%', size: 42, blur: 'sm', drift: 3, color: '#059669' },
  { id: 'h4', Icon: Palette, top: '42%', right: '12%', size: 52, blur: 'md', drift: 4, color: '#D946EF' },
  { id: 'h5', Icon: ArrowRightLeft, top: '64%', left: '18%', size: 34, blur: 'sm', drift: 2, color: '#0284C7' },
  { id: 'h6', Icon: Clock, top: '68%', right: '20%', size: 42, blur: 'sm', drift: 1, color: '#F43F5E' },
  { id: 'h7', Icon: FileText, top: '82%', left: '10%', size: 36, blur: 'sm', drift: 4, color: '#7C3AED' },
  { id: 'h8', Icon: Hash, top: '84%', right: '10%', size: 46, blur: 'md', drift: 3, color: '#CA8A04' },
  { id: 'h9', Icon: ImageIcon, top: '9%', left: '50%', size: 32, blur: 'sm', drift: 1, color: '#EA580C' },
  { id: 'h10', Icon: Code, top: '88%', left: '48%', size: 40, blur: 'sm', drift: 2, color: '#0D9488' },
];

export interface BackgroundToolIconsProps {
  variant?: BackgroundToolIconVariant;
  className?: string;
}

export const BackgroundToolIcons: React.FC<BackgroundToolIconsProps> = ({
  variant = 'page',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const icons = variant === 'hero' ? HERO_ICONS : PAGE_ICONS;

  // Single shared requestAnimationFrame motion loop subscriber for gentle lerped scroll parallax
  useEffect(() => {
    if (variant !== 'page') return;

    const unsub = benchMotionLoop.registerScroll('bg-tool-icons-parallax', (state) => {
      if (!containerRef.current) return;
      if (state.reduced) {
        containerRef.current.style.transform = 'none';
      } else {
        // Very subtle, slow vertical parallax shift driven by the shared rAF loop
        const yOffset = -(state.scrollY * 0.035);
        containerRef.current.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
      }
    });

    return () => {
      unsub();
    };
  }, [variant]);

  const wrapperClass =
    variant === 'hero'
      ? 'absolute inset-0 pointer-events-none overflow-hidden z-0'
      : 'fixed inset-[-5%_-2%] pointer-events-none overflow-hidden z-0';

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`${wrapperClass} ${className}`}
      style={{ willChange: 'transform' }}
    >
      {icons.map((item) => {
        const { Icon, id, top, left, right, size, blur, drift, color } = item;
        const driftClass = `tv-bg-icon-drift-${drift}`;
        const blurClass = blur === 'md' ? 'tv-bg-icon-blur-md' : 'tv-bg-icon-blur-sm';

        return (
          <div
            key={id}
            className={`tv-bg-icon ${driftClass} ${blurClass}`}
            style={{
              top,
              left,
              right,
              width: size,
              height: size,
              color,
            }}
          >
            <Icon
              size={size}
              strokeWidth={1.65}
              aria-hidden="true"
              className="w-full h-full"
            />
          </div>
        );
      })}
    </div>
  );
};
