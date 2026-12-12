import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 5-unit Unit Conversion — Electric Resistance table relative to 1 Ohm (Ω):
 * - Full 5 × 4 = 20 ordered pair converters.
 * - Exact factors:
 *   - Ohm (Ω) = 1
 *   - Kiloohm (kΩ) = 1000
 *   - Megaohm (MΩ) = 1000000
 *   - Milliohm (mΩ) = 0.001
 *   - Abohm (abΩ) = 0.000000001 (1 abohm = 10^-9 ohm exactly, CGS-EMU unit)
 * - Only full unit names are aliases / search canonicals — no bare
 *   single-letter symbol canonicals are claimed from existing categories.
 */
export const UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'ohm',
    slugPart: 'ohm',
    symbol: 'Ω',
    name: { en: 'Ohm', ur: 'اوہم (Ω)' },
    pluralName: { en: 'Ohms', ur: 'اوہم' },
    factorToBase: 1,
    aliases: ['ohm', 'ohms', 'resistance badlo', 'ohm badlo'],
  },
  {
    id: 'kiloohm',
    slugPart: 'kiloohm',
    symbol: 'kΩ',
    name: { en: 'Kiloohm', ur: 'کلو اوہم (kΩ)' },
    pluralName: { en: 'Kiloohms', ur: 'کلو اوہم' },
    factorToBase: 1000,
    aliases: ['kiloohm', 'kiloohms', 'kohm', 'resistance badlo', 'ohm badlo'],
  },
  {
    id: 'megaohm',
    slugPart: 'megaohm',
    symbol: 'MΩ',
    name: { en: 'Megaohm', ur: 'میگا اوہم (MΩ)' },
    pluralName: { en: 'Megaohms', ur: 'میگا اوہم' },
    factorToBase: 1000000,
    aliases: ['megaohm', 'megaohms', 'megohm', 'megohms', 'resistance badlo', 'ohm badlo'],
  },
  {
    id: 'milliohm',
    slugPart: 'milliohm',
    symbol: 'mΩ',
    name: { en: 'Milliohm', ur: 'ملی اوہم (mΩ)' },
    pluralName: { en: 'Milliohms', ur: 'ملی اوہم' },
    factorToBase: 0.001,
    aliases: ['milliohm', 'milliohms', 'resistance badlo', 'ohm badlo'],
  },
  {
    id: 'abohm',
    slugPart: 'abohm',
    symbol: 'abΩ',
    name: { en: 'Abohm', ur: 'ایب اوہم (abΩ)' },
    pluralName: { en: 'Abohms', ur: 'ایب اوہم' },
    factorToBase: 0.000000001,
    aliases: ['abohm', 'abohms', 'resistance badlo', 'ohm badlo'],
  },
] as const;

export const UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-electric-resistance',
  categorySlug: 'unit-conversion-electric-resistance',
  baseUnitId: 'ohm',
  title: {
    en: 'Unit Conversion — Electric Resistance',
    ur: 'یونٹ تبدیلی — برقی مزاحمت (Electric Resistance)',
  },
  units: UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNITS,
};
