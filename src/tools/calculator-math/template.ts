import { defineTool } from '../../engine/defineTool.ts';
import { tv, type EngineToolDefinition, type SchemaType } from '../../engine/types.ts';

export interface CalculatorField {
  name: string;
  labelEn: string;
  labelUr: string;
  defaultValue: number;
}

export interface CalculatorResult {
  /** Exact display result (may be text for checker/factorisation tools). */
  formattedResult: string;
  /** Working / explanation line shown under the result. */
  detailText: string;
}

export interface CalculatorSpec {
  slug: string;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  formulaText: string;
  keywords: string[];
  fields: CalculatorField[];
  compute: (values: Record<string, number>) => CalculatorResult;
}

export interface CalculatorInput {
  [key: string]: number;
}

export interface CalculatorOutput {
  formattedResult: string;
  formulaText: string;
  detailText: string;
}

export const CALCULATOR_MATH_CATEGORY = {
  en: 'Math Calculators',
  ur: 'ریاضی کیلکولیٹر (Math Calculators)',
  hi: 'गणित कैलकुलेटर (Math Calculators)',
  ar: 'حاسبات الرياضيات',
  bn: 'গণিত ক্যালকুলেটর (Math Calculators)',
};

/** Format with up to 15 significant digits, trimming float noise. */
export function fmt(value: number): string {
  if (!Number.isFinite(value)) throw new Error('Result is too large to display.');
  if (value === 0) return '0';
  const rounded = Number(value.toPrecision(15));
  if (Number.isInteger(rounded) && Math.abs(rounded) < 1e21) return String(rounded);
  return String(rounded);
}

export function requireInteger(value: number, label: string): number {
  if (!Number.isInteger(value)) throw new Error(`${label} must be a whole number.`);
  return value;
}

export function createCalculatorTool(spec: CalculatorSpec): EngineToolDefinition {
  const shape: Record<string, ReturnType<typeof tv.number>> = {};
  for (const field of spec.fields) {
    shape[field.name] = tv.number({ label: field.labelEn });
  }
  return defineTool<CalculatorInput, CalculatorOutput>({
    id: `calculator-math-${spec.slug}`,
    slug: spec.slug,
    categorySlug: 'calculator-math',
    categoryId: 'cat-calculator-math',
    filterGroup: 'calculator-math',
    layout: 'standard-io',
    maxInputBytes: 8192,
    timeoutMs: 5000,
    metadata: {
      title: { en: spec.titleEn, ur: spec.titleUr },
      summary: { en: spec.summaryEn, ur: spec.summaryUr },
      seoTitle: {
        en: `${spec.titleEn} — Free Online — ToolKoraHub`,
        ur: `${spec.titleUr} — مفت آن لائن — ToolKoraHub`,
      },
      seoDescription: { en: spec.summaryEn, ur: spec.summaryUr },
      categoryName: CALCULATOR_MATH_CATEGORY,
      keywords: Array.from(new Set([spec.slug, spec.titleEn.toLowerCase(), ...spec.keywords])),
      formats: ['exact formula', 'browser'],
    },
    fields: spec.fields.map((f) => ({
      name: f.name,
      kind: 'number' as const,
      label: { en: f.labelEn, ur: f.labelUr },
      defaultValue: f.defaultValue,
    })),
    inputSchema: tv.object(shape),
    outputSchema: tv.object({
      formattedResult: tv.string({ label: 'Result' }),
      formulaText: tv.string({ label: 'Formula' }),
      detailText: tv.string({ label: 'Working' }),
    }),
    execute(input) {
      const result = spec.compute(input);
      return {
        formattedResult: result.formattedResult,
        formulaText: spec.formulaText,
        detailText: result.detailText,
      };
    },
  }) as unknown as EngineToolDefinition;
}

export interface MixedCalculatorField {
  name: string;
  labelEn: string;
  labelUr: string;
  kind: 'number' | 'text';
  defaultValue: number | string;
}

export interface MixedCalculatorSpec {
  slug: string;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  formulaText: string;
  keywords: string[];
  fields: MixedCalculatorField[];
  compute: (values: Record<string, number | string>) => CalculatorResult;
}

/** Same shell/styles as createCalculatorTool, with text fields for expressions/lists. */
export function createMixedCalculatorTool(spec: MixedCalculatorSpec): EngineToolDefinition {
  const shape: Record<string, SchemaType<unknown>> = {};
  for (const field of spec.fields) {
    shape[field.name] =
      field.kind === 'number'
        ? (tv.number({ label: field.labelEn }) as SchemaType<unknown>)
        : (tv.string({ label: field.labelEn, maxLength: 2000, trim: true }) as SchemaType<unknown>);
  }
  return defineTool<Record<string, number | string>, CalculatorOutput>({
    id: `calculator-math-${spec.slug}`,
    slug: spec.slug,
    categorySlug: 'calculator-math',
    categoryId: 'cat-calculator-math',
    filterGroup: 'calculator-math',
    layout: 'standard-io',
    maxInputBytes: 8192,
    timeoutMs: 5000,
    metadata: {
      title: { en: spec.titleEn, ur: spec.titleUr },
      summary: { en: spec.summaryEn, ur: spec.summaryUr },
      seoTitle: {
        en: `${spec.titleEn} — Free Online — ToolKoraHub`,
        ur: `${spec.titleUr} — مفت آن لائن — ToolKoraHub`,
      },
      seoDescription: { en: spec.summaryEn, ur: spec.summaryUr },
      categoryName: CALCULATOR_MATH_CATEGORY,
      keywords: Array.from(new Set([spec.slug, spec.titleEn.toLowerCase(), ...spec.keywords])),
      formats: ['exact formula', 'browser'],
    },
    fields: spec.fields.map((f) => ({
      name: f.name,
      kind: f.kind,
      label: { en: f.labelEn, ur: f.labelUr },
      defaultValue: f.defaultValue,
    })),
    inputSchema: tv.object(shape) as SchemaType<Record<string, number | string>>,
    outputSchema: tv.object({
      formattedResult: tv.string({ label: 'Result' }),
      formulaText: tv.string({ label: 'Formula' }),
      detailText: tv.string({ label: 'Working' }),
    }),
    execute(input) {
      const result = spec.compute(input);
      return {
        formattedResult: result.formattedResult,
        formulaText: spec.formulaText,
        detailText: result.detailText,
      };
    },
  }) as unknown as EngineToolDefinition;
}
