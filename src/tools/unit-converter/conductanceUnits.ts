import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 5-unit Unit Conversion — Conductance table relative to 1 Siemens (S):
 * - Full 5 × 4 = 20 ordered pair converters.
 * - Exact factors:
 *   - Siemens (S) = 1
 *   - Millisiemens (mS) = 0.001
 *   - Microsiemens (µS) = 0.000001
 *   - Mho (℧) = 1 (1 mho = 1 siemens exactly; kept as its own unit)
 *   - Kilomho (k℧) = 1000
 * - Bare `s` / `ms` / `us` are deliberately NOT aliases or search canonicals —
 *   they belong to Second / Millisecond / Microsecond (Time).
 */
export const UNIT_CONVERSION_CONDUCTANCE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'siemens',
    slugPart: 'siemens',
    symbol: 'S',
    name: { en: 'Siemens', ur: 'سیمنز (S)' },
    pluralName: { en: 'Siemens', ur: 'سیمنز' },
    factorToBase: 1,
    aliases: ['siemens', 'conductance badlo', 'siemens badlo'],
  },
  {
    id: 'millisiemens',
    slugPart: 'millisiemens',
    symbol: 'mS',
    name: { en: 'Millisiemens', ur: 'ملی سیمنز (mS)' },
    pluralName: { en: 'Millisiemens', ur: 'ملی سیمنز' },
    factorToBase: 0.001,
    aliases: ['millisiemens', 'conductance badlo'],
  },
  {
    id: 'microsiemens',
    slugPart: 'microsiemens',
    symbol: 'µS',
    name: { en: 'Microsiemens', ur: 'مائیکرو سیمنز (µS)' },
    pluralName: { en: 'Microsiemens', ur: 'مائیکرو سیمنز' },
    factorToBase: 0.000001,
    aliases: ['microsiemens', 'conductance badlo'],
  },
  {
    id: 'mho',
    slugPart: 'mho',
    symbol: '℧',
    name: { en: 'Mho', ur: 'مو (℧)' },
    pluralName: { en: 'Mhos', ur: 'مو' },
    factorToBase: 1,
    aliases: ['mho', 'mhos', 'conductance badlo'],
  },
  {
    id: 'kilomho',
    slugPart: 'kilomho',
    symbol: 'k℧',
    name: { en: 'Kilomho', ur: 'کلو مو (k℧)' },
    pluralName: { en: 'Kilomhos', ur: 'کلو مو' },
    factorToBase: 1000,
    aliases: ['kilomho', 'kilomhos', 'conductance badlo'],
  },
] as const;

export const UNIT_CONVERSION_CONDUCTANCE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-conductance',
  categorySlug: 'unit-conversion-conductance',
  baseUnitId: 'siemens',
  title: {
    en: 'Unit Conversion — Conductance',
    ur: 'یونٹ تبدیلی — کنڈکٹنس (Conductance)',
  },
  units: UNIT_CONVERSION_CONDUCTANCE_UNITS,
};
