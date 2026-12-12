import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 5-unit Unit Conversion — Electric Field table relative to 1 Volt per Meter (V/m):
 * - Full 5 × 4 = 20 ordered pair converters.
 * - Exact factors:
 *   - Volts per Meter (V/m) = 1
 *   - Kilovolts per Meter (kV/m) = 1000
 *   - Millivolts per Meter (mV/m) = 0.001
 *   - Newtons per Coulomb (N/C) = 1 (1 N/C = 1 V/m exactly; kept separate)
 *   - Statvolt per cm (statV/cm) = 29979.2458 (1 statvolt = 299.792458 V exactly, per cm)
 */
export const UNIT_CONVERSION_ELECTRIC_FIELD_UNITS: readonly UnitTableEntry[] = [
  { id: 'volts-per-meter', slugPart: 'volts-per-meter', symbol: 'V/m', name: { en: 'Volts per Meter', ur: 'وولٹ فی میٹر (V/m)' }, pluralName: { en: 'Volts per Meter', ur: 'وولٹ فی میٹر' }, factorToBase: 1, aliases: ['volts per meter', 'volt per meter', 'electric field badlo'] },
  { id: 'kilovolts-per-meter', slugPart: 'kilovolts-per-meter', symbol: 'kV/m', name: { en: 'Kilovolts per Meter', ur: 'کلو وولٹ فی میٹر (kV/m)' }, pluralName: { en: 'Kilovolts per Meter', ur: 'کلو وولٹ فی میٹر' }, factorToBase: 1000, aliases: ['kilovolts per meter', 'kilovolt per meter', 'electric field badlo'] },
  { id: 'millivolts-per-meter', slugPart: 'millivolts-per-meter', symbol: 'mV/m', name: { en: 'Millivolts per Meter', ur: 'ملی وولٹ فی میٹر (mV/m)' }, pluralName: { en: 'Millivolts per Meter', ur: 'ملی وولٹ فی میٹر' }, factorToBase: 0.001, aliases: ['millivolts per meter', 'millivolt per meter', 'electric field badlo'] },
  { id: 'newtons-per-coulomb', slugPart: 'newtons-per-coulomb', symbol: 'N/C', name: { en: 'Newtons per Coulomb', ur: 'نیوٹن فی کولمب (N/C)' }, pluralName: { en: 'Newtons per Coulomb', ur: 'نیوٹن فی کولمب' }, factorToBase: 1, aliases: ['newtons per coulomb', 'newton per coulomb', 'electric field badlo'] },
  { id: 'statvolt-per-cm', slugPart: 'statvolt-per-cm', symbol: 'statV/cm', name: { en: 'Statvolt per cm', ur: 'اسٹیٹ وولٹ فی سینٹی میٹر (statV/cm)' }, pluralName: { en: 'Statvolts per cm', ur: 'اسٹیٹ وولٹ فی سینٹی میٹر' }, factorToBase: 29979.2458, aliases: ['statvolt per cm', 'statvolts per cm', 'electric field badlo'] },
] as const;

export const UNIT_CONVERSION_ELECTRIC_FIELD_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-electric-field',
  categorySlug: 'unit-conversion-electric-field',
  baseUnitId: 'volts-per-meter',
  title: { en: 'Unit Conversion — Electric Field', ur: 'یونٹ تبدیلی — برقی میدان (Electric Field)' },
  units: UNIT_CONVERSION_ELECTRIC_FIELD_UNITS,
};
