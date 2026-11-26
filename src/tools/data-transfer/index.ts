import { DATA_TRANSFER_UNIT_TABLE } from '../unit-converter/dataTransferUnits.ts';
import { generateOrderedUnitPairTools } from '../unit-converter/template.ts';

/**
 * Third engine batch: 14 Data Transfer Rate units × 13 ordered pairs = 182 tools.
 * Purely data-driven from DATA_TRANSFER_UNIT_TABLE — zero duplicated UI or tool code.
 */
export const tools = generateOrderedUnitPairTools(
  DATA_TRANSFER_UNIT_TABLE,
  'cat-data-transfer',
  [
    'data transfer',
    'bandwidth',
    'internet speed',
    'download speed',
    'network speed',
    'tez raftaar',
    'raftaar',
    'unit converter',
    'ڈیٹا رفتار',
    'انٹرنیٹ اسپیڈ',
  ],
);
