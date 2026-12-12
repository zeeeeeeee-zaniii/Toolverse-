import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Molar Volume table relative to 1 Cubic Meters per Mole:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - 1 L = 0.001 cubic meters exactly; 1 ft = 0.3048 m exactly, so 1 cubic foot = 0.028316846592 cubic meters exactly.
 */
export const UNIT_CONVERSION_MOLAR_VOLUME_UNITS: readonly UnitTableEntry[] = [
  { id: 'cubic-meters-per-mole', slugPart: 'cubic-meters-per-mole', symbol: 'm³/mol', name: { en: 'Cubic Meters per Mole', ur: 'مکعب میٹر فی مول (m³/mol)' }, pluralName: { en: 'Cubic Meters per Mole', ur: 'مکعب میٹر فی مول' }, factorToBase: 1, aliases: ['cubic meters per mole', 'molar volume badlo'] },
  { id: 'liters-per-mole', slugPart: 'liters-per-mole', symbol: 'L/mol', name: { en: 'Liters per Mole', ur: 'لیٹر فی مول (L/mol)' }, pluralName: { en: 'Liters per Mole', ur: 'لیٹر فی مول' }, factorToBase: 0.001, aliases: ['liters per mole', 'molar volume badlo'] },
  { id: 'cubic-feet-per-mole', slugPart: 'cubic-feet-per-mole', symbol: 'ft³/mol', name: { en: 'Cubic Feet per Mole', ur: 'مکعب فٹ فی مول (ft³/mol)' }, pluralName: { en: 'Cubic Feet per Mole', ur: 'مکعب فٹ فی مول' }, factorToBase: 0.028316846592, aliases: ['cubic feet per mole', 'molar volume badlo'] },
] as const;

export const UNIT_CONVERSION_MOLAR_VOLUME_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-molar-volume',
  categorySlug: 'unit-conversion-molar-volume',
  baseUnitId: 'cubic-meters-per-mole',
  title: { en: 'Unit Conversion — Molar Volume', ur: 'یونٹ تبدیلی — مولر حجم (Molar Volume)' },
  units: UNIT_CONVERSION_MOLAR_VOLUME_UNITS,
};
