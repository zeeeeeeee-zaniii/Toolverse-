import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_TORQUE_UNIT_TABLE } from '../unit-converter/unitConversionTorqueUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 8 × 7 = 56 Unit Conversion — Torque converters (zero overlap with Step 14's 90 pairs)
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_TORQUE_UNIT_TABLE,
  'cat-unit-conversion-torque',
  [
    'torque converter',
    'unit conversion torque',
    'newton meter to foot pound',
    'foot pound to newton meter',
    'torque badlo',
    'ٹর্ক',
    'نیوٹن میٹر',
    'فٹ پاؤنڈ',
    'unit converter',
  ],
);

export type UnitConversionTorqueToolItem = UnitPairToolOptions;
