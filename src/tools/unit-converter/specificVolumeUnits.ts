import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 4-unit Unit Conversion — Specific Volume table relative to 1 Cubic Meters per kg:
 * - Full 4 × 3 = 12 ordered pair converters.
 * - Gallon = US gallon (3.785411784 L exactly); 1 lb = 0.45359237 kg exactly; 1 ft = 0.3048 m exactly.
 */
export const UNIT_CONVERSION_SPECIFIC_VOLUME_UNITS: readonly UnitTableEntry[] = [
  { id: 'cubic-meters-per-kg', slugPart: 'cubic-meters-per-kg', symbol: 'm³/kg', name: { en: 'Cubic Meters per kg', ur: 'مکعب میٹر فی کلوگرام (m³/kg)' }, pluralName: { en: 'Cubic Meters per kg', ur: 'مکعب میٹر فی کلوگرام' }, factorToBase: 1, aliases: ['cubic meters per kg', 'specific volume badlo'] },
  { id: 'cubic-feet-per-lb', slugPart: 'cubic-feet-per-lb', symbol: 'ft³/lb', name: { en: 'Cubic Feet per lb', ur: 'مکعب فٹ فی پاؤنڈ (ft³/lb)' }, pluralName: { en: 'Cubic Feet per lb', ur: 'مکعب فٹ فی پاؤنڈ' }, factorToBase: 0.06242796057614461, aliases: ['cubic feet per lb', 'specific volume badlo'] },
  { id: 'liters-per-kg', slugPart: 'liters-per-kg', symbol: 'L/kg', name: { en: 'Liters per kg', ur: 'لیٹر فی کلوگرام (L/kg)' }, pluralName: { en: 'Liters per kg', ur: 'لیٹر فی کلوگرام' }, factorToBase: 0.001, aliases: ['liters per kg', 'specific volume badlo'] },
  { id: 'gallons-per-lb', slugPart: 'gallons-per-lb', symbol: 'gal/lb', name: { en: 'Gallons per lb', ur: 'گیلن فی پاؤنڈ (gal/lb)' }, pluralName: { en: 'Gallons per lb', ur: 'گیلن فی پاؤنڈ' }, factorToBase: 0.008345404452019332, aliases: ['gallons per lb', 'specific volume badlo'] },
] as const;

export const UNIT_CONVERSION_SPECIFIC_VOLUME_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-specific-volume',
  categorySlug: 'unit-conversion-specific-volume',
  baseUnitId: 'cubic-meters-per-kg',
  title: { en: 'Unit Conversion — Specific Volume', ur: 'یونٹ تبدیلی — مخصوص حجم (Specific Volume)' },
  units: UNIT_CONVERSION_SPECIFIC_VOLUME_UNITS,
};
