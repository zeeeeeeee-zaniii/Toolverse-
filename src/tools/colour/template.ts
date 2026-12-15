import { defineTool } from '../../engine/defineTool.ts';
import { tv, type SchemaType, type ValidationResult } from '../../engine/types.ts';
import {
  COLOR_FORMATS,
  COLOR_FORMAT_MAP,
  formatColorOutput,
  parseColorValue,
  rgbaToHex,
  type ColorFormatId,
  type ColorFormatMeta,
} from './colorMath.ts';

export interface ColorConversionInput {
  value: string;
  fromFormatId: ColorFormatId;
  toFormatId: ColorFormatId;
}

export interface ColorConversionOutput {
  inputValue: string;
  formattedResult: string;
  swatchHex: string;
  swatchCss: string;
  isApproximate: boolean;
  fromFormatId: ColorFormatId;
  toFormatId: ColorFormatId;
  fromLabel: string;
  toLabel: string;
  exactnessLabelEn: string;
  exactnessLabelUr: string;
  sourceSwatchLabel: string;
  targetSwatchLabel: string;
}

const COLOR_FORMAT_IDS = COLOR_FORMATS.map((f) => f.id) as readonly ColorFormatId[];

const colorInputSchema: SchemaType<ColorConversionInput> = {
  kind: 'object',
  safeParse(raw: unknown): ValidationResult<ColorConversionInput> {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
      return { success: false, error: 'Enter a colour value to convert.' };
    }
    const record = raw as Record<string, unknown>;
    const fromCheck = tv.enum(COLOR_FORMAT_IDS, 'Source colour format').safeParse(record.fromFormatId);
    if (!fromCheck.success) return { success: false, error: fromCheck.error };

    const toCheck = tv.enum(COLOR_FORMAT_IDS, 'Target colour format').safeParse(record.toFormatId);
    if (!toCheck.success) return { success: false, error: toCheck.error };

    const valueCheck = tv
      .string({ label: 'Colour value', minLength: 1, maxLength: 160, trim: true })
      .safeParse(record.value);
    if (!valueCheck.success) {
      return { success: false, error: 'Enter a colour value to convert.' };
    }

    const parsed = parseColorValue(valueCheck.data, fromCheck.data);
    if (!parsed.ok) {
      return { success: false, error: parsed.error };
    }

    return {
      success: true,
      data: {
        value: valueCheck.data,
        fromFormatId: fromCheck.data,
        toFormatId: toCheck.data,
      },
    };
  },
};

export interface ColorPairToolOptions {
  fromFormat: ColorFormatMeta;
  toFormat: ColorFormatMeta;
  extraKeywords?: string[];
}

