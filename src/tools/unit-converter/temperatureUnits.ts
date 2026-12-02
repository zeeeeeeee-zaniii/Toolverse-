import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

export interface TemperatureUnitEntry extends UnitTableEntry {
  toCelsius: (value: number) => number;
  fromCelsius: (celsius: number) => number;
  toCelsiusFormula: string;
  fromCelsiusFormula: string;
  formulaLabel: string;
}

/**
 * Exact 8-unit Temperature table routed strictly via Celsius (formula mode — NEVER pure factors):
 * - Celsius:    toCelsius C = C;                     fromCelsius C = C
 * - Fahrenheit: toCelsius C = (F − 32) × 5/9;        fromCelsius F = C × 9/5 + 32
 * - Kelvin:     toCelsius C = K − 273.15;            fromCelsius K = C + 273.15
 * - Rankine:    toCelsius C = (R × 5/9) − 273.15;    fromCelsius R = (C + 273.15) × 9/5
 * - Reaumur:    toCelsius C = Ré × 5/4;              fromCelsius Ré = C × 4/5
 * - Delisle:    toCelsius C = 100 − De × 2/3;        fromCelsius De = (100 − C) × 3/2  [REVERSED SCALE]
 * - Newton:     toCelsius C = N × 100/33;            fromCelsius N = C × 33/100
 * - Romer:      toCelsius C = (Rø − 7.5) × 40/21;    fromCelsius Rø = C × 21/40 + 7.5
 */
const RAW_TEMPERATURE_UNITS: readonly TemperatureUnitEntry[] = [
  {
    id: 'celsius',
    slugPart: 'celsius',
    symbol: '°C',
    name: { en: 'Celsius', ur: 'سیلسیئس (°C)' },
    pluralName: { en: 'Celsius', ur: 'سیلسیئس' },
    factorToBase: 1,
    toCelsius: (c) => c,
    fromCelsius: (c) => c,
    toBase: (c) => c,
    fromBase: (c) => c,
    toCelsiusFormula: '°C = °C',
    fromCelsiusFormula: '°C = °C',
    formulaLabel: '°C = C',
    aliases: ['celsius', 'centigrade', 'c', 'deg c', 'temp', 'temperature badlo', 'darja hararat'],
  },
  {
    id: 'fahrenheit',
    slugPart: 'fahrenheit',
    symbol: '°F',
    name: { en: 'Fahrenheit', ur: 'فارن ہائیٹ (°F)' },
    pluralName: { en: 'Fahrenheit', ur: 'فارن ہائیٹ' },
    factorToBase: 1,
    toCelsius: (f) => ((f - 32) * 5) / 9,
    fromCelsius: (c) => (c * 9) / 5 + 32,
    toBase: (f) => ((f - 32) * 5) / 9,
    fromBase: (c) => (c * 9) / 5 + 32,
    toCelsiusFormula: '°C = (°F − 32) × 5/9',
    fromCelsiusFormula: '°F = °C × 9/5 + 32',
    formulaLabel: '°F = °C × 9/5 + 32',
    aliases: ['fahrenheit', 'f', 'deg f', 'temp', 'temperature badlo', 'darja hararat'],
  },
  {
    id: 'kelvin',
    slugPart: 'kelvin',
    symbol: 'K',
    name: { en: 'Kelvin', ur: 'کیلون (K)' },
    pluralName: { en: 'Kelvin', ur: 'کیلون' },
    factorToBase: 1,
    toCelsius: (k) => k - 273.15,
    fromCelsius: (c) => c + 273.15,
    toBase: (k) => k - 273.15,
    fromBase: (c) => c + 273.15,
    toCelsiusFormula: '°C = K − 273.15',
    fromCelsiusFormula: 'K = °C + 273.15',
    formulaLabel: 'K = °C + 273.15',
    aliases: ['kelvin', 'k', 'absolute temperature', 'temp', 'temperature badlo', 'darja hararat'],
  },
  {
    id: 'rankine',
    slugPart: 'rankine',
    symbol: '°R',
    name: { en: 'Rankine', ur: 'رینکائن (°R)' },
    pluralName: { en: 'Rankine', ur: 'رینکائن' },
    factorToBase: 1,
    toCelsius: (r) => (r * 5) / 9 - 273.15,
    fromCelsius: (c) => ((c + 273.15) * 9) / 5,
    toBase: (r) => (r * 5) / 9 - 273.15,
    fromBase: (c) => ((c + 273.15) * 9) / 5,
    toCelsiusFormula: '°C = (°R × 5/9) − 273.15',
    fromCelsiusFormula: '°R = (°C + 273.15) × 9/5',
    formulaLabel: '°R = (°C + 273.15) × 9/5',
    aliases: ['rankine', 'r', 'deg r', 'temp', 'temperature badlo', 'darja hararat'],
  },
  {
    id: 'reaumur',
    slugPart: 'reaumur',
    symbol: '°Ré',
    name: { en: 'Reaumur', ur: 'ریومور (°Ré)' },
    pluralName: { en: 'Reaumur', ur: 'ریومور' },
    factorToBase: 1,
    toCelsius: (re) => (re * 5) / 4,
    fromCelsius: (c) => (c * 4) / 5,
    toBase: (re) => (re * 5) / 4,
    fromBase: (c) => (c * 4) / 5,
    toCelsiusFormula: '°C = °Ré × 5/4',
    fromCelsiusFormula: '°Ré = °C × 4/5',
    formulaLabel: '°Ré = °C × 4/5',
    aliases: ['reaumur', 'réaumur', 're', 'deg re', 'temp', 'temperature badlo'],
  },
  {
    id: 'delisle',
    slugPart: 'delisle',
    symbol: '°De',
    name: { en: 'Delisle', ur: 'ڈیلائل (°De)' },
    pluralName: { en: 'Delisle', ur: 'ڈیلائل' },
    factorToBase: 1,
    toCelsius: (de) => 100 - (de * 2) / 3,
    fromCelsius: (c) => ((100 - c) * 3) / 2,
    toBase: (de) => 100 - (de * 2) / 3,
    fromBase: (c) => ((100 - c) * 3) / 2,
    toCelsiusFormula: '°C = 100 − °De × 2/3',
    fromCelsiusFormula: '°De = (100 − °C) × 3/2',
    formulaLabel: '°De = (100 − °C) × 3/2 (reversed scale)',
    aliases: ['delisle', 'de', 'deg de', 'reversed scale', 'temp', 'temperature badlo'],
  },
  {
    id: 'newton',
    slugPart: 'newton',
    symbol: '°N',
    name: { en: 'Newton', ur: 'نیوٹن (°N)' },
    pluralName: { en: 'Newton', ur: 'نیوٹن' },
    factorToBase: 1,
    toCelsius: (n) => (n * 100) / 33,
    fromCelsius: (c) => (c * 33) / 100,
    toBase: (n) => (n * 100) / 33,
    fromBase: (c) => (c * 33) / 100,
    toCelsiusFormula: '°C = °N × 100/33',
    fromCelsiusFormula: '°N = °C × 33/100',
    formulaLabel: '°N = °C × 33/100',
    aliases: ['newton', 'n', 'deg n', 'newton temperature', 'temp', 'temperature badlo'],
  },
  {
    id: 'romer',
    slugPart: 'romer',
    symbol: '°Rø',
    name: { en: 'Romer', ur: 'رومر (°Rø)' },
    pluralName: { en: 'Romer', ur: 'رومر' },
    factorToBase: 1,
    toCelsius: (ro) => ((ro - 7.5) * 40) / 21,
    fromCelsius: (c) => (c * 21) / 40 + 7.5,
    toBase: (ro) => ((ro - 7.5) * 40) / 21,
    fromBase: (c) => (c * 21) / 40 + 7.5,
    toCelsiusFormula: '°C = (°Rø − 7.5) × 40/21',
    fromCelsiusFormula: '°Rø = °C × 21/40 + 7.5',
    formulaLabel: '°Rø = °C × 21/40 + 7.5',
    aliases: ['romer', 'rømer', 'ro', 'deg ro', 'temp', 'temperature badlo'],
  },
];

