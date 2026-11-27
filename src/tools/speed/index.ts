import {
  createUnitConverterTool,
  generateOrderedUnitPairTools,
} from '../unit-converter/template.ts';
import { SPEED_UNIT_TABLE } from '../unit-converter/speedUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 90 Speed & Pace converters (10 units × 9 targets) on the existing unit converter template
const extraKeywords = [
  'speed converter',
  'velocity converter',
  'running pace converter',
  'kmh to mph',
  'mph to kmh',
  'speed badlo',
  'raftar',
  'رفتار',
  'پیس',
  'ماک',
  'ناٹس',
  'unit converter',
];

export const tools = generateOrderedUnitPairTools(
  SPEED_UNIT_TABLE,
  'cat-speed',
  extraKeywords,
);

export type SpeedToolItem = ReturnType<typeof createUnitConverterTool>;
