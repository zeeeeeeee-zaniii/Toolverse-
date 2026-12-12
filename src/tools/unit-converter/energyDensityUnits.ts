import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Energy Density table relative to 1 Joules per Liter:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - BTU = BTU(IT) (1055.05585262 J exactly) and Gallon = US gallon (3.785411784 L exactly), both pinned; hence 1 BTU per Gallon = 1055.05585262/3.785411784 = 278.71626993910156 Joules per Liter. 1 kWh = 3600000 J exactly, so 1 kWh per Liter = 3600000 Joules per Liter.
 */
export const UNIT_CONVERSION_ENERGY_DENSITY_UNITS: readonly UnitTableEntry[] = [
  { id: 'joules-per-liter', slugPart: 'joules-per-liter', symbol: 'J/L', name: { en: 'Joules per Liter', ur: 'جول فی لیٹر (J/L)' }, pluralName: { en: 'Joules per Liter', ur: 'جول فی لیٹر' }, factorToBase: 1, aliases: ['joules per liter', 'energy density badlo'] },
  { id: 'btu-per-gallon', slugPart: 'btu-per-gallon', symbol: 'BTU/gal', name: { en: 'BTU per Gallon', ur: 'بی ٹی یو فی گیلن (BTU/gal)' }, pluralName: { en: 'BTU per Gallon', ur: 'بی ٹی یو فی گیلن' }, factorToBase: 278.71626993910156, aliases: ['btu per gallon', 'energy density badlo'] },
  { id: 'kwh-per-liter', slugPart: 'kwh-per-liter', symbol: 'kWh/L', name: { en: 'kWh per Liter', ur: 'کلو واٹ گھنٹہ فی لیٹر (kWh/L)' }, pluralName: { en: 'kWh per Liter', ur: 'کلو واٹ گھنٹہ فی لیٹر' }, factorToBase: 3600000, aliases: ['kwh per liter', 'energy density badlo'] },
] as const;

export const UNIT_CONVERSION_ENERGY_DENSITY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-energy-density',
  categorySlug: 'unit-conversion-energy-density',
  baseUnitId: 'joules-per-liter',
  title: { en: 'Unit Conversion — Energy Density', ur: 'یونٹ تبدیلی — توانائی کثافت (Energy Density)' },
  units: UNIT_CONVERSION_ENERGY_DENSITY_UNITS,
};
