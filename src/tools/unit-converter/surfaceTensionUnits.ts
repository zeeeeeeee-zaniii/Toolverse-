import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 4-unit Unit Conversion — Surface Tension table relative to 1 Newtons per Meter:
 * - Full 4 × 3 = 12 ordered pair converters.
 * - Pound = pound-force (lbf = 4.4482216152605 N exactly); 1 ft = 0.3048 m. 1 erg/cm² = 1 dyn/cm exactly, kept separate.
 */
export const UNIT_CONVERSION_SURFACE_TENSION_UNITS: readonly UnitTableEntry[] = [
  { id: 'newtons-per-meter', slugPart: 'newtons-per-meter', symbol: 'N/m', name: { en: 'Newtons per Meter', ur: 'نیوٹن فی میٹر (N/m)' }, pluralName: { en: 'Newtons per Meter', ur: 'نیوٹن فی میٹر' }, factorToBase: 1, aliases: ['newtons per meter', 'surface tension badlo'] },
  { id: 'dynes-per-centimeter', slugPart: 'dynes-per-centimeter', symbol: 'dyn/cm', name: { en: 'Dynes per Centimeter', ur: 'ڈائن فی سینٹی میٹر (dyn/cm)' }, pluralName: { en: 'Dynes per Centimeter', ur: 'ڈائن فی سینٹی میٹر' }, factorToBase: 0.001, aliases: ['dynes per centimeter', 'surface tension badlo'] },
  { id: 'pound-per-foot', slugPart: 'pound-per-foot', symbol: 'lbf/ft', name: { en: 'Pound per Foot', ur: 'پاؤنڈ فی فٹ (lbf/ft)' }, pluralName: { en: 'Pound per Foot', ur: 'پاؤنڈ فی فٹ' }, factorToBase: 14.593902937206362, aliases: ['pound per foot', 'surface tension badlo'] },
  { id: 'erg-per-sq-cm', slugPart: 'erg-per-sq-cm', symbol: 'erg/cm²', name: { en: 'Erg per sq cm', ur: 'ارگ فی مربع سینٹی میٹر (erg/cm²)' }, pluralName: { en: 'Erg per sq cm', ur: 'ارگ فی مربع سینٹی میٹر' }, factorToBase: 0.001, aliases: ['erg per sq cm', 'surface tension badlo'] },
] as const;

export const UNIT_CONVERSION_SURFACE_TENSION_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-surface-tension',
  categorySlug: 'unit-conversion-surface-tension',
  baseUnitId: 'newtons-per-meter',
  title: { en: 'Unit Conversion — Surface Tension', ur: 'یونٹ تبدیلی — سطحی تناؤ (Surface Tension)' },
  units: UNIT_CONVERSION_SURFACE_TENSION_UNITS,
};
