import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNIT_TABLE } from '../unit-converter/electricResistanceUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 5 × 4 = 20 Unit Conversion — Electric Resistance ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ELECTRIC_RESISTANCE_UNIT_TABLE,
  'cat-unit-conversion-electric-resistance',
  [
    'electric resistance converter',
    'unit conversion electric resistance',
    'ohm to kiloohm',
    'kiloohm to ohm',
    'megaohm to kiloohm',
    'resistance badlo',
    'ohm badlo',
    'برقی مزاحمت',
    'اوہم',
    'unit converter',
  ],
);

export type UnitConversionElectricResistanceToolItem = UnitPairToolOptions;
