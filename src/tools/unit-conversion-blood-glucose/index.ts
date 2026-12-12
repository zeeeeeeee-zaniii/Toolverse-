import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_BLOOD_GLUCOSE_UNIT_TABLE } from '../unit-converter/bloodGlucoseUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 4 × 3 = 12 Unit Conversion — Blood Glucose ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_BLOOD_GLUCOSE_UNIT_TABLE,
  'cat-unit-conversion-blood-glucose',
  [
    'blood glucose converter',
    'unit conversion blood glucose',
    'mg per dl glucose to mmol per l glucose',
    'blood glucose badlo',
    'unit converter',
  ],
);

export type UnitConversionBloodGlucoseToolItem = UnitPairToolOptions;
