import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Dynamic Viscosity table relative to 1 Pascal Second (Pa·s):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact SI, CGS & Imperial definitions:
 *   - Pascal Second (Pa·s) = 1
 *   - Millipascal Second (mPa·s) = 1e-3 (= 0.001 Pa·s)
 *   - Centipoise (cP) = 1e-3 (= 0.001 Pa·s; numerically equal to mPa·s, kept strictly separate)
 *   - Poise (P) = 0.1 (= 1 dyn·s/cm² = 0.1 Pa·s)
 *   - Pound per Foot Second (lb/(ft·s)) = 0.45359237 / 0.3048 = 1.4881639435695538 Pa·s
 *     (derived from exact avoirdupois pound 0.45359237 kg and international foot 0.3048 m)
 *   - Poundal Second per sq ft (pdl·s/ft²) = 0.138254954376 / 0.09290304 = 1.4881639435695538 Pa·s
 *     (derived from 1 poundal = 0.138254954376 N and 1 ft² = 0.09290304 m²; identical to 1 lb/(ft·s) since 1 pdl = 1 lb·ft/s²)
 */
export const UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'pascal-second',
    slugPart: 'pascal-second',
    symbol: 'Pa·s',
    name: { en: 'Pascal Second', ur: 'پاسکل سیکنڈ (Pa·s)' },
    pluralName: { en: 'Pascal Seconds', ur: 'پاسکل سیکنڈ' },
    factorToBase: 1,
    aliases: [
      'pascal second',
      'pascal seconds',
      'pa s',
      'pas',
      'pa·s',
      'n s per m2',
      'dynamic viscosity badlo',
    ],
  },
  {
    id: 'millipascal-second',
    slugPart: 'millipascal-second',
    symbol: 'mPa·s',
    name: { en: 'Millipascal Second', ur: 'ملی پاسکل سیکنڈ (mPa·s)' },
    pluralName: { en: 'Millipascal Seconds', ur: 'ملی پاسکل سیکنڈ' },
    factorToBase: 1e-3,
    aliases: [
      'millipascal second',
      'millipascal seconds',
      'mpa s',
      'mpas',
      'mpa·s',
      'milli pascal second',
      'dynamic viscosity badlo',
    ],
  },
  {
    id: 'centipoise',
    slugPart: 'centipoise',
    symbol: 'cP',
    name: { en: 'Centipoise', ur: 'سینٹی پوائز (cP)' },
    pluralName: { en: 'Centipoises', ur: 'سینٹی پوائز' },
    factorToBase: 1e-3,
    aliases: [
      'centipoise',
      'centipoises',
      'cp',
      'centi poise',
      'dynamic viscosity badlo',
    ],
  },
  {
    id: 'poise',
    slugPart: 'poise',
    symbol: 'P',
    name: { en: 'Poise', ur: 'پوائز (P)' },
    pluralName: { en: 'Poises', ur: 'پوائز' },
    factorToBase: 0.1,
    aliases: [
      'poise',
      'poises',
      'cgs poise',
      'dyne s per cm2',
      'dynamic viscosity badlo',
    ],
  },
  {
    id: 'pound-per-foot-second',
    slugPart: 'pound-per-foot-second',
    symbol: 'lb/(ft·s)',
    name: { en: 'Pound per Foot Second', ur: 'پاؤنڈ فی فٹ سیکنڈ (lb/(ft·s))' },
    pluralName: { en: 'Pounds per Foot Second', ur: 'پاؤنڈ فی فٹ سیکنڈ' },
    factorToBase: 0.45359237 / 0.3048,
    aliases: [
      'pound per foot second',
      'pounds per foot second',
      'lb per ft s',
      'lb/(ft·s)',
      'lbm/(ft s)',
      'dynamic viscosity badlo',
    ],
  },
  {
    id: 'poundal-second-per-sq-ft',
    slugPart: 'poundal-second-per-sq-ft',
    symbol: 'pdl·s/ft²',
    name: { en: 'Poundal Second per sq ft', ur: 'پاؤنڈل سیکنڈ فی مربع فٹ (pdl·s/ft²)' },
    pluralName: { en: 'Poundal Seconds per sq ft', ur: 'پاؤنڈل سیکنڈ فی مربع فٹ' },
    factorToBase: 0.138254954376 / 0.09290304,
    aliases: [
      'poundal second per sq ft',
      'poundal second per square foot',
      'pdl s per ft2',
      'pdl·s/ft²',
      'poundal s per sq ft',
      'dynamic viscosity badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-dynamic-viscosity',
  categorySlug: 'unit-conversion-dynamic-viscosity',
  baseUnitId: 'pascal-second',
  title: {
    en: 'Unit Conversion — Dynamic Viscosity',
    ur: 'یونٹ تبدیلی — حرکی لزوجت (Dynamic Viscosity)',
  },
  units: UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNITS,
};
