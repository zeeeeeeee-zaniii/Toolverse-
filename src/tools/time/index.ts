import { createUnitConverterTool } from '../unit-converter/template.ts';
import { generateTimePairTools } from '../unit-converter/timeUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 132 Time converters (12 units × 11 targets) on the existing unit converter template
const optionsList = generateTimePairTools([
  'time',
  'waqt',
  'time converter',
  'waqt badlo',
  'second to minute',
  'hour to second',
  'month to year',
  'سیکنڈ',
  'منٹ',
  'گھنٹہ',
  'وقت',
]);

export const tools = optionsList.map((opts) => createUnitConverterTool(opts));
