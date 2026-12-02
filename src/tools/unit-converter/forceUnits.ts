import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 8-unit Unit Conversion — Force table relative to 1 Newton (N):
 * - Full 8 × 7 = 56 ordered pair converters.
 * - Ton Force is pinned strictly to metric tonne-force = 1,000 kgf = 9,806.65 N
 *   (NOT US short ton-force 8,896.443230521 N and NOT UK long ton-force 9,964.01641818352 N).
 * - Pound Force = 0.45359237 kg × 9.80665 m/s² = 4.4482216152605 N exact.
 * - Ounce Force = Pound Force ÷ 16 = 0.2780138509537812 N exact.
 * - Poundal = 0.45359237 kg × 0.3048 m/s² = 0.138254954376 N exact.
 * - 1 N = 100,000 Dyne exact (0.00001 N per dyne).
 */
export const UNIT_CONVERSION_FORCE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'newton',
    slugPart: 'newton',
    symbol: 'N',
    name: { en: 'Newton', ur: 'نیوٹن (N)' },
    pluralName: { en: 'Newtons', ur: 'نیوٹن' },
    factorToBase: 1,
    aliases: ['newton', 'newtons', 'force badlo', 'quwwat', 'taqat', 'n force'],
  },
  {
    id: 'kilonewton',
    slugPart: 'kilonewton',
    symbol: 'kN',
    name: { en: 'Kilonewton', ur: 'کلو نیوٹن (kN)' },
    pluralName: { en: 'Kilonewtons', ur: 'کلو نیوٹن' },
    factorToBase: 1000,
    aliases: ['kilonewton', 'kilonewtons', 'kilo newton', 'kn', 'force badlo', 'quwwat'],
  },
  {
    id: 'dyne',
    slugPart: 'dyne',
    symbol: 'dyn',
    name: { en: 'Dyne', ur: 'ڈائن (dyn)' },
    pluralName: { en: 'Dynes', ur: 'ڈائن' },
    factorToBase: 0.00001,
    aliases: ['dyne', 'dynes', 'dyn', 'cgs force', 'force badlo', 'quwwat'],
  },
  {
    id: 'pound-force',
    slugPart: 'pound-force',
    symbol: 'lbf',
    name: { en: 'Pound Force', ur: 'پاؤنڈ فورس (lbf)' },
    pluralName: { en: 'Pound Forces', ur: 'پاؤنڈ فورس' },
    factorToBase: 4.4482216152605,
    aliases: ['pound force', 'pounds force', 'pound-force', 'lbf', 'force badlo', 'quwwat'],
  },
  {
    id: 'ounce-force',
    slugPart: 'ounce-force',
    symbol: 'ozf',
    name: { en: 'Ounce Force', ur: 'اونس فورس (ozf)' },
    pluralName: { en: 'Ounce Forces', ur: 'اونس فورس' },
    factorToBase: 0.2780138509537812,
    aliases: ['ounce force', 'ounces force', 'ounce-force', 'ozf', 'force badlo', 'quwwat'],
  },
  {
    id: 'poundal',
    slugPart: 'poundal',
    symbol: 'pdl',
    name: { en: 'Poundal', ur: 'پاؤنڈل (pdl)' },
    pluralName: { en: 'Poundals', ur: 'پاؤنڈل' },
    factorToBase: 0.138254954376,
    aliases: ['poundal', 'poundals', 'pdl', 'fps force', 'force badlo', 'quwwat'],
  },
  {
    id: 'kilogram-force',
    slugPart: 'kilogram-force',
    symbol: 'kgf',
    name: { en: 'Kilogram Force', ur: 'کلوگرام فورس (kgf)' },
    pluralName: { en: 'Kilogram Forces', ur: 'کلوگرام فورس' },
    factorToBase: 9.80665,
    aliases: [
      'kilogram force',
      'kilograms force',
      'kilogram-force',
      'kilopond',
      'kgf',
      'kp',
      'force badlo',
      'quwwat',
    ],
  },
  {
    id: 'ton-force',
    slugPart: 'ton-force',
    symbol: 'tf',
    name: { en: 'Ton Force', ur: 'ٹن فورس (میٹرک ٹن فورس)' },
    pluralName: { en: 'Ton Forces', ur: 'ٹن فورس' },
    factorToBase: 9806.65,
    aliases: [
      'ton force',
      'ton-force',
      'tonne force',
      'metric tonne-force',
      'metric ton force',
      'tf',
      'tnf',
      'force badlo',
      'quwwat',
    ],
  },
] as const;

export const UNIT_CONVERSION_FORCE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-force',
  categorySlug: 'unit-conversion-force',
  baseUnitId: 'newton',
  title: {
    en: 'Unit Conversion — Force',
    ur: 'یونٹ تبدیلی — قوت (Force)',
  },
  units: UNIT_CONVERSION_FORCE_UNITS,
};
