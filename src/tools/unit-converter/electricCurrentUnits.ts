import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 10-unit Electric Current table relative to 1 Ampere (A):
 * - 1 A = 2,997,924,580 Statampere exact -> 1 Statampere = 3.3356409519815205e-10 A.
 * - Biot = Abampere (10 A, distinct named entries — never merged).
 * - Statampere = Franklin per Second (3.3356409519815205e-10 A, distinct named entries — never merged).
 * - Gilbert is strictly a magnetomotive-force unit listed at the conventional converter value 0.795774715 A.
 */
export const ELECTRIC_CURRENT_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'ampere',
    slugPart: 'ampere',
    symbol: 'A',
    name: { en: 'Ampere', ur: 'ایمپیئر (Ampere)' },
    pluralName: { en: 'Amperes', ur: 'ایمپیئر' },
    factorToBase: 1,
    aliases: ['ampere', 'amperes', 'amp', 'amps', 'current badlo', 'barqi ro'],
  },
  {
    id: 'milliampere',
    slugPart: 'milliampere',
    symbol: 'mA',
    name: { en: 'Milliampere', ur: 'ملی ایمپیئر (mA)' },
    pluralName: { en: 'Milliamperes', ur: 'ملی ایمپیئر' },
    factorToBase: 0.001,
    aliases: ['milliampere', 'milliamperes', 'milliamp', 'ma', 'current badlo'],
  },
  {
    id: 'microampere',
    slugPart: 'microampere',
    symbol: 'µA',
    name: { en: 'Microampere', ur: 'مائیکرو ایمپیئر (µA)' },
    pluralName: { en: 'Microamperes', ur: 'مائیکرو ایمپیئر' },
    factorToBase: 0.000001,
    aliases: ['microampere', 'microamperes', 'microamp', 'ua', 'current badlo'],
  },
  {
    id: 'nanoampere',
    slugPart: 'nanoampere',
    symbol: 'nA',
    name: { en: 'Nanoampere', ur: 'نینو ایمپیئر (nA)' },
    pluralName: { en: 'Nanoamperes', ur: 'نینو ایمپیئر' },
    factorToBase: 0.000000001,
    aliases: ['nanoampere', 'nanoamperes', 'nanoamp', 'na', 'current badlo'],
  },
  {
    id: 'kiloampere',
    slugPart: 'kiloampere',
    symbol: 'kA',
    name: { en: 'Kiloampere', ur: 'کلو ایمپیئر (kA)' },
    pluralName: { en: 'Kiloamperes', ur: 'کلو ایمپیئر' },
    factorToBase: 1000,
    aliases: ['kiloampere', 'kiloamperes', 'kiloamp', 'ka', 'current badlo'],
  },
  {
    id: 'abampere',
    slugPart: 'abampere',
    symbol: 'abA',
    name: { en: 'Abampere', ur: 'ایب ایمپیئر (Abampere)' },
    pluralName: { en: 'Abamperes', ur: 'ایب ایمپیئر' },
    factorToBase: 10,
    aliases: ['abampere', 'abamperes', 'abamp', 'aba', 'emu current', 'current badlo'],
  },
  {
    id: 'biot',
    slugPart: 'biot',
    symbol: 'Bi',
    name: { en: 'Biot', ur: 'بایوٹ (Biot)' },
    pluralName: { en: 'Biots', ur: 'بایوٹ' },
    factorToBase: 10,
    aliases: ['biot', 'biots', 'bi', 'current badlo'],
  },
  {
    id: 'statampere',
    slugPart: 'statampere',
    symbol: 'statA',
    name: { en: 'Statampere', ur: 'اسٹیٹ ایمپیئر (Statampere)' },
    pluralName: { en: 'Statamperes', ur: 'اسٹیٹ ایمپیئر' },
    factorToBase: 0.00000000033356409519815205,
    aliases: ['statampere', 'statamperes', 'statamp', 'stata', 'esu current', 'current badlo'],
  },
  {
    id: 'franklin-per-second',
    slugPart: 'franklin-per-second',
    symbol: 'Fr/s',
    name: { en: 'Franklin per Second', ur: 'فرینکلن فی سیکنڈ (Fr/s)' },
    pluralName: { en: 'Franklins per Second', ur: 'فرینکلن فی سیکنڈ' },
    factorToBase: 0.00000000033356409519815205,
    aliases: ['franklin per second', 'franklins per second', 'fr/s', 'franklin/s', 'current badlo'],
  },
  {
    id: 'gilbert',
    slugPart: 'gilbert',
    symbol: 'Gi',
    name: { en: 'Gilbert', ur: 'گلبرٹ (Gilbert)' },
    pluralName: { en: 'Gilberts', ur: 'گلبرٹ' },
    factorToBase: 0.795774715,
    aliases: ['gilbert', 'gilberts', 'gi', 'magnetomotive force', 'current badlo'],
  },
] as const;

export const ELECTRIC_CURRENT_UNIT_TABLE: UnitTableDefinition = {
  id: 'electric-current',
  categorySlug: 'electric-current',
  baseUnitId: 'ampere',
  title: {
    en: 'Electric Current Conversion',
    ur: 'برقی رو (Electric Current) کنورٹرز',
  },
  units: ELECTRIC_CURRENT_UNITS,
};
