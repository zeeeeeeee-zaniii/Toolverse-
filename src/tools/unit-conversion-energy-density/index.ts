import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ENERGY_DENSITY_UNIT_TABLE } from '../unit-converter/energyDensityUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Energy Density ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ENERGY_DENSITY_UNIT_TABLE,
  'cat-unit-conversion-energy-density',
  [
    'energy density converter',
    'unit conversion energy density',
    'joules per liter to btu per gallon',
    'energy density badlo',
    'توانائی کثافت',
    'unit converter',
  ],
);

export type UnitConversionEnergyDensityToolItem = UnitPairToolOptions;
