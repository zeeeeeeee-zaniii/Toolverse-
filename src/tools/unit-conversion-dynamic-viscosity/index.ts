import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNIT_TABLE } from '../unit-converter/dynamicViscosityUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Dynamic Viscosity ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_DYNAMIC_VISCOSITY_UNIT_TABLE,
  'cat-unit-conversion-dynamic-viscosity',
  [
    'dynamic viscosity converter',
    'unit conversion dynamic viscosity',
    'viscosity conversion',
    'pascal second to centipoise',
    'centipoise to pascal second',
    'pascal second to poise',
    'pound per foot second to pascal second',
    'poundal second per sq ft to pascal second',
    'viscosity badlo',
    'حرکی لزوجت',
    'پاسکل سیکنڈ',
    'سینٹی پوائز',
    'unit converter',
  ],
);

export type UnitConversionDynamicViscosityToolItem = UnitPairToolOptions;
