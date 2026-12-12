import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Electric Charge table relative to 1 Coulomb (C):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact SI, Battery-Capacity & CGS-ESU factors:
 *   - Coulomb (C) = 1
 *   - Millicoulomb (mC) = 1e-3 (= 0.001 C)
 *   - Microcoulomb (µC) = 1e-6 (= 0.000001 C)
 *   - Ampere Hour (Ah) = 3600 C (exact: 1 A × 3,600 s)
 *   - Milliampere Hour (mAh) = 3.6 C (exact: 1e-3 A × 3,600 s)
 *   - Franklin (Fr, CGS-ESU statcoulomb) = 1 / 2997924580 = 3.3356409519815204e-10 C
 *     (exact speed-of-light CGS-ESU relation: 1 C = 2,997,924,580 Fr, consistent with Statampere / Franklin per Second)
 */
export const UNIT_CONVERSION_ELECTRIC_CHARGE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'coulomb',
    slugPart: 'coulomb',
    symbol: 'C',
    name: { en: 'Coulomb', ur: 'کولمب (C)' },
    pluralName: { en: 'Coulombs', ur: 'کولمب' },
    factorToBase: 1,
    aliases: [
      'coulomb',
      'coulombs',
      'electric charge badlo',
      'barqi charge',
    ],
  },
  {
    id: 'millicoulomb',
    slugPart: 'millicoulomb',
    symbol: 'mC',
    name: { en: 'Millicoulomb', ur: 'ملی کولمب (mC)' },
    pluralName: { en: 'Millicoulombs', ur: 'ملی کولمب' },
    factorToBase: 1e-3,
    aliases: [
      'millicoulomb',
      'millicoulombs',
      'mc',
      'milli coulomb',
      'electric charge badlo',
    ],
  },
  {
    id: 'microcoulomb',
    slugPart: 'microcoulomb',
    symbol: 'µC',
    name: { en: 'Microcoulomb', ur: 'مائیکرو کولمب (µC)' },
    pluralName: { en: 'Microcoulombs', ur: 'مائیکرو کولمب' },
    factorToBase: 1e-6,
    aliases: [
      'microcoulomb',
      'microcoulombs',
      'uc',
      'µc',
      'micro coulomb',
      'electric charge badlo',
    ],
  },
  {
    id: 'ampere-hour',
    slugPart: 'ampere-hour',
    symbol: 'Ah',
    name: { en: 'Ampere Hour', ur: 'ایمپیئر آور (Ah)' },
    pluralName: { en: 'Ampere Hours', ur: 'ایمپیئر آور' },
    factorToBase: 3600,
    aliases: [
      'ampere hour',
      'ampere hours',
      'amp hour',
      'ah',
      'ampere-hour',
      'electric charge badlo',
    ],
  },
  {
    id: 'milliampere-hour',
    slugPart: 'milliampere-hour',
    symbol: 'mAh',
    name: { en: 'Milliampere Hour', ur: 'ملی ایمپیئر آور (mAh)' },
    pluralName: { en: 'Milliampere Hours', ur: 'ملی ایمپیئر آور' },
    factorToBase: 3.6,
    aliases: [
      'milliampere hour',
      'milliampere hours',
      'milliamp hour',
      'mah',
      'milliampere-hour',
      'battery capacity',
      'electric charge badlo',
    ],
  },
  {
    id: 'franklin',
    slugPart: 'franklin',
    symbol: 'Fr',
    name: { en: 'Franklin', ur: 'فرینکلن (Fr / statC)' },
    pluralName: { en: 'Franklins', ur: 'فرینکلن' },
    factorToBase: 1 / 2997924580,
    aliases: [
      'franklin',
      'franklins',
      'fr',
      'statcoulomb',
      'statcoulombs',
      'esu charge',
      'electric charge badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_ELECTRIC_CHARGE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-electric-charge',
  categorySlug: 'unit-conversion-electric-charge',
  baseUnitId: 'coulomb',
  title: {
    en: 'Unit Conversion — Electric Charge',
    ur: 'یونٹ تبدیلی — برقی چارج (Electric Charge)',
  },
  units: UNIT_CONVERSION_ELECTRIC_CHARGE_UNITS,
};
