import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { DATA_STORAGE_UNIT_TABLE } from '../unit-converter/dataStorageUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 132 Data Storage converters (12 units × 11 targets) on the existing unit converter template
const extraKeywords = [
  'data storage',
  'storage converter',
  'file size',
  'data badlo',
  'kb to mb',
  'gb to mb',
  'decimal vs binary',
  'ڈیٹا اسٹوریج',
  'بائٹ',
  'میگا بائٹ',
  'گیگا بائٹ',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  DATA_STORAGE_UNIT_TABLE,
  'cat-data-storage',
  extraKeywords,
);

export type DataStorageToolItem = ReturnType<typeof createUnitConverterTool>;
