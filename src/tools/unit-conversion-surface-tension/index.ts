import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_SURFACE_TENSION_UNIT_TABLE } from '../unit-converter/surfaceTensionUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 4 × 3 = 12 Unit Conversion — Surface Tension ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_SURFACE_TENSION_UNIT_TABLE,
  'cat-unit-conversion-surface-tension',
  [
    'surface tension converter',
    'unit conversion surface tension',
    'newtons per meter to dynes per centimeter',
    'surface tension badlo',
    'سطحی تناؤ',
    'unit converter',
  ],
);

export type UnitConversionSurfaceTensionToolItem = UnitPairToolOptions;
