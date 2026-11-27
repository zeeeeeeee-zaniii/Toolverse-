import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { POWER_UNIT_TABLE } from '../unit-converter/powerUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 90 Power converters (10 units × 9 targets) on the existing unit converter template
const extraKeywords = [
  'power converter',
  'watt to kilowatt',
  'hp to watt',
  'power badlo',
  'tawanai ki raftar',
  'پاور',
  'واٹ',
  'کلو واٹ',
  'ہارس پاور',
  'میگا واٹ',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  POWER_UNIT_TABLE,
  'cat-power',
  extraKeywords,
);

export type PowerToolItem = ReturnType<typeof createUnitConverterTool>;
