import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_SPECIFIC_HEAT_UNIT_TABLE } from '../unit-converter/specificHeatUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 4 × 3 = 12 Unit Conversion — Specific Heat ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_SPECIFIC_HEAT_UNIT_TABLE,
  'cat-unit-conversion-specific-heat',
  [
    'specific heat converter',
    'unit conversion specific heat',
    'joules per kg kelvin to btu per lb fahrenheit',
    'specific heat badlo',
    'مخصوص حرارت',
    'unit converter',
  ],
);

export type UnitConversionSpecificHeatToolItem = UnitPairToolOptions;
