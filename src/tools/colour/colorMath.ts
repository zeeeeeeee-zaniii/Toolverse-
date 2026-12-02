import type { Lang } from '../../data/benchData.ts';

export type ColorFormatId =
  | 'hex'
  | 'rgb'
  | 'rgba'
  | 'hsl'
  | 'hsv'
  | 'hsb'
  | 'cmyk'
  | 'xyz'
  | 'yuv'
  | 'lab'
  | 'lch'
  | 'ncs'
  | 'pantone'
  | 'ral';

export interface ColorFormatMeta {
  id: ColorFormatId;
  slugPart: string;
  label: Record<'en' | 'ur', string> & Partial<Record<Lang, string>>;
  shortName: string;
  isApproximateSystem: boolean;
  example: string;
  presets: string[];
  aliases: string[];
}

export interface SwatchEntry {
  code: string;
  name: string;
  hex: string;
}

export const COLOR_FORMATS: readonly ColorFormatMeta[] = [
  {
    id: 'hex',
    slugPart: 'hex',
    label: { en: 'HEX', ur: 'ہیکس (HEX)' },
    shortName: 'HEX',
    isApproximateSystem: false,
    example: '#FF0000',
    presets: ['#FF0000', '#FFFFFF', '#000000', '#1D4ED8', '#10B981'],
    aliases: ['hex', 'hexadecimal', 'hex code', 'color code', 'colour code', 'rang code'],
  },
  {
    id: 'rgb',
    slugPart: 'rgb',
    label: { en: 'RGB', ur: 'آر جی بی (RGB)' },
    shortName: 'RGB',
    isApproximateSystem: false,
    example: 'RGB(255, 0, 0)',
    presets: ['RGB(255, 0, 0)', 'RGB(255, 255, 255)', 'RGB(0, 0, 0)', 'RGB(29, 78, 216)'],
    aliases: ['rgb', 'red green blue'],
  },
  {
    id: 'rgba',
    slugPart: 'rgba',
    label: { en: 'RGBA', ur: 'آر جی بی اے (RGBA)' },
    shortName: 'RGBA',
    isApproximateSystem: false,
    example: 'RGBA(255, 0, 0, 1)',
    presets: ['RGBA(255, 0, 0, 1)', 'RGBA(255, 255, 255, 1)', 'RGBA(15, 118, 110, 0.85)'],
    aliases: ['rgba', 'rgb alpha', 'transparent rgb'],
  },
  {
    id: 'hsl',
    slugPart: 'hsl',
    label: { en: 'HSL', ur: 'ایچ ایس ایل (HSL)' },
    shortName: 'HSL',
    isApproximateSystem: false,
    example: 'HSL(0, 100%, 50%)',
    presets: ['HSL(0, 100%, 50%)', 'HSL(0, 0%, 100%)', 'HSL(220, 76%, 48%)'],
    aliases: ['hsl', 'hue saturation lightness'],
  },
  {
    id: 'hsv',
    slugPart: 'hsv',
    label: { en: 'HSV', ur: 'ایچ ایس وی (HSV)' },
    shortName: 'HSV',
    isApproximateSystem: false,
    example: 'HSV(0, 100%, 100%)',
    presets: ['HSV(0, 100%, 100%)', 'HSV(0, 0%, 100%)', 'HSV(160, 84%, 73%)'],
    aliases: ['hsv', 'hue saturation value'],
  },
  {
    id: 'hsb',
    slugPart: 'hsb',
    label: { en: 'HSB', ur: 'ایچ ایس بی (HSB)' },
    shortName: 'HSB',
    isApproximateSystem: false,
    example: 'HSB(0, 100%, 100%)',
    presets: ['HSB(0, 100%, 100%)', 'HSB(0, 0%, 100%)', 'HSB(42, 85%, 90%)'],
    aliases: ['hsb', 'hue saturation brightness'],
  },
  {
    id: 'cmyk',
    slugPart: 'cmyk',
    label: { en: 'CMYK', ur: 'سی ایم وائی کے (CMYK)' },
    shortName: 'CMYK',
    isApproximateSystem: false,
    example: 'CMYK(0%, 100%, 100%, 0%)',
    presets: ['CMYK(0%, 100%, 100%, 0%)', 'CMYK(0%, 0%, 0%, 0%)', 'CMYK(87%, 64%, 0%, 15%)'],
    aliases: ['cmyk', 'cyan magenta yellow black', 'print color', 'print colour'],
  },
  {
    id: 'xyz',
    slugPart: 'xyz',
    label: { en: 'XYZ (D65)', ur: 'ایکس وائی زیڈ (XYZ)' },
    shortName: 'XYZ',
    isApproximateSystem: false,
    example: 'XYZ(41.25, 21.27, 1.93)',
    presets: ['XYZ(41.25, 21.27, 1.93)', 'XYZ(95.05, 100, 108.88)', 'XYZ(18.05, 7.22, 95.05)'],
    aliases: ['xyz', 'cie xyz', 'd65 xyz'],
  },
  {
    id: 'yuv',
    slugPart: 'yuv',
    label: { en: 'YUV', ur: 'وائی یو وی (YUV)' },
    shortName: 'YUV',
    isApproximateSystem: false,
    example: 'YUV(0.299, -0.147, 0.615)',
    presets: ['YUV(0.299, -0.147, 0.615)', 'YUV(1, 0, 0)', 'YUV(0.587, -0.289, -0.515)'],
    aliases: ['yuv', 'luma chroma', 'bt601'],
  },
  {
    id: 'lab',
    slugPart: 'lab',
    label: { en: 'LAB (D65)', ur: 'ایل اے بی (LAB)' },
    shortName: 'LAB',
    isApproximateSystem: false,
    example: 'LAB(53.23, 80.11, 67.22)',
    presets: ['LAB(53.23, 80.11, 67.22)', 'LAB(100, 0, 0)', 'LAB(32.3, 79.2, -107.86)'],
    aliases: ['lab', 'cielab', 'cie lab'],
  },
  {
    id: 'lch',
    slugPart: 'lch',
    label: { en: 'LCH (D65)', ur: 'ایل سی ایچ (LCH)' },
    shortName: 'LCH',
    isApproximateSystem: false,
    example: 'LCH(53.23, 104.58, 40°)',
    presets: ['LCH(53.23, 104.58, 40°)', 'LCH(100, 0, 0°)', 'LCH(87.74, 119.78, 136.02°)'],
    aliases: ['lch', 'cielch', 'cie lch'],
  },
  {
    id: 'ncs',
    slugPart: 'ncs',
    label: { en: 'NCS (Approx.)', ur: 'این سی ایس (تخمینہ)' },
    shortName: 'NCS',
    isApproximateSystem: true,
    example: 'NCS S 1080-R',
    presets: ['NCS S 1080-R', 'NCS S 0500-N', 'NCS S 9000-N', 'NCS S 2060-B', 'NCS S 0580-Y'],
    aliases: ['ncs', 'natural color system', 'natural colour system'],
  },
  {
    id: 'pantone',
    slugPart: 'pantone',
    label: { en: 'Pantone (Approx.)', ur: 'پینٹون (تخمینہ)' },
    shortName: 'Pantone',
    isApproximateSystem: true,
    example: 'Pantone 485 C',
    presets: ['Pantone 485 C', 'Pantone 185 C', 'Pantone 286 C', 'Pantone 347 C', 'Pantone Black C'],
    aliases: ['pantone', 'pms', 'pantone coated'],
  },
  {
    id: 'ral',
    slugPart: 'ral',
    label: { en: 'RAL (Approx.)', ur: 'آر اے ایل (تخمینہ)' },
    shortName: 'RAL',
    isApproximateSystem: true,
    example: 'RAL 3020',
    presets: ['RAL 3020', 'RAL 9010', 'RAL 9005', 'RAL 5002', 'RAL 1003'],
    aliases: ['ral', 'ral classic'],
  },
] as const;

