import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact Torque units relative to 1 Newton Meter (N·m) (12 entries):
 * - FULL units (5): Millinewton Meter, Kilogram Meter, Kilogram Centimeter, Inch Pound, Gram Centimeter.
 * - PARTIAL units (7): Newton Meter, Kilonewton Meter, Dyne Centimeter, Foot Pound, Pound Foot, Pound Inch, Ounce Inch.
 * - 55 full pairs + 35 partial pairs = 90 asymmetric torque converters.
 */
export const TORQUE_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'newton-meter',
    slugPart: 'newton-meter',
    symbol: 'N·m',
    name: { en: 'Newton Meter', ur: 'نیوٹن میٹر' },
    pluralName: { en: 'Newton Meters', ur: 'نیوٹن میٹر' },
    factorToBase: 1,
    aliases: ['newton meter', 'newton meters', 'n m', 'nm', 'torque badlo'],
  },
  {
    id: 'kilonewton-meter',
    slugPart: 'kilonewton-meter',
    symbol: 'kN·m',
    name: { en: 'Kilonewton Meter', ur: 'کلو نیوٹن میٹر' },
    pluralName: { en: 'Kilonewton Meters', ur: 'کلو نیوٹن میٹر' },
    factorToBase: 1000,
    aliases: ['kilonewton meter', 'kilonewton meters', 'kn m', 'knm', 'torque badlo'],
  },
  {
    id: 'millinewton-meter',
    slugPart: 'millinewton-meter',
    symbol: 'mN·m',
    name: { en: 'Millinewton Meter', ur: 'ملی نیوٹن میٹر' },
    pluralName: { en: 'Millinewton Meters', ur: 'ملی نیوٹن میٹر' },
    factorToBase: 0.001,
    aliases: ['millinewton meter', 'millinewton meters', 'mn m', 'mnm', 'torque badlo'],
  },
  {
    id: 'dyne-centimeter',
    slugPart: 'dyne-centimeter',
    symbol: 'dyn·cm',
    name: { en: 'Dyne Centimeter', ur: 'ڈائن سینٹی میٹر' },
    pluralName: { en: 'Dyne Centimeters', ur: 'ڈائن سینٹی میٹر' },
    factorToBase: 0.0000001,
    aliases: ['dyne centimeter', 'dyne centimetres', 'dyn cm', 'torque badlo'],
  },
  {
    id: 'kilogram-meter',
    slugPart: 'kilogram-meter',
    symbol: 'kgf·m',
    name: { en: 'Kilogram Meter', ur: 'کلوگرام میٹر (kgf·m)' },
    pluralName: { en: 'Kilogram Meters', ur: 'کلوگرام میٹر' },
    factorToBase: 9.80665,
    aliases: [
      'kilogram meter',
      'kilogram meters',
      'kilogram force meter',
      'kilogram-force-meter',
      'kgf m',
      'kgm',
      'kgf·m',
      'torque badlo',
    ],
  },
  {
    id: 'gram-centimeter',
    slugPart: 'gram-centimeter',
    symbol: 'g·cm',
    name: { en: 'Gram Centimeter', ur: 'گرام سینٹی میٹر' },
    pluralName: { en: 'Gram Centimeters', ur: 'گرام سینٹی میٹر' },
    factorToBase: 0.0000980665,
    aliases: ['gram centimeter', 'gram centimetres', 'g cm', 'gcm', 'torque badlo'],
  },
  {
    id: 'kilogram-centimeter',
    slugPart: 'kilogram-centimeter',
    symbol: 'kg·cm',
    name: { en: 'Kilogram Centimeter', ur: 'کلوگرام سینٹی میٹر' },
    pluralName: { en: 'Kilogram Centimeters', ur: 'کلوگرام سینٹی میٹر' },
    factorToBase: 0.0980665,
    aliases: ['kilogram centimeter', 'kilogram centimetres', 'kg cm', 'kgcm', 'torque badlo'],
  },
  {
    id: 'foot-pound',
    slugPart: 'foot-pound',
    symbol: 'ft·lbf',
    name: { en: 'Foot Pound', ur: 'فٹ پاؤنڈ (ft·lbf)' },
    pluralName: { en: 'Foot Pounds', ur: 'فٹ پاؤنڈ' },
    factorToBase: 1.3558179483314004,
    aliases: ['foot pound', 'foot pounds', 'ft lbf', 'ftlb', 'ft-lb', 'torque badlo'],
  },
  {
    id: 'pound-foot',
    slugPart: 'pound-foot',
    symbol: 'lbf·ft',
    name: { en: 'Pound Foot', ur: 'پاؤنڈ فٹ (lbf·ft)' },
    pluralName: { en: 'Pound Feet', ur: 'پاؤنڈ فٹ' },
    factorToBase: 1.3558179483314004,
    aliases: ['pound foot', 'pound feet', 'lbf ft', 'lbf-ft', 'torque badlo'],
  },
  {
    id: 'inch-pound',
    slugPart: 'inch-pound',
    symbol: 'in·lbf',
    name: { en: 'Inch Pound', ur: 'انچ پاؤنڈ (in·lbf)' },
    pluralName: { en: 'Inch Pounds', ur: 'انچ پاؤنڈ' },
    factorToBase: 0.1129848290276167,
    aliases: ['inch pound', 'inch pounds', 'in lbf', 'inlb', 'in-lb', 'torque badlo'],
  },
  {
    id: 'pound-inch',
    slugPart: 'pound-inch',
    symbol: 'lbf·in',
    name: { en: 'Pound Inch', ur: 'پاؤنڈ انچ (lbf·in)' },
    pluralName: { en: 'Pound Inches', ur: 'پاؤنڈ انچ' },
    factorToBase: 0.1129848290276167,
    aliases: ['pound inch', 'pound inches', 'lbf in', 'lbf-in', 'torque badlo'],
  },
  {
    id: 'ounce-inch',
    slugPart: 'ounce-inch',
    symbol: 'oz·in',
    name: { en: 'Ounce Inch', ur: 'اونس انچ (oz·in)' },
    pluralName: { en: 'Ounce Inches', ur: 'اونس انچ' },
    factorToBase: 0.007061551814226044,
    aliases: ['ounce inch', 'ounce inches', 'oz in', 'ozin', 'torque badlo'],
  },
] as const;

export const TORQUE_UNIT_TABLE: UnitTableDefinition = {
  id: 'torque',
  categorySlug: 'torque',
  baseUnitId: 'newton-meter',
  title: {
    en: 'Torque Units',
    ur: 'ٹর্ক (گھماؤ کی قوت) کی اکائیاں',
  },
  units: TORQUE_UNITS,
};
