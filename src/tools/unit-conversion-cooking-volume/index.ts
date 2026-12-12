import {
  createUnitConverterTool,
  type UnitPairToolOptions,
} from '../unit-converter/template.ts';
import {
  UNIT_CONVERSION_COOKING_VOLUME_UNITS,
  UNIT_CONVERSION_COOKING_VOLUME_UNIT_TABLE,
} from '../unit-converter/cookingVolumeUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// CSV lists only the 14 ordered pairs involving Fluid Ounce (partial matrix) —
// exactly those 14 are built via explicit pairs, no invented pairs.
const fluidOunce = UNIT_CONVERSION_COOKING_VOLUME_UNITS.find((u) => u.id === 'fluid-ounce')!;
const others = UNIT_CONVERSION_COOKING_VOLUME_UNITS.filter((u) => u.id !== 'fluid-ounce');
const keywords = [
  'cooking volume converter',
  'unit conversion cooking volume',
  'cup to fluid ounce',
  'cooking volume badlo',
  'cup badlo',
  'کھانا پکانے کا حجم',
  'unit converter',
];
export const tools = [
  ...others.map((fromUnit) =>
    createUnitConverterTool({
      table: UNIT_CONVERSION_COOKING_VOLUME_UNIT_TABLE,
      categoryId: 'cat-unit-conversion-cooking-volume',
      fromUnit,
      toUnit: fluidOunce,
      extraKeywords: keywords,
    }),
  ),
  ...others.map((toUnit) =>
    createUnitConverterTool({
      table: UNIT_CONVERSION_COOKING_VOLUME_UNIT_TABLE,
      categoryId: 'cat-unit-conversion-cooking-volume',
      fromUnit: fluidOunce,
      toUnit,
      extraKeywords: keywords,
    }),
  ),
];

export type UnitConversionCookingVolumeToolItem = UnitPairToolOptions;