export const COLOR_FORMAT_MAP: Record<ColorFormatId, ColorFormatMeta> = COLOR_FORMATS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ColorFormatId, ColorFormatMeta>,
);

export const RAL_SWATCHES: readonly SwatchEntry[] = [
  { code: 'RAL 1003', name: 'Signal Yellow', hex: '#F9A800' },
  { code: 'RAL 1013', name: 'Oyster White', hex: '#E3D9C6' },
  { code: 'RAL 1015', name: 'Light Ivory', hex: '#E6D2B5' },
  { code: 'RAL 1021', name: 'Rape Yellow', hex: '#EEC900' },
  { code: 'RAL 1023', name: 'Traffic Yellow', hex: '#F0CA00' },
  { code: 'RAL 2004', name: 'Pure Orange', hex: '#E25303' },
  { code: 'RAL 2009', name: 'Traffic Orange', hex: '#DE5307' },
  { code: 'RAL 3000', name: 'Flame Red', hex: '#A72920' },
  { code: 'RAL 3003', name: 'Ruby Red', hex: '#861A22' },
  { code: 'RAL 3005', name: 'Wine Red', hex: '#59191F' },
  { code: 'RAL 3020', name: 'Traffic Red', hex: '#CC0605' },
  { code: 'RAL 4005', name: 'Blue Lilac', hex: '#76689A' },
  { code: 'RAL 4008', name: 'Signal Violet', hex: '#844C82' },
  { code: 'RAL 5002', name: 'Ultramarine Blue', hex: '#20214F' },
  { code: 'RAL 5005', name: 'Signal Blue', hex: '#005387' },
  { code: 'RAL 5010', name: 'Gentian Blue', hex: '#0E467B' },
  { code: 'RAL 5012', name: 'Light Blue', hex: '#2389C6' },
  { code: 'RAL 5015', name: 'Sky Blue', hex: '#007CB0' },
  { code: 'RAL 5018', name: 'Turquoise Blue', hex: '#058B8C' },
  { code: 'RAL 6005', name: 'Moss Green', hex: '#2F4538' },
  { code: 'RAL 6018', name: 'Yellow Green', hex: '#48A43F' },
  { code: 'RAL 6029', name: 'Mint Green', hex: '#006F3D' },
  { code: 'RAL 7001', name: 'Silver Grey', hex: '#8A9597' },
  { code: 'RAL 7016', name: 'Anthracite Grey', hex: '#383E42' },
  { code: 'RAL 7035', name: 'Light Grey', hex: '#CBD0CC' },
  { code: 'RAL 7047', name: 'Telegrey 4', hex: '#C8C8C7' },
  { code: 'RAL 8017', name: 'Chocolate Brown', hex: '#442F29' },
  { code: 'RAL 9001', name: 'Cream', hex: '#EFECE1' },
  { code: 'RAL 9003', name: 'Signal White', hex: '#F4F4F4' },
  { code: 'RAL 9005', name: 'Jet Black', hex: '#0A0A0D' },
  { code: 'RAL 9010', name: 'Pure White', hex: '#F7F9EF' },
  { code: 'RAL 9016', name: 'Traffic White', hex: '#F1F0EA' },
];

