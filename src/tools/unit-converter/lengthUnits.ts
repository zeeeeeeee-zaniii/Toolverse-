import type { Lang } from '../../data/benchData.ts';
import { ANGLE_UNIT_TABLE } from './angleUnits.ts';
import { AREA_UNIT_TABLE } from './areaUnits.ts';
import { DATA_STORAGE_UNIT_TABLE } from './dataStorageUnits.ts';
import { DATA_TRANSFER_UNIT_TABLE } from './dataTransferUnits.ts';
import { ENERGY_UNIT_TABLE } from './energyUnits.ts';
import { MASS_WEIGHT_UNIT_TABLE } from './massWeightUnits.ts';
import { POWER_UNIT_TABLE } from './powerUnits.ts';
import { PRESSURE_UNIT_TABLE } from './pressureUnits.ts';
import { SPEED_UNIT_TABLE } from './speedUnits.ts';
import { TIME_UNIT_TABLE } from './timeUnits.ts';
import { VOLUME_UNIT_TABLE } from './volumeUnits.ts';

export interface UnitTableEntry {
  id: string;
  slugPart: string;
  symbol: string;
  name: Record<Lang, string>;
  pluralName: Record<Lang, string>;
  /** Exact multiplier converting 1 of this unit into the table's base unit (metre for length). */
  factorToBase: number;
  /** Optional affine offset for temperature-style units. */
  offset?: number;
  /** Optional reciprocal numerator for pace units (base speed v = paceNumerator / value; pace = paceNumerator / v). */
  paceNumerator?: number;
  aliases: string[];
}

export interface UnitTableDefinition {
  id: string;
  categorySlug: string;
  baseUnitId: string;
  title: Record<Lang, string>;
  units: readonly UnitTableEntry[];
}

/**
 * Exact SI & International length factors relative to 1 metre.
 * No rounded approximations are used anywhere in this table.
 */
export const LENGTH_UNITS: readonly UnitTableEntry[] = [
  {
    id: 'millimetre',
    slugPart: 'millimeter',
    symbol: 'mm',
    name: { en: 'Millimetre', ur: 'ملی میٹر' },
    pluralName: { en: 'Millimetres', ur: 'ملی میٹر' },
    factorToBase: 0.001,
    aliases: ['millimeter', 'millimeters', 'millimetre', 'millimetres', 'mm', 'mili meter', 'milimeter'],
  },
  {
    id: 'centimetre',
    slugPart: 'centimeter',
    symbol: 'cm',
    name: { en: 'Centimetre', ur: 'سینٹی میٹر' },
    pluralName: { en: 'Centimetres', ur: 'سینٹی میٹر' },
    factorToBase: 0.01,
    aliases: ['centimeter', 'centimeters', 'centimetre', 'centimetres', 'cm', 'senti meter', 'centi'],
  },
  {
    id: 'metre',
    slugPart: 'meter',
    symbol: 'm',
    name: { en: 'Metre', ur: 'میٹر' },
    pluralName: { en: 'Metres', ur: 'میٹر' },
    factorToBase: 1,
    aliases: ['meter', 'meters', 'metre', 'metres', 'm', 'mitar', 'meeter'],
  },
  {
    id: 'kilometre',
    slugPart: 'kilometer',
    symbol: 'km',
    name: { en: 'Kilometre', ur: 'کلومیٹر' },
    pluralName: { en: 'Kilometres', ur: 'کلومیٹر' },
    factorToBase: 1000,
    aliases: ['kilometer', 'kilometers', 'kilometre', 'kilometres', 'km', 'kilo meter', 'kilomiter'],
  },
  {
    id: 'inch',
    slugPart: 'inch',
    symbol: 'in',
    name: { en: 'Inch', ur: 'انچ' },
    pluralName: { en: 'Inches', ur: 'انچ' },
    factorToBase: 0.0254,
    aliases: ['inch', 'inches', 'in', 'inchs'],
  },
  {
    id: 'foot',
    slugPart: 'foot',
    symbol: 'ft',
    name: { en: 'Foot', ur: 'فٹ' },
    pluralName: { en: 'Feet', ur: 'فٹ' },
    factorToBase: 0.3048,
    aliases: ['foot', 'feet', 'ft', 'fut', 'phut'],
  },
  {
    id: 'yard',
    slugPart: 'yard',
    symbol: 'yd',
    name: { en: 'Yard', ur: 'گز (یارڈ)' },
    pluralName: { en: 'Yards', ur: 'گز (یارڈ)' },
    factorToBase: 0.9144,
    aliases: ['yard', 'yards', 'yd', 'gaz', 'gaj'],
  },
  {
    id: 'mile',
    slugPart: 'mile',
    symbol: 'mi',
    name: { en: 'Mile', ur: 'میل' },
    pluralName: { en: 'Miles', ur: 'میل' },
    factorToBase: 1609.344,
    aliases: ['mile', 'miles', 'mi', 'meel'],
  },
  {
    id: 'nautical-mile',
    slugPart: 'nautical-mile',
    symbol: 'nmi',
    name: { en: 'Nautical Mile', ur: 'بحری میل' },
    pluralName: { en: 'Nautical Miles', ur: 'بحری میل' },
    factorToBase: 1852,
    aliases: ['nautical mile', 'nautical miles', 'nmi', 'bahri meel', 'sea mile'],
  },
  {
    id: 'micrometre',
    slugPart: 'micrometer',
    symbol: 'μm',
    name: { en: 'Micrometre', ur: 'مائیکرو میٹر' },
    pluralName: { en: 'Micrometres', ur: 'مائیکرو میٹر' },
    factorToBase: 0.000001,
    aliases: ['micrometer', 'micrometers', 'micrometre', 'micrometres', 'um', 'micron', 'micro meter'],
  },
  {
    id: 'nanometre',
    slugPart: 'nanometer',
    symbol: 'nm',
    name: { en: 'Nanometre', ur: 'نینو میٹر' },
    pluralName: { en: 'Nanometres', ur: 'نینو میٹر' },
    factorToBase: 0.000000001,
    aliases: ['nanometer', 'nanometers', 'nanometre', 'nanometres', 'nm', 'nano meter'],
  },
  {
    id: 'light-year',
    slugPart: 'light-year',
    symbol: 'ly',
    name: { en: 'Light-Year', ur: 'نوری سال' },
    pluralName: { en: 'Light-Years', ur: 'نوری سال' },
    factorToBase: 9460730472580800,
    aliases: ['light year', 'light-year', 'light years', 'ly', 'noori saal', 'nuri saal'],
  },
] as const;

