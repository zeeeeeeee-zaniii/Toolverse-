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

  const hasPace = fromUnit.paceNumerator !== undefined || toUnit.paceNumerator !== undefined;
  const hasMach = fromUnit.id === 'mach' || toUnit.id === 'mach';
  const paceNoteEn = hasPace
    ? ' Note: pace measures time per distance (inverse of speed).'
    : '';
  const paceNoteUr = hasPace
    ? ' نوٹ: یہ پیس (فی فاصلہ وقت) ہے، رفتار نہیں۔'
    : '';
  const machNoteEn = hasMach
    ? ' Fixed convention: 1 Mach = 343 m/s (speed of sound at sea level, 20°C).'
    : '';
  const machNoteUr = hasMach
    ? ' مقررہ معیار: 1 ماک = 343 میٹر فی سیکنڈ (سطحِ سمندر، 20°C)۔'
    : '';
  const hasImpHp = table.id === 'power' && (fromUnit.id === 'horsepower' || toUnit.id === 'horsepower');
  const hasMetricHp =
    table.id === 'power' && (fromUnit.id === 'metric-horsepower' || toUnit.id === 'metric-horsepower');
  const hpNoteEn =
    hasImpHp && hasMetricHp
      ? ' Note: Imperial/mechanical Horsepower (1 hp = 745.699872 W) and Metric Horsepower (1 PS = 735.49875 W) are different standards.'
      : hasImpHp
        ? ' Uses Imperial/mechanical Horsepower (1 hp = 745.699872 W), distinct from Metric Horsepower (PS = 735.49875 W).'
        : hasMetricHp
          ? ' Uses Metric Horsepower (1 PS = 735.49875 W, 75 kgf·m/s), distinct from Imperial Horsepower (hp = 745.699872 W).'
          : '';
  const hpNoteUr =
    hasImpHp && hasMetricHp
      ? ' نوٹ: امپیریل ہارس پاور (745.699872 W) اور میٹرک ہارس پاور (735.49875 W) دو مختلف معیارات ہیں۔'
      : hasImpHp
        ? ' نوٹ: امپیریل/میکینیکل ہارس پاور = 745.699872 W (میٹرک PS = 735.49875 W سے مختلف)۔'
        : hasMetricHp
          ? ' نوٹ: میٹرک ہارس پاور (PS) = 735.49875 W (امپیریل ہارس پاور 745.699872 W سے مختلف)۔'
          : '';

  const titleEn = `${fromUnit.name.en} to ${toUnit.name.en} Converter`;
  const titleUr = `${fromUnit.name.ur} سے ${toUnit.name.ur} کنورٹر`;

  const summaryEn = hasPace
    ? `Convert ${fromUnit.pluralName.en.toLowerCase()} (${fromUnit.symbol}) to ${toUnit.pluralName.en.toLowerCase()} (${toUnit.symbol}) in your browser — at 1 ${fromUnit.symbol} = ${oneForward} ${toUnit.symbol}.${paceNoteEn}${machNoteEn}`
    : `Convert ${fromUnit.pluralName.en.toLowerCase()} (${fromUnit.symbol}) to ${toUnit.pluralName.en.toLowerCase()} (${toUnit.symbol}) in your browser with exact factors — 1 ${fromUnit.symbol} = ${oneForward} ${toUnit.symbol}.${machNoteEn}${hpNoteEn}`;
  const summaryUr = `${fromUnit.name.ur} (${fromUnit.symbol}) کو ${toUnit.name.ur} (${toUnit.symbol}) میں درست حساب کے ساتھ براہِ راست براؤزر میں تبدیل کریں۔${paceNoteUr}${machNoteUr}${hpNoteUr}`;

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
                        : table.id === 'speed'
                          ? 'speed'
                          : table.id === 'power'
                            ? 'power'
                            : table.id === 'area'
                              ? 'area'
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
      const involvesPace =
        activeFrom.paceNumerator !== undefined || activeTo.paceNumerator !== undefined;
      if (involvesPace && (!Number.isFinite(input.value) || input.value <= 0)) {
        throw new Error('Pace conversions require a positive value greater than 0.');
      }

      const raw = convertUnitValue(input.value, activeFrom, activeTo);
      if (!Number.isFinite(raw)) {
        throw new Error('Unable to compute conversion for the supplied value.');
      }
      const resultValue = Number(raw.toPrecision(13));
      const formattedResult = formatConvertedNumber(raw);
      const unitFactorForward = formatConvertedNumber(convertUnitValue(1, activeFrom, activeTo));
      const unitFactorInverse = formatConvertedNumber(convertUnitValue(1, activeTo, activeFrom));

      let formulaText = `1 ${activeFrom.symbol} = ${unitFactorForward} ${activeTo.symbol}`;
      let inverseFormulaText = `1 ${activeTo.symbol} = ${unitFactorInverse} ${activeFrom.symbol}`;

      if (involvesPace && activeFrom.id !== activeTo.id) {
        if (activeFrom.paceNumerator !== undefined && activeTo.paceNumerator === undefined) {
          const paceConst = activeFrom.id === 'minutes-per-kilometer' ? '16.6666667' : '26.8224';
          formulaText = `v (m/s) = ${paceConst} ÷ ${activeFrom.symbol} · 1 ${activeFrom.symbol} = ${unitFactorForward} ${activeTo.symbol}`;
          inverseFormulaText = `reciprocal pace · 1 ${activeTo.symbol} = ${unitFactorInverse} ${activeFrom.symbol}`;
        } else if (activeFrom.paceNumerator === undefined && activeTo.paceNumerator !== undefined) {
          const paceConst = activeTo.id === 'minutes-per-kilometer' ? '16.6666667' : '26.8224';
          formulaText = `${activeTo.symbol} = ${paceConst} ÷ v (m/s) · 1 ${activeFrom.symbol} = ${unitFactorForward} ${activeTo.symbol}`;
          inverseFormulaText = `reciprocal pace · 1 ${activeTo.symbol} = ${unitFactorInverse} ${activeFrom.symbol}`;
        } else {
          formulaText = `pace A → v (m/s) → pace B · 1 ${activeFrom.symbol} = ${unitFactorForward} ${activeTo.symbol}`;
          inverseFormulaText = `1 ${activeTo.symbol} = ${unitFactorInverse} ${activeFrom.symbol}`;
        }
      }

      return {
        inputValue: input.value,
        resultValue,
        formattedResult,
        fromUnitId: activeFrom.id,
        toUnitId: activeTo.id,
        fromSymbol: activeFrom.symbol,
        toSymbol: activeTo.symbol,
        formulaText,
        inverseFormulaText,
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