export const PANTONE_SWATCHES: readonly SwatchEntry[] = [
  { code: 'Pantone White', name: 'White', hex: '#FFFFFF' },
  { code: 'Pantone Black C', name: 'Black C', hex: '#2D2926' },
  { code: 'Pantone Cool Gray 6 C', name: 'Cool Gray 6 C', hex: '#A7A8AA' },
  { code: 'Pantone Warm Gray 3 C', name: 'Warm Gray 3 C', hex: '#C5B9AC' },
  { code: 'Pantone Yellow C', name: 'Process Yellow C', hex: '#FEDD00' },
  { code: 'Pantone 116 C', name: 'Gold Yellow', hex: '#FFCD00' },
  { code: 'Pantone 137 C', name: 'Warm Amber', hex: '#FFA300' },
  { code: 'Pantone Orange 021 C', name: 'Bright Orange', hex: '#FE5000' },
  { code: 'Pantone 185 C', name: 'Crimson Red', hex: '#E4002B' },
  { code: 'Pantone 186 C', name: 'Classic Red', hex: '#C8102E' },
  { code: 'Pantone 485 C', name: 'Bright Red', hex: '#DA291C' },
  { code: 'Pantone 202 C', name: 'Burgundy Wine', hex: '#862633' },
  { code: 'Pantone 208 C', name: 'Deep Rose', hex: '#8E244D' },
  { code: 'Pantone 219 C', name: 'Hot Pink', hex: '#DA1884' },
  { code: 'Pantone 2685 C', name: 'Royal Purple', hex: '#330072' },
  { code: 'Pantone 2728 C', name: 'Cobalt Blue', hex: '#0047BB' },
  { code: 'Pantone 286 C', name: 'Standard Blue', hex: '#0032A0' },
  { code: 'Pantone 299 C', name: 'Sky Cyan', hex: '#00A3E0' },
  { code: 'Pantone 320 C', name: 'Teal', hex: '#009CA6' },
  { code: 'Pantone 3272 C', name: 'Emerald Teal', hex: '#00A398' },
  { code: 'Pantone 347 C', name: 'Forest Green', hex: '#009A44' },
  { code: 'Pantone 368 C', name: 'Leaf Green', hex: '#78BE20' },
  { code: 'Pantone 465 C', name: 'Warm Gold', hex: '#B9975B' },
  { code: 'Pantone 476 C', name: 'Espresso Brown', hex: '#4E3629' },
  { code: 'Pantone 7527 C', name: 'Ivory Stone', hex: '#D6D2C4' },
  { code: 'Pantone 7687 C', name: 'Midnight Blue', hex: '#1D428A' },
];

