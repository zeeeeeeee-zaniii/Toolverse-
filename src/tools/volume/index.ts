import { VOLUME_UNIT_TABLE } from '../unit-converter/volumeUnits.ts';
import { generateOrderedUnitPairTools } from '../unit-converter/template.ts';

/**
 * Second engine batch: 14 Volume units × 13 ordered pairs = 182 tools.
 * Purely data-driven from VOLUME_UNIT_TABLE — zero duplicated UI or tool code.
 */
export const tools = generateOrderedUnitPairTools(VOLUME_UNIT_TABLE, 'cat-volume', [
  'volume',
  'capacity',
  'liquid',
  'cooking',
  'hajam',
  'miqdar',
  'pani',
  'doodh',
  'unit converter',
  'حجم',
  'پیمانہ',
]);
