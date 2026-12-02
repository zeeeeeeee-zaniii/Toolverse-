import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_DENSITY_UNIT_TABLE } from '../unit-converter/densityUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 8 × 7 = 56 Unit Conversion — Density ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_DENSITY_UNIT_TABLE,
  'cat-unit-conversion-density',
  [
    'density converter',
    'unit conversion density',
    'density conversion',
    'density badlo',
    'kasaafat',
    'کثافت',
    'گرام فی مکعب سینٹی میٹر',
    'کلوگرام فی مکعب میٹر',
    'امریکی گیلن',
    'امپیریل',
    'unit converter',
  ],
);

export type UnitConversionDensityToolItem = UnitPairToolOptions;
