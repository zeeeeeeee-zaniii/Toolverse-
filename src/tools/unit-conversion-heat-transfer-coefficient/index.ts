import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNIT_TABLE } from '../unit-converter/heatTransferCoefficientUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Heat Transfer Coefficient ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_HEAT_TRANSFER_COEFFICIENT_UNIT_TABLE,
  'cat-unit-conversion-heat-transfer-coefficient',
  [
    'heat transfer coefficient converter',
    'unit conversion heat transfer coefficient',
    'watts per sq meter kelvin to btu per hour sq foot fahrenheit',
    'heat transfer coefficient badlo',
    'heat transfer badlo',
    'حرارت منتقلی گتانک',
    'unit converter',
  ],
);

export type UnitConversionHeatTransferCoefficientToolItem = UnitPairToolOptions;
