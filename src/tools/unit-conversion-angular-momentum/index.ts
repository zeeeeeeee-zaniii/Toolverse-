import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ANGULAR_MOMENTUM_UNIT_TABLE } from '../unit-converter/angularMomentumUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Angular Momentum ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ANGULAR_MOMENTUM_UNIT_TABLE,
  'cat-unit-conversion-angular-momentum',
  [
    'angular momentum converter',
    'unit conversion angular momentum',
    'kg sq meter per second to joule second',
    'angular momentum badlo',
    'زاویائی مومینٹم',
    'unit converter',
  ],
);

export type UnitConversionAngularMomentumToolItem = UnitPairToolOptions;
