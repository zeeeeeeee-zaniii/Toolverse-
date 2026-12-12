import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Capacitance table relative to 1 Farad (F):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact SI & CGS-EMU factors:
 *   - Farad (F) = 1
 *   - Millifarad (mF) = 1e-3
 *   - Microfarad (µF) = 1e-6
 *   - Nanofarad (nF) = 1e-9
 *   - Picofarad (pF) = 1e-12
 *   - Abfarad (abF) = 1e9 (10⁹ F)
 */
export const UNIT_CONVERSION_CAPACITANCE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'farad',
    slugPart: 'farad',
    symbol: 'F',
    name: { en: 'Farad', ur: 'فیرڈ (F)' },
    pluralName: { en: 'Farads', ur: 'فیرڈ' },
    factorToBase: 1,
    aliases: [
      'farad',
      'farads',
      'capacitance badlo',
      'barqi gunjaish',
    ],
  },
  {
    id: 'millifarad',
    slugPart: 'millifarad',
    symbol: 'mF',
    name: { en: 'Millifarad', ur: 'ملی فیرڈ (mF)' },
    pluralName: { en: 'Millifarads', ur: 'ملی فیرڈ' },
    factorToBase: 1e-3,
    aliases: [
      'millifarad',
      'millifarads',
      'mf',
      'milli farad',
      'capacitance badlo',
    ],
  },
  {
    id: 'microfarad',
    slugPart: 'microfarad',
    symbol: 'µF',
    name: { en: 'Microfarad', ur: 'مائیکرو فیرڈ (µF)' },
    pluralName: { en: 'Microfarads', ur: 'مائیکرو فیرڈ' },
    factorToBase: 1e-6,
    aliases: [
      'microfarad',
      'microfarads',
      'uf',
      'µf',
      'micro farad',
      'capacitance badlo',
    ],
  },
  {
    id: 'nanofarad',
    slugPart: 'nanofarad',
    symbol: 'nF',
    name: { en: 'Nanofarad', ur: 'نینو فیرڈ (nF)' },
    pluralName: { en: 'Nanofarads', ur: 'نینو فیرڈ' },
    factorToBase: 1e-9,
    aliases: [
      'nanofarad',
      'nanofarads',
      'nf',
      'nano farad',
      'capacitance badlo',
    ],
  },
  {
    id: 'picofarad',
    slugPart: 'picofarad',
    symbol: 'pF',
    name: { en: 'Picofarad', ur: 'پیکو فیرڈ (pF)' },
    pluralName: { en: 'Picofarads', ur: 'پیکو فیرڈ' },
    factorToBase: 1e-12,
    aliases: [
      'picofarad',
      'picofarads',
      'pf',
      'pico farad',
      'capacitance badlo',
    ],
  },
  {
    id: 'abfarad',
    slugPart: 'abfarad',
    symbol: 'abF',
    name: { en: 'Abfarad', ur: 'ایب فیرڈ (abF)' },
    pluralName: { en: 'Abfarads', ur: 'ایب فیرڈ' },
    factorToBase: 1e9,
    aliases: [
      'abfarad',
      'abfarads',
      'abf',
      'ab farad',
      'emu capacitance',
      'capacitance badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_CAPACITANCE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-capacitance',
  categorySlug: 'unit-conversion-capacitance',
  baseUnitId: 'farad',
  title: {
    en: 'Unit Conversion — Capacitance',
    ur: 'یونٹ تبدیلی — برقی گنجائش (Capacitance)',
  },
  units: UNIT_CONVERSION_CAPACITANCE_UNITS,
};
