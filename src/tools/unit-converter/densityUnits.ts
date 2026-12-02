import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 8-unit Unit Conversion — Density table relative to 1 kg per Cubic Meter (kg/m³):
 * - Full 8 × 7 = 56 ordered pair converters.
 * - lb per Gallon is pinned strictly to the US gallon (3.785411784 L) = 119.82642731689663 kg/m³
 *   (NOT UK imperial gallon 99.7763726631017 kg/m³).
 * - g per Liter and kg per Cubic Meter share factor 1 (1 g/L = 1 kg/m³), kept separate.
 * - slug per Cubic Foot is the imperial mass-density unit (1 slug = 14.5939029372 kg).
 */
export const UNIT_CONVERSION_DENSITY_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'kg-per-cubic-meter',
    slugPart: 'kg-per-cubic-meter',
    symbol: 'kg/m³',
    name: { en: 'kg per Cubic Meter', ur: 'کلوگرام فی مکعب میٹر (kg/m³)' },
    pluralName: { en: 'kg per Cubic Meter', ur: 'کلوگرام فی مکعب میٹر' },
    factorToBase: 1,
    aliases: [
      'kg per cubic meter',
      'kg per cubic metre',
      'kilogram per cubic meter',
      'kg/m3',
      'kg/m^3',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'g-per-cubic-centimeter',
    slugPart: 'g-per-cubic-centimeter',
    symbol: 'g/cm³',
    name: { en: 'g per Cubic Centimeter', ur: 'گرام فی مکعب سینٹی میٹر (g/cm³)' },
    pluralName: { en: 'g per Cubic Centimeter', ur: 'گرام فی مکعب سینٹی میٹر' },
    factorToBase: 1000,
    aliases: [
      'g per cubic centimeter',
      'g per cubic centimetre',
      'gram per cubic centimeter',
      'g/cm3',
      'g/cc',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'g-per-liter',
    slugPart: 'g-per-liter',
    symbol: 'g/L',
    name: { en: 'g per Liter', ur: 'گرام فی لیٹر (g/L)' },
    pluralName: { en: 'g per Liter', ur: 'گرام فی لیٹر' },
    factorToBase: 1,
    aliases: [
      'g per liter',
      'g per litre',
      'gram per liter',
      'g/l',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'kg-per-liter',
    slugPart: 'kg-per-liter',
    symbol: 'kg/L',
    name: { en: 'kg per Liter', ur: 'کلوگرام فی لیٹر (kg/L)' },
    pluralName: { en: 'kg per Liter', ur: 'کلوگرام فی لیٹر' },
    factorToBase: 1000,
    aliases: [
      'kg per liter',
      'kg per litre',
      'kilogram per liter',
      'kg/l',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'lb-per-cubic-foot',
    slugPart: 'lb-per-cubic-foot',
    symbol: 'lb/ft³',
    name: { en: 'lb per Cubic Foot', ur: 'پاؤنڈ فی مکعب فٹ (lb/ft³)' },
    pluralName: { en: 'lb per Cubic Foot', ur: 'پاؤنڈ فی مکعب فٹ' },
    factorToBase: 16.01846337396014,
    aliases: [
      'lb per cubic foot',
      'pound per cubic foot',
      'pounds per cubic foot',
      'lb/ft3',
      'pcf',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'lb-per-gallon',
    slugPart: 'lb-per-gallon',
    symbol: 'lb/gal (US)',
    name: { en: 'lb per Gallon', ur: 'پاؤنڈ فی گیلن (امریکی گیلن lb/gal)' },
    pluralName: { en: 'lb per Gallon (US gallon)', ur: 'پاؤنڈ فی امریکی گیلن' },
    factorToBase: 119.82642731689663,
    aliases: [
      'lb per gallon',
      'pound per gallon',
      'pound per us gallon',
      'lb per us gallon',
      'lb/gal',
      'ppg',
      'us gallon',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'oz-per-cubic-inch',
    slugPart: 'oz-per-cubic-inch',
    symbol: 'oz/in³',
    name: { en: 'oz per Cubic Inch', ur: 'اونس فی مکعب انچ (oz/in³)' },
    pluralName: { en: 'oz per Cubic Inch', ur: 'اونس فی مکعب انچ' },
    factorToBase: 1729.9940443876953,
    aliases: [
      'oz per cubic inch',
      'ounce per cubic inch',
      'ounces per cubic inch',
      'oz/in3',
      'density badlo',
      'kasaafat',
    ],
  },
  {
    id: 'slug-per-cubic-foot',
    slugPart: 'slug-per-cubic-foot',
    symbol: 'slug/ft³',
    name: { en: 'slug per Cubic Foot', ur: 'سلگ فی مکعب فٹ (امپیریل slug/ft³)' },
    pluralName: { en: 'slug per Cubic Foot (imperial)', ur: 'سلگ فی مکعب فٹ (امپیریل)' },
    factorToBase: 515.3788183929714,
    aliases: [
      'slug per cubic foot',
      'slugs per cubic foot',
      'imperial mass density',
      'slug/ft3',
      'density badlo',
      'kasaafat',
    ],
  },
] as const;

export const UNIT_CONVERSION_DENSITY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-density',
  categorySlug: 'unit-conversion-density',
  baseUnitId: 'kg-per-cubic-meter',
  title: {
    en: 'Unit Conversion — Density',
    ur: 'یونٹ تبدیلی — کثافت (Density)',
  },
  units: UNIT_CONVERSION_DENSITY_UNITS,
};
