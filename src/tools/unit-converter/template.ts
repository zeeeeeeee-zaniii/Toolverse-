import { defineTool } from '../../engine/defineTool.ts';
import { tv } from '../../engine/types.ts';
import {
  convertUnitValue,
  formatConvertedNumber,
  type UnitTableDefinition,
  type UnitTableEntry,
} from './lengthUnits.ts';

export interface UnitConversionInput {
  value: number;
  fromUnitId: string;
  toUnitId: string;
}

export interface UnitConversionOutput {
  inputValue: number;
  resultValue: number;
  formattedResult: string;
  fromUnitId: string;
  toUnitId: string;
  fromSymbol: string;
  toSymbol: string;
  formulaText: string;
  inverseFormulaText: string;
}

export interface UnitPairToolOptions {
  table: UnitTableDefinition;
  categoryId: string;
  fromUnit: UnitTableEntry;
  toUnit: UnitTableEntry;
  extraKeywords?: string[];
}

export function createUnitConverterTool(options: UnitPairToolOptions) {
  const { table, categoryId, fromUnit, toUnit, extraKeywords = [] } = options;
  const unitIds = table.units.map((u) => u.id);
  const slug = `${fromUnit.slugPart}-to-${toUnit.slugPart}-converter`;

  const oneForward = formatConvertedNumber(convertUnitValue(1, fromUnit, toUnit));
  const oneInverse = formatConvertedNumber(convertUnitValue(1, toUnit, fromUnit));

  const titleEn = `${fromUnit.name.en} to ${toUnit.name.en} Converter`;
  const titleUr = `${fromUnit.name.ur} سے ${toUnit.name.ur} کنورٹر`;

  const summaryEn = `Convert ${fromUnit.pluralName.en.toLowerCase()} (${fromUnit.symbol}) to ${toUnit.pluralName.en.toLowerCase()} (${toUnit.symbol}) in your browser with exact factors — 1 ${fromUnit.symbol} = ${oneForward} ${toUnit.symbol}.`;
  const summaryUr = `${fromUnit.name.ur} (${fromUnit.symbol}) کو ${toUnit.name.ur} (${toUnit.symbol}) میں درست حساب کے ساتھ براہِ راست براؤزر میں تبدیل کریں۔`;

  const combinedKeywords = Array.from(
    new Set([
      slug,
      `${fromUnit.slugPart} to ${toUnit.slugPart}`,
      `${fromUnit.slugPart} ${toUnit.slugPart}`,
      `${fromUnit.name.en.toLowerCase()} to ${toUnit.name.en.toLowerCase()}`,
      `${fromUnit.symbol} to ${toUnit.symbol}`,
      ...fromUnit.aliases,
      ...toUnit.aliases,
      ...extraKeywords,
    ]),
  );

  return defineTool<UnitConversionInput, UnitConversionOutput>({
    id: `${table.id}-${slug}`,
    slug,
    categorySlug: table.categorySlug,
    categoryId,
    filterGroup:
      table.id === 'length'
        ? 'length'
        : table.id === 'volume'
          ? 'volume'
          : table.id === 'data-transfer'
            ? 'data-transfer'
            : table.id === 'angle'
              ? 'angle'
              : table.id === 'time'
                ? 'time'
                : table.id === 'pressure'
                  ? 'pressure'
                  : table.id === 'mass-weight'
                    ? 'mass-weight'
                    : table.id === 'energy'
                      ? 'energy'
                      : table.id === 'data-storage'
                        ? 'data-storage'
                        : 'everyday',
    layout: 'unit-converter',
    maxInputBytes: 8192,
    timeoutMs: 5000,
    metadata: {
      title: { en: titleEn, ur: titleUr },
      summary: { en: summaryEn, ur: summaryUr },
      seoTitle: {
        en: `${titleEn} (${fromUnit.symbol} to ${toUnit.symbol}) — ToolVerse`,
        ur: `${titleUr} (${fromUnit.symbol} → ${toUnit.symbol}) — ToolVerse`,
      },
      seoDescription: { en: summaryEn, ur: summaryUr },
      categoryName: table.title,
      keywords: combinedKeywords,
      formats: [fromUnit.symbol, toUnit.symbol, 'exact SI'],
      unitTableId: table.id,
      defaultFromUnit: fromUnit.id,
      defaultToUnit: toUnit.id,
    },
    fields: [
      {
        name: 'value',
        kind: 'number',
        label: { en: 'Value', ur: 'مقدار' },
        defaultValue: 1,
      },
      {
        name: 'fromUnitId',
        kind: 'unit-select',
        label: { en: 'From unit', ur: 'اس اکائی سے' },
        defaultValue: fromUnit.id,
        unitTableId: table.id,
      },
      {
        name: 'toUnitId',
        kind: 'unit-select',
        label: { en: 'To unit', ur: 'اس اکائی میں' },
        defaultValue: toUnit.id,
        unitTableId: table.id,
      },
    ],
    inputSchema: tv.object({
      value: tv.number({ label: 'Measurement value' }),
      fromUnitId: tv.enum(unitIds, 'Source unit'),
      toUnitId: tv.enum(unitIds, 'Target unit'),
    }),
    outputSchema: tv.object({
      inputValue: tv.number({ label: 'Input' }),
      resultValue: tv.number({ label: 'Converted result' }),
      formattedResult: tv.string({ label: 'Formatted output' }),
      fromUnitId: tv.enum(unitIds, 'Source unit'),
      toUnitId: tv.enum(unitIds, 'Target unit'),
      fromSymbol: tv.string({ label: 'Source symbol' }),
      toSymbol: tv.string({ label: 'Target symbol' }),
      formulaText: tv.string({ label: 'Formula' }),
      inverseFormulaText: tv.string({ label: 'Inverse formula' }),
    }),
    execute(input) {
      const activeFrom = table.units.find((u) => u.id === input.fromUnitId)!;
      const activeTo = table.units.find((u) => u.id === input.toUnitId)!;
      const raw = convertUnitValue(input.value, activeFrom, activeTo);
      const resultValue = Number(raw.toPrecision(12));
      const formattedResult = formatConvertedNumber(raw);
      const unitFactorForward = formatConvertedNumber(convertUnitValue(1, activeFrom, activeTo));
      const unitFactorInverse = formatConvertedNumber(convertUnitValue(1, activeTo, activeFrom));

      return {
        inputValue: input.value,
        resultValue,
        formattedResult,
        fromUnitId: activeFrom.id,
        toUnitId: activeTo.id,
        fromSymbol: activeFrom.symbol,
        toSymbol: activeTo.symbol,
        formulaText: `1 ${activeFrom.symbol} = ${unitFactorForward} ${activeTo.symbol}`,
        inverseFormulaText: `1 ${activeTo.symbol} = ${unitFactorInverse} ${activeFrom.symbol}`,
      };
    },
  });
}

export function generateOrderedUnitPairTools(
  table: UnitTableDefinition,
  categoryId: string,
  extraKeywords: string[] = [],
) {
  const generated = [];
  for (const fromUnit of table.units) {
    for (const toUnit of table.units) {
      if (fromUnit.id === toUnit.id) continue;
      generated.push(
        createUnitConverterTool({
          table,
          categoryId,
          fromUnit,
          toUnit,
          extraKeywords,
        }),
      );
    }
  }
  return generated;
}
