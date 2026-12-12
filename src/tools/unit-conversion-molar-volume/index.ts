import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_MOLAR_VOLUME_UNIT_TABLE } from '../unit-converter/molarVolumeUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 3 × 2 = 6 Unit Conversion — Molar Volume ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_MOLAR_VOLUME_UNIT_TABLE,
  'cat-unit-conversion-molar-volume',
  [
    'molar volume converter',
    'unit conversion molar volume',
    'cubic meters per mole to liters per mole',
    'molar volume badlo',
    'مولر حجم',
    'unit converter',
  ],
);

export type UnitConversionMolarVolumeToolItem = UnitPairToolOptions;
