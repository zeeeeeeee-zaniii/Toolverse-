import type { LocalizedText } from '../../data/benchData.ts';
import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

export interface PaperSizeUnitEntry extends UnitTableEntry {
  dimensionsMm: string;
  dimensionsIn: string;
  paperSeries: 'ISO A-series' | 'US North American';
  areaNote: LocalizedText;
}

/**
 * Exact 9-size Paper Size table relative to 1 square metre (m²).
 * - A-series areas are exact ISO definition fractions of 1 m² (A0 = 1, each step halves);
 *   printed whole-millimetre dimensions are rounded and must NOT be multiplied to compute areas.
 * - US sizes use exact inches (1 in = 25.4 mm exactly): Letter 8.5 × 11 in, Legal 8.5 × 14 in, Tabloid 11 × 17 in.
 */
export const PAPER_SIZE_UNITS: readonly PaperSizeUnitEntry[] = [
  {
    id: 'a0',
    slugPart: 'a0-paper-size',
    symbol: 'A0',
    name: { en: 'A0', ur: 'A0 کاغذ' },
    pluralName: { en: 'A0 sheets', ur: 'A0 شیٹس' },
    factorToBase: 1,
    dimensionsMm: '841 × 1189 mm',
    dimensionsIn: '33.1 × 46.8 in',
    paperSeries: 'ISO A-series',
    areaNote: {
      en: 'Exact ISO definition area = 1 m² (printed 841 × 1189 mm dimensions are rounded).',
      ur: 'قطعی ISO تعریفی رقبہ = 1 مربع میٹر (841 × 1189 ملی میٹر گول شدہ پیمائش ہے)۔',
    },
    aliases: ['a0', 'a0 paper', 'a0 size', 'a0 paper size', 'paper size badlo', 'kaghaz'],
  },
  {
    id: 'a1',
    slugPart: 'a1-paper-size',
    symbol: 'A1',
    name: { en: 'A1', ur: 'A1 کاغذ' },
    pluralName: { en: 'A1 sheets', ur: 'A1 شیٹس' },
    factorToBase: 0.5,
    dimensionsMm: '594 × 841 mm',
    dimensionsIn: '23.4 × 33.1 in',
    paperSeries: 'ISO A-series',
    areaNote: {
      en: 'Exact ISO definition area = 0.5 m² (half of A0; printed 594 × 841 mm are rounded).',
      ur: 'قطعی ISO تعریفی رقبہ = 0.5 مربع میٹر (A0 کا نصف؛ 594 × 841 ملی میٹر گول شدہ پیمائش ہے)۔',
    },
    aliases: ['a1', 'a1 paper', 'a1 size', 'a1 paper size', 'paper size badlo'],
  },
  {
    id: 'a2',
    slugPart: 'a2-paper-size',
    symbol: 'A2',
    name: { en: 'A2', ur: 'A2 کاغذ' },
    pluralName: { en: 'A2 sheets', ur: 'A2 شیٹس' },
    factorToBase: 0.25,
    dimensionsMm: '420 × 594 mm',
    dimensionsIn: '16.5 × 23.4 in',
    paperSeries: 'ISO A-series',
    areaNote: {
      en: 'Exact ISO definition area = 0.25 m² (one quarter of A0; printed 420 × 594 mm are rounded).',
      ur: 'قطعی ISO تعریفی رقبہ = 0.25 مربع میٹر (A0 کا چوتھائی؛ 420 × 594 ملی میٹر گول شدہ پیمائش ہے)۔',
    },
    aliases: ['a2', 'a2 paper', 'a2 size', 'a2 paper size', 'paper size badlo'],
  },
  {
    id: 'a3',
    slugPart: 'a3-paper-size',
    symbol: 'A3',
    name: { en: 'A3', ur: 'A3 کاغذ' },
    pluralName: { en: 'A3 sheets', ur: 'A3 شیٹس' },
    factorToBase: 0.125,
    dimensionsMm: '297 × 420 mm',
    dimensionsIn: '11.7 × 16.5 in',
    paperSeries: 'ISO A-series',
    areaNote: {
      en: 'Exact ISO definition area = 0.125 m² (1/8 of A0; printed 297 × 420 mm are rounded).',
      ur: 'قطعی ISO تعریفی رقبہ = 0.125 مربع میٹر (A0 کا 1/8؛ 297 × 420 ملی میٹر گول شدہ پیمائش ہے)۔',
    },
    aliases: ['a3', 'a3 paper', 'a3 size', 'a3 paper size', 'paper size badlo'],
  },
  {
    id: 'a4',
    slugPart: 'a4-paper-size',
    symbol: 'A4',
    name: { en: 'A4', ur: 'A4 کاغذ' },
    pluralName: { en: 'A4 sheets', ur: 'A4 شیٹس' },
    factorToBase: 0.0625,
    dimensionsMm: '210 × 297 mm',
    dimensionsIn: '8.3 × 11.7 in',
    paperSeries: 'ISO A-series',
    areaNote: {
      en: 'Exact ISO definition area = 0.0625 m² (1/16 of A0; printed 210 × 297 mm are rounded).',
      ur: 'قطعی ISO تعریفی رقبہ = 0.0625 مربع میٹر (A0 کا 1/16؛ 210 × 297 ملی میٹر گول شدہ پیمائش ہے)۔',
    },
    aliases: ['a4', 'a4 paper', 'a4 size', 'a4 paper size', 'a4 kaghaz', 'paper size badlo'],
  },
  {
    id: 'a5',
    slugPart: 'a5-paper-size',
    symbol: 'A5',
    name: { en: 'A5', ur: 'A5 کاغذ' },
    pluralName: { en: 'A5 sheets', ur: 'A5 شیٹس' },
    factorToBase: 0.03125,
    dimensionsMm: '148 × 210 mm',
    dimensionsIn: '5.8 × 8.3 in',
    paperSeries: 'ISO A-series',
    areaNote: {
      en: 'Exact ISO definition area = 0.03125 m² (1/32 of A0; printed 148 × 210 mm are rounded).',
      ur: 'قطعی ISO تعریفی رقبہ = 0.03125 مربع میٹر (A0 کا 1/32؛ 148 × 210 ملی میٹر گول شدہ پیمائش ہے)۔',
    },
    aliases: ['a5', 'a5 paper', 'a5 size', 'a5 paper size', 'paper size badlo'],
  },
  {
    id: 'letter',
    slugPart: 'letter-paper-size',
    symbol: 'Letter',
    name: { en: 'Letter', ur: 'لیٹر (Letter)' },
    pluralName: { en: 'Letter sheets', ur: 'لیٹر شیٹس' },
    factorToBase: 0.06032246,
    dimensionsMm: '215.9 × 279.4 mm',
    dimensionsIn: '8.5 × 11 in',
    paperSeries: 'US North American',
    areaNote: {
      en: 'Exact US Letter = 8.5 × 11 in (215.9 × 279.4 mm, 1 in = 25.4 mm exact) = 0.06032246 m².',
      ur: 'امریکی لیٹر = 8.5 × 11 انچ (215.9 × 279.4 ملی میٹر، 1 انچ = 25.4 ملی میٹر) = 0.06032246 مربع میٹر۔',
    },
    aliases: ['letter', 'letter paper', 'letter size', 'letter paper size', 'us letter', 'paper size badlo'],
  },
  {
    id: 'legal',
    slugPart: 'legal-paper-size',
    symbol: 'Legal',
    name: { en: 'Legal', ur: 'لیگل (Legal)' },
    pluralName: { en: 'Legal sheets', ur: 'لیگل شیٹس' },
    factorToBase: 0.07677404,
    dimensionsMm: '215.9 × 355.6 mm',
    dimensionsIn: '8.5 × 14 in',
    paperSeries: 'US North American',
    areaNote: {
      en: 'Exact US Legal = 8.5 × 14 in (215.9 × 355.6 mm, 1 in = 25.4 mm exact) = 0.07677404 m².',
      ur: 'امریکی لیگل = 8.5 × 14 انچ (215.9 × 355.6 ملی میٹر، 1 انچ = 25.4 ملی میٹر) = 0.07677404 مربع میٹر۔',
    },
    aliases: ['legal', 'legal paper', 'legal size', 'legal paper size', 'us legal', 'paper size badlo'],
  },
  {
    id: 'tabloid',
    slugPart: 'tabloid-paper-size',
    symbol: 'Tabloid',
    name: { en: 'Tabloid', ur: 'ٹیبلائڈ (Tabloid)' },
    pluralName: { en: 'Tabloid sheets', ur: 'ٹیبلائڈ شیٹس' },
    factorToBase: 0.12064492,
    dimensionsMm: '279.4 × 431.8 mm',
    dimensionsIn: '11 × 17 in',
    paperSeries: 'US North American',
    areaNote: {
      en: 'Exact US Tabloid = 11 × 17 in (279.4 × 431.8 mm, 1 in = 25.4 mm exact) = 0.12064492 m².',
      ur: 'امریکی ٹیبلائڈ = 11 × 17 انچ (279.4 × 431.8 ملی میٹر، 1 انچ = 25.4 ملی میٹر) = 0.12064492 مربع میٹر۔',
    },
    aliases: ['tabloid', 'tabloid paper', 'tabloid size', 'tabloid paper size', 'ledger', '11x17', 'paper size badlo'],
  },
] as const;

export const PAPER_SIZE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-paper-size',
  categorySlug: 'unit-conversion-paper-size',
  baseUnitId: 'a0',
  title: {
    en: 'Unit Conversion — Paper Size',
    ur: 'یونٹ تبدیلی — کاغذ کا سائز',
  },
  units: PAPER_SIZE_UNITS,
};
