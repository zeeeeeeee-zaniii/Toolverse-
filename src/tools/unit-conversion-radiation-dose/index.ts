import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_RADIATION_DOSE_UNIT_TABLE } from '../unit-converter/radiationDoseUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 6 × 5 = 30 Unit Conversion — Radiation Dose ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_RADIATION_DOSE_UNIT_TABLE,
  'cat-unit-conversion-radiation-dose',
  [
    'radiation dose converter',
    'unit conversion radiation dose',
    'gray to rad',
    'sievert to rem',
    'millisievert to rem',
    'gray to sievert',
    'radiation dose badlo',
    'تابکاری خوراک',
    'گرے',
    'سیورٹ',
    'unit converter',
  ],
);

export type UnitConversionRadiationDoseToolItem = UnitPairToolOptions;
