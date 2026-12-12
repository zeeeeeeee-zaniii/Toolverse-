import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Electric Voltage table relative to 1 Volt (V):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact SI & CGS-EMU voltage factors:
 *   - Volt (V) = 1
 *   - Millivolt (mV) = 0.001
 *   - Microvolt (µV) = 0.000001
 *   - Kilovolt (kV) = 1000
 *   - Megavolt (MV) = 1000000
 *   - Abvolt (abV) = 0.00000001 (1 abvolt = 10^-8 volt exactly, CGS electromagnetic unit)
 * - Plain voltage only — NOT electron-volts (Energy), NOT volt-seconds
 *   (Magnetic Flux), NOT volts per meter (Electric Field).
 */
export const UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'volt',
    slugPart: 'volt',
    symbol: 'V',
    name: { en: 'Volt', ur: 'وولٹ (V)' },
    pluralName: { en: 'Volts', ur: 'وولٹ' },
    factorToBase: 1,
    aliases: ['volt', 'volts', 'v', 'voltage badlo', 'bijli voltage'],
  },
  {
    id: 'millivolt',
    slugPart: 'millivolt',
    symbol: 'mV',
    name: { en: 'Millivolt', ur: 'ملی وولٹ (mV)' },
    pluralName: { en: 'Millivolts', ur: 'ملی وولٹ' },
    factorToBase: 0.001,
    aliases: ['millivolt', 'millivolts', 'mv', 'voltage badlo'],
  },
  {
    id: 'microvolt',
    slugPart: 'microvolt',
    symbol: 'µV',
    name: { en: 'Microvolt', ur: 'مائیکرو وولٹ (µV)' },
    pluralName: { en: 'Microvolts', ur: 'مائیکرو وولٹ' },
    factorToBase: 0.000001,
    aliases: ['microvolt', 'microvolts', 'uv', 'µv', 'voltage badlo'],
  },
  {
    id: 'kilovolt',
    slugPart: 'kilovolt',
    symbol: 'kV',
    name: { en: 'Kilovolt', ur: 'کلو وولٹ (kV)' },
    pluralName: { en: 'Kilovolts', ur: 'کلو وولٹ' },
    factorToBase: 1000,
    aliases: ['kilovolt', 'kilovolts', 'kv', 'voltage badlo'],
  },
  {
    id: 'megavolt',
    slugPart: 'megavolt',
    symbol: 'MV',
    name: { en: 'Megavolt', ur: 'میگا وولٹ (MV)' },
    pluralName: { en: 'Megavolts', ur: 'میگا وولٹ' },
    factorToBase: 1000000,
    aliases: ['megavolt', 'megavolts', 'voltage badlo'],
  },
  {
    id: 'abvolt',
    slugPart: 'abvolt',
    symbol: 'abV',
    name: { en: 'Abvolt', ur: 'ایب وولٹ (abV)' },
    pluralName: { en: 'Abvolts', ur: 'ایب وولٹ' },
    factorToBase: 0.00000001,
    aliases: ['abvolt', 'abvolts', 'abv', 'voltage badlo'],
  },
] as const;

export const UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-electric-voltage',
  categorySlug: 'unit-conversion-electric-voltage',
  baseUnitId: 'volt',
  title: {
    en: 'Unit Conversion — Electric Voltage',
    ur: 'یونٹ تبدیلی — برقی وولٹیج (Electric Voltage)',
  },
  units: UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNITS,
};
