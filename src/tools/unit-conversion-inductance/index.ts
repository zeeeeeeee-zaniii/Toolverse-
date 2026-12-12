import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_INDUCTANCE_UNIT_TABLE } from '../unit-converter/inductanceUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 5 × 4 = 20 Unit Conversion — Inductance ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_INDUCTANCE_UNIT_TABLE,
  'cat-unit-conversion-inductance',
  [
    'inductance converter',
    'unit conversion inductance',
    'henry to millihenry',
    'henry to microhenry',
    'millihenry to henry',
    'inductance badlo',
    'انڈکٹنس',
    'ہنری',
    'unit converter',
  ],
);

export type UnitConversionInductanceToolItem = UnitPairToolOptions;
