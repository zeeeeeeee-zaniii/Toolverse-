import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Impulse table relative to 1 Newton Second:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - Pound = pound-force second (lbf·s, pinned: 1 lbf = 4.4482216152605 N exactly, so 1 Pound Second = 4.4482216152605 Newton Second); 1 Dyne Second = 0.00001 Newton Second exactly (1 dyn = 10^-5 N).
 */
export const UNIT_CONVERSION_IMPULSE_UNITS: readonly UnitTableEntry[] = [
  { id: 'newton-second', slugPart: 'newton-second', symbol: 'N·s', name: { en: 'Newton Second', ur: 'نیوٹن سیکنڈ (N·s)' }, pluralName: { en: 'Newton Second', ur: 'نیوٹن سیکنڈ' }, factorToBase: 1, aliases: ['newton second', 'impulse badlo'] },
  { id: 'pound-second', slugPart: 'pound-second', symbol: 'lbf·s', name: { en: 'Pound Second', ur: 'پاؤنڈ سیکنڈ (lbf·s)' }, pluralName: { en: 'Pound Second', ur: 'پاؤنڈ سیکنڈ' }, factorToBase: 4.4482216152605, aliases: ['pound second', 'impulse badlo'] },
  { id: 'dyne-second', slugPart: 'dyne-second', symbol: 'dyn·s', name: { en: 'Dyne Second', ur: 'ڈائن سیکنڈ (dyn·s)' }, pluralName: { en: 'Dyne Second', ur: 'ڈائن سیکنڈ' }, factorToBase: 0.00001, aliases: ['dyne second', 'impulse badlo'] },
] as const;

export const UNIT_CONVERSION_IMPULSE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-impulse',
  categorySlug: 'unit-conversion-impulse',
  baseUnitId: 'newton-second',
  title: { en: 'Unit Conversion — Impulse', ur: 'یونٹ تبدیلی — امپلس (Impulse)' },
  units: UNIT_CONVERSION_IMPULSE_UNITS,
};
