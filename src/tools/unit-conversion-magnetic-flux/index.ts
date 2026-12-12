import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_MAGNETIC_FLUX_UNIT_TABLE } from '../unit-converter/magneticFluxUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Magnetic Flux ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_MAGNETIC_FLUX_UNIT_TABLE,
  'cat-unit-conversion-magnetic-flux',
  [
    'magnetic flux converter',
    'unit conversion magnetic flux',
    'flux conversion',
    'weber to maxwell',
    'weber to milliweber',
    'maxwell to gauss sq cm',
    'volt second to weber',
    'tesla sq meter to weber',
    'magnetic flux badlo',
    'مقناطیسی فلکس',
    'ویبر',
    'میکسویل',
    'unit converter',
  ],
);

export type UnitConversionMagneticFluxToolItem = UnitPairToolOptions;