export function createColorConverterTool(options: ColorPairToolOptions) {
  const { fromFormat, toFormat, extraKeywords = [] } = options;
  const slug = `${fromFormat.slugPart}-to-${toFormat.slugPart}-converter`;
  const pairIsApproximate = fromFormat.isApproximateSystem || toFormat.isApproximateSystem;

  const titleEn = `${fromFormat.shortName} to ${toFormat.shortName} Colour Converter`;
  const titleUr = `${fromFormat.label.ur} سے ${toFormat.label.ur} رنگ کنورٹر`;

  const summaryEn = pairIsApproximate
    ? `Convert ${fromFormat.shortName} colours to ${toFormat.shortName} in your browser with a live colour preview. Note: ${fromFormat.isApproximateSystem || toFormat.isApproximateSystem ? 'proprietary swatch systems (NCS, Pantone, RAL) return the closest perceptual match (Approximate — closest match).' : ''}`
    : `Convert ${fromFormat.shortName} colours to ${toFormat.shortName} directly in your browser using exact standard colour math and a live swatch preview — 0 B uploaded.`;

  const summaryUr = pairIsApproximate
    ? `${fromFormat.label.ur} رنگ کو ${toFormat.label.ur} میں لائیو رنگ جھلک کے ساتھ تبدیل کریں — نوٹ: این سی ایس، پینٹون اور آر اے ایل تخمینی قریب ترین میچ فراہم کرتے ہیں۔`
    : `${fromFormat.label.ur} کو ${toFormat.label.ur} میں درست معیاری ریاضی اور لائیو رنگ جھلک کے ساتھ براؤزر میں تبدیل کریں۔`;

  const combinedKeywords = Array.from(
    new Set([
      slug,
      `${fromFormat.slugPart} to ${toFormat.slugPart}`,
      `${fromFormat.slugPart} ${toFormat.slugPart}`,
      `${fromFormat.shortName.toLowerCase()} to ${toFormat.shortName.toLowerCase()}`,
      'color converter',
      'colour converter',
      'rang',
      'rang badlo',
      'رنگ',
      ...fromFormat.aliases,
      ...toFormat.aliases,
      ...extraKeywords,
    ]),
  );

  return defineTool<ColorConversionInput, ColorConversionOutput>({
    id: `colour-${slug}`,
    slug,
    categorySlug: 'colour',
    categoryId: 'cat-colour',
    filterGroup: 'colour',
    layout: 'color-converter',
    maxInputBytes: 8192,
    timeoutMs: 5000,
    metadata: {
      title: { en: titleEn, ur: titleUr },
      summary: { en: summaryEn, ur: summaryUr },
      seoTitle: {
        en: `${titleEn} (${fromFormat.shortName} → ${toFormat.shortName}) — ToolKoraHub`,
        ur: `${titleUr} — ToolKoraHub`,
      },
      seoDescription: { en: summaryEn, ur: summaryUr },
      categoryName: { en: 'Colour Converters', ur: 'رنگ کنورٹرز' },
      keywords: combinedKeywords,
      formats: [
        fromFormat.shortName,
        toFormat.shortName,
        pairIsApproximate ? 'Approximate swatch match' : 'Exact sRGB / D65',
      ],
      defaultFromUnit: fromFormat.id,
      defaultToUnit: toFormat.id,
    },
    fields: [
      {
        name: 'value',
        kind: 'text',
        label: { en: 'Colour value', ur: 'رنگ کی مقدار' },
        defaultValue: fromFormat.example,
      },
      {
        name: 'fromFormatId',
        kind: 'unit-select',
        label: { en: 'From format', ur: 'اس فارمیٹ سے' },
        defaultValue: fromFormat.id,
      },
      {
        name: 'toFormatId',
        kind: 'unit-select',
        label: { en: 'To format', ur: 'اس فارمیٹ میں' },
        defaultValue: toFormat.id,
      },
    ],
    inputSchema: colorInputSchema,
    outputSchema: tv.object({
      inputValue: tv.string({ label: 'Input colour' }),
      formattedResult: tv.string({ label: 'Converted colour' }),
      swatchHex: tv.string({ label: 'Swatch hex' }),
      swatchCss: tv.string({ label: 'Swatch CSS' }),
      isApproximate: tv.boolean('Approximate indicator'),
      fromFormatId: tv.enum(COLOR_FORMAT_IDS, 'Source format'),
      toFormatId: tv.enum(COLOR_FORMAT_IDS, 'Target format'),
      fromLabel: tv.string({ label: 'Source label' }),
      toLabel: tv.string({ label: 'Target label' }),
      exactnessLabelEn: tv.string({ label: 'Exactness note EN' }),
      exactnessLabelUr: tv.string({ label: 'Exactness note UR' }),
      sourceSwatchLabel: tv.string({ label: 'Source swatch' }),
      targetSwatchLabel: tv.string({ label: 'Target swatch' }),
    }),
    execute(input) {
      const parsed = parseColorValue(input.value, input.fromFormatId);
      if (!parsed.ok) {
        throw new Error(parsed.error);
      }

      const activeFrom = COLOR_FORMAT_MAP[input.fromFormatId];
      const activeTo = COLOR_FORMAT_MAP[input.toFormatId];
      const formatted = formatColorOutput(parsed.rgba, input.toFormatId);
      const swatchHex = rgbaToHex(parsed.rgba);
      const swatchCss =
        parsed.rgba.a < 1
          ? `rgba(${Math.round(parsed.rgba.r)}, ${Math.round(parsed.rgba.g)}, ${Math.round(parsed.rgba.b)}, ${parsed.rgba.a})`
          : swatchHex;
      const isApproximate = activeFrom.isApproximateSystem || activeTo.isApproximateSystem;

      return {
        inputValue: input.value,
        formattedResult: formatted.formattedValue,
        swatchHex,
        swatchCss,
        isApproximate,
        fromFormatId: activeFrom.id,
        toFormatId: activeTo.id,
        fromLabel: activeFrom.shortName,
        toLabel: activeTo.shortName,
        exactnessLabelEn: isApproximate
          ? 'Approximate — closest match (proprietary swatch lookup)'
          : 'Exact mathematical conversion (sRGB D65)',
        exactnessLabelUr: isApproximate
          ? 'تخمینہ — قریب ترین رنگ (سواچ میچ)'
          : 'درست ریاضیاتی تبدیلی (sRGB D65)',
        sourceSwatchLabel: parsed.sourceSwatchLabel ?? '',
        targetSwatchLabel: formatted.targetSwatchLabel ?? '',
      };
    },
  });
}

export function generateColorPairTools(extraKeywords: string[] = []) {
  const generated = [];
  for (const fromFormat of COLOR_FORMATS) {
    for (const toFormat of COLOR_FORMATS) {
      if (fromFormat.id === toFormat.id) continue;
      generated.push(
        createColorConverterTool({
          fromFormat,
          toFormat,
          extraKeywords,
        }),
      );
    }
  }
  return generated;
}
