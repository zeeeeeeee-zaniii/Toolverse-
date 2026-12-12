import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_IMPULSE_UNIT_TABLE } from '../unit-converter/impulseUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Impulse ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_IMPULSE_UNIT_TABLE,
  'cat-unit-conversion-impulse',
  [
    'impulse converter',
    'unit conversion impulse',
    'newton second to pound second',
    'impulse badlo',
    'امپلس',
    'unit converter',
  ],
);

export type UnitConversionImpulseToolItem = UnitPairToolOptions;
