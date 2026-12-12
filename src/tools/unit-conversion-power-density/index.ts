import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_POWER_DENSITY_UNIT_TABLE } from '../unit-converter/powerDensityUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 2 × 1 = 2 Unit Conversion — Power Density ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_POWER_DENSITY_UNIT_TABLE,
  'cat-unit-conversion-power-density',
  [
    'power density converter',
    'unit conversion power density',
    'watts per sq meter to btu per hour sq foot',
    'power density badlo',
    'unit converter',
  ],
);

export type UnitConversionPowerDensityToolItem = UnitPairToolOptions;
