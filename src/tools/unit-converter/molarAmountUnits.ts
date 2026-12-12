import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 6-unit Unit Conversion — Molar Amount table relative to 1 Mole (mol):
 * - Full 6 × 5 = 30 ordered pair converters.
 * - Exact amount-of-substance factors:
 *   - Mole (mol) = 1
 *   - Millimole (mmol) = 0.001
 *   - Micromole (µmol) = 0.000001
 *   - Kilomole (kmol) = 1000
 *   - Pound Mole (lb-mol) = 453.59237 (same number of entities as there are
 *     grams in one avoirdupois pound, exactly)
 *   - Gram Mole (g-mol) = 1 (old name for the mole — Mole ↔ Gram Mole is
 *     identity; both pages kept because the CSV lists them separately)
 * - Amount of substance only — NOT molar volume, NOT concentration (mol/L).
 */
export const UNIT_CONVERSION_MOLAR_AMOUNT_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'mole',
    slugPart: 'mole',
    symbol: 'mol',
    name: { en: 'Mole', ur: 'مول (mol)' },
    pluralName: { en: 'Moles', ur: 'مول' },
    factorToBase: 1,
    aliases: ['mole', 'moles', 'mol', 'molar amount badlo', 'mole badlo'],
  },
  {
    id: 'millimole',
    slugPart: 'millimole',
    symbol: 'mmol',
    name: { en: 'Millimole', ur: 'ملی مول (mmol)' },
    pluralName: { en: 'Millimoles', ur: 'ملی مول' },
    factorToBase: 0.001,
    aliases: ['millimole', 'millimoles', 'mmol', 'molar amount badlo'],
  },
  {
    id: 'micromole',
    slugPart: 'micromole',
    symbol: 'µmol',
    name: { en: 'Micromole', ur: 'مائیکرو مول (µmol)' },
    pluralName: { en: 'Micromoles', ur: 'مائیکرو مول' },
    factorToBase: 0.000001,
    aliases: ['micromole', 'micromoles', 'umol', 'µmol', 'molar amount badlo'],
  },
  {
    id: 'kilomole',
    slugPart: 'kilomole',
    symbol: 'kmol',
    name: { en: 'Kilomole', ur: 'کلو مول (kmol)' },
    pluralName: { en: 'Kilomoles', ur: 'کلو مول' },
    factorToBase: 1000,
    aliases: ['kilomole', 'kilomoles', 'kmol', 'molar amount badlo'],
  },
  {
    id: 'pound-mole',
    slugPart: 'pound-mole',
    symbol: 'lb-mol',
    name: { en: 'Pound Mole', ur: 'پاؤنڈ مول (lb-mol)' },
    pluralName: { en: 'Pound Moles', ur: 'پاؤنڈ مول' },
    factorToBase: 453.59237,
    aliases: ['pound mole', 'pound moles', 'lb-mol', 'lbmol', 'molar amount badlo'],
  },
  {
    id: 'gram-mole',
    slugPart: 'gram-mole',
    symbol: 'g-mol',
    name: { en: 'Gram Mole', ur: 'گرام مول (g-mol)' },
    pluralName: { en: 'Gram Moles', ur: 'گرام مول' },
    factorToBase: 1,
    aliases: ['gram mole', 'gram moles', 'g-mol', 'gmol', 'molar amount badlo'],
  },
] as const;

export const UNIT_CONVERSION_MOLAR_AMOUNT_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-molar-amount',
  categorySlug: 'unit-conversion-molar-amount',
  baseUnitId: 'mole',
  title: {
    en: 'Unit Conversion — Molar Amount',
    ur: 'یونٹ تبدیلی — مولر مقدار (Molar Amount)',
  },
  units: UNIT_CONVERSION_MOLAR_AMOUNT_UNITS,
};
