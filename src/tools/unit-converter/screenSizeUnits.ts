import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 7-unit Unit Conversion — Screen Size table relative to 1 Inch Screen Size (in):
 * - Full 7 × 6 = 42 ordered pair converters.
 * - Base relation under stated assumptions (96 DPI & 16px root font size):
 *   1 inch = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem.
 * - Note: px, em, and rem are relative CSS/typographic units, not physical screen size.
 */
export const UNIT_CONVERSION_SCREEN_SIZE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'inches-screen-size',
    slugPart: 'inches-screen-size',
    symbol: 'in',
    name: { en: 'Inches Screen Size', ur: 'انچ اسکرین سائز (in)' },
    pluralName: { en: 'Inches Screen Size', ur: 'انچ اسکرین سائز' },
    factorToBase: 1,
    aliases: [
      'inches',
      'inch',
      'inches screen size',
      'in screen size',
      '96 dpi',
      'screen size badlo',
    ],
  },
  {
    id: 'centimeters-screen-size',
    slugPart: 'centimeters-screen-size',
    symbol: 'cm',
    name: { en: 'Centimeters Screen Size', ur: 'سینٹی میٹر اسکرین سائز (cm)' },
    pluralName: { en: 'Centimeters Screen Size', ur: 'سینٹی میٹر اسکرین سائز' },
    factorToBase: 1 / 2.54,
    aliases: [
      'centimeters',
      'centimeter',
      'centimetres',
      'centimeters screen size',
      'cm screen size',
      '96 dpi',
      'screen size badlo',
    ],
  },
  {
    id: 'pixels-screen-size',
    slugPart: 'pixels-screen-size',
    symbol: 'px',
    name: { en: 'Pixels Screen Size', ur: 'پکسل اسکرین سائز (px)' },
    pluralName: { en: 'Pixels Screen Size', ur: 'پکسل اسکرین سائز' },
    factorToBase: 1 / 96,
    aliases: [
      'pixels',
      'pixel',
      'px',
      'pixels screen size',
      'css pixels',
      '96 dpi',
      '16px root font size',
      'screen size badlo',
    ],
  },
  {
    id: 'points-screen-size',
    slugPart: 'points-screen-size',
    symbol: 'pt',
    name: { en: 'Points Screen Size', ur: 'پوائنٹ اسکرین سائز (pt)' },
    pluralName: { en: 'Points Screen Size', ur: 'پوائنٹ اسکرین سائز' },
    factorToBase: 1 / 72,
    aliases: [
      'points',
      'point',
      'pt',
      'points screen size',
      'typographic point',
      '96 dpi',
      'screen size badlo',
    ],
  },
  {
    id: 'picas-screen-size',
    slugPart: 'picas-screen-size',
    symbol: 'pc',
    name: { en: 'Picas Screen Size', ur: 'پائیکا اسکرین سائز (pc)' },
    pluralName: { en: 'Picas Screen Size', ur: 'پائیکا اسکرین سائز' },
    factorToBase: 1 / 6,
    aliases: [
      'picas',
      'pica',
      'pc',
      'picas screen size',
      'typographic pica',
      '96 dpi',
      'screen size badlo',
    ],
  },
  {
    id: 'em-screen-size',
    slugPart: 'em-screen-size',
    symbol: 'em',
    name: { en: 'Em Screen Size', ur: 'ایم اسکرین سائز (em)' },
    pluralName: { en: 'Em Screen Size', ur: 'ایم اسکرین سائز' },
    factorToBase: 1 / 6,
    aliases: [
      'em',
      'em unit',
      'css em',
      'em screen size',
      '16px root font size',
      'screen size badlo',
    ],
  },
  {
    id: 'rem-screen-size',
    slugPart: 'rem-screen-size',
    symbol: 'rem',
    name: { en: 'Rem Screen Size', ur: 'ریم اسکرین سائز (rem)' },
    pluralName: { en: 'Rem Screen Size', ur: 'ریم اسکرین سائز' },
    factorToBase: 1 / 6,
    aliases: [
      'rem',
      'root em',
      'css rem',
      'rem screen size',
      '16px root font size',
      'screen size badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_SCREEN_SIZE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-screen-size',
  categorySlug: 'unit-conversion-screen-size',
  baseUnitId: 'inches-screen-size',
  title: {
    en: 'Unit Conversion — Screen Size',
    ur: 'یونٹ تبدیلی — اسکرین سائز (Screen Size)',
  },
  units: UNIT_CONVERSION_SCREEN_SIZE_UNITS,
};
