import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_FREQUENCY_UNIT_TABLE } from '../unit-converter/frequencyUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 8 × 7 = 56 Unit Conversion — Frequency ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_FREQUENCY_UNIT_TABLE,
  'cat-unit-conversion-frequency',
  [
    'frequency converter',
    'unit conversion frequency',
    'frequency conversion',
    'angular frequency',
    'frequency badlo',
    'تعدد',
    'ہرٹز',
    'آر پی ایم',
    'unit converter',
  ],
);

export type UnitConversionFrequencyToolItem = UnitPairToolOptions;
