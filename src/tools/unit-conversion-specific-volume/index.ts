import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_SPECIFIC_VOLUME_UNIT_TABLE } from '../unit-converter/specificVolumeUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 4 × 3 = 12 Unit Conversion — Specific Volume ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_SPECIFIC_VOLUME_UNIT_TABLE,
  'cat-unit-conversion-specific-volume',
  [
    'specific volume converter',
    'unit conversion specific volume',
    'cubic meters per kg to liters per kg',
    'specific volume badlo',
    'مخصوص حجم',
    'unit converter',
  ],
);

export type UnitConversionSpecificVolumeToolItem = UnitPairToolOptions;
