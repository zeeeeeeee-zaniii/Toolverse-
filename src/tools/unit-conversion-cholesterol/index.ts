import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_CHOLESTEROL_UNIT_TABLE } from '../unit-converter/cholesterolUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 2 × 1 = 2 Unit Conversion — Cholesterol ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_CHOLESTEROL_UNIT_TABLE,
  'cat-unit-conversion-cholesterol',
  [
    'cholesterol converter',
    'unit conversion cholesterol',
    'mg per dl cholesterol to mmol per l cholesterol',
    'cholesterol badlo',
    'unit converter',
  ],
);

export type UnitConversionCholesterolToolItem = UnitPairToolOptions;
