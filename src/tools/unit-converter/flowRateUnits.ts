import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 8-unit Unit Conversion — Flow Rate table relative to 1 Cubic Meter per Second (m³/s):
 * - Full 8 × 7 = 56 ordered pair converters.
 * - Barrels per Day is pinned strictly to the oil barrel = 42 US gallons = 158.987294928 L exactly
 *   (1 bbl/day = 0.0000018401307283333331 m³/s).
 * - Gallons per Minute uses the US gallon pin (3.785411784 L) = 0.0000630901964 m³/s.
 * - Cubic Feet per Second and Cubic Feet per Minute differ by factor of 60.
 */
export const UNIT_CONVERSION_FLOW_RATE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'cubic-meters-per-second',
    slugPart: 'cubic-meters-per-second',
    symbol: 'm³/s',
    name: { en: 'Cubic Meters per Second', ur: 'مکعب میٹر فی سیکنڈ (m³/s)' },
    pluralName: { en: 'Cubic Meters per Second', ur: 'مکعب میٹر فی سیکنڈ' },
    factorToBase: 1,
    aliases: [
      'cubic meters per second',
      'cubic metre per second',
      'm3/s',
      'm3 per s',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'liters-per-second',
    slugPart: 'liters-per-second',
    symbol: 'L/s',
    name: { en: 'Liters per Second', ur: 'لیٹر فی سیکنڈ (L/s)' },
    pluralName: { en: 'Liters per Second', ur: 'لیٹر فی سیکنڈ' },
    factorToBase: 0.001,
    aliases: [
      'liters per second',
      'litres per second',
      'l/s',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'liters-per-minute',
    slugPart: 'liters-per-minute',
    symbol: 'L/min',
    name: { en: 'Liters per Minute', ur: 'لیٹر فی منٹ (L/min)' },
    pluralName: { en: 'Liters per Minute', ur: 'لیٹر فی منٹ' },
    factorToBase: 0.000016666666666666667,
    aliases: [
      'liters per minute',
      'litres per minute',
      'lpm',
      'l/min',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'milliliters-per-second',
    slugPart: 'milliliters-per-second',
    symbol: 'mL/s',
    name: { en: 'Milliliters per Second', ur: 'ملی لیٹر فی سیکنڈ (mL/s)' },
    pluralName: { en: 'Milliliters per Second', ur: 'ملی لیٹر فی سیکنڈ' },
    factorToBase: 0.000001,
    aliases: [
      'milliliters per second',
      'millilitres per second',
      'ml/s',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'cubic-feet-per-second',
    slugPart: 'cubic-feet-per-second',
    symbol: 'cu ft/s',
    name: { en: 'Cubic Feet per Second', ur: 'مکعب فٹ فی سیکنڈ (cu ft/s)' },
    pluralName: { en: 'Cubic Feet per Second', ur: 'مکعب فٹ فی سیکنڈ' },
    factorToBase: 0.028316846592,
    aliases: [
      'cubic feet per second',
      'cfs',
      'cu ft/s',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'cubic-feet-per-minute',
    slugPart: 'cubic-feet-per-minute',
    symbol: 'cfm',
    name: { en: 'Cubic Feet per Minute', ur: 'مکعب فٹ فی منٹ (cfm)' },
    pluralName: { en: 'Cubic Feet per Minute', ur: 'مکعب فٹ فی منٹ' },
    factorToBase: 0.0004719474432,
    aliases: [
      'cubic feet per minute',
      'cfm',
      'cu ft/min',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'gallons-per-minute',
    slugPart: 'gallons-per-minute',
    symbol: 'gpm',
    name: { en: 'Gallons per Minute', ur: 'گیلن فی منٹ (امریکی gpm)' },
    pluralName: { en: 'Gallons per Minute (US gallon)', ur: 'امریکی گیلن فی منٹ' },
    factorToBase: 0.0000630901964,
    aliases: [
      'gallons per minute',
      'gpm',
      'us gallons per minute',
      'flow rate badlo',
      'bahaao',
    ],
  },
  {
    id: 'barrels-per-day',
    slugPart: 'barrels-per-day',
    symbol: 'bbl/day',
    name: { en: 'Barrels per Day', ur: 'بیرل فی دن (oil barrel bbl/day)' },
    pluralName: { en: 'Barrels per Day (oil barrel 42 US gal)', ur: 'بیرل فی دن (تیل کا بیرل)' },
    factorToBase: 0.0000018401307283333331,
    aliases: [
      'barrels per day',
      'bpd',
      'bbl/day',
      'oil barrel per day',
      'flow rate badlo',
      'bahaao',
    ],
  },
] as const;

export const UNIT_CONVERSION_FLOW_RATE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-flow-rate',
  categorySlug: 'unit-conversion-flow-rate',
  baseUnitId: 'cubic-meters-per-second',
  title: {
    en: 'Unit Conversion — Flow Rate',
    ur: 'یونٹ تبدیلی — فلو ریٹ (Flow Rate)',
  },
  units: UNIT_CONVERSION_FLOW_RATE_UNITS,
};
