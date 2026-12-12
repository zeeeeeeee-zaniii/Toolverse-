import type { Lang } from '../../data/benchData.ts';
import { ANGLE_UNIT_TABLE } from './angleUnits.ts';
import { AREA_UNIT_TABLE } from './areaUnits.ts';
import { CURRENCY_UNIT_TABLE } from './currencyUnits.ts';
import { DATA_STORAGE_UNIT_TABLE } from './dataStorageUnits.ts';
import { DATA_TRANSFER_UNIT_TABLE } from './dataTransferUnits.ts';
import { UNIT_CONVERSION_DENSITY_UNIT_TABLE } from './densityUnits.ts';
import { UNIT_CONVERSION_FLOW_RATE_UNIT_TABLE } from './flowRateUnits.ts';
import { ELECTRIC_CURRENT_UNIT_TABLE } from './electricCurrentUnits.ts';
import { ENERGY_UNIT_TABLE } from './energyUnits.ts';
import { UNIT_CONVERSION_FORCE_UNIT_TABLE } from './forceUnits.ts';
import { UNIT_CONVERSION_FREQUENCY_UNIT_TABLE } from './frequencyUnits.ts';
import { LUMINANCE_UNIT_TABLE } from './luminanceUnits.ts';
import { MASS_WEIGHT_UNIT_TABLE } from './massWeightUnits.ts';
import { PAPER_SIZE_UNIT_TABLE } from './paperSizeUnits.ts';
import { POWER_UNIT_TABLE } from './powerUnits.ts';
import { PRESSURE_UNIT_TABLE } from './pressureUnits.ts';
import { SPEED_UNIT_TABLE } from './speedUnits.ts';
import { UNIT_CONVERSION_TEMPERATURE_UNIT_TABLE } from './temperatureUnits.ts';
import { TIME_UNIT_TABLE } from './timeUnits.ts';
import { TIME_ZONE_UNIT_TABLE } from './timeZoneUnits.ts';
import { TORQUE_UNIT_TABLE } from './torqueUnits.ts';
import { UNIT_CONVERSION_ACCELERATION_UNIT_TABLE } from './accelerationUnits.ts';
import { UNIT_CONVERSION_CAPACITANCE_UNIT_TABLE } from './capacitanceUnits.ts';
import { UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNIT_TABLE } from './dynamicViscosityUnits.ts';
import { UNIT_CONVERSION_ELECTRIC_CHARGE_UNIT_TABLE } from './electricChargeUnits.ts';
import { UNIT_CONVERSION_MAGNETIC_FLUX_UNIT_TABLE } from './magneticFluxUnits.ts';
import { UNIT_CONVERSION_MASS_FLOW_RATE_UNIT_TABLE } from './massFlowRateUnits.ts';
import { UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNIT_TABLE } from './electricVoltageUnits.ts';
import { UNIT_CONVERSION_MOLAR_AMOUNT_UNIT_TABLE } from './molarAmountUnits.ts';
import { UNIT_CONVERSION_RADIATION_DOSE_UNIT_TABLE } from './radiationDoseUnits.ts';
import { UNIT_CONVERSION_TYPOGRAPHY_UNIT_TABLE } from './typographyUnits.ts';
import { UNIT_CONVERSION_FUEL_ECONOMY_UNIT_TABLE } from './fuelEconomyUnits.ts';
import { UNIT_CONVERSION_CONDUCTANCE_UNIT_TABLE } from './conductanceUnits.ts';
import { UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNIT_TABLE } from './electricResistanceUnits.ts';
import { UNIT_CONVERSION_INDUCTANCE_UNIT_TABLE } from './inductanceUnits.ts';
import { UNIT_CONVERSION_ELECTRIC_FIELD_UNIT_TABLE } from './electricFieldUnits.ts';
import { UNIT_CONVERSION_WAVE_NUMBER_UNIT_TABLE } from './waveNumberUnits.ts';
import { UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNIT_TABLE } from './thermalConductivityUnits.ts';
import { UNIT_CONVERSION_SURFACE_TENSION_UNIT_TABLE } from './surfaceTensionUnits.ts';
import { UNIT_CONVERSION_SPECIFIC_VOLUME_UNIT_TABLE } from './specificVolumeUnits.ts';
import { UNIT_CONVERSION_MOMENT_OF_INERTIA_UNIT_TABLE } from './momentOfInertiaUnits.ts';
import { UNIT_CONVERSION_SPECIFIC_HEAT_UNIT_TABLE } from './specificHeatUnits.ts';
import { UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNIT_TABLE } from './heatTransferCoefficientUnits.ts';
import { UNIT_CONVERSION_MOLAR_VOLUME_UNIT_TABLE } from './molarVolumeUnits.ts';
import { UNIT_CONVERSION_ANGULAR_MOMENTUM_UNIT_TABLE } from './angularMomentumUnits.ts';
import { UNIT_CONVERSION_IMPULSE_UNIT_TABLE } from './impulseUnits.ts';
import { UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNIT_TABLE } from './magneticFieldStrengthUnits.ts';
import { UNIT_CONVERSION_ENERGY_DENSITY_UNIT_TABLE } from './energyDensityUnits.ts';
import { UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNIT_TABLE } from './engineDisplacementUnits.ts';
import { UNIT_CONVERSION_COOKING_VOLUME_UNIT_TABLE } from './cookingVolumeUnits.ts';
import { UNIT_CONVERSION_POWER_DENSITY_UNIT_TABLE } from './powerDensityUnits.ts';
import { UNIT_CONVERSION_CHOLESTEROL_UNIT_TABLE } from './cholesterolUnits.ts';
import { UNIT_CONVERSION_BLOOD_GLUCOSE_UNIT_TABLE } from './bloodGlucoseUnits.ts';
import { UNIT_CONVERSION_SCREEN_SIZE_UNIT_TABLE } from './screenSizeUnits.ts';
import { UNIT_CONVERSION_TORQUE_UNIT_TABLE } from './unitConversionTorqueUnits.ts';
import { VOLUME_UNIT_TABLE } from './volumeUnits.ts';

