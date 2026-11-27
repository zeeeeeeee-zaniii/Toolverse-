import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { AREA_UNIT_TABLE } from '../unit-converter/areaUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 90 Area converters (10 units × 9 targets) on the existing unit converter template
const extraKeywords = [
  'area converter',
  'square meter to square foot',
  'acre to hectare',
  'area badlo',
  'raqba badlo',
  'رقبہ',
  'مربع میٹر',
  'مربع فٹ',
  'ایکڑ',
  'ہیکٹر',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  AREA_UNIT_TABLE,
  'cat-area',
  extraKeywords,
);

export type AreaToolItem = ReturnType<typeof createUnitConverterTool>;