export const LENGTH_UNIT_TABLE: UnitTableDefinition = {
  id: 'length',
  categorySlug: 'length',
  baseUnitId: 'metre',
  title: {
    en: 'Length Units',
    ur: 'لمبائی کی اکائیاں',
  },
  units: LENGTH_UNITS,
};

export const UNIT_TABLES: Record<string, UnitTableDefinition> = {
  length: LENGTH_UNIT_TABLE,
  volume: VOLUME_UNIT_TABLE,
  'data-transfer': DATA_TRANSFER_UNIT_TABLE,
  angle: ANGLE_UNIT_TABLE,
  time: TIME_UNIT_TABLE,
  pressure: PRESSURE_UNIT_TABLE,
  'mass-weight': MASS_WEIGHT_UNIT_TABLE,
  energy: ENERGY_UNIT_TABLE,
  'data-storage': DATA_STORAGE_UNIT_TABLE,
  speed: SPEED_UNIT_TABLE,
  power: POWER_UNIT_TABLE,
  area: AREA_UNIT_TABLE,
};

export function formatConvertedNumber(value: number): string {
  if (!Number.isFinite(value)) return '0';
  if (Object.is(value, -0) || value === 0) return '0';

  const cleaned = Number(value.toPrecision(13));
  const abs = Math.abs(cleaned);
  if ((abs > 0 && abs < 1e-6) || abs >= 1e12) {
    return cleaned.toExponential(6).replace(/(\.\d*?[1-9])0+e/, '$1e').replace(/\.0+e/, 'e');
  }
  return String(cleaned);
}

export function convertUnitValue(
  value: number,
  from: UnitTableEntry,
  to: UnitTableEntry,
): number {
  if (from.paceNumerator !== undefined || to.paceNumerator !== undefined) {
    if (from.id === to.id) return value;
    if (!Number.isFinite(value) || value <= 0) {
      return Number.NaN;
    }
    const inBase =
      from.paceNumerator !== undefined
        ? from.paceNumerator / value
        : (value + (from.offset ?? 0)) * from.factorToBase;
    if (!Number.isFinite(inBase) || inBase <= 0) {
      return Number.NaN;
    }
    if (to.paceNumerator !== undefined) {
      return to.paceNumerator / inBase;
    }
    return inBase / to.factorToBase - (to.offset ?? 0);
  }
  const fromOffset = from.offset ?? 0;
  const toOffset = to.offset ?? 0;
  const inBase = (value + fromOffset) * from.factorToBase;
  return inBase / to.factorToBase - toOffset;
}
