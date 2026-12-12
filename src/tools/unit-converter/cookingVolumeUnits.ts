import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 8-unit Unit Conversion — Cooking Volume table relative to 1 Fluid Ounce:
 * - 14 ordered pair converters from the verified CSV (TV-T-5857–TV-T-5870).
 * - Base = Fluid Ounce, US measures pinned: 1 US cup = 8 fl oz, 1 tbsp = 0.5 fl oz, 1 tsp = 1/6 fl oz, 1 US pint = 16 fl oz, 1 US quart = 32 fl oz, 1 fl oz = 29.5735295625 mL exactly. CSV lists only the 14 ordered pairs involving Fluid Ounce (partial matrix) — exactly those 14 are built, no invented pairs.
 */
export const UNIT_CONVERSION_COOKING_VOLUME_UNITS: readonly UnitTableEntry[] = [
  { id: 'cup', slugPart: 'cup', symbol: 'cup', name: { en: 'Cup', ur: 'کپ (cup)' }, pluralName: { en: 'Cup', ur: 'کپ' }, factorToBase: 8, aliases: ['cup', 'cooking volume badlo'] },
  { id: 'tablespoon', slugPart: 'tablespoon', symbol: 'tbsp', name: { en: 'Tablespoon', ur: 'کھانے کا چمچ (tbsp)' }, pluralName: { en: 'Tablespoon', ur: 'کھانے کا چمچ' }, factorToBase: 0.5, aliases: ['tablespoon', 'cooking volume badlo'] },
  { id: 'teaspoon', slugPart: 'teaspoon', symbol: 'tsp', name: { en: 'Teaspoon', ur: 'چائے کا چمچ (tsp)' }, pluralName: { en: 'Teaspoon', ur: 'چائے کا چمچ' }, factorToBase: 0.16666666666666666, aliases: ['teaspoon', 'cooking volume badlo'] },
  { id: 'milliliter', slugPart: 'milliliter', symbol: 'mL', name: { en: 'Milliliter', ur: 'ملی لیٹر (mL)' }, pluralName: { en: 'Milliliter', ur: 'ملی لیٹر' }, factorToBase: 0.033814022701843, aliases: ['milliliter', 'cooking volume badlo'] },
  { id: 'fluid-ounce', slugPart: 'fluid-ounce', symbol: 'fl oz', name: { en: 'Fluid Ounce', ur: 'فلوئڈ اونس (fl oz)' }, pluralName: { en: 'Fluid Ounce', ur: 'فلوئڈ اونس' }, factorToBase: 1, aliases: ['fluid ounce', 'cooking volume badlo'] },
  { id: 'liter', slugPart: 'liter', symbol: 'L', name: { en: 'Liter', ur: 'لیٹر (L)' }, pluralName: { en: 'Liter', ur: 'لیٹر' }, factorToBase: 33.814022701843, aliases: ['liter', 'cooking volume badlo'] },
  { id: 'pint', slugPart: 'pint', symbol: 'pt', name: { en: 'Pint', ur: 'پائنٹ (pt)' }, pluralName: { en: 'Pint', ur: 'پائنٹ' }, factorToBase: 16, aliases: ['pint', 'cooking volume badlo'] },
  { id: 'quart', slugPart: 'quart', symbol: 'qt', name: { en: 'Quart', ur: 'کوارٹ (qt)' }, pluralName: { en: 'Quart', ur: 'کوارٹ' }, factorToBase: 32, aliases: ['quart', 'cooking volume badlo'] },
] as const;

export const UNIT_CONVERSION_COOKING_VOLUME_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-cooking-volume',
  categorySlug: 'unit-conversion-cooking-volume',
  baseUnitId: 'fluid-ounce',
  title: { en: 'Unit Conversion — Cooking Volume', ur: 'یونٹ تبدیلی — کھانا پکانے کا حجم (Cooking Volume)' },
  units: UNIT_CONVERSION_COOKING_VOLUME_UNITS,
};
