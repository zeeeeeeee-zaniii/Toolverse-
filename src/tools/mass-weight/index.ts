import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { MASS_WEIGHT_UNIT_TABLE } from '../unit-converter/massWeightUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 132 Mass & Weight converters (12 units × 11 targets) on the existing unit converter template
const extraKeywords = [
  'mass',
  'weight',
  'mass and weight',
  'mass converter',
  'weight converter',
  'wazan',
  'wazan badlo',
  'kg to pound',
  'pound to kg',
  'کمیت',
  'وزن',
  'کلوگرام',
  'پاؤنڈ',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  MASS_WEIGHT_UNIT_TABLE,
  'cat-mass-weight',
  extraKeywords,
);

export type MassWeightToolItem = ReturnType<typeof createUnitConverterTool>;
