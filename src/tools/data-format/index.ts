import { DATA_FORMATS } from './formatEngine.ts';
import { createDataFormatConverterTool } from './template.ts';

const SHARED_DATA_FORMAT_KEYWORDS = [
  'data format converter',
  'data format conversion',
  'format badlo',
  'file format converter',
  'ڈیٹا فارمیٹ',
  'فارمیٹ بدلیں',
  'کنورٹر',
];

function generateAllDataFormatTools() {
  const generated = [];
  for (const fromFormat of DATA_FORMATS) {
    for (const toFormat of DATA_FORMATS) {
      if (fromFormat.id === toFormat.id) continue;
      generated.push(
        createDataFormatConverterTool({
          fromFormat,
          toFormat,
          extraKeywords: SHARED_DATA_FORMAT_KEYWORDS,
        }),
      );
    }
  }
  return generated;
}

/**
 * Generates all 10 × 9 = 90 ordered Data Format converters across
 * JSON, CSV, TSV, XML, YAML, TOML, SQL, HTML, MD, and TXT.
 */
export const tools = generateAllDataFormatTools();

export default tools;
