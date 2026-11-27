import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { ENERGY_UNIT_TABLE } from '../unit-converter/energyUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 132 Energy converters (12 units × 11 targets) on the existing unit converter template
const extraKeywords = [
  'energy',
  'energy converter',
  'energy badlo',
  'tawanai',
  'kwh to joule',
  'joule to calorie',
  'توانائی',
  'جول',
  'کیلوری',
  'واٹ',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  ENERGY_UNIT_TABLE,
  'cat-energy',
  extraKeywords,
);

export type EnergyToolItem = ReturnType<typeof createUnitConverterTool>;
