import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_WAVE_NUMBER_UNIT_TABLE } from '../unit-converter/waveNumberUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 5 × 4 = 20 Unit Conversion — Wave Number ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_WAVE_NUMBER_UNIT_TABLE,
  'cat-unit-conversion-wave-number',
  [
    'wave number converter',
    'unit conversion wave number',
    'per meter to per centimeter',
    'wave number badlo',
    'ویو نمبر',
    'unit converter',
  ],
);

export type UnitConversionWaveNumberToolItem = UnitPairToolOptions;
