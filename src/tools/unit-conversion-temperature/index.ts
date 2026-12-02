import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_TEMPERATURE_UNIT_TABLE } from '../unit-converter/temperatureUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 8 × 7 = 56 Unit Conversion — Temperature formula-mode ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_TEMPERATURE_UNIT_TABLE,
  'cat-unit-conversion-temperature',
  [
    'temperature converter',
    'unit conversion temperature',
    'temperature conversion',
    'temperature badlo',
    'darja hararat',
    'درجہ حرارت',
    'سیلسیئس',
    'فارن ہائیٹ',
    'کیلون',
    'unit converter',
  ],
);

export type UnitConversionTemperatureToolItem = UnitPairToolOptions;
