import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Magnetic Field Strength table relative to 1 Ampere per Meter:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - 1 Oersted = 1000/(4π) Ampere per Meter = 79.57747154594767 A/m; 1 Gilbert per cm = 1000/(4π) Ampere per Meter as well (same factor, identity with Oersted — kept as its own unit).
 */
export const UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNITS: readonly UnitTableEntry[] = [
  { id: 'ampere-per-meter', slugPart: 'ampere-per-meter', symbol: 'A/m', name: { en: 'Ampere per Meter', ur: 'ایمپیئر فی میٹر (A/m)' }, pluralName: { en: 'Ampere per Meter', ur: 'ایمپیئر فی میٹر' }, factorToBase: 1, aliases: ['ampere per meter', 'magnetic field strength badlo'] },
  { id: 'oersted', slugPart: 'oersted', symbol: 'Oe', name: { en: 'Oersted', ur: 'اورسٹڈ (Oe)' }, pluralName: { en: 'Oersted', ur: 'اورسٹڈ' }, factorToBase: 79.57747154594767, aliases: ['oersted', 'magnetic field strength badlo'] },
  { id: 'gilbert-per-cm', slugPart: 'gilbert-per-cm', symbol: 'Gi/cm', name: { en: 'Gilbert per cm', ur: 'گلبرٹ فی سینٹی میٹر (Gi/cm)' }, pluralName: { en: 'Gilbert per cm', ur: 'گلبرٹ فی سینٹی میٹر' }, factorToBase: 79.57747154594767, aliases: ['gilbert per cm', 'magnetic field strength badlo'] },
] as const;

export const UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-magnetic-field-strength',
  categorySlug: 'unit-conversion-magnetic-field-strength',
  baseUnitId: 'ampere-per-meter',
  title: { en: 'Unit Conversion — Magnetic Field Strength', ur: 'یونٹ تبدیلی — مقناطیسی میدان کی طاقت (Magnetic Field Strength)' },
  units: UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNITS,
};
