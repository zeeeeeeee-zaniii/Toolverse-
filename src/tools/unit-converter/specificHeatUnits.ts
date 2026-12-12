import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 4-unit Unit Conversion — Specific Heat table relative to 1 Joules per kg Kelvin:
 * - Full 4 × 3 = 12 ordered pair converters.
 * - BTU = BTU(IT) (1055.05585262 J exactly); cal = thermochemical calorie cal_th (4.184 J exactly); 1 lb = 0.45359237 kg exactly; °F interval = 5/9 K, °C interval = 1 K. Hence 1 BTU/(lb·°F) = 4186.8 J/(kg·K) and 1 cal/(g·°C) = 4184 J/(kg·K) exactly — kept separate.
 */
export const UNIT_CONVERSION_SPECIFIC_HEAT_UNITS: readonly UnitTableEntry[] = [
  { id: 'joules-per-kg-kelvin', slugPart: 'joules-per-kg-kelvin', symbol: 'J/(kg·K)', name: { en: 'Joules per kg Kelvin', ur: 'جول فی کلوگرام کیلون (J/(kg·K))' }, pluralName: { en: 'Joules per kg Kelvin', ur: 'جول فی کلوگرام کیلون' }, factorToBase: 1, aliases: ['joules per kg kelvin', 'specific heat badlo'] },
  { id: 'btu-per-lb-fahrenheit', slugPart: 'btu-per-lb-fahrenheit', symbol: 'BTU/(lb·°F)', name: { en: 'BTU per lb Fahrenheit', ur: 'بی ٹی یو فی پاؤنڈ فارن ہائیٹ (BTU/(lb·°F))' }, pluralName: { en: 'BTU per lb Fahrenheit', ur: 'بی ٹی یو فی پاؤنڈ فارن ہائیٹ' }, factorToBase: 4186.8, aliases: ['btu per lb fahrenheit', 'specific heat badlo'] },
  { id: 'cal-per-g-celsius', slugPart: 'cal-per-g-celsius', symbol: 'cal/(g·°C)', name: { en: 'cal per g Celsius', ur: 'کیلوری فی گرام سیلسیئس (cal/(g·°C))' }, pluralName: { en: 'cal per g Celsius', ur: 'کیلوری فی گرام سیلسیئس' }, factorToBase: 4184, aliases: ['cal per g celsius', 'specific heat badlo'] },
  { id: 'kj-per-kg-kelvin', slugPart: 'kj-per-kg-kelvin', symbol: 'kJ/(kg·K)', name: { en: 'kJ per kg Kelvin', ur: 'کلو جول فی کلوگرام کیلون (kJ/(kg·K))' }, pluralName: { en: 'kJ per kg Kelvin', ur: 'کلو جول فی کلوگرام کیلون' }, factorToBase: 1000, aliases: ['kj per kg kelvin', 'specific heat badlo'] },
] as const;

export const UNIT_CONVERSION_SPECIFIC_HEAT_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-specific-heat',
  categorySlug: 'unit-conversion-specific-heat',
  baseUnitId: 'joules-per-kg-kelvin',
  title: { en: 'Unit Conversion — Specific Heat', ur: 'یونٹ تبدیلی — مخصوص حرارت (Specific Heat)' },
  units: UNIT_CONVERSION_SPECIFIC_HEAT_UNITS,
};
