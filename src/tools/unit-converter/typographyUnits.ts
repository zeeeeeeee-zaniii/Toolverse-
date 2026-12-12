import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Typography table relative to 1 Pixel (px):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Standard CSS reference assumptions: 1 Em = 1 Rem = 16 Pixel (default
 *   root/parent font size), 1 Pica = 12 Point, 1 Point = 1/72 inch and
 *   1 Pixel = 1/96 inch so 1 Point = 4/3 Pixel, 100 Percent = 16 Pixel.
 * - Every page involving Em, Rem or Percent shows the 16px base note
 *   (template typographyNote).
 */
export const UNIT_CONVERSION_TYPOGRAPHY_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'point',
    slugPart: 'point',
    symbol: 'pt',
    name: { en: 'Point', ur: 'پوائنٹ (pt)' },
    pluralName: { en: 'Points', ur: 'پوائنٹ' },
    factorToBase: 1.3333333333333333,
    aliases: ['point', 'points', 'pt', 'font size badlo', 'typography badlo'],
  },
  {
    id: 'pixel',
    slugPart: 'pixel',
    symbol: 'px',
    name: { en: 'Pixel', ur: 'پکسل (px)' },
    pluralName: { en: 'Pixels', ur: 'پکسل' },
    factorToBase: 1,
    aliases: ['pixel', 'pixels', 'px', 'px to rem', 'font size badlo', 'typography badlo'],
  },
  {
    id: 'pica',
    slugPart: 'pica',
    symbol: 'pc',
    name: { en: 'Pica', ur: 'پائیکا (pc)' },
    pluralName: { en: 'Picas', ur: 'پائیکا' },
    factorToBase: 16,
    aliases: ['pica', 'picas', 'pc', 'font size badlo', 'typography badlo'],
  },
  {
    id: 'em',
    slugPart: 'em',
    symbol: 'em',
    name: { en: 'Em', ur: 'ایم (em)' },
    pluralName: { en: 'Ems', ur: 'ایم' },
    factorToBase: 16,
    aliases: ['em', 'ems', 'font size badlo', 'typography badlo'],
  },
  {
    id: 'rem',
    slugPart: 'rem',
    symbol: 'rem',
    name: { en: 'Rem', ur: 'ریم (rem)' },
    pluralName: { en: 'Rems', ur: 'ریم' },
    factorToBase: 16,
    aliases: ['rem', 'rems', 'px to rem', 'font size badlo', 'typography badlo'],
  },
  {
    id: 'percent',
    slugPart: 'percent',
    symbol: '%',
    name: { en: 'Percent', ur: 'فیصد (%)' },
    pluralName: { en: 'Percent', ur: 'فیصد' },
    factorToBase: 0.16,
    aliases: ['percent', 'percentage', '%', 'font size badlo', 'typography badlo'],
  },
] as const;

export const UNIT_CONVERSION_TYPOGRAPHY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-typography',
  categorySlug: 'unit-conversion-typography',
  baseUnitId: 'pixel',
  title: {
    en: 'Unit Conversion — Typography',
    ur: 'یونٹ تبدیلی — ٹائپوگرافی (Typography)',
  },
  units: UNIT_CONVERSION_TYPOGRAPHY_UNITS,
};
