import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_CAPACITANCE_UNIT_TABLE } from '../unit-converter/capacitanceUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Capacitance ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_CAPACITANCE_UNIT_TABLE,
  'cat-unit-conversion-capacitance',
  [
    'capacitance converter',
    'unit conversion capacitance',
    'capacitance conversion',
    'farad to microfarad',
    'microfarad to picofarad',
    'nanofarad to microfarad',
    'abfarad to farad',
    'capacitance badlo',
    'برقی گنجائش',
    'فیرڈ',
    'مائیکرو فیرڈ',
    'unit converter',
  ],
);

export type UnitConversionCapacitanceToolItem = UnitPairToolOptions;
