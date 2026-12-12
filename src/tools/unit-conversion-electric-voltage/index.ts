import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNIT_TABLE } from '../unit-converter/electricVoltageUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Electric Voltage ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_ELECTRIC_VOLTAGE_UNIT_TABLE,
  'cat-unit-conversion-electric-voltage',
  [
    'electric voltage converter',
    'unit conversion electric voltage',
    'voltage conversion',
    'volt to millivolt',
    'kilovolt to volt',
    'volt to kilovolt',
    'millivolt to volt',
    'voltage badlo',
    'برقی وولٹیج',
    'وولٹ',
    'کلو وولٹ',
    'unit converter',
  ],
);

export type UnitConversionElectricVoltageToolItem = UnitPairToolOptions;
