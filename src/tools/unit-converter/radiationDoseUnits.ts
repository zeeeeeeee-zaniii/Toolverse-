import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Radiation Dose table relative to 1 Gray (Gy):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact factors:
 *   - Gray (Gy) = 1
 *   - Milligray (mGy) = 0.001
 *   - Sievert (Sv) = 1
 *   - Millisievert (mSv) = 0.001
 *   - Rad (rad) = 0.01 (1 Gray = 100 Rad exactly)
 *   - Rem (rem) = 0.01 (1 Sievert = 100 Rem exactly)
 * - Gray/Rad measure absorbed dose; Sievert/Rem measure equivalent dose.
 *   Cross-conversions assume quality factor 1 (X-rays/gamma/electrons) —
 *   the template shows that note on every absorbed ↔ equivalent page.
 */
export const UNIT_CONVERSION_RADIATION_DOSE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'gray',
    slugPart: 'gray',
    symbol: 'Gy',
    name: { en: 'Gray', ur: 'گرے (Gy)' },
    pluralName: { en: 'Grays', ur: 'گرے' },
    factorToBase: 1,
    aliases: ['gray', 'grays', 'grey', 'gy', 'radiation dose badlo', 'gray badlo'],
  },
  {
    id: 'milligray',
    slugPart: 'milligray',
    symbol: 'mGy',
    name: { en: 'Milligray', ur: 'ملی گرے (mGy)' },
    pluralName: { en: 'Milligrays', ur: 'ملی گرے' },
    factorToBase: 0.001,
    aliases: ['milligray', 'milligrays', 'mgy', 'radiation dose badlo'],
  },
  {
    id: 'sievert',
    slugPart: 'sievert',
    symbol: 'Sv',
    name: { en: 'Sievert', ur: 'سیورٹ (Sv)' },
    pluralName: { en: 'Sieverts', ur: 'سیورٹ' },
    factorToBase: 1,
    aliases: ['sievert', 'sieverts', 'sv', 'radiation dose badlo'],
  },
  {
    id: 'millisievert',
    slugPart: 'millisievert',
    symbol: 'mSv',
    name: { en: 'Millisievert', ur: 'ملی سیورٹ (mSv)' },
    pluralName: { en: 'Millisieverts', ur: 'ملی سیورٹ' },
    factorToBase: 0.001,
    aliases: ['millisievert', 'millisieverts', 'msv', 'radiation dose badlo'],
  },
  {
    id: 'rad',
    slugPart: 'rad',
    symbol: 'rad',
    name: { en: 'Rad', ur: 'ریڈ (rad)' },
    pluralName: { en: 'Rads', ur: 'ریڈ' },
    factorToBase: 0.01,
    aliases: ['rad', 'rads', 'radiation dose badlo'],
  },
  {
    id: 'rem',
    slugPart: 'rem',
    symbol: 'rem',
    name: { en: 'Rem', ur: 'ریم (rem)' },
    pluralName: { en: 'Rems', ur: 'ریم' },
    factorToBase: 0.01,
    aliases: ['rem', 'rems', 'radiation dose badlo'],
  },
] as const;

export const UNIT_CONVERSION_RADIATION_DOSE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-radiation-dose',
  categorySlug: 'unit-conversion-radiation-dose',
  baseUnitId: 'gray',
  title: {
    en: 'Unit Conversion — Radiation Dose',
    ur: 'یونٹ تبدیلی — تابکاری خوراک (Radiation Dose)',
  },
  units: UNIT_CONVERSION_RADIATION_DOSE_UNITS,
};
