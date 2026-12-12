import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNIT_TABLE } from '../unit-converter/magneticFieldStrengthUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Magnetic Field Strength ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_MAGNETIC_FIELD_STRENGTH_UNIT_TABLE,
  'cat-unit-conversion-magnetic-field-strength',
  [
    'magnetic field strength converter',
    'unit conversion magnetic field strength',
    'ampere per meter to oersted',
    'magnetic field strength badlo',
    'magnetic field badlo',
    'مقناطیسی میدان کی طاقت',
    'unit converter',
  ],
);

export type UnitConversionMagneticFieldStrengthToolItem = UnitPairToolOptions;
