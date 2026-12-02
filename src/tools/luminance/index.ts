import { createUnitConverterTool } from '../unit-converter/template.ts';
import { LUMINANCE_UNIT_TABLE } from '../unit-converter/luminanceUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Strictly 78 Luminance converters (10 × 9 = 90 minus the 12 excluded pairs among Apostilb, Lambert, Nit, Stilb)
const EXCLUDED_CROSS_SUBSET = new Set(['apostilb', 'lambert', 'nit', 'stilb']);

const extraKeywords = [
  'luminance converter',
  'luminance conversion',
  'candela per sq m to nit',
  'lambert to candela per sq m',
  'luminance badlo',
  'roshni badlo',
  'چمک',
  'روشنی',
  'کینڈیلا',
  'unit converter',
];

function generateLuminanceBatchTools() {
  const generated = [];
  for (const fromUnit of LUMINANCE_UNIT_TABLE.units) {
    for (const toUnit of LUMINANCE_UNIT_TABLE.units) {
      if (fromUnit.id === toUnit.id) continue;
      // Do NOT build the 12 excluded pairs among {Apostilb, Lambert, Nit, Stilb}
      if (EXCLUDED_CROSS_SUBSET.has(fromUnit.id) && EXCLUDED_CROSS_SUBSET.has(toUnit.id)) {
        continue;
      }
      generated.push(
        createUnitConverterTool({
          table: LUMINANCE_UNIT_TABLE,
          categoryId: 'cat-luminance',
          fromUnit,
          toUnit,
          extraKeywords,
        }),
      );
    }
  }
  return generated;
}

export const tools = generateLuminanceBatchTools();

export type LuminanceToolItem = ReturnType<typeof createUnitConverterTool>;
