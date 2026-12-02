import {
  createUnitConverterTool,
} from '../unit-converter/template.ts';
import { TORQUE_UNIT_TABLE } from '../unit-converter/torqueUnits.ts';

// Auto-discovered by src/tools/registry.ts (Vite glob) and src/server/toolDiscovery.ts
// Exactly 90 Asymmetric Torque converters (5 full units × 11 targets = 55 + 7 partial units × 5 full targets = 35)
const fullUnitIds = new Set([
  'millinewton-meter',
  'kilogram-meter',
  'kilogram-centimeter',
  'inch-pound',
  'gram-centimeter',
]);

const extraKeywords = [
  'torque converter',
  'newton meter to foot pound',
  'torque badlo',
  'tourque conversion',
  'ٹর্ক',
  'نیوٹن میٹر',
  'فٹ پاؤنڈ',
  'unit converter',
];

function generateAsymmetricTorqueTools() {
  const generated = [];
  for (const fromUnit of TORQUE_UNIT_TABLE.units) {
    const isFull = fullUnitIds.has(fromUnit.id);
    for (const toUnit of TORQUE_UNIT_TABLE.units) {
      if (fromUnit.id === toUnit.id) continue;
      if (isFull) {
        // Full unit converts to all 11 others
        generated.push(
          createUnitConverterTool({
            table: TORQUE_UNIT_TABLE,
            categoryId: 'cat-torque',
            fromUnit,
            toUnit,
            extraKeywords,
          }),
        );
      } else {
        // Partial unit converts ONLY to the 5 full units
        if (fullUnitIds.has(toUnit.id)) {
          generated.push(
            createUnitConverterTool({
              table: TORQUE_UNIT_TABLE,
              categoryId: 'cat-torque',
              fromUnit,
              toUnit,
              extraKeywords,
            }),
          );
        }
      }
    }
  }
  return generated;
}

export const tools = generateAsymmetricTorqueTools();

export type TorqueToolItem = ReturnType<typeof createUnitConverterTool>;
