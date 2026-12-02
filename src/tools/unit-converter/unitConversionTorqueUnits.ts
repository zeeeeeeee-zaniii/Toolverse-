import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact Unit Conversion — Torque table relative to 1 Newton Meter (N·m) (8 units):
 * Full 8 × 7 = 56 ordered pair converters.
 * Naming variants preserve exact shared factors:
 * - Foot Pound = Pound Foot (1.3558179483314004)
 * - Pound Inch = Inch Pound (0.1129848290276167)
 * - Kilogram Force Meter = 9.80665 (same as Step 14's Kilogram Meter)
 * - Ounce Inch = 1/192 ft·lbf (0.007061551814226044)
 */
export const UNIT_CONVERSION_TORQUE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'newton-meter',
    slugPart: 'newton-meter',
    symbol: 'N·m',
    name: { en: 'Newton Meter', ur: 'نیوٹن میٹر' },
    pluralName: { en: 'Newton Meters', ur: 'نیوٹن میٹر' },
    factorToBase: 1,
    aliases: ['newton meter', 'newton meters', 'n m', 'nm', 'n·m', 'torque badlo'],
  },
  {
    id: 'kilonewton-meter',
    slugPart: 'kilonewton-meter',
    symbol: 'kN·m',
    name: { en: 'Kilonewton Meter', ur: 'کلو نیوٹن میٹر' },
    pluralName: { en: 'Kilonewton Meters', ur: 'کلو نیوٹن میٹر' },
    factorToBase: 1000,
    aliases: ['kilonewton meter', 'kilonewton meters', 'kn m', 'knm', 'kn·m', 'torque badlo'],
  },
  {
    id: 'kilogram-force-meter',
    slugPart: 'kilogram-force-meter',
    symbol: 'kgf·m',
    name: { en: 'Kilogram Force Meter', ur: 'کلوگرام فورس میٹر (kgf·m)' },
    pluralName: { en: 'Kilogram Force Meters', ur: 'کلوگرام فورس میٹر' },
    factorToBase: 9.80665,
    aliases: [
      'kilogram force meter',
      'kilogram force meters',
      'kilogram-force-meter',
      'kilogram meter',
      'kgf m',
      'kgfm',
      'kgf·m',
      'torque badlo',
    ],
  },
  {
    id: 'foot-pound',
    slugPart: 'foot-pound',
    symbol: 'ft·lbf',
    name: { en: 'Foot Pound', ur: 'فٹ پاؤنڈ (ft·lbf)' },
    pluralName: { en: 'Foot Pounds', ur: 'فٹ پاؤنڈ' },
    factorToBase: 1.3558179483314004,
    aliases: ['foot pound', 'foot pounds', 'ft lbf', 'ftlb', 'ft-lb', 'ft·lbf', 'torque badlo'],
  },
  {
    id: 'pound-foot',
    slugPart: 'pound-foot',
    symbol: 'lbf·ft',
    name: { en: 'Pound Foot', ur: 'پاؤنڈ فٹ (lbf·ft)' },
    pluralName: { en: 'Pound Feet', ur: 'پاؤنڈ فٹ' },
    factorToBase: 1.3558179483314004,
    aliases: ['pound foot', 'pound feet', 'lbf ft', 'lbfft', 'lbf-ft', 'lbf·ft', 'torque badlo'],
  },
  {
    id: 'pound-inch',
    slugPart: 'pound-inch',
    symbol: 'lbf·in',
    name: { en: 'Pound Inch', ur: 'پاؤنڈ انچ (lbf·in)' },
    pluralName: { en: 'Pound Inches', ur: 'پاؤنڈ انچ' },
    factorToBase: 0.1129848290276167,
    aliases: ['pound inch', 'pound inches', 'inch pound', 'lbf in', 'lbf-in', 'lbf·in', 'torque badlo'],
  },
  {
    id: 'ounce-inch',
    slugPart: 'ounce-inch',
    symbol: 'oz·in',
    name: { en: 'Ounce Inch', ur: 'اونس انچ (oz·in)' },
    pluralName: { en: 'Ounce Inches', ur: 'اونس انچ' },
    factorToBase: 0.007061551814226044,
    aliases: ['ounce inch', 'ounce inches', 'oz in', 'ozin', 'oz·in', 'torque badlo'],
  },
  {
    id: 'dyne-centimeter',
    slugPart: 'dyne-centimeter',
    symbol: 'dyn·cm',
    name: { en: 'Dyne Centimeter', ur: 'ڈائن سینٹی میٹر' },
    pluralName: { en: 'Dyne Centimeters', ur: 'ڈائن سینٹی میٹر' },
    factorToBase: 0.0000001,
    aliases: ['dyne centimeter', 'dyne centimetres', 'dyn cm', 'dyn·cm', 'torque badlo'],
  },
] as const;

export const UNIT_CONVERSION_TORQUE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-torque',
  categorySlug: 'unit-conversion-torque',
  baseUnitId: 'newton-meter',
  title: {
    en: 'Unit Conversion — Torque',
    ur: 'یونٹ تبدیلی — ٹرک',
  },
  units: UNIT_CONVERSION_TORQUE_UNITS,
};
