import { createUnitConverterTool } from '../unit-converter/template.ts';
import { generateAnglePairTools } from '../unit-converter/angleUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 154 Angle converters (98 full + 56 partial) on the existing unit converter template
const optionsList = generateAnglePairTools([
  'angle',
  'zawiya',
  'angle converter',
  'zawiya badlo',
  'degree to radian',
  'radian to degree',
  'درجہ',
  'ریڈین',
  'زاویہ',
]);

export const tools = optionsList.map((opts) => createUnitConverterTool(opts));
