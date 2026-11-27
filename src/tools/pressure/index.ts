import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { PRESSURE_UNIT_TABLE } from '../unit-converter/pressureUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 132 Pressure converters (12 units × 11 targets) on the existing unit converter template
const extraKeywords = [
  'pressure',
  'pressure converter',
  'pressure badlo',
  'hawa ka dabao',
  'dabao',
  'dabaw',
  'bar to psi',
  'دباؤ',
  'پریشر',
  'ہوا کا دباؤ',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  PRESSURE_UNIT_TABLE,
  'cat-pressure',
  extraKeywords,
);

export type PressureToolItem = ReturnType<typeof createUnitConverterTool>;
