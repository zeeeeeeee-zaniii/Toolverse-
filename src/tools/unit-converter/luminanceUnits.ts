import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact Luminance units relative to 1 Candela per sq m (cd/m²) (10 units):
 * - Nit = Candela per sq m (1)
 * - Stilb = Candela per sq cm (10000)
 * - Lambert = 10000/π = 3183.098861837907
 * - Foot-lambert = (1/0.09290304)/π = 3.4262590996353905
 * - Apostilb = 1/π = 0.3183098861837907
 * - Millilambert = 10/π = 3.183098861837907
 * - Microlambert = 0.01/π = 0.003183098861837907
 */
export const LUMINANCE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'candela-per-sq-m',
    slugPart: 'candela-per-sq-m',
    symbol: 'cd/m²',
    name: { en: 'Candela per sq m', ur: 'کینڈیلا فی مربع میٹر' },
    pluralName: { en: 'Candelas per sq m', ur: 'کینڈیلا فی مربع میٹر' },
    factorToBase: 1,
    aliases: ['candela per sq m', 'candela per square meter', 'cd/m2', 'cd m2', 'luminance badlo'],
  },
  {
    id: 'nit',
    slugPart: 'nit',
    symbol: 'nt',
    name: { en: 'Nit', ur: 'نٹ (Nit)' },
    pluralName: { en: 'Nits', ur: 'نٹ' },
    factorToBase: 1,
    aliases: ['nit', 'nits', 'nt', 'luminance badlo'],
  },
  {
    id: 'candela-per-sq-cm',
    slugPart: 'candela-per-sq-cm',
    symbol: 'cd/cm²',
    name: { en: 'Candela per sq cm', ur: 'کینڈیلا فی مربع سینٹی میٹر' },
    pluralName: { en: 'Candelas per sq cm', ur: 'کینڈیلا فی مربع سینٹی میٹر' },
    factorToBase: 10000,
    aliases: ['candela per sq cm', 'candela per square centimeter', 'cd/cm2', 'cd cm2', 'luminance badlo'],
  },
  {
    id: 'candela-per-sq-ft',
    slugPart: 'candela-per-sq-ft',
    symbol: 'cd/ft²',
    name: { en: 'Candela per sq ft', ur: 'کینڈیلا فی مربع فٹ' },
    pluralName: { en: 'Candelas per sq ft', ur: 'کینڈیلا فی مربع فٹ' },
    factorToBase: 10.763910416709722,
    aliases: ['candela per sq ft', 'candela per square foot', 'cd/ft2', 'cd ft2', 'luminance badlo'],
  },
  {
    id: 'stilb',
    slugPart: 'stilb',
    symbol: 'sb',
    name: { en: 'Stilb', ur: 'اسٹلب (Stilb)' },
    pluralName: { en: 'Stilbs', ur: 'اسٹلب' },
    factorToBase: 10000,
    aliases: ['stilb', 'stilbs', 'sb', 'luminance badlo'],
  },
  {
    id: 'lambert',
    slugPart: 'lambert',
    symbol: 'L',
    name: { en: 'Lambert', ur: 'لیمبرٹ (Lambert)' },
    pluralName: { en: 'Lamberts', ur: 'لیمبرٹ' },
    factorToBase: 3183.098861837907,
    aliases: ['lambert', 'lamberts', 'luminance badlo'],
  },
  {
    id: 'foot-lambert',
    slugPart: 'foot-lambert',
    symbol: 'fL',
    name: { en: 'Foot-lambert', ur: 'فٹ لیمبرٹ' },
    pluralName: { en: 'Foot-lamberts', ur: 'فٹ لیمبرٹ' },
    factorToBase: 3.4262590996353905,
    aliases: ['foot-lambert', 'foot lambert', 'foot-lamberts', 'footlambert', 'fl', 'luminance badlo'],
  },
  {
    id: 'apostilb',
    slugPart: 'apostilb',
    symbol: 'asb',
    name: { en: 'Apostilb', ur: 'اپوسٹلب (Apostilb)' },
    pluralName: { en: 'Apostilbs', ur: 'اپوسٹلب' },
    factorToBase: 0.3183098861837907,
    aliases: ['apostilb', 'apostilbs', 'asb', 'luminance badlo'],
  },
  {
    id: 'millilambert',
    slugPart: 'millilambert',
    symbol: 'mL',
    name: { en: 'Millilambert', ur: 'ملی لیمبرٹ' },
    pluralName: { en: 'Millilamberts', ur: 'ملی لیمبرٹ' },
    factorToBase: 3.183098861837907,
    aliases: ['millilambert', 'millilamberts', 'luminance badlo'],
  },
  {
    id: 'microlambert',
    slugPart: 'microlambert',
    symbol: 'µL',
    name: { en: 'Microlambert', ur: 'مائیکرو لیمبرٹ' },
    pluralName: { en: 'Microlamberts', ur: 'مائیکرو لیمبرٹ' },
    factorToBase: 0.003183098861837907,
    aliases: ['microlambert', 'microlamberts', 'luminance badlo'],
  },
] as const;

export const LUMINANCE_UNIT_TABLE: UnitTableDefinition = {
  id: 'luminance',
  categorySlug: 'luminance',
  baseUnitId: 'candela-per-sq-m',
  title: {
    en: 'Luminance Conversion',
    ur: 'چمک (Luminance) کی تبدیلی',
  },
  units: LUMINANCE_UNITS,
};