export interface UnitTableEntry {
  id: string;
  slugPart: string;
  symbol: string;
  name: Record<'en' | 'ur', string> & Partial<Record<Lang, string>>;
  pluralName: Record<'en' | 'ur', string> & Partial<Record<Lang, string>>;
  /** Exact multiplier converting 1 of this unit into the table's base unit (metre for length). */
  factorToBase: number;
  /** Optional affine offset for linear-offset units. */
  offset?: number;
  /** Optional formula-mode transform converting value -> base unit (e.g., toCelsius). */
  toBase?: (value: number) => number;
  /** Optional formula-mode transform converting base unit -> value (e.g., fromCelsius). */
  fromBase?: (baseValue: number) => number;
  /** Optional reciprocal numerator for pace units (base speed v = paceNumerator / value; pace = paceNumerator / v). */
  paceNumerator?: number;
  /** Optional IANA time zone identifier for DST-aware time zone conversion tables. */
  timeZone?: string;
  /** Optional bilingual zone/DST convention notes. */
  zoneNotes?: Record<'en' | 'ur', string> & Partial<Record<Lang, string>>;
  aliases: string[];
}

export interface UnitTableDefinition {
  id: string;
  categorySlug: string;
  baseUnitId: string;
  title: Record<'en' | 'ur', string> & Partial<Record<Lang, string>>;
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
  'time-zone': TIME_ZONE_UNIT_TABLE,
  pressure: PRESSURE_UNIT_TABLE,
  'mass-weight': MASS_WEIGHT_UNIT_TABLE,
  energy: ENERGY_UNIT_TABLE,
  'data-storage': DATA_STORAGE_UNIT_TABLE,
  speed: SPEED_UNIT_TABLE,
  power: POWER_UNIT_TABLE,
  area: AREA_UNIT_TABLE,
  torque: TORQUE_UNIT_TABLE,
  'unit-conversion-torque': UNIT_CONVERSION_TORQUE_UNIT_TABLE,
  luminance: LUMINANCE_UNIT_TABLE,
  currency: CURRENCY_UNIT_TABLE,
  'unit-conversion-paper-size': PAPER_SIZE_UNIT_TABLE,
  'electric-current': ELECTRIC_CURRENT_UNIT_TABLE,
  'unit-conversion-frequency': UNIT_CONVERSION_FREQUENCY_UNIT_TABLE,
  'unit-conversion-temperature': UNIT_CONVERSION_TEMPERATURE_UNIT_TABLE,
  'unit-conversion-force': UNIT_CONVERSION_FORCE_UNIT_TABLE,
  'unit-conversion-density': UNIT_CONVERSION_DENSITY_UNIT_TABLE,
  'unit-conversion-flow-rate': UNIT_CONVERSION_FLOW_RATE_UNIT_TABLE,
  'unit-conversion-screen-size': UNIT_CONVERSION_SCREEN_SIZE_UNIT_TABLE,
  'unit-conversion-acceleration': UNIT_CONVERSION_ACCELERATION_UNIT_TABLE,
  'unit-conversion-capacitance': UNIT_CONVERSION_CAPACITANCE_UNIT_TABLE,
  'unit-conversion-dynamic-viscosity': UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNIT_TABLE,
  'unit-conversion-electric-charge': UNIT_CONVERSION_ELECTRIC_CHARGE_UNIT_TABLE,
  'unit-conversion-magnetic-flux': UNIT_CONVERSION_MAGNETIC_FLUX_UNIT_TABLE,
  'unit-conversion-mass-flow-rate': UNIT_CONVERSION_MASS_FLOW_RATE_UNIT_TABLE,
  'unit-conversion-electric-voltage': UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNIT_TABLE,
  'unit-conversion-molar-amount': UNIT_CONVERSION_MOLAR_AMOUNT_UNIT_TABLE,
  'unit-conversion-radiation-dose': UNIT_CONVERSION_RADIATION_DOSE_UNIT_TABLE,
  'unit-conversion-typography': UNIT_CONVERSION_TYPOGRAPHY_UNIT_TABLE,
  'unit-conversion-fuel-economy': UNIT_CONVERSION_FUEL_ECONOMY_UNIT_TABLE,
  'unit-conversion-conductance': UNIT_CONVERSION_CONDUCTANCE_UNIT_TABLE,
  'unit-conversion-electric-resistance': UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNIT_TABLE,
  'unit-conversion-inductance': UNIT_CONVERSION_INDUCTANCE_UNIT_TABLE,
  'unit-conversion-electric-field': UNIT_CONVERSION_ELECTRIC_FIELD_UNIT_TABLE,
  'unit-conversion-wave-number': UNIT_CONVERSION_WAVE_NUMBER_UNIT_TABLE,
  'unit-conversion-thermal-conductivity': UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNIT_TABLE,
  'unit-conversion-surface-tension': UNIT_CONVERSION_SURFACE_TENSION_UNIT_TABLE,
  'unit-conversion-specific-volume': UNIT_CONVERSION_SPECIFIC_VOLUME_UNIT_TABLE,
  'unit-conversion-moment-of-inertia': UNIT_CONVERSION_MOMENT_OF_INERTIA_UNIT_TABLE,
  'unit-conversion-specific-heat': UNIT_CONVERSION_SPECIFIC_HEAT_UNIT_TABLE,
  'unit-conversion-heat-transfer-coefficient': UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNIT_TABLE,
  'unit-conversion-molar-volume': UNIT_CONVERSION_MOLAR_VOLUME_UNIT_TABLE,
  'unit-conversion-angular-momentum': UNIT_CONVERSION_ANGULAR_MOMENTUM_UNIT_TABLE,
  'unit-conversion-impulse': UNIT_CONVERSION_IMPULSE_UNIT_TABLE,
  'unit-conversion-magnetic-field-strength': UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNIT_TABLE,
  'unit-conversion-energy-density': UNIT_CONVERSION_ENERGY_DENSITY_UNIT_TABLE,
  'unit-conversion-engine-displacement': UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNIT_TABLE,
  'unit-conversion-cooking-volume': UNIT_CONVERSION_COOKING_VOLUME_UNIT_TABLE,
  'unit-conversion-power-density': UNIT_CONVERSION_POWER_DENSITY_UNIT_TABLE,
  'unit-conversion-cholesterol': UNIT_CONVERSION_CHOLESTEROL_UNIT_TABLE,
  'unit-conversion-blood-glucose': UNIT_CONVERSION_BLOOD_GLUCOSE_UNIT_TABLE,
};

export function formatConvertedNumber(value: number, significantDigits = 13): string {
  if (!Number.isFinite(value)) return '0';
  if (Object.is(value, -0) || value === 0) return '0';

  const cleaned = Number(value.toPrecision(significantDigits));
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
  if (from.toBase && to.fromBase) {
    if (from.id === to.id) return value;
    if (!Number.isFinite(value)) return Number.NaN;
    const baseValue = from.toBase(value);
    return to.fromBase(baseValue);
  }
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
