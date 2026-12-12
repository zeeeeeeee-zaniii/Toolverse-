import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Acceleration table relative to 1 Meter per Second Squared (m/s²):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact definitions:
 *   - 1 ft/s² = 0.3048 m/s² (exact international foot)
 *   - 1 g = 9.80665 m/s² (exact standard gravity)
 *   - 1 Gal = 0.01 m/s² (1 cm/s²; 100 Gal = 1 m/s²)
 *   - 1 km/h/s = 1000 / 3600 m/s² (0.2777777777777778 m/s²; 3.6 km/h/s = 1 m/s²)
 *   - 1 mph/s = 0.44704 m/s² (exact)
 */
export const UNIT_CONVERSION_ACCELERATION_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'meters-per-second-squared',
    slugPart: 'meters-per-second-squared',
    symbol: 'm/s²',
    name: { en: 'Meters per Second Squared', ur: 'میٹر فی سیکنڈ مربع (m/s²)' },
    pluralName: { en: 'Meters per Second Squared', ur: 'میٹر فی سیکنڈ مربع' },
    factorToBase: 1,
    aliases: [
      'meters per second squared',
      'meter per second squared',
      'm/s2',
      'm/s^2',
      'acceleration badlo',
      'raftaar ki tabdeeli',
    ],
  },
  {
    id: 'feet-per-second-squared',
    slugPart: 'feet-per-second-squared',
    symbol: 'ft/s²',
    name: { en: 'Feet per Second Squared', ur: 'فٹ فی سیکنڈ مربع (ft/s²)' },
    pluralName: { en: 'Feet per Second Squared', ur: 'فٹ فی سیکنڈ مربع' },
    factorToBase: 0.3048,
    aliases: [
      'feet per second squared',
      'foot per second squared',
      'ft/s2',
      'ft/s^2',
      'fps2',
      'acceleration badlo',
    ],
  },
  {
    id: 'g-force',
    slugPart: 'g-force',
    symbol: 'g',
    name: { en: 'g-force', ur: 'جی فورس (g-force)' },
    pluralName: { en: 'g-force', ur: 'جی فورس' },
    factorToBase: 9.80665,
    aliases: [
      'g-force',
      'g force',
      'gforce',
      'standard gravity',
      'gravity',
      '9.80665',
      'acceleration badlo',
    ],
  },
  {
    id: 'gal',
    slugPart: 'gal',
    symbol: 'Gal',
    name: { en: 'Gal', ur: 'گیل (Gal)' },
    pluralName: { en: 'Gals', ur: 'گیل' },
    factorToBase: 0.01,
    aliases: [
      'gal',
      'galileo',
      'cm/s2',
      'centimeter per second squared',
      'acceleration badlo',
    ],
  },
  {
    id: 'kilometers-per-hour-per-second',
    slugPart: 'kilometers-per-hour-per-second',
    symbol: 'km/h/s',
    name: { en: 'Kilometers per Hour per Second', ur: 'کلومیٹر فی گھنٹہ فی سیکنڈ (km/h/s)' },
    pluralName: { en: 'Kilometers per Hour per Second', ur: 'کلومیٹر فی گھنٹہ فی سیکنڈ' },
    factorToBase: 1000 / 3600,
    aliases: [
      'kilometers per hour per second',
      'kilometer per hour per second',
      'km/h/s',
      'kmh/s',
      'kph/s',
      'acceleration badlo',
    ],
  },
  {
    id: 'miles-per-hour-per-second',
    slugPart: 'miles-per-hour-per-second',
    symbol: 'mph/s',
    name: { en: 'Miles per Hour per Second', ur: 'میل فی گھنٹہ فی سیکنڈ (mph/s)' },
    pluralName: { en: 'Miles per Hour per Second', ur: 'میل فی گھنٹہ فی سیکنڈ' },
    factorToBase: 0.44704,
    aliases: [
      'miles per hour per second',
      'mile per hour per second',
      'mph/s',
      'mi/h/s',
      'acceleration badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_ACCELERATION_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-acceleration',
  categorySlug: 'unit-conversion-acceleration',
  baseUnitId: 'meters-per-second-squared',
  title: {
    en: 'Unit Conversion — Acceleration',
    ur: 'یونٹ تبدیلی — اسراع (Acceleration)',
  },
  units: UNIT_CONVERSION_ACCELERATION_UNITS,
};
