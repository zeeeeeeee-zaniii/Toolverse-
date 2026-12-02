import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_FORCE_UNIT_TABLE } from '../unit-converter/forceUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 8 × 7 = 56 Unit Conversion — Force ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_FORCE_UNIT_TABLE,
  'cat-unit-conversion-force',
  [
    'force converter',
    'unit conversion force',
    'force conversion',
    'force badlo',
    'quwwat',
    'طاقت',
    'قوت',
    'نیوٹن',
    'کلو نیوٹن',
    'پاؤنڈ فورس',
    'کلوگرام فورس',
    'unit converter',
  ],
);

export type UnitConversionForceToolItem = UnitPairToolOptions;
