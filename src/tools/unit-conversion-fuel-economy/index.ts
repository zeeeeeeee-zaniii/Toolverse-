import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_FUEL_ECONOMY_UNIT_TABLE } from '../unit-converter/fuelEconomyUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Fuel Economy ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_FUEL_ECONOMY_UNIT_TABLE,
  'cat-unit-conversion-fuel-economy',
  [
    'fuel economy converter',
    'unit conversion fuel economy',
    'km per liter to mpg',
    'liters per 100 km to km per liter',
    'fuel average badlo',
    'ایندھن اوسط',
    'پیٹرول اوسط',
    'unit converter',
  ],
);

export type UnitConversionFuelEconomyToolItem = UnitPairToolOptions;
