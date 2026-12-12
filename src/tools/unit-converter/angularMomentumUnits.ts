import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Angular Momentum table relative to 1 kg sq Meter per Second:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - 1 Joule Second = 1 kg sq Meter per Second exactly (identity, kept as its own unit); 1 Erg Second = 0.0000001 Joule Second exactly (1 erg = 10^-7 J).
 */
export const UNIT_CONVERSION_ANGULAR_MOMENTUM_UNITS: readonly UnitTableEntry[] = [
  { id: 'kg-sq-meter-per-second', slugPart: 'kg-sq-meter-per-second', symbol: 'kg·m²/s', name: { en: 'kg sq Meter per Second', ur: 'کلوگرام مربع میٹر فی سیکنڈ (kg·m²/s)' }, pluralName: { en: 'kg sq Meter per Second', ur: 'کلوگرام مربع میٹر فی سیکنڈ' }, factorToBase: 1, aliases: ['kg sq meter per second', 'angular momentum badlo'] },
  { id: 'joule-second', slugPart: 'joule-second', symbol: 'J·s', name: { en: 'Joule Second', ur: 'جول سیکنڈ (J·s)' }, pluralName: { en: 'Joule Second', ur: 'جول سیکنڈ' }, factorToBase: 1, aliases: ['joule second', 'angular momentum badlo'] },
  { id: 'erg-second', slugPart: 'erg-second', symbol: 'erg·s', name: { en: 'Erg Second', ur: 'ارگ سیکنڈ (erg·s)' }, pluralName: { en: 'Erg Second', ur: 'ارگ سیکنڈ' }, factorToBase: 0.0000001, aliases: ['erg second', 'angular momentum badlo'] },
] as const;

export const UNIT_CONVERSION_ANGULAR_MOMENTUM_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-angular-momentum',
  categorySlug: 'unit-conversion-angular-momentum',
  baseUnitId: 'kg-sq-meter-per-second',
  title: { en: 'Unit Conversion — Angular Momentum', ur: 'یونٹ تبدیلی — زاویائی مومینٹم (Angular Momentum)' },
  units: UNIT_CONVERSION_ANGULAR_MOMENTUM_UNITS,
};
