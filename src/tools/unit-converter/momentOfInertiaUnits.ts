import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 4-unit Unit Conversion — Moment of Inertia table relative to 1 kg sq Meter:
 * - Full 4 × 3 = 12 ordered pair converters.
 * - lb = pound-mass (0.45359237 kg exactly); 1 ft = 0.3048 m exactly; slug = 14.593902937206364 kg (1 slug = 1 lbf·s²/ft, lbf = 4.4482216152605 N exactly).
 */
export const UNIT_CONVERSION_MOMENT_OF_INERTIA_UNITS: readonly UnitTableEntry[] = [
  { id: 'kg-sq-meter', slugPart: 'kg-sq-meter', symbol: 'kg·m²', name: { en: 'kg sq Meter', ur: 'کلوگرام مربع میٹر (kg·m²)' }, pluralName: { en: 'kg sq Meter', ur: 'کلوگرام مربع میٹر' }, factorToBase: 1, aliases: ['kg sq meter', 'moment of inertia badlo'] },
  { id: 'g-sq-centimeter', slugPart: 'g-sq-centimeter', symbol: 'g·cm²', name: { en: 'g sq Centimeter', ur: 'گرام مربع سینٹی میٹر (g·cm²)' }, pluralName: { en: 'g sq Centimeter', ur: 'گرام مربع سینٹی میٹر' }, factorToBase: 0.0000001, aliases: ['g sq centimeter', 'moment of inertia badlo'] },
  { id: 'lb-sq-foot', slugPart: 'lb-sq-foot', symbol: 'lb·ft²', name: { en: 'lb sq Foot', ur: 'پاؤنڈ مربع فٹ (lb·ft²)' }, pluralName: { en: 'lb sq Foot', ur: 'پاؤنڈ مربع فٹ' }, factorToBase: 0.0421401100938048, aliases: ['lb sq foot', 'moment of inertia badlo'] },
  { id: 'slug-sq-foot', slugPart: 'slug-sq-foot', symbol: 'slug·ft²', name: { en: 'slug sq Foot', ur: 'سلگ مربع فٹ (slug·ft²)' }, pluralName: { en: 'slug sq Foot', ur: 'سلگ مربع فٹ' }, factorToBase: 1.3558179483314004, aliases: ['slug sq foot', 'moment of inertia badlo'] },
] as const;

export const UNIT_CONVERSION_MOMENT_OF_INERTIA_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-moment-of-inertia',
  categorySlug: 'unit-conversion-moment-of-inertia',
  baseUnitId: 'kg-sq-meter',
  title: { en: 'Unit Conversion — Moment of Inertia', ur: 'یونٹ تبدیلی — مومنٹ آف انرشیا (Moment of Inertia)' },
  units: UNIT_CONVERSION_MOMENT_OF_INERTIA_UNITS,
};
