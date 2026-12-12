import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Engine Displacement table relative to 1 Liters Displacement:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - Base = Liters Displacement: 1 Cubic Centimeter Displacement = 0.001 Liters Displacement exactly; 1 Cubic Inch Displacement = 0.016387064 Liters Displacement exactly (1 in = 2.54 cm exactly).
 */
export const UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNITS: readonly UnitTableEntry[] = [
  { id: 'cubic-centimeters-displacement', slugPart: 'cubic-centimeters-displacement', symbol: 'cc', name: { en: 'Cubic Centimeters Displacement', ur: 'مکعب سینٹی میٹر ڈسپلیسمنٹ (cc)' }, pluralName: { en: 'Cubic Centimeters Displacement', ur: 'مکعب سینٹی میٹر ڈسپلیسمنٹ' }, factorToBase: 0.001, aliases: ['cubic centimeters displacement', 'engine displacement badlo'] },
  { id: 'cubic-inches-displacement', slugPart: 'cubic-inches-displacement', symbol: 'in³', name: { en: 'Cubic Inches Displacement', ur: 'مکعب انچ ڈسپلیسمنٹ (in³)' }, pluralName: { en: 'Cubic Inches Displacement', ur: 'مکعب انچ ڈسپلیسمنٹ' }, factorToBase: 0.016387064, aliases: ['cubic inches displacement', 'engine displacement badlo'] },
  { id: 'liters-displacement', slugPart: 'liters-displacement', symbol: 'L', name: { en: 'Liters Displacement', ur: 'لیٹر ڈسپلیسمنٹ (L)' }, pluralName: { en: 'Liters Displacement', ur: 'لیٹر ڈسپلیسمنٹ' }, factorToBase: 1, aliases: ['liters displacement', 'engine displacement badlo'] },
] as const;

export const UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-engine-displacement',
  categorySlug: 'unit-conversion-engine-displacement',
  baseUnitId: 'liters-displacement',
  title: { en: 'Unit Conversion — Engine Displacement', ur: 'یونٹ تبدیلی — انجن ڈسپلیسمنٹ (Engine Displacement)' },
  units: UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNITS,
};
