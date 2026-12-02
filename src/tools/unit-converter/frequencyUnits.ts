import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 8-unit Unit Conversion — Frequency table relative to 1 Hertz (Hz):
 * - Full 8 × 7 = 56 ordered pair converters.
 * - 1 RPM = 1/60 Hz exact (0.016666666666666666; 60 RPM = 1 Hz).
 * - 1 Radian per Second = 1/(2π) Hz exact (0.15915494309189535; 1 Hz = 6.283185307179586 rad/s).
 * - 1 Degree per Second = 1/360 Hz exact (0.0027777777777777778; 360 °/s = 1 Hz).
 * - RPM, Radians per Second, and Degrees per Second are angular-frequency units.
 */
export const UNIT_CONVERSION_FREQUENCY_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'hertz',
    slugPart: 'hertz',
    symbol: 'Hz',
    name: { en: 'Hertz', ur: 'ہرٹز (Hertz)' },
    pluralName: { en: 'Hertz', ur: 'ہرٹز' },
    factorToBase: 1,
    aliases: ['hertz', 'hz', 'cycle per second', 'cps', 'frequency badlo', 'tawatur'],
  },
  {
    id: 'kilohertz',
    slugPart: 'kilohertz',
    symbol: 'kHz',
    name: { en: 'Kilohertz', ur: 'کلو ہرٹز (kHz)' },
    pluralName: { en: 'Kilohertz', ur: 'کلو ہرٹز' },
    factorToBase: 1000,
    aliases: ['kilohertz', 'khz', 'kilo hertz', 'frequency badlo', 'tawatur'],
  },
  {
    id: 'megahertz',
    slugPart: 'megahertz',
    symbol: 'MHz',
    name: { en: 'Megahertz', ur: 'میگا ہرٹز (MHz)' },
    pluralName: { en: 'Megahertz', ur: 'میگا ہرٹز' },
    factorToBase: 1000000,
    aliases: ['megahertz', 'mhz', 'mega hertz', 'frequency badlo', 'tawatur'],
  },
  {
    id: 'gigahertz',
    slugPart: 'gigahertz',
    symbol: 'GHz',
    name: { en: 'Gigahertz', ur: 'گیگا ہرٹز (GHz)' },
    pluralName: { en: 'Gigahertz', ur: 'گیگا ہرٹز' },
    factorToBase: 1000000000,
    aliases: ['gigahertz', 'ghz', 'giga hertz', 'frequency badlo', 'tawatur'],
  },
  {
    id: 'terahertz',
    slugPart: 'terahertz',
    symbol: 'THz',
    name: { en: 'Terahertz', ur: 'ٹیرا ہرٹز (THz)' },
    pluralName: { en: 'Terahertz', ur: 'ٹیرا ہرٹز' },
    factorToBase: 1000000000000,
    aliases: ['terahertz', 'thz', 'tera hertz', 'frequency badlo', 'tawatur'],
  },
  {
    id: 'rpm',
    slugPart: 'rpm',
    symbol: 'RPM',
    name: { en: 'RPM', ur: 'آر پی ایم (RPM)' },
    pluralName: { en: 'RPM', ur: 'آر پی ایم' },
    factorToBase: 0.016666666666666666,
    aliases: [
      'rpm',
      'revolutions per minute',
      'revolution per minute',
      'rotations per minute',
      'angular frequency',
      'frequency badlo',
      'chakkar fi minute',
    ],
  },
  {
    id: 'radians-per-second',
    slugPart: 'radians-per-second',
    symbol: 'rad/s',
    name: { en: 'Radians per Second', ur: 'ریڈین فی سیکنڈ (rad/s)' },
    pluralName: { en: 'Radians per Second', ur: 'ریڈین فی سیکنڈ' },
    factorToBase: 0.15915494309189535,
    aliases: [
      'radians per second',
      'radian per second',
      'rad/s',
      'rads',
      'angular frequency',
      'frequency badlo',
    ],
  },
  {
    id: 'degrees-per-second',
    slugPart: 'degrees-per-second',
    symbol: '°/s',
    name: { en: 'Degrees per Second', ur: 'ڈگری فی سیکنڈ (°/s)' },
    pluralName: { en: 'Degrees per Second', ur: 'ڈگری فی سیکنڈ' },
    factorToBase: 0.0027777777777777778,
    aliases: [
      'degrees per second',
      'degree per second',
      'deg/s',
      'degs',
      'angular frequency',
      'frequency badlo',
    ],
  },
] as const;

export const UNIT_CONVERSION_FREQUENCY_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-frequency',
  categorySlug: 'unit-conversion-frequency',
  baseUnitId: 'hertz',
  title: {
    en: 'Unit Conversion — Frequency',
    ur: 'یونٹ تبدیلی — تعدد (Frequency)',
  },
  units: UNIT_CONVERSION_FREQUENCY_UNITS,
};
