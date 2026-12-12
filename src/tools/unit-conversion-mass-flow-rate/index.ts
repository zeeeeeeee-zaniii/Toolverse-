import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_MASS_FLOW_RATE_UNIT_TABLE } from '../unit-converter/massFlowRateUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Mass Flow Rate ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_MASS_FLOW_RATE_UNIT_TABLE,
  'cat-unit-conversion-mass-flow-rate',
  [
    'mass flow rate converter',
    'unit conversion mass flow rate',
    'mass flow conversion',
    'kg per second to kg per hour',
    'kg per second to tonnes per hour',
    'kg per second to g per second',
    'lb per second to kg per second',
    'mass flow rate badlo',
    'کمیت بہاؤ',
    'کلوگرام فی سیکنڈ',
    'ٹن فی گھنٹہ',
    'unit converter',
  ],
);

export type UnitConversionMassFlowRateToolItem = UnitPairToolOptions;
