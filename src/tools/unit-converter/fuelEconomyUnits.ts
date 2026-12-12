import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Fuel Economy table routed via Kilometers
 * per Liter (km/L) — RECIPROCAL consumption units, NEVER a plain factor table:
 * - Full 6 × 5 = 30 ordered pair converters.
 * - TO km/L: mpg US × 0.425143707430272; mpg UK × 0.3540061899346471;
 *   km/L × 1; L/100km -> 100 ÷ value; mi/L × 1.609344;
 *   gal/100mi -> 42.5143707430272 ÷ value.
 * - FROM km/L is the exact inverse of each relation above.
 * - US gallon = 3.785411784 L exactly, UK (imperial) gallon = 4.54609 L
 *   exactly, mile = 1.609344 km exactly. Gallons per 100 Miles uses US
 *   gallons. Zero/negative input is rejected in the template (never
 *   Infinity/NaN).
 */
export const UNIT_CONVERSION_FUEL_ECONOMY_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'miles-per-gallon-us',
    slugPart: 'miles-per-gallon-us',
    symbol: 'mpg (US)',
    name: { en: 'Miles per Gallon US', ur: 'میل فی گیلن امریکہ (mpg US)' },
    pluralName: { en: 'Miles per Gallon US', ur: 'میل فی گیلن امریکہ' },
    factorToBase: 0.425143707430272,
    toBase: (v) => v * 0.425143707430272,
    fromBase: (k) => k / 0.425143707430272,
    aliases: ['miles per gallon us', 'mpg us', 'mpg', 'fuel average badlo', 'fuel economy badlo'],
  },
  {
    id: 'miles-per-gallon-uk',
    slugPart: 'miles-per-gallon-uk',
    symbol: 'mpg (UK)',
    name: { en: 'Miles per Gallon UK', ur: 'میل فی گیلن برطانیہ (mpg UK)' },
    pluralName: { en: 'Miles per Gallon UK', ur: 'میل فی گیلن برطانیہ' },
    factorToBase: 0.3540061899346471,
    toBase: (v) => v * 0.3540061899346471,
    fromBase: (k) => k / 0.3540061899346471,
    aliases: ['miles per gallon uk', 'mpg uk', 'imperial mpg', 'fuel average badlo', 'fuel economy badlo'],
  },
  {
    id: 'kilometers-per-liter',
    slugPart: 'kilometers-per-liter',
    symbol: 'km/L',
    name: { en: 'Kilometers per Liter', ur: 'کلومیٹر فی لیٹر (km/L)' },
    pluralName: { en: 'Kilometers per Liter', ur: 'کلومیٹر فی لیٹر' },
    factorToBase: 1,
    toBase: (v) => v,
    fromBase: (k) => k,
    aliases: ['kilometers per liter', 'kilometres per litre', 'km per liter', 'km/l', 'kmpl', 'fuel average badlo', 'fuel economy badlo'],
  },
  {
    id: 'liters-per-100-km',
    slugPart: 'liters-per-100-km',
    symbol: 'L/100km',
    name: { en: 'Liters per 100 km', ur: 'لیٹر فی 100 کلومیٹر (L/100km)' },
    pluralName: { en: 'Liters per 100 km', ur: 'لیٹر فی 100 کلومیٹر' },
    factorToBase: 1,
    toBase: (v) => 100 / v,
    fromBase: (k) => 100 / k,
    aliases: ['liters per 100 km', 'litres per 100 km', 'l/100km', 'fuel consumption', 'fuel average badlo', 'fuel economy badlo'],
  },
  {
    id: 'miles-per-liter',
    slugPart: 'miles-per-liter',
    symbol: 'mi/L',
    name: { en: 'Miles per Liter', ur: 'میل فی لیٹر (mi/L)' },
    pluralName: { en: 'Miles per Liter', ur: 'میل فی لیٹر' },
    factorToBase: 1.609344,
    toBase: (v) => v * 1.609344,
    fromBase: (k) => k / 1.609344,
    aliases: ['miles per liter', 'miles per litre', 'mi/l', 'fuel average badlo', 'fuel economy badlo'],
  },
  {
    id: 'gallons-per-100-miles',
    slugPart: 'gallons-per-100-miles',
    symbol: 'gal/100mi',
    name: { en: 'Gallons per 100 Miles', ur: 'گیلن فی 100 میل (gal/100mi)' },
    pluralName: { en: 'Gallons per 100 Miles', ur: 'گیلن فی 100 میل' },
    factorToBase: 1,
    toBase: (v) => 42.5143707430272 / v,
    fromBase: (k) => 42.5143707430272 / k,
    aliases: ['gallons per 100 miles', 'gal/100mi', 'gallons per hundred miles', 'fuel average badlo', 'fuel economy badlo'],
  },
] as const;

export const UNIT_CONVERSION_FUEL_ECONOMY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-fuel-economy',
  categorySlug: 'unit-conversion-fuel-economy',
  baseUnitId: 'kilometers-per-liter',
  title: {
    en: 'Unit Conversion — Fuel Economy',
    ur: 'یونٹ تبدیلی — ایندھن اوسط (Fuel Economy)',
  },
  units: UNIT_CONVERSION_FUEL_ECONOMY_UNITS,
};
