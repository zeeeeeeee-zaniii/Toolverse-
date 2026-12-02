import { createUnitConverterTool } from '../unit-converter/template.ts';
import { ELECTRIC_CURRENT_UNIT_TABLE } from '../unit-converter/electricCurrentUnits.ts';

/**
 * Strictly 70 Asymmetric Electric Current Converters (CSV batch):
 * - 5 FULL units (convert to all 9 others = 45):
 *   statampere, nanoampere, gilbert, franklin-per-second, biot
 * - 5 PARTIAL units (convert ONLY to the 5 FULL units = 25):
 *   ampere, milliampere, microampere, kiloampere, abampere
 * - Excluded (0 pairs generated): PARTIAL -> PARTIAL pairs (belong to later "Unit Conversion — Electric Current" batch).
 */
const FULL_ELECTRIC_CURRENT_UNITS = new Set([
  'statampere',
  'nanoampere',
  'gilbert',
  'franklin-per-second',
  'biot',
]);

const SHARED_ELECTRIC_CURRENT_KEYWORDS = [
  'electric current converter',
  'electric current conversion',
  'current badlo',
  'barqi ro',
  'barqi karant',
  'bijli current',
  'برقی رو',
  'برقی کرنٹ',
  'ایمپیئر',
  'unit converter',
];

function generateElectricCurrentBatchTools() {
  const generated = [];
  for (const fromUnit of ELECTRIC_CURRENT_UNIT_TABLE.units) {
    const isFromFull = FULL_ELECTRIC_CURRENT_UNITS.has(fromUnit.id);
    for (const toUnit of ELECTRIC_CURRENT_UNIT_TABLE.units) {
      if (fromUnit.id === toUnit.id) continue;
      // PARTIAL units convert ONLY to FULL units — never to each other.
      if (!isFromFull && !FULL_ELECTRIC_CURRENT_UNITS.has(toUnit.id)) {
        continue;
      }
      generated.push(
        createUnitConverterTool({
          table: ELECTRIC_CURRENT_UNIT_TABLE,
          categoryId: 'cat-electric-current',
          fromUnit,
          toUnit,
          extraKeywords: SHARED_ELECTRIC_CURRENT_KEYWORDS,
        }),
      );
    }
  }
  return generated;
}

export const tools = generateElectricCurrentBatchTools();

export default tools;
