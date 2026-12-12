import {
  generateOrderedUnitPairTools,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import { UNIT_CONVERSION_SCREEN_SIZE_UNIT_TABLE } from '../unit-converter/screenSizeUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Full 7 × 6 = 42 Unit Conversion — Screen Size ordered pair converters
export const tools = generateOrderedUnitPairTools(
  UNIT_CONVERSION_SCREEN_SIZE_UNIT_TABLE,
  'cat-unit-conversion-screen-size',
  [
    'screen size converter',
    'unit conversion screen size',
    'screen size conversion',
    'inches to pixels screen size',
    'pixels to rem',
    'px to em',
    '96 dpi',
    '16px root font size',
    'css units converter',
    'screen size badlo',
    'اسکرین سائز',
    'پکسل کنورٹر',
    'unit converter',
  ],
);

export type UnitConversionScreenSizeToolItem = UnitPairToolOptions;
