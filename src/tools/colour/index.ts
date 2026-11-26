import { generateColorPairTools } from './template.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// 14 colour formats × 13 target formats = 182 Colour converters on the existing engine
export const tools = generateColorPairTools([
  'colour',
  'color',
  'colour converter',
  'color converter',
  'rang',
  'rang badlo',
  'رنگ',
  'رنگ کنورٹر',
]);
