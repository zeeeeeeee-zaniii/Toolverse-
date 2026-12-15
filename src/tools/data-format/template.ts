import { defineTool } from '../../engine/defineTool.ts';
import { tv, type SchemaType, type ValidationResult } from '../../engine/types.ts';
import {
  convertDataFormat,
  DATA_FORMATS,
  DATA_FORMAT_MAP,
  type DataFormatId,
  type DataFormatMeta,
} from './formatEngine.ts';

export interface FormatConversionInput {
  text: string;
  fromFormatId: DataFormatId;
  toFormatId: DataFormatId;
}

export interface FormatConversionOutput {
  outputText: string;
  fromFormatId: DataFormatId;
  toFormatId: DataFormatId;
  fromShortName: string;
  toShortName: string;
  targetExt: string;
  targetMimeType: string;
  recordCount: number;
  outputBytes: number;
}

const FORMAT_IDS = DATA_FORMATS.map((f) => f.id) as readonly DataFormatId[];

const formatInputSchema: SchemaType<FormatConversionInput> = {
  kind: 'object',
  safeParse(raw: unknown): ValidationResult<FormatConversionInput> {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return { success: false, error: 'Provide text or upload a file to convert.' };
    }
    const rec = raw as Record<string, unknown>;
    const fromCheck = tv.enum(FORMAT_IDS, 'Source format').safeParse(rec.fromFormatId);
    if (!fromCheck.success) return { success: false, error: fromCheck.error };

    const toCheck = tv.enum(FORMAT_IDS, 'Target format').safeParse(rec.toFormatId);
    if (!toCheck.success) return { success: false, error: toCheck.error };

    const textCheck = tv
      .string({ label: 'Input text', minLength: 1, maxLength: 524288 })
      .safeParse(rec.text);
    if (!textCheck.success || !textCheck.data.trim()) {
      return {
        success: false,
        error: `Paste ${DATA_FORMAT_MAP[fromCheck.data].shortName} content or load a local file to convert.`,
      };
    }

    return {
      success: true,
      data: {
        text: textCheck.data,
        fromFormatId: fromCheck.data,
        toFormatId: toCheck.data,
      },
    };
  },
};

function getConventionNote(
  fromId: DataFormatId,
  toId: DataFormatId,
): { en: string; ur: string } {
  if ((fromId === 'txt' && toId === 'md') || (fromId === 'md' && toId === 'txt')) {
    return {
      en: ' Direct passthrough keeps your exact text content and exports with the new file extension.',
      ur: ' سادہ ٹیکسٹ اور مارک ڈاؤن کے درمیان مواد بغیر تبدیلی کے نئی فائل ایکسٹینشن کے ساتھ برآمد ہوتا ہے۔',
    };
  }
  const notesEn: string[] = [];
  const notesUr: string[] = [];
  if (toId === 'xml' || fromId === 'xml') {
    notesEn.push('XML uses <root> as root element');
    notesUr.push('XML میں بنیادی عنصر ہمیشہ <root> ہوتا ہے');
  }
  if (toId === 'sql' || fromId === 'sql') {
    notesEn.push('SQL uses INSERT INTO data (...) VALUES (...);');
    notesUr.push('SQL میں ٹیبل کا نام data اور INSERT INTO data فارمیٹ استعمال ہوتا ہے');
  }
  if (fromId === 'csv' || fromId === 'tsv') {
    notesEn.push('tabular values stay strings in JSON');
    notesUr.push('CSV/TSV کی اقدار JSON میں سٹرنگ (string) رہتی ہیں');
  }
  if (toId === 'yaml') {
    notesEn.push('YAML uses 2-space indentation');
    notesUr.push('YAML میں 2 اسپیس کا انڈینٹ استعمال ہوتا ہے');
  }
  if (toId === 'html') {
    notesEn.push('renders a structured <table> with <thead> and <tbody>');
    notesUr.push('HTML میں منظم <table> (<thead> اور <tbody> کے ساتھ) تیار ہوتا ہے');
  }
  return {
    en: notesEn.length ? ` (${notesEn.join('; ')}).` : '',
    ur: notesUr.length ? ` (${notesUr.join('؛ ')})۔` : '',
  };
}

export interface DataFormatToolOptions {
  fromFormat: DataFormatMeta;
  toFormat: DataFormatMeta;
  extraKeywords?: string[];
}

