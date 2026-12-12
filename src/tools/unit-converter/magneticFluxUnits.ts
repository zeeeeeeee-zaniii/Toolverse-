import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Magnetic Flux table relative to 1 Weber (Wb):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact SI & CGS-EMU factors:
 *   - Weber (Wb) = 1
 *   - Milliweber (mWb) = 1e-3 (= 0.001 Wb)
 *   - Maxwell (Mx) = 1e-8 (= 10⁻⁸ Wb, CGS-EMU magnetic flux; separate from Gauss sq cm)
 *   - Volt Second (V·s) = 1 (= 1 Wb; separate tool pages, never merged)
 *   - Tesla sq Meter (T·m²) = 1 (= 1 Wb; separate tool pages, never merged)
 *   - Gauss sq cm (G·cm²) = 1e-8 (= 10⁻⁸ Wb, numerically equal to 1 Mx; kept strictly separate from Maxwell, never merged)
 */
export const UNIT_CONVERSION_MAGNETIC_FLUX_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'weber',
    slugPart: 'weber',
    symbol: 'Wb',
    name: { en: 'Weber', ur: 'ویبر (Wb)' },
    pluralName: { en: 'Webers', ur: 'ویبر' },
    factorToBase: 1,
    aliases: [
      'weber',
      'webers',
      'wb',
      'magnetic flux badlo',
      'maqnatisi flux',
    ],
  },
  {
    id: 'milliweber',
    slugPart: 'milliweber',
    symbol: 'mWb',
    name: { en: 'Milliweber', ur: 'ملی ویبر (mWb)' },
    pluralName: { en: 'Milliwebers', ur: 'ملی ویبر' },
    factorToBase: 1e-3,
    aliases: [
      'milliweber',
      'milliwebers',
      'mwb',
      'milli weber',
      'magnetic flux badlo',
    ],
  },
  {
    id: 'maxwell',
    slugPart: 'maxwell',
    symbol: 'Mx',
    name: { en: 'Maxwell', ur: 'میکسویل (Mx)' },
    pluralName: { en: 'Maxwells', ur: 'میکسویل' },
    factorToBase: 1e-8,
    aliases: [
      'maxwell',
      'maxwells',
      'mx',
      'magnetic flux badlo',
    ],
  },
  {
    id: 'volt-second',
    slugPart: 'volt-second',
    symbol: 'V·s',
    name: { en: 'Volt Second', ur: 'وولٹ سیکنڈ (V·s)' },
    pluralName: { en: 'Volt Seconds', ur: 'وولٹ سیکنڈ' },
    factorToBase: 1,
    aliases: [
      'volt second',
      'volt seconds',
      'volt-second',
      'v s',
      'v·s',
      'vs',
      'magnetic flux badlo',
    ],
  },
  {
    id: 'tesla-sq-meter',
    slugPart: 'tesla-sq-meter',
    symbol: 'T·m²',
    name: { en: 'Tesla sq Meter', ur: 'ٹیسلا مربع میٹر (T·m²)' },
    pluralName: { en: 'Tesla sq Meters', ur: 'ٹیسلا مربع میٹر' },
    factorToBase: 1,
    aliases: [
      'tesla sq meter',
      'tesla square meter',
      'tesla-sq-meter',
      't m2',
      't·m2',
      'tm2',
      'tesla meter squared',
      'magnetic flux badlo',
    ],
  },
  {
    id: 'gauss-sq-cm',
    slugPart: 'gauss-sq-cm',
    symbol: 'G·cm²',
    name: { en: 'Gauss sq cm', ur: 'گاس مربع سینٹی میٹر (G·cm²)' },
    pluralName: { en: 'Gauss sq cm', ur: 'گاس مربع سینٹی میٹر' },
    factorToBase: 1e-8,
    aliases: [
      'gauss sq cm',
      'gauss square cm',
      'gauss square centimeter',
      'gauss-sq-cm',
      'g cm2',
      'g·cm2',
      'gcm2',
      'magnetic flux badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_MAGNETIC_FLUX_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-magnetic-flux',
  categorySlug: 'unit-conversion-magnetic-flux',
  baseUnitId: 'weber',
  title: {
    en: 'Unit Conversion — Magnetic Flux',
    ur: 'یونٹ تبدیلی — مقناطیسی فلکس (Magnetic Flux)',
  },
  units: UNIT_CONVERSION_MAGNETIC_FLUX_UNITS,
};
