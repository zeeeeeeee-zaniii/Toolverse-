import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 5-unit Unit Conversion — Wave Number table relative to 1 per Meter:
 * - Full 5 × 4 = 20 ordered pair converters.
 * - Kayser = 1 per Centimeter exactly (100 per Meter), kept separate. 1 inch = 0.0254 m exactly.
 */
export const UNIT_CONVERSION_WAVE_NUMBER_UNITS: readonly UnitTableEntry[] = [
  { id: 'per-meter', slugPart: 'per-meter', symbol: 'm⁻¹', name: { en: 'per Meter', ur: 'فی میٹر (m⁻¹)' }, pluralName: { en: 'per Meter', ur: 'فی میٹر' }, factorToBase: 1, aliases: ['per meter', 'wave number badlo'] },
  { id: 'per-centimeter', slugPart: 'per-centimeter', symbol: 'cm⁻¹', name: { en: 'per Centimeter', ur: 'فی سینٹی میٹر (cm⁻¹)' }, pluralName: { en: 'per Centimeter', ur: 'فی سینٹی میٹر' }, factorToBase: 100, aliases: ['per centimeter', 'wave number badlo'] },
  { id: 'per-millimeter', slugPart: 'per-millimeter', symbol: 'mm⁻¹', name: { en: 'per Millimeter', ur: 'فی ملی میٹر (mm⁻¹)' }, pluralName: { en: 'per Millimeter', ur: 'فی ملی میٹر' }, factorToBase: 1000, aliases: ['per millimeter', 'wave number badlo'] },
  { id: 'per-inch', slugPart: 'per-inch', symbol: 'in⁻¹', name: { en: 'per Inch', ur: 'فی انچ (in⁻¹)' }, pluralName: { en: 'per Inch', ur: 'فی انچ' }, factorToBase: 39.37007874015748, aliases: ['per inch', 'wave number badlo'] },
  { id: 'kayser', slugPart: 'kayser', symbol: 'K', name: { en: 'Kayser', ur: 'کیسر (K)' }, pluralName: { en: 'Kayser', ur: 'کیسر' }, factorToBase: 100, aliases: ['kayser', 'wave number badlo'] },
] as const;

export const UNIT_CONVERSION_WAVE_NUMBER_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-wave-number',
  categorySlug: 'unit-conversion-wave-number',
  baseUnitId: 'per-meter',
  title: { en: 'Unit Conversion — Wave Number', ur: 'یونٹ تبدیلی — ویو نمبر (Wave Number)' },
  units: UNIT_CONVERSION_WAVE_NUMBER_UNITS,
};
