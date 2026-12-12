import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 2-unit Unit Conversion — Power Density table relative to 1 Watts per sq Meter:
 * - 2 ordered pair converters from the verified CSV (TV-T-6387–TV-T-6388).
 * - Base = Watts per sq Meter: BTU = BTU(IT) (1055.05585262 J exactly), 1 ft = 0.3048 m exactly; hence 1 BTU per Hour sq Foot = 1055.05585262/3600/0.09290304 = 3.154590745062146 Watts per sq Meter.
 */
export const UNIT_CONVERSION_POWER_DENSITY_UNITS: readonly UnitTableEntry[] = [
  { id: 'watts-per-sq-meter', slugPart: 'watts-per-sq-meter', symbol: 'W/m²', name: { en: 'Watts per sq Meter', ur: 'واٹ فی مربع میٹر (W/m²)' }, pluralName: { en: 'Watts per sq Meter', ur: 'واٹ فی مربع میٹر' }, factorToBase: 1, aliases: ['watts per sq meter', 'power density badlo'] },
  { id: 'btu-per-hour-sq-foot', slugPart: 'btu-per-hour-sq-foot', symbol: 'BTU/(h·ft²)', name: { en: 'BTU per Hour sq Foot', ur: 'بی ٹی یو فی گھنٹہ مربع فٹ (BTU/(h·ft²))' }, pluralName: { en: 'BTU per Hour sq Foot', ur: 'بی ٹی یو فی گھنٹہ مربع فٹ' }, factorToBase: 3.154590745062146, aliases: ['btu per hour sq foot', 'power density badlo'] },
] as const;

export const UNIT_CONVERSION_POWER_DENSITY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-power-density',
  categorySlug: 'unit-conversion-power-density',
  baseUnitId: 'watts-per-sq-meter',
  title: { en: 'Unit Conversion — Power Density', ur: 'یونٹ تبدیلی — طاقت کثافت (Power Density)' },
  units: UNIT_CONVERSION_POWER_DENSITY_UNITS,
};
