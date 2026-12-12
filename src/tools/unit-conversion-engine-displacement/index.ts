import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNIT_TABLE } from '../unit-converter/engineDisplacementUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Engine Displacement ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ENGINE_DISPLACEMENT_UNIT_TABLE,
  'cat-unit-conversion-engine-displacement',
  [
    'engine displacement converter',
    'unit conversion engine displacement',
    'cubic centimeters displacement to cubic inches displacement',
    'engine displacement badlo',
    'engine cc badlo',
    'انجن ڈسپلیسمنٹ',
    'unit converter',
  ],
);

export type UnitConversionEngineDisplacementToolItem = UnitPairToolOptions;
