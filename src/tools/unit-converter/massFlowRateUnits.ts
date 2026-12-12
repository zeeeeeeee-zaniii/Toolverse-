import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Mass Flow Rate table relative to 1 kg per Second (kg/s):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact SI & Imperial/US mass flow factors:
 *   - kg per Second (kg/s) = 1
 *   - g per Second (g/s) = 0.001
 *   - lb per Second (lb/s) = 0.45359237 (exact international avoirdupois pound)
 *   - Tonnes per Hour (t/h) = 1000 / 3600 (= 0.2777777777777778 kg/s)
 *   - kg per Hour (kg/h) = 1 / 3600 (= 0.0002777777777777778 kg/s)
 *   - lb per Hour (lb/h) = 0.45359237 / 3600 (= 0.00012599788055555556 kg/s)
 */
export const UNIT_CONVERSION_MASS_FLOW_RATE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'kg-per-second',
    slugPart: 'kg-per-second',
    symbol: 'kg/s',
    name: { en: 'kg per Second', ur: 'کلوگرام فی سیکنڈ (kg/s)' },
    pluralName: { en: 'kg per Second', ur: 'کلوگرام فی سیکنڈ' },
    factorToBase: 1,
    aliases: [
      'kg per second',
      'kilogram per second',
      'kilograms per second',
      'kg/s',
      'mass flow rate badlo',
      'kammiyat bahao',
    ],
  },
  {
    id: 'g-per-second',
    slugPart: 'g-per-second',
    symbol: 'g/s',
    name: { en: 'g per Second', ur: 'گرام فی سیکنڈ (g/s)' },
    pluralName: { en: 'g per Second', ur: 'گرام فی سیکنڈ' },
    factorToBase: 0.001,
    aliases: [
      'g per second',
      'gram per second',
      'grams per second',
      'g/s',
      'mass flow rate badlo',
    ],
  },
  {
    id: 'lb-per-second',
    slugPart: 'lb-per-second',
    symbol: 'lb/s',
    name: { en: 'lb per Second', ur: 'پاؤنڈ فی سیکنڈ (lb/s)' },
    pluralName: { en: 'lb per Second', ur: 'پاؤنڈ فی سیکنڈ' },
    factorToBase: 0.45359237,
    aliases: [
      'lb per second',
      'pound per second',
      'pounds per second',
      'lb/s',
      'mass flow rate badlo',
    ],
  },
  {
    id: 'tonnes-per-hour',
    slugPart: 'tonnes-per-hour',
    symbol: 't/h',
    name: { en: 'Tonnes per Hour', ur: 'ٹن فی گھنٹہ (t/h)' },
    pluralName: { en: 'Tonnes per Hour', ur: 'ٹن فی گھنٹہ' },
    factorToBase: 1000 / 3600,
    aliases: [
      'tonnes per hour',
      'tonne per hour',
      'metric tons per hour',
      't/h',
      'mass flow rate badlo',
    ],
  },
  {
    id: 'kg-per-hour',
    slugPart: 'kg-per-hour',
    symbol: 'kg/h',
    name: { en: 'kg per Hour', ur: 'کلوگرام فی گھنٹہ (kg/h)' },
    pluralName: { en: 'kg per Hour', ur: 'کلوگرام فی گھنٹہ' },
    factorToBase: 1 / 3600,
    aliases: [
      'kg per hour',
      'kilogram per hour',
      'kilograms per hour',
      'kg/h',
      'mass flow rate badlo',
    ],
  },
  {
    id: 'lb-per-hour',
    slugPart: 'lb-per-hour',
    symbol: 'lb/h',
    name: { en: 'lb per Hour', ur: 'پاؤنڈ فی گھنٹہ (lb/h)' },
    pluralName: { en: 'lb per Hour', ur: 'پاؤنڈ فی گھنٹہ' },
    factorToBase: 0.45359237 / 3600,
    aliases: [
      'lb per hour',
      'pound per hour',
      'pounds per hour',
      'lb/h',
      'mass flow rate badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_MASS_FLOW_RATE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-mass-flow-rate',
  categorySlug: 'unit-conversion-mass-flow-rate',
  baseUnitId: 'kg-per-second',
  title: {
    en: 'Unit Conversion — Mass Flow Rate',
    ur: 'یونٹ تبدیلی — کمیت بہاؤ کی شرح (Mass Flow Rate)',
  },
  units: UNIT_CONVERSION_MASS_FLOW_RATE_UNITS,
};
