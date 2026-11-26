import React from 'react';
import {
  Beaker,
  Binary,
  Braces,
  Calculator,
  CalendarDays,
  Clock,
  Combine,
  Compass,
  FileImage,
  FilePlus2,
  FileText,
  Fingerprint,
  Gauge,
  GitCompareArrows,
  Image as ImageIcon,
  Maximize2,
  Minimize2,
  Palette,
  Ruler,
  Scissors,
  Sparkles,
  Type,
  Wrench,
} from 'lucide-react';

interface ToolIconBadgeProps {
  toolId: string;
  size?: 'xs' | 'sm' | 'md';
}

const TOOL_ICON_MAP: Record<
  string,
  { bg: string; Icon: React.FC<{ className?: string; strokeWidth?: number }> }
> = {
  'word-counter': { bg: '#9A5B13', Icon: FileText },
  'case-converter': { bg: '#B45309', Icon: Type },
  'text-cleaner': { bg: '#7C2D12', Icon: Sparkles },
  'text-diff-checker': { bg: '#A16207', Icon: GitCompareArrows },
  'image-compressor': { bg: '#0F766E', Icon: Minimize2 },
  'image-resizer': { bg: '#0E7490', Icon: Maximize2 },
  'image-format-converter': { bg: '#047857', Icon: ImageIcon },
  'pdf-merger': { bg: '#9F1239', Icon: Combine },
  'pdf-splitter': { bg: '#881337', Icon: Scissors },
  'pdf-to-image': { bg: '#BE123C', Icon: FileImage },
  'image-to-pdf': { bg: '#9D174D', Icon: FilePlus2 },
  'json-formatter': { bg: '#4338CA', Icon: Braces },
  'base64-encoder': { bg: '#3730A3', Icon: Binary },
  'uuid-generator': { bg: '#6D28D9', Icon: Fingerprint },
  calculator: { bg: '#15803D', Icon: Calculator },
  'date-calculator': { bg: '#166534', Icon: CalendarDays },
  'unit-converter': { bg: '#0369A1', Icon: Ruler },
};

const VOLUME_TOKEN_PREFIXES = [
  'milliliter-',
  'liter-',
  'cubic-centimeter-',
  'cubic-meter-',
  'cubic-inch-',
  'cubic-foot-',
  'us-gallon-',
  'uk-gallon-',
  'us-fluid-ounce-',
  'cup-',
  'pint-',
  'quart-',
  'tablespoon-',
  'teaspoon-',
];

const COLOUR_TOKEN_PREFIXES = [
  'hex-to-',
  'rgb-to-',
  'rgba-to-',
  'hsl-to-',
  'hsv-to-',
  'hsb-to-',
  'cmyk-to-',
  'xyz-to-',
  'yuv-to-',
  'lab-to-',
  'lch-to-',
  'ncs-to-',
  'pantone-to-',
  'ral-to-',
];

const ANGLE_TOKEN_PREFIXES = [
  'radian-',
  'degree-',
  'gradian-',
  'turn-',
  'revolution-',
  'cycle-',
  'milliradian-',
  'microradian-',
  'arcminute-',
  'arcsecond-',
  'quadrant-',
  'sextant-',
  'octant-',
  'sign-',
  'mil-',
];

const TIME_TOKEN_PREFIXES = [
  'nanosecond-',
  'microsecond-',
  'millisecond-',
  'second-',
  'minute-',
  'hour-',
  'day-',
  'week-',
  'month-',
  'year-',
  'decade-',
  'century-',
];

export const ToolIconBadge: React.FC<ToolIconBadgeProps> = ({ toolId, size = 'sm' }) => {
  const isConverter = toolId.includes('-to-') && toolId.endsWith('-converter');
  const isDataTransferConverter = isConverter && toolId.includes('-per-second-');
  const isColourConverter =
    isConverter && COLOUR_TOKEN_PREFIXES.some((prefix) => toolId.startsWith(prefix));
  const isVolumeConverter =
    isConverter &&
    !isDataTransferConverter &&
    !isColourConverter &&
    VOLUME_TOKEN_PREFIXES.some((prefix) => toolId.startsWith(prefix));
  const isAngleConverter =
    isConverter &&
    !isDataTransferConverter &&
    !isColourConverter &&
    !isVolumeConverter &&
    ANGLE_TOKEN_PREFIXES.some((prefix) => toolId.startsWith(prefix));
  const isTimeConverter =
    isConverter &&
    !isDataTransferConverter &&
    !isColourConverter &&
    !isVolumeConverter &&
    !isAngleConverter &&
    TIME_TOKEN_PREFIXES.some((prefix) => toolId.startsWith(prefix));

  const entry =
    TOOL_ICON_MAP[toolId] ??
    (isColourConverter
      ? { bg: '#9D174D', Icon: Palette }
      : isDataTransferConverter
        ? { bg: '#4338CA', Icon: Gauge }
        : isVolumeConverter
          ? { bg: '#0F766E', Icon: Beaker }
          : isAngleConverter
            ? { bg: '#B45309', Icon: Compass }
            : isTimeConverter
              ? { bg: '#7C3AED', Icon: Clock }
              : isConverter
                ? { bg: '#0369A1', Icon: Ruler }
                : { bg: '#731A2F', Icon: Wrench });
  const { bg, Icon } = entry;

  const boxClass =
    size === 'xs'
      ? 'w-6 h-6 rounded-md'
      : size === 'md'
        ? 'w-10 h-10 rounded-xl'
        : 'w-8 h-8 rounded-lg';

  const iconClass = size === 'xs' ? 'w-3.5 h-3.5' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <span
      className={`${boxClass} inline-flex items-center justify-center shrink-0 shadow-xs`}
      style={{ backgroundColor: bg, color: '#FFFFFF' }}
      aria-hidden="true"
    >
      <Icon className={iconClass} strokeWidth={2} />
    </span>
  );
};
