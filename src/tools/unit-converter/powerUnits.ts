import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact Power units relative to 1 Watt (W).
 * - Horsepower (imperial/mechanical) = 745.699872 W exactly.
 * - Metric Horsepower (PS / DIN 66036) = 735.49875 W exactly (75 kgf·m/s).
 *   The two horsepower definitions are intentionally different.
 * - BTU per Hour = IT BTU (1055.05585262 J) / 3600 s = 0.2930710701722222 W.
 * - Calorie per Second = thermochemical calorie (4.184 J) / s = 4.184 W.
 * - Erg per Second = 1e-7 W.
 * - Foot Pound per Second = 1.3558179483314004 W (matching Energy step).
 * - Ton of Refrigeration = 12,000 BTU/h = 3516.8528420666664 W exactly.
 */
export const POWER_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'watt',
    slugPart: 'watt',
    symbol: 'W',
    name: { en: 'Watt', ur: 'واٹ' },
    pluralName: { en: 'Watts', ur: 'واٹ' },
    factorToBase: 1,
    aliases: ['watt', 'watts', 'w', 'vaat', 'wat', 'power badlo'],
  },
  {
    id: 'kilowatt',
    slugPart: 'kilowatt',
    symbol: 'kW',
    name: { en: 'Kilowatt', ur: 'کلو واٹ' },
    pluralName: { en: 'Kilowatts', ur: 'کلو واٹ' },
    factorToBase: 1000,
    aliases: [
      'kilowatt',
      'kilowatts',
      'kw',
      'kilo watt',
      'watt to kilowatt',
      'power badlo',
    ],
  },
  {
    id: 'megawatt',
    slugPart: 'megawatt',
    symbol: 'MW',
    name: { en: 'Megawatt', ur: 'میگا واٹ' },
    pluralName: { en: 'Megawatts', ur: 'میگا واٹ' },
    factorToBase: 1000000,
    aliases: ['megawatt', 'megawatts', 'mw', 'mega watt', 'power badlo'],
  },
  {
    id: 'horsepower',
    slugPart: 'horsepower',
    symbol: 'hp',
    name: { en: 'Horsepower', ur: 'ہارس پاور (امپیریل/میکینیکل)' },
    pluralName: { en: 'Horsepower', ur: 'ہارس پاور' },
    factorToBase: 745.699872,
    aliases: [
      'horsepower',
      'mechanical horsepower',
      'imperial horsepower',
      'hp',
      'bhp',
      'hp to watt',
      'hars power',
      'power badlo',
    ],
  },
  {
    id: 'metric-horsepower',
    slugPart: 'metric-horsepower',
    symbol: 'PS',
    name: { en: 'Metric Horsepower', ur: 'میٹرک ہارس پاور (PS)' },
    pluralName: { en: 'Metric Horsepower', ur: 'میٹرک ہارس پاور' },
    factorToBase: 735.49875,
    aliases: [
      'metric horsepower',
      'ps',
      'pferdestarke',
      'cv',
      'ch',
      'metric hp',
      '735.49875',
      'power badlo',
    ],
  },
  {
    id: 'btu-per-hour',
    slugPart: 'btu-per-hour',
    symbol: 'BTU/h',
    name: { en: 'BTU per Hour', ur: 'بی ٹی یو فی گھنٹہ' },
    pluralName: { en: 'BTU per Hour', ur: 'بی ٹی یو فی گھنٹہ' },
    factorToBase: 0.2930710701722222,
    aliases: [
      'btu per hour',
      'btu/h',
      'btu/hr',
      'btuh',
      'british thermal unit per hour',
      'ac btu',
      'power badlo',
    ],
  },
  {
    id: 'calorie-per-second',
    slugPart: 'calorie-per-second',
    symbol: 'cal/s',
    name: { en: 'Calorie per Second', ur: 'کیلوری فی سیکنڈ' },
    pluralName: { en: 'Calories per Second', ur: 'کیلوری فی سیکنڈ' },
    factorToBase: 4.184,
    aliases: [
      'calorie per second',
      'calories per second',
      'cal/s',
      'cal per sec',
      'thermochemical calorie per second',
      'power badlo',
    ],
  },
  {
    id: 'erg-per-second',
    slugPart: 'erg-per-second',
    symbol: 'erg/s',
    name: { en: 'Erg per Second', ur: 'ارگ فی سیکنڈ' },
    pluralName: { en: 'Ergs per Second', ur: 'ارگ فی سیکنڈ' },
    factorToBase: 0.0000001,
    aliases: ['erg per second', 'ergs per second', 'erg/s', 'erg/sec', 'power badlo'],
  },
  {
    id: 'foot-pound-per-second',
    slugPart: 'foot-pound-per-second',
    symbol: 'ft·lb/s',
    name: { en: 'Foot Pound per Second', ur: 'فٹ پاؤنڈ فی سیکنڈ' },
    pluralName: { en: 'Foot Pounds per Second', ur: 'فٹ پاؤنڈ فی سیکنڈ' },
    factorToBase: 1.3558179483314004,
    aliases: [
      'foot pound per second',
      'foot-pound per second',
      'foot pounds per second',
      'ft lb/s',
      'ft-lb/s',
      'ft·lb/s',
      'power badlo',
    ],
  },
  {
    id: 'ton-of-refrigeration',
    slugPart: 'ton-of-refrigeration',
    symbol: 'TR',
    name: { en: 'Ton of Refrigeration', ur: 'ٹن آف ریفریجریشن' },
    pluralName: { en: 'Tons of Refrigeration', ur: 'ٹن آف ریفریجریشن' },
    factorToBase: 3516.8528420666664,
    aliases: [
      'ton of refrigeration',
      'tons of refrigeration',
      'refrigeration ton',
      'tr',
      'rt',
      'ac ton',
      '12000 btu',
      'power badlo',
    ],
  },
] as const;

export const POWER_UNIT_TABLE: UnitTableDefinition = {
  id: 'power',
  categorySlug: 'power',
  baseUnitId: 'watt',
  title: {
    en: 'Power Units',
    ur: 'پاور (طاقت) کی اکائیاں',
  },
  units: POWER_UNITS,
};
