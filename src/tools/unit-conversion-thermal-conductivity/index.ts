import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNIT_TABLE } from '../unit-converter/thermalConductivityUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 4 × 3 = 12 Unit Conversion — Thermal Conductivity ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_THERMAL_CONDUCTIVITY_UNIT_TABLE,
  'cat-unit-conversion-thermal-conductivity',
  [
    'thermal conductivity converter',
    'unit conversion thermal conductivity',
    'watts per meter kelvin to btu per hour foot fahrenheit',
    'thermal conductivity badlo',
    'حرارتی موصلیت',
    'unit converter',
  ],
);

export type UnitConversionThermalConductivityToolItem = UnitPairToolOptions;
