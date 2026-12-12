import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_CONDUCTANCE_UNIT_TABLE } from '../unit-converter/conductanceUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 5 × 4 = 20 Unit Conversion — Conductance ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_CONDUCTANCE_UNIT_TABLE,
  'cat-unit-conversion-conductance',
  [
    'conductance converter',
    'unit conversion conductance',
    'siemens to millisiemens',
    'siemens to mho',
    'millisiemens to siemens',
    'conductance badlo',
    'کنڈکٹنس',
    'سیمنز',
    'unit converter',
  ],
);

export type UnitConversionConductanceToolItem = UnitPairToolOptions;
