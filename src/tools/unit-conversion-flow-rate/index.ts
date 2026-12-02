import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_FLOW_RATE_UNIT_TABLE } from '../unit-converter/flowRateUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 8 × 7 = 56 Unit Conversion — Flow Rate ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_FLOW_RATE_UNIT_TABLE,
  'cat-unit-conversion-flow-rate',
  [
    'flow rate converter',
    'unit conversion flow rate',
    'flow rate conversion',
    'flow rate badlo',
    'bahaao',
    'بھاٶ',
    'مکعب میٹر فی سیکنڈ',
    'لیٹر فی سیکنڈ',
    'بیرل فی دن',
    'گیلن فی منٹ',
    'unit converter',
  ],
);

export type UnitConversionFlowRateToolItem = UnitPairToolOptions;
