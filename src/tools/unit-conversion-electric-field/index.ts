import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ELECTRIC_FIELD_UNIT_TABLE } from '../unit-converter/electricFieldUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 5 × 4 = 20 Unit Conversion — Electric Field ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ELECTRIC_FIELD_UNIT_TABLE,
  'cat-unit-conversion-electric-field',
  [
    'electric field converter',
    'unit conversion electric field',
    'volts per meter to kilovolts per meter',
    'volts per meter to newtons per coulomb',
    'kilovolts per meter to volts per meter',
    'electric field badlo',
    'برقی میدان',
    'unit converter',
  ],
);

export type UnitConversionElectricFieldToolItem = UnitPairToolOptions;