export const NCS_SWATCHES: readonly SwatchEntry[] = [
  { code: 'NCS S 0500-N', name: 'Pure Off-White', hex: '#F4F4F0' },
  { code: 'NCS S 1500-N', name: 'Soft Ash', hex: '#D9D9D5' },
  { code: 'NCS S 5000-N', name: 'Neutral Slate', hex: '#7A7B7A' },
  { code: 'NCS S 9000-N', name: 'Deep Charcoal', hex: '#1C1C1C' },
  { code: 'NCS S 0580-Y', name: 'Pure Yellow', hex: '#FFD100' },
  { code: 'NCS S 0585-Y40R', name: 'Bright Orange', hex: '#FF7500' },
  { code: 'NCS S 1080-Y90R', name: 'Signal Scarlet', hex: '#D9272E' },
  { code: 'NCS S 1080-R', name: 'Primary Red', hex: '#C8102E' },
  { code: 'NCS S 3560-R', name: 'Deep Burgundy', hex: '#7A1C32' },
  { code: 'NCS S 2060-R40B', name: 'Orchid Violet', hex: '#874B87' },
  { code: 'NCS S 2060-B', name: 'Primary Blue', hex: '#006699' },
  { code: 'NCS S 3060-R90B', name: 'Cobalt Blue', hex: '#144D8C' },
  { code: 'NCS S 1555-B50G', name: 'Lagoon Teal', hex: '#008C8C' },
  { code: 'NCS S 2060-G', name: 'Primary Green', hex: '#007A4D' },
  { code: 'NCS S 1070-G50Y', name: 'Spring Lime', hex: '#76B82A' },
  { code: 'NCS S 2030-Y20R', name: 'Warm Sand Gold', hex: '#CFA76E' },
  { code: 'NCS S 7020-Y40R', name: 'Dark Umber', hex: '#523426' },
];

export interface RgbaColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

const D65_XN = 95.047;
const D65_YN = 100.0;
const D65_ZN = 108.883;
const LAB_EPSILON = 216 / 24389;
const LAB_KAPPA = 24389 / 27;

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

