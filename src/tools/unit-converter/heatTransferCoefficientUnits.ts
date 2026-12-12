import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 3-unit Unit Conversion — Heat Transfer Coefficient table relative to 1 Watts per sq Meter Kelvin:
 * - Full 3 × 2 = 6 ordered pair converters.
 * - BTU = BTU(IT) (1055.05585262 J exactly); cal = International Table calorie cal_IT (4.1868 J exactly — pinned, distinct from thermochemical cal_th 4.184 J); 1 ft = 0.3048 m exactly (1 sq ft = 0.09290304 sq m); °F interval = 5/9 K, °C interval = 1 K. Hence 1 BTU/(h·ft²·°F) = 1055.05585262/3600/0.09290304/(5/9) = 5.678263341113488 W/(m²·K) and 1 cal/(s·cm²·°C) = 4.1868/0.0001 = 41868 W/(m²·K) exactly.
 */
export const UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNITS: readonly UnitTableEntry[] = [
  { id: 'watts-per-sq-meter-kelvin', slugPart: 'watts-per-sq-meter-kelvin', symbol: 'W/(m²·K)', name: { en: 'Watts per sq Meter Kelvin', ur: 'واٹ فی مربع میٹر کیلون (W/(m²·K))' }, pluralName: { en: 'Watts per sq Meter Kelvin', ur: 'واٹ فی مربع میٹر کیلون' }, factorToBase: 1, aliases: ['watts per sq meter kelvin', 'heat transfer coefficient badlo'] },
  { id: 'btu-per-hour-sq-foot-fahrenheit', slugPart: 'btu-per-hour-sq-foot-fahrenheit', symbol: 'BTU/(h·ft²·°F)', name: { en: 'BTU per Hour sq Foot Fahrenheit', ur: 'بی ٹی یو فی گھنٹہ مربع فٹ فارن ہائیٹ (BTU/(h·ft²·°F))' }, pluralName: { en: 'BTU per Hour sq Foot Fahrenheit', ur: 'بی ٹی یو فی گھنٹہ مربع فٹ فارن ہائیٹ' }, factorToBase: 5.678263341113488, aliases: ['btu per hour sq foot fahrenheit', 'heat transfer coefficient badlo'] },
  { id: 'cal-per-second-sq-cm-celsius', slugPart: 'cal-per-second-sq-cm-celsius', symbol: 'cal/(s·cm²·°C)', name: { en: 'cal per Second sq cm Celsius', ur: 'کیلوری فی سیکنڈ مربع سینٹی میٹر سیلسیئس (cal/(s·cm²·°C))' }, pluralName: { en: 'cal per Second sq cm Celsius', ur: 'کیلوری فی سیکنڈ مربع سینٹی میٹر سیلسیئس' }, factorToBase: 41868, aliases: ['cal per second sq cm celsius', 'heat transfer coefficient badlo'] },
] as const;

export const UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-heat-transfer-coefficient',
  categorySlug: 'unit-conversion-heat-transfer-coefficient',
  baseUnitId: 'watts-per-sq-meter-kelvin',
  title: { en: 'Unit Conversion — Heat Transfer Coefficient', ur: 'یونٹ تبدیلی — حرارت منتقلی گتانک (Heat Transfer Coefficient)' },
  units: UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNITS,
};
