import type { Lang } from '../../data/benchData.ts';
import type { UnitTableDefinition } from './lengthUnits.ts';

export const ANGLE_UNIT_TABLE: UnitTableDefinition = {
  id: 'angle',
  categorySlug: 'angle',
  title: { en: 'Angle Converters', ur: 'زاویہ کنورٹرز' },
  baseUnitId: 'radian',
  units: [
    {
      id: 'radian',
      slugPart: 'radian',
      symbol: 'rad',
      name: { en: 'Radian', ur: 'ریڈین' },
      pluralName: { en: 'Radians', ur: 'ریڈین' },
      factorToBase: 1,
      aliases: ['radian', 'radians', 'rad', 'redian'],
    },
    {
      id: 'degree',
      slugPart: 'degree',
      symbol: '°',
      name: { en: 'Degree', ur: 'درجہ' },
      pluralName: { en: 'Degrees', ur: 'درجے' },
      factorToBase: Math.PI / 180,
      aliases: ['degree', 'degrees', 'deg', '°', 'darja', 'darjay'],
    },
    {
      id: 'gradian',
      slugPart: 'gradian',
      symbol: 'gon',
      name: { en: 'Gradian', ur: 'گریڈین' },
      pluralName: { en: 'Gradians', ur: 'گریڈینز' },
      factorToBase: Math.PI / 200,
      aliases: ['gradian', 'gradians', 'grad', 'gon'],
    },
    {
      id: 'turn',
      slugPart: 'turn',
      symbol: 'turn',
      name: { en: 'Turn', ur: 'چکر' },
      pluralName: { en: 'Turns', ur: 'چکر' },
      factorToBase: 2 * Math.PI,
      aliases: ['turn', 'turns', 'chakkar'],
    },
    {
      id: 'revolution',
      slugPart: 'revolution',
      symbol: 'rev',
      name: { en: 'Revolution', ur: 'گردش (Revolution)' },
      pluralName: { en: 'Revolutions', ur: 'گردشیں' },
      factorToBase: 2 * Math.PI,
      aliases: ['revolution', 'revolutions', 'rev', 'gardish'],
    },
    {
      id: 'cycle',
      slugPart: 'cycle',
      symbol: 'cycle',
      name: { en: 'Cycle', ur: 'سائیکل' },
      pluralName: { en: 'Cycles', ur: 'سائیکلز' },
      factorToBase: 2 * Math.PI,
      aliases: ['cycle', 'cycles', 'chakkar'],
    },
    {
      id: 'milliradian',
      slugPart: 'milliradian',
      symbol: 'mrad',
      name: { en: 'Milliradian', ur: 'ملہ ریڈین' },
      pluralName: { en: 'Milliradians', ur: 'ملہ ریڈین' },
      factorToBase: 0.001,
      aliases: ['milliradian', 'milliradians', 'mrad'],
    },
    {
      id: 'microradian',
      slugPart: 'microradian',
      symbol: 'µrad',
      name: { en: 'Microradian', ur: 'مائکرو ریڈین' },
      pluralName: { en: 'Microradians', ur: 'مائکرو ریڈین' },
      factorToBase: 0.000001,
      aliases: ['microradian', 'microradians', 'urad'],
    },
    {
      id: 'arcminute',
      slugPart: 'arcminute',
      symbol: '′',
      name: { en: 'Arcminute', ur: 'آرک منٹ' },
      pluralName: { en: 'Arcminutes', ur: 'آرک منٹس' },
      factorToBase: Math.PI / 10800,
      aliases: ['arcminute', 'arcminutes', 'arcmin', 'minute of arc', 'min'],
    },
    {
      id: 'arcsecond',
      slugPart: 'arcsecond',
      symbol: '″',
      name: { en: 'Arcsecond', ur: 'آرک سیکنڈ' },
      pluralName: { en: 'Arcseconds', ur: 'آرک سیکنڈز' },
      factorToBase: Math.PI / 648000,
      aliases: ['arcsecond', 'arcseconds', 'arcsec', 'second of arc', 'sec'],
    },
    {
      id: 'quadrant',
      slugPart: 'quadrant',
      symbol: 'quad',
      name: { en: 'Quadrant', ur: 'کوڈرنٹ (ربع)' },
      pluralName: { en: 'Quadrants', ur: 'کوڈرنٹس' },
      factorToBase: Math.PI / 2,
      aliases: ['quadrant', 'quadrants', 'quad', 'ruba'],
    },
    {
      id: 'sextant',
      slugPart: 'sextant',
      symbol: 'sextant',
      name: { en: 'Sextant', ur: 'سیکسٹنٹ' },
      pluralName: { en: 'Sextants', ur: 'سیکسٹنٹس' },
      factorToBase: Math.PI / 3,
      aliases: ['sextant', 'sextants'],
    },
    {
      id: 'octant',
      slugPart: 'octant',
      symbol: 'octant',
      name: { en: 'Octant', ur: 'آکٹنٹ' },
      pluralName: { en: 'Octants', ur: 'آکٹنٹس' },
      factorToBase: Math.PI / 4,
      aliases: ['octant', 'octants'],
    },
    {
      id: 'sign',
      slugPart: 'sign',
      symbol: 'sign',
      name: { en: 'Sign (Zodiac)', ur: 'برج (Sign)' },
      pluralName: { en: 'Signs', ur: 'بروج' },
      factorToBase: Math.PI / 6,
      aliases: ['sign', 'signs', 'zodiac sign', 'burj'],
    },
    {
      id: 'mil',
      slugPart: 'mil',
      symbol: 'mil',
      name: { en: 'Mil (NATO)', ur: 'مل (NATO Mil)' },
      pluralName: { en: 'Mils', ur: 'ملز' },
      factorToBase: Math.PI / 3200,
      aliases: ['mil', 'mils', 'nato mil'],
    },
  ],
};

const FULL_UNITS = new Set([
  'cycle',
  'microradian',
  'mil',
  'milliradian',
  'octant',
  'revolution',
  'sign',
]);

export function generateAnglePairTools(extraKeywords: string[] = []) {
  const generated = [];
  const unitsMap = new Map(ANGLE_UNIT_TABLE.units.map((u) => [u.slugPart, u]));

  for (const fromUnit of ANGLE_UNIT_TABLE.units) {
    const isFull = FULL_UNITS.has(fromUnit.slugPart);
    for (const toUnit of ANGLE_UNIT_TABLE.units) {
      if (fromUnit.id === toUnit.id) continue;
      if (!isFull && !FULL_UNITS.has(toUnit.slugPart)) {
        continue;
      }
      generated.push({
        table: ANGLE_UNIT_TABLE,
        categoryId: 'cat-angle',
        fromUnit,
        toUnit,
        extraKeywords,
      });
    }
  }
  return generated;
}
