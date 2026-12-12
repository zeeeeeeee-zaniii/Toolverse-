import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_MOLAR_AMOUNT_UNIT_TABLE } from '../unit-converter/molarAmountUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Molar Amount ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_MOLAR_AMOUNT_UNIT_TABLE,
  'cat-unit-conversion-molar-amount',
  [
    'molar amount converter',
    'unit conversion molar amount',
    'mole conversion',
    'mole to millimole',
    'kilomole to mole',
    'mole to kilomole',
    'millimole to mole',
    'molar amount badlo',
    'مولر مقدار',
    'مول',
    'کلو مول',
    'unit converter',
  ],
);

export type UnitConversionMolarAmountToolItem = UnitPairToolOptions;