function roundClean(v: number, decimals = 2): number {
  const factor = 10 ** decimals;
  const rounded = Math.round((v + Number.EPSILON) * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function srgbChannelToLinear(c255: number): number {
  const c = c255 / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function linearToSrgbChannel(lin: number): number {
  const c = lin <= 0.0031308 ? 12.92 * lin : 1.055 * lin ** (1 / 2.4) - 0.055;
  return clamp(Math.round(c * 255), 0, 255);
}

export function rgbaToHex(rgb: RgbaColor): string {
  const toHex = (n: number) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${toHex(rgb.r)}${toHex(rgb.g)}${toHex(rgb.b)}`;
}

export function hexToRgba(hex: string): RgbaColor | null {
  const trimmed = hex.trim();
  const match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(trimmed);
  if (!match) return null;
  let raw = match[1];
  if (raw.length === 3) {
    raw = raw
      .split('')
      .map((ch) => ch + ch)
      .join('');
  }
  const r = parseInt(raw.slice(0, 2), 16);
  const g = parseInt(raw.slice(2, 4), 16);
  const b = parseInt(raw.slice(4, 6), 16);
  return { r, g, b, a: 1 };
}

export function rgbToHsl(rgb: RgbaColor): { h: number; s: number; l: number } {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;
  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case r:
        h = (g - b) / delta + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / delta + 2;
        break;
      default:
        h = (r - g) / delta + 4;
        break;
    }
    h *= 60;
  }

  return {
    h: roundClean(h === 360 ? 0 : h, 1),
    s: roundClean(s * 100, 1),
    l: roundClean(l * 100, 1),
  };
}

export function hslToRgb(h: number, sPct: number, lPct: number): RgbaColor {
  const hue = ((h % 360) + 360) % 360;
  const s = clamp(sPct / 100, 0, 1);
  const l = clamp(lPct / 100, 0, 1);
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = l - c / 2;

  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hue < 60) {
    rp = c;
    gp = x;
  } else if (hue < 120) {
    rp = x;
    gp = c;
  } else if (hue < 180) {
    gp = c;
    bp = x;
  } else if (hue < 240) {
    gp = x;
    bp = c;
  } else if (hue < 300) {
    rp = x;
    bp = c;
  } else {
    rp = c;
    bp = x;
  }

  return {
    r: clamp(Math.round((rp + m) * 255), 0, 255),
    g: clamp(Math.round((gp + m) * 255), 0, 255),
    b: clamp(Math.round((bp + m) * 255), 0, 255),
    a: 1,
  };
}

export function rgbToHsv(rgb: RgbaColor): { h: number; s: number; v: number } {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;

  let h = 0;
  if (delta !== 0) {
    if (max === r) h = 60 * (((g - b) / delta) % 6);
    else if (max === g) h = 60 * ((b - r) / delta + 2);
    else h = 60 * ((r - g) / delta + 4);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : delta / max;

  return {
    h: roundClean(h === 360 ? 0 : h, 1),
    s: roundClean(s * 100, 1),
    v: roundClean(max * 100, 1),
  };
}

export function hsvToRgb(h: number, sPct: number, vPct: number): RgbaColor {
  const hue = ((h % 360) + 360) % 360;
  const s = clamp(sPct / 100, 0, 1);
  const v = clamp(vPct / 100, 0, 1);
  const c = v * s;
  const x = c * (1 - Math.abs(((hue / 60) % 2) - 1));
  const m = v - c;

  let rp = 0;
  let gp = 0;
  let bp = 0;
  if (hue < 60) {
    rp = c;
    gp = x;
  } else if (hue < 120) {
    rp = x;
    gp = c;
  } else if (hue < 180) {
    gp = c;
    bp = x;
  } else if (hue < 240) {
    gp = x;
    bp = c;
  } else if (hue < 300) {
    rp = x;
    bp = c;
  } else {
    rp = c;
    bp = x;
  }

  return {
    r: clamp(Math.round((rp + m) * 255), 0, 255),
    g: clamp(Math.round((gp + m) * 255), 0, 255),
    b: clamp(Math.round((bp + m) * 255), 0, 255),
    a: 1,
  };
}

export function rgbToCmyk(rgb: RgbaColor): { c: number; m: number; y: number; k: number } {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  const k = 1 - Math.max(r, g, b);
  if (k >= 1 - 1e-9) {
    return { c: 0, m: 0, y: 0, k: 100 };
  }
  const c = (1 - r - k) / (1 - k);
  const m = (1 - g - k) / (1 - k);
  const y = (1 - b - k) / (1 - k);
  return {
    c: roundClean(c * 100, 1),
    m: roundClean(m * 100, 1),
    y: roundClean(y * 100, 1),
    k: roundClean(k * 100, 1),
  };
}

export function cmykToRgb(cPct: number, mPct: number, yPct: number, kPct: number): RgbaColor {
  const c = clamp(cPct / 100, 0, 1);
  const m = clamp(mPct / 100, 0, 1);
  const y = clamp(yPct / 100, 0, 1);
  const k = clamp(kPct / 100, 0, 1);
  return {
    r: clamp(Math.round(255 * (1 - c) * (1 - k)), 0, 255),
    g: clamp(Math.round(255 * (1 - m) * (1 - k)), 0, 255),
    b: clamp(Math.round(255 * (1 - y) * (1 - k)), 0, 255),
    a: 1,
  };
}

export function rgbToXyz(rgb: RgbaColor): { x: number; y: number; z: number } {
  const r = srgbChannelToLinear(rgb.r);
  const g = srgbChannelToLinear(rgb.g);
  const b = srgbChannelToLinear(rgb.b);
  const x = (r * 0.4124564 + g * 0.3575761 + b * 0.1804375) * 100;
  const y = (r * 0.2126729 + g * 0.7151522 + b * 0.072175) * 100;
  const z = (r * 0.0193339 + g * 0.119192 + b * 0.9503041) * 100;
  return { x, y, z };
}

export function xyzToRgb(xPct: number, yPct: number, zPct: number): RgbaColor {
  const x = xPct / 100;
  const y = yPct / 100;
  const z = zPct / 100;
  const rl = x * 3.2404542 + y * -1.5371385 + z * -0.4985314;
  const gl = x * -0.969266 + y * 1.8760108 + z * 0.041556;
  const bl = x * 0.0556434 + y * -0.2040259 + z * 1.0572252;
  return {
    r: linearToSrgbChannel(rl),
    g: linearToSrgbChannel(gl),
    b: linearToSrgbChannel(bl),
    a: 1,
  };
}

function labF(t: number): number {
  return t > LAB_EPSILON ? Math.cbrt(t) : (LAB_KAPPA * t + 16) / 116;
}

function labFInv(f: number): number {
  const f3 = f * f * f;
  return f3 > LAB_EPSILON ? f3 : (116 * f - 16) / LAB_KAPPA;
}

export function xyzToLab(xyz: { x: number; y: number; z: number }): { l: number; a: number; b: number } {
  const fx = labF(xyz.x / D65_XN);
  const fy = labF(xyz.y / D65_YN);
  const fz = labF(xyz.z / D65_ZN);
  return {
    l: 116 * fy - 16,
    a: 500 * (fx - fy),
    b: 200 * (fy - fz),
  };
}

export function labToXyz(l: number, a: number, b: number): { x: number; y: number; z: number } {
  const fy = (l + 16) / 116;
  const fx = a / 500 + fy;
  const fz = fy - b / 200;
  return {
    x: labFInv(fx) * D65_XN,
    y: labFInv(fy) * D65_YN,
    z: labFInv(fz) * D65_ZN,
  };
}

export function rgbToLab(rgb: RgbaColor): { l: number; a: number; b: number } {
  return xyzToLab(rgbToXyz(rgb));
}

export function labToRgb(l: number, a: number, b: number): RgbaColor {
  return xyzToRgb(...(() => {
    const xyz = labToXyz(l, a, b);
    return [xyz.x, xyz.y, xyz.z] as const;
  })());
}

export function labToLch(lab: { l: number; a: number; b: number }): { l: number; c: number; h: number } {
  const c = Math.hypot(lab.a, lab.b);
  let h = (Math.atan2(lab.b, lab.a) * 180) / Math.PI;
  if (h < 0) h += 360;
  if (c < 1e-4) h = 0;
  return { l: lab.l, c, h };
}

export function lchToLab(l: number, c: number, h: number): { l: number; a: number; b: number } {
  const rad = (h * Math.PI) / 180;
  return {
    l,
    a: c * Math.cos(rad),
    b: c * Math.sin(rad),
  };
}

export function rgbToYuv(rgb: RgbaColor): { y: number; u: number; v: number } {
  const r = rgb.r / 255;
  const g = rgb.g / 255;
  const b = rgb.b / 255;
  return {
    y: 0.299 * r + 0.587 * g + 0.114 * b,
    u: -0.14713 * r - 0.28886 * g + 0.436 * b,
    v: 0.615 * r - 0.51499 * g - 0.10001 * b,
  };
}

export function yuvToRgb(y: number, u: number, v: number): RgbaColor {
  const r = y + 1.13983 * v;
  const g = y - 0.39465 * u - 0.5806 * v;
  const b = y + 2.03211 * u;
  return {
    r: clamp(Math.round(r * 255), 0, 255),
    g: clamp(Math.round(g * 255), 0, 255),
    b: clamp(Math.round(b * 255), 0, 255),
    a: 1,
  };
}

function findClosestSwatch(rgb: RgbaColor, table: readonly SwatchEntry[]): SwatchEntry {
  const targetLab = rgbToLab(rgb);
  let best = table[0];
  let bestDist = Infinity;

  for (const entry of table) {
    const entryRgb = hexToRgba(entry.hex)!;
    const entryLab = rgbToLab(entryRgb);
    const dist = Math.hypot(
      targetLab.l - entryLab.l,
      targetLab.a - entryLab.a,
      targetLab.b - entryLab.b,
    );
    if (dist < bestDist) {
      bestDist = dist;
      best = entry;
    }
  }
  return best;
}

function parseNumericTuple(
  raw: string,
  expectedPrefix: string,
  expectedCount: number,
): number[] | null {
  let inner = raw.trim();
  const wrapperRe = new RegExp(`^${expectedPrefix}\\s*\\(([^)]+)\\)$`, 'i');
  const wrapped = wrapperRe.exec(inner);
  if (wrapped) {
    inner = wrapped[1];
  } else if (/^[a-z]+\s*\(/i.test(inner)) {
    return null;
  }

  const parts = inner
    .split(/[,\s/]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length !== expectedCount) return null;

  const nums: number[] = [];
  for (const part of parts) {
    const cleaned = part.replace(/[%°]/g, '');
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned)) return null;
    const n = Number(cleaned);
    if (!Number.isFinite(n)) return null;
    nums.push(n);
  }
  return nums;
}

function lookupSwatchInput(raw: string, table: readonly SwatchEntry[]): SwatchEntry | null {
  const normalized = raw.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!normalized) return null;

  for (const entry of table) {
    const codeLow = entry.code.toLowerCase();
    const nameLow = entry.name.toLowerCase();
    const shortCode = codeLow.replace(/^(ral|pantone|ncs s|ncs)\s+/i, '');
    if (normalized === codeLow || normalized === nameLow || normalized === shortCode) {
      return entry;
    }
  }
  return null;
}

export type ParseColorResult =
  | { ok: true; rgba: RgbaColor; sourceSwatchLabel?: string }
  | { ok: false; error: string };

export function parseColorValue(rawInput: string, formatId: ColorFormatId): ParseColorResult {
  const raw = rawInput.trim();
  if (!raw) {
    return { ok: false, error: 'Enter a colour value to convert.' };
  }

  switch (formatId) {
    case 'hex': {
      const parsed = hexToRgba(raw);
      if (!parsed) {
        return {
          ok: false,
          error: 'Enter a valid HEX colour like #FF0000 or #F00.',
        };
      }
      return { ok: true, rgba: parsed };
    }
    case 'rgb': {
      const nums = parseNumericTuple(raw, 'rgb', 3);
      if (!nums || nums.some((n) => n < 0 || n > 255)) {
        return {
          ok: false,
          error: 'RGB requires 3 channels between 0 and 255, e.g. RGB(255, 0, 0).',
        };
      }
      return { ok: true, rgba: { r: nums[0], g: nums[1], b: nums[2], a: 1 } };
    }
    case 'rgba': {
      const nums = parseNumericTuple(raw, 'rgba', 4);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 255 ||
        nums[1] < 0 ||
        nums[1] > 255 ||
        nums[2] < 0 ||
        nums[2] > 255 ||
        nums[3] < 0 ||
        nums[3] > 1
      ) {
        return {
          ok: false,
          error: 'RGBA requires RGB (0–255) and alpha (0–1), e.g. RGBA(255, 0, 0, 1).',
        };
      }
      return { ok: true, rgba: { r: nums[0], g: nums[1], b: nums[2], a: roundClean(nums[3], 3) } };
    }
    case 'hsl': {
      const nums = parseNumericTuple(raw, 'hsl', 3);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 360 ||
        nums[1] < 0 ||
        nums[1] > 100 ||
        nums[2] < 0 ||
        nums[2] > 100
      ) {
        return {
          ok: false,
          error: 'HSL requires hue (0–360) and saturation/lightness (0–100%), e.g. HSL(0, 100%, 50%).',
        };
      }
      return { ok: true, rgba: hslToRgb(nums[0], nums[1], nums[2]) };
    }
    case 'hsv':
    case 'hsb': {
      const label = formatId.toUpperCase();
      const nums = parseNumericTuple(raw, formatId, 3);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 360 ||
        nums[1] < 0 ||
        nums[1] > 100 ||
        nums[2] < 0 ||
        nums[2] > 100
      ) {
        return {
          ok: false,
          error: `${label} requires hue (0–360) and two percentages (0–100%), e.g. ${label}(0, 100%, 100%).`,
        };
      }
      return { ok: true, rgba: hsvToRgb(nums[0], nums[1], nums[2]) };
    }
    case 'cmyk': {
      const nums = parseNumericTuple(raw, 'cmyk', 4);
      if (!nums || nums.some((n) => n < 0 || n > 100)) {
        return {
          ok: false,
          error: 'CMYK requires 4 percentages between 0% and 100%, e.g. CMYK(0%, 100%, 100%, 0%).',
        };
      }
      return { ok: true, rgba: cmykToRgb(nums[0], nums[1], nums[2], nums[3]) };
    }
    case 'xyz': {
      const nums = parseNumericTuple(raw, 'xyz', 3);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 110 ||
        nums[1] < 0 ||
        nums[1] > 110 ||
        nums[2] < 0 ||
        nums[2] > 120
      ) {
        return {
          ok: false,
          error: 'XYZ (D65) requires X (0–95.05), Y (0–100), and Z (0–108.88), e.g. XYZ(41.25, 21.27, 1.93).',
        };
      }
      return { ok: true, rgba: xyzToRgb(nums[0], nums[1], nums[2]) };
    }
    case 'yuv': {
      const nums = parseNumericTuple(raw, 'yuv', 3);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 1 ||
        nums[1] < -0.45 ||
        nums[1] > 0.45 ||
        nums[2] < -0.63 ||
        nums[2] > 0.63
      ) {
        return {
          ok: false,
          error: 'YUV (BT.601) requires Y (0–1), U (-0.436..0.436), and V (-0.615..0.615).',
        };
      }
      return { ok: true, rgba: yuvToRgb(nums[0], nums[1], nums[2]) };
    }
    case 'lab': {
      const nums = parseNumericTuple(raw, 'lab', 3);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 100 ||
        nums[1] < -135 ||
        nums[1] > 135 ||
        nums[2] < -135 ||
        nums[2] > 135
      ) {
        return {
          ok: false,
          error: 'LAB requires L* (0–100), a* (-128..127), and b* (-128..127), e.g. LAB(53.23, 80.11, 67.22).',
        };
      }
      return { ok: true, rgba: labToRgb(nums[0], nums[1], nums[2]) };
    }
    case 'lch': {
      const nums = parseNumericTuple(raw, 'lch', 3);
      if (
        !nums ||
        nums[0] < 0 ||
        nums[0] > 100 ||
        nums[1] < 0 ||
        nums[1] > 200 ||
        nums[2] < 0 ||
        nums[2] > 360
      ) {
        return {
          ok: false,
          error: 'LCH requires L* (0–100), C* (0–185), and H° (0–360), e.g. LCH(53.23, 104.58, 40°).',
        };
      }
      const lab = lchToLab(nums[0], nums[1], nums[2]);
      return { ok: true, rgba: labToRgb(lab.l, lab.a, lab.b) };
    }
    case 'ral': {
      const hit = lookupSwatchInput(raw, RAL_SWATCHES);
      if (!hit) {
        return {
          ok: false,
          error: 'Enter a supported RAL Classic swatch code (for example, RAL 3020, RAL 9010, or RAL 5002).',
        };
      }
      return {
        ok: true,
        rgba: hexToRgba(hit.hex)!,
        sourceSwatchLabel: `${hit.code} (${hit.name})`,
      };
    }
    case 'pantone': {
      const hit = lookupSwatchInput(raw, PANTONE_SWATCHES);
      if (!hit) {
        return {
          ok: false,
          error: 'Enter a supported Pantone Coated swatch code (for example, Pantone 485 C, Pantone 286 C, or Pantone Black C).',
        };
      }
      return {
        ok: true,
        rgba: hexToRgba(hit.hex)!,
        sourceSwatchLabel: `${hit.code} (${hit.name})`,
      };
    }
    case 'ncs': {
      const hit = lookupSwatchInput(raw, NCS_SWATCHES);
      if (!hit) {
        return {
          ok: false,
          error: 'Enter a supported NCS notation (for example, NCS S 1080-R, NCS S 0500-N, or NCS S 2060-B).',
        };
      }
      return {
        ok: true,
        rgba: hexToRgba(hit.hex)!,
        sourceSwatchLabel: `${hit.code} (${hit.name})`,
      };
    }
  }
}

export function formatColorOutput(
  rgba: RgbaColor,
  targetFormat: ColorFormatId,
): { formattedValue: string; targetSwatchLabel?: string } {
  const cleanRgb: RgbaColor = {
    r: clamp(Math.round(rgba.r), 0, 255),
    g: clamp(Math.round(rgba.g), 0, 255),
    b: clamp(Math.round(rgba.b), 0, 255),
    a: roundClean(clamp(rgba.a, 0, 1), 3),
  };

  switch (targetFormat) {
    case 'hex':
      return { formattedValue: rgbaToHex(cleanRgb) };
    case 'rgb':
      return { formattedValue: `RGB(${cleanRgb.r}, ${cleanRgb.g}, ${cleanRgb.b})` };
    case 'rgba':
      return { formattedValue: `RGBA(${cleanRgb.r}, ${cleanRgb.g}, ${cleanRgb.b}, ${cleanRgb.a})` };
    case 'hsl': {
      const hsl = rgbToHsl(cleanRgb);
      return { formattedValue: `HSL(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` };
    }
    case 'hsv': {
      const hsv = rgbToHsv(cleanRgb);
      return { formattedValue: `HSV(${hsv.h}, ${hsv.s}%, ${hsv.v}%)` };
    }
    case 'hsb': {
      const hsb = rgbToHsv(cleanRgb);
      return { formattedValue: `HSB(${hsb.h}, ${hsb.s}%, ${hsb.v}%)` };
    }
    case 'cmyk': {
      const cmyk = rgbToCmyk(cleanRgb);
      return { formattedValue: `CMYK(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)` };
    }
    case 'xyz': {
      const xyz = rgbToXyz(cleanRgb);
      return {
        formattedValue: `XYZ(${roundClean(xyz.x, 2)}, ${roundClean(xyz.y, 2)}, ${roundClean(xyz.z, 2)})`,
      };
    }
    case 'yuv': {
      const yuv = rgbToYuv(cleanRgb);
      return {
        formattedValue: `YUV(${roundClean(yuv.y, 3)}, ${roundClean(yuv.u, 3)}, ${roundClean(yuv.v, 3)})`,
      };
    }
    case 'lab': {
      const lab = rgbToLab(cleanRgb);
      return {
        formattedValue: `LAB(${roundClean(lab.l, 2)}, ${roundClean(lab.a, 2)}, ${roundClean(lab.b, 2)})`,
      };
    }
    case 'lch': {
      const lch = labToLch(rgbToLab(cleanRgb));
      return {
        formattedValue: `LCH(${roundClean(lch.l, 2)}, ${roundClean(lch.c, 2)}, ${roundClean(lch.h, 2)}°)`,
      };
    }
    case 'ral': {
      const match = findClosestSwatch(cleanRgb, RAL_SWATCHES);
      return {
        formattedValue: match.code,
        targetSwatchLabel: `${match.code} — ${match.name}`,
      };
    }
    case 'pantone': {
      const match = findClosestSwatch(cleanRgb, PANTONE_SWATCHES);
      return {
        formattedValue: match.code,
        targetSwatchLabel: `${match.code} — ${match.name}`,
      };
    }
    case 'ncs': {
      const match = findClosestSwatch(cleanRgb, NCS_SWATCHES);
      return {
        formattedValue: match.code,
        targetSwatchLabel: `${match.code} — ${match.name}`,
      };
    }
  }
}