export function createDataFormatConverterTool(options: DataFormatToolOptions) {
  const { fromFormat, toFormat, extraKeywords = [] } = options;
  const slug = `${fromFormat.slugPart}-to-${toFormat.slugPart}-converter`;
  const notes = getConventionNote(fromFormat.id, toFormat.id);

  const titleEn = `${fromFormat.shortName} to ${toFormat.shortName} Converter`;
  const titleUr = `${fromFormat.label.ur} سے ${toFormat.label.ur} کنورٹر`;

  const summaryEn = `Convert ${fromFormat.shortName} to ${toFormat.shortName} locally in your browser by pasting text or loading a ${fromFormat.ext} file — copy or download ${toFormat.ext} with 0 B uploaded.${notes.en}`;
  const summaryUr = `${fromFormat.label.ur} کو ${toFormat.label.ur} میں براہِ راست اپنے براؤزر میں تبدیل کریں، متن چسپاں کریں یا مقامی فائل منتخب کریں اور ${toFormat.ext} ڈاؤن لوڈ کریں — صفر بائٹس اپلوڈ۔${notes.ur}`;

  const combinedKeywords = Array.from(
    new Set([
      slug,
      `${fromFormat.slugPart} to ${toFormat.slugPart}`,
      `${fromFormat.slugPart} se ${toFormat.slugPart}`,
      `${fromFormat.slugPart} ${toFormat.slugPart}`,
      `${fromFormat.shortName.toLowerCase()} to ${toFormat.shortName.toLowerCase()}`,
      `${fromFormat.slugPart} badlo`,
      `${toFormat.slugPart} badlo`,
      'format badlo',
      'data format converter',
      'data format',
      '0 b',
      ...fromFormat.aliases,
      ...toFormat.aliases,
      ...extraKeywords,
    ]),
  );

  return defineTool<FormatConversionInput, FormatConversionOutput>({
    id: `data-format-${slug}`,
    slug,
    categorySlug: 'data-format',
    categoryId: 'cat-data-format',
    filterGroup: 'data-format',
    layout: 'format-converter',
    maxInputBytes: 524288,
    timeoutMs: 5000,
    metadata: {
      title: { en: titleEn, ur: titleUr },
      summary: { en: summaryEn, ur: summaryUr },
      seoTitle: {
        en: `${titleEn} (${fromFormat.ext} to ${toFormat.ext}) — ToolKoraHub`,
        ur: `${titleUr} (${fromFormat.ext} → ${toFormat.ext}) — ToolKoraHub`,
      },
      seoDescription: { en: summaryEn, ur: summaryUr },
      categoryName: {
        en: 'Data Format Conversion',
        ur: 'ڈیٹا فارمیٹ تبدیلی',
      },
      keywords: combinedKeywords,
      formats: [fromFormat.ext, toFormat.ext, '0 B local'],
      defaultFromUnit: fromFormat.id,
      defaultToUnit: toFormat.id,
    },
    fields: [
      {
        name: 'text',
        kind: 'text',
        label: { en: `Input (${fromFormat.shortName})`, ur: `ان پٹ (${fromFormat.label.ur})` },
        defaultValue: fromFormat.sampleInput,
      },
    ],
    inputSchema: formatInputSchema,
    outputSchema: tv.object({
      outputText: tv.string({ label: 'Converted output' }),
      fromFormatId: tv.enum(FORMAT_IDS, 'Source format'),
      toFormatId: tv.enum(FORMAT_IDS, 'Target format'),
      fromShortName: tv.string({ label: 'Source format label' }),
      toShortName: tv.string({ label: 'Target format label' }),
      targetExt: tv.string({ label: 'Target extension' }),
      targetMimeType: tv.string({ label: 'Target MIME type' }),
      recordCount: tv.number({ label: 'Record count' }),
      outputBytes: tv.number({ label: 'Output byte size' }),
    }),
    execute(input) {
      const fromMeta = DATA_FORMAT_MAP[input.fromFormatId];
      const toMeta = DATA_FORMAT_MAP[input.toFormatId];
      const { outputText, recordCount } = convertDataFormat(
        input.text,
        input.fromFormatId,
        input.toFormatId,
      );
      const outputBytes = new TextEncoder().encode(outputText).length;

      return {
        outputText,
        fromFormatId: fromMeta.id,
        toFormatId: toMeta.id,
        fromShortName: fromMeta.shortName,
        toShortName: toMeta.shortName,
        targetExt: toMeta.ext,
        targetMimeType: toMeta.mimeType,
        recordCount,
        outputBytes,
      };
    },
  });
}