export const UNIT_CONVERSION_TEMPERATURE_UNITS: readonly TemperatureUnitEntry[] = RAW_TEMPERATURE_UNITS;

export function getTemperatureFormulaPair(
  from: TemperatureUnitEntry,
  to: TemperatureUnitEntry,
): { forwardFormula: string; inverseFormula: string } {
  if (from.id === to.id) {
    return {
      forwardFormula: `${to.symbol} = ${from.symbol}`,
      inverseFormula: `${from.symbol} = ${to.symbol}`,
    };
  }
  if (from.id === 'celsius') {
    return {
      forwardFormula: to.fromCelsiusFormula,
      inverseFormula: to.toCelsiusFormula,
    };
  }
  if (to.id === 'celsius') {
    return {
      forwardFormula: from.toCelsiusFormula,
      inverseFormula: from.fromCelsiusFormula,
    };
  }
  return {
    forwardFormula: `${from.toCelsiusFormula} → ${to.fromCelsiusFormula}`,
    inverseFormula: `${to.toCelsiusFormula} → ${from.fromCelsiusFormula}`,
  };
}

export const UNIT_CONVERSION_TEMPERATURE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-temperature',
  categorySlug: 'unit-conversion-temperature',
  baseUnitId: 'celsius',
  title: {
    en: 'Unit Conversion — Temperature',
    ur: 'یونٹ تبدیلی — درجہ حرارت (Temperature)',
  },
  units: UNIT_CONVERSION_TEMPERATURE_UNITS,
};
