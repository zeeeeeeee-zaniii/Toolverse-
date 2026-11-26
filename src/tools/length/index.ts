import { LENGTH_UNIT_TABLE } from '../unit-converter/lengthUnits.ts';
import { generateOrderedUnitPairTools } from '../unit-converter/template.ts';

/**
 * First engine batch: 12 Length units × 11 ordered pairs = 132 tools.
 * Purely data-driven from LENGTH_UNIT_TABLE — zero duplicated UI or tool code.
 */
export const tools = generateOrderedUnitPairTools(LENGTH_UNIT_TABLE, 'cat-length', [
  'length',
  'distance',
  'lambai',
  'paimaish',
  'masafat',
  'unit converter',
  'لمبائی',
  'پیمائش',
]);
