import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ACCELERATION_UNIT_TABLE } from '../unit-converter/accelerationUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Acceleration ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ACCELERATION_UNIT_TABLE,
  'cat-unit-conversion-acceleration',
  [
    'acceleration converter',
    'unit conversion acceleration',
    'acceleration conversion',
    'g force to meters per second squared',
    'g-force to m/s2',
    'gal to m/s2',
    'km/h/s to m/s2',
    'mph/s to m/s2',
    'acceleration badlo',
    'اسراع',
    'جی فورس',
    'میٹر فی سیکنڈ مربع',
    'unit converter',
  ],
);

export type UnitConversionAccelerationToolItem = UnitPairToolOptions;
