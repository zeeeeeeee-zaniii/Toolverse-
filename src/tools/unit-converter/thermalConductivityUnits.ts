import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 4-unit Unit Conversion — Thermal Conductivity table relative to 1 Watts per Meter Kelvin:
 * - Full 4 × 3 = 12 ordered pair converters.
 * - BTU(IT) = 1055.05585262 J, cal(IT) = 4.1868 J exactly; 1 ft = 0.3048 m; °F interval = 5/9 K.
 */
export const UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNITS: readonly UnitTableEntry[] = [
  { id: 'watts-per-meter-kelvin', slugPart: 'watts-per-meter-kelvin', symbol: 'W/(m·K)', name: { en: 'Watts per Meter Kelvin', ur: 'واٹ فی میٹر کیلون (W/(m·K))' }, pluralName: { en: 'Watts per Meter Kelvin', ur: 'واٹ فی میٹر کیلون' }, factorToBase: 1, aliases: ['watts per meter kelvin', 'thermal conductivity badlo'] },
  { id: 'btu-per-hour-foot-fahrenheit', slugPart: 'btu-per-hour-foot-fahrenheit', symbol: 'BTU/(h·ft·°F)', name: { en: 'BTU per Hour Foot Fahrenheit', ur: 'بی ٹی یو فی گھنٹہ فٹ فارن ہائیٹ (BTU/(h·ft·°F))' }, pluralName: { en: 'BTU per Hour Foot Fahrenheit', ur: 'بی ٹی یو فی گھنٹہ فٹ فارن ہائیٹ' }, factorToBase: 1.730734666371391, aliases: ['btu per hour foot fahrenheit', 'thermal conductivity badlo'] },
  { id: 'cal-per-second-cm-celsius', slugPart: 'cal-per-second-cm-celsius', symbol: 'cal/(s·cm·°C)', name: { en: 'cal per Second cm Celsius', ur: 'کیلوری فی سیکنڈ سینٹی میٹر سیلسیس (cal/(s·cm·°C))' }, pluralName: { en: 'cal per Second cm Celsius', ur: 'کیلوری فی سیکنڈ سینٹی میٹر سیلسیس' }, factorToBase: 418.68, aliases: ['cal per second cm celsius', 'thermal conductivity badlo'] },
  { id: 'kcal-per-hour-meter-celsius', slugPart: 'kcal-per-hour-meter-celsius', symbol: 'kcal/(h·m·°C)', name: { en: 'kcal per Hour Meter Celsius', ur: 'کلو کیلوری فی گھنٹہ میٹر سیلسیس (kcal/(h·m·°C))' }, pluralName: { en: 'kcal per Hour Meter Celsius', ur: 'کلو کیلوری فی گھنٹہ میٹر سیلسیس' }, factorToBase: 1.163, aliases: ['kcal per hour meter celsius', 'thermal conductivity badlo'] },
] as const;

export const UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-thermal-conductivity',
  categorySlug: 'unit-conversion-thermal-conductivity',
  baseUnitId: 'watts-per-meter-kelvin',
  title: { en: 'Unit Conversion — Thermal Conductivity', ur: 'یونٹ تبدیلی — حرارتی موصلیت (Thermal Conductivity)' },
  units: UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNITS,
};
