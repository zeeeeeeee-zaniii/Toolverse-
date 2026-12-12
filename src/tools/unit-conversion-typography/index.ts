import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_TYPOGRAPHY_UNIT_TABLE } from '../unit-converter/typographyUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Typography ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_TYPOGRAPHY_UNIT_TABLE,
  'cat-unit-conversion-typography',
  [
    'typography converter',
    'unit conversion typography',
    'px to rem',
    'point to pixel',
    'pixel to rem',
    'font size badlo',
    'ٹائپوگرافی',
    'فونٹ سائز',
    'unit converter',
  ],
);

export type UnitConversionTypographyToolItem = UnitPairToolOptions;
