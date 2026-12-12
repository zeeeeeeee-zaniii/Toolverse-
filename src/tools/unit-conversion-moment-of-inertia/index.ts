import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_MOMENT_OF_INERTIA_UNIT_TABLE } from '../unit-converter/momentOfInertiaUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 4 × 3 = 12 Unit Conversion — Moment of Inertia ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_MOMENT_OF_INERTIA_UNIT_TABLE,
  'cat-unit-conversion-moment-of-inertia',
  [
    'moment of inertia converter',
    'unit conversion moment of inertia',
    'kg sq meter to g sq centimeter',
    'moment of inertia badlo',
    'مومنٹ آف انرشیا',
    'unit converter',
  ],
);

export type UnitConversionMomentOfInertiaToolItem = UnitPairToolOptions;
