import { generateOrderedUnitPairTools } from '../unit-converter/template.ts';
import { PAPER_SIZE_UNIT_TABLE } from '../unit-converter/paperSizeUnits.ts';

const SHARED_PAPER_SIZE_KEYWORDS = [
  'paper size converter',
  'paper area converter',
  'paper dimensions',
  'paper size badlo',
  'kaghaz ka size',
  'kaagaz size',
  'کاغذ کا سائز',
];

/**
 * Generates all 9 × 8 = 72 ordered full-matrix Paper Size converters
 * across A0, A1, A2, A3, A4, A5, Letter, Legal, and Tabloid.
 */
export const tools = generateOrderedUnitPairTools(
  PAPER_SIZE_UNIT_TABLE,
  'cat-unit-conversion-paper-size',
  SHARED_PAPER_SIZE_KEYWORDS,
);

export default tools;
