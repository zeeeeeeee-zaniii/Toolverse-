import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ELECTRIC_CHARGE_UNIT_TABLE } from '../unit-converter/electricChargeUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Electric Charge ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ELECTRIC_CHARGE_UNIT_TABLE,
  'cat-unit-conversion-electric-charge',
  [
    'electric charge converter',
    'unit conversion electric charge',
    'charge conversion',
    'ampere hour to coulomb',
    'coulomb to millicoulomb',
    'milliampere hour to coulomb',
    'franklin to coulomb',
    'statcoulomb to coulomb',
    'charge badlo',
    'برقی چارج',
    'کولمب',
    'ایمپیئر آور',
    'unit converter',
  ],
);

export type UnitConversionElectricChargeToolItem = UnitPairToolOptions;
