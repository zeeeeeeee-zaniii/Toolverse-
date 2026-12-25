import { defineTool } from '../../engine/defineTool.ts';
import { tv, type EngineToolDefinition } from '../../engine/types.ts';
import {
  convertUnitValue,
  formatConvertedNumber,
  type UnitTableDefinition,
  type UnitTableEntry,
} from './lengthUnits.ts';
import { type PaperSizeUnitEntry } from './paperSizeUnits.ts';
import { getTemperatureFormulaPair, type TemperatureUnitEntry } from './temperatureUnits.ts';
import { convertTimeZoneDateTime, type TimeZoneUnitEntry } from './timeZoneUnits.ts';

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

export interface TimeZoneConversionInput {
  date: string;
  time: string;
  fromUnitId: string;
  toUnitId: string;
}

export interface TimeZoneConversionOutput {
  formattedResult: string;
  fromUnitId: string;
  toUnitId: string;
  fromSymbol: string;
  toSymbol: string;
  formulaText: string;
  inverseFormulaText: string;
  sourceDate: string;
  sourceTime24: string;
  sourceTime12: string;
  sourceDisplayDate: string;
  sourceOffsetLabel: string;
  sourceZoneAbbr: string;
  targetDate: string;
  targetTime24: string;
  targetTime12: string;
  targetDisplayDate: string;
  targetOffsetLabel: string;
  targetZoneAbbr: string;
  dayDelta: number;
  dayDeltaLabelEn: string;
  dayDeltaLabelUr: string;
  diffMinutes: number;
  diffLabelEn: string;
  diffLabelUr: string;
  fromTimeZone: string;
  toTimeZone: string;
}

export interface CurrencyConversionInput {
  value: number;
  fromUnitId: string;
  toUnitId: string;
  exchangeRate: number;
  rateSourceLabel: string;
  rateDate: string;
  isManualRate: boolean;
  isStale: boolean;
}

export interface CurrencyConversionOutput {
  inputValue: number;
  resultValue: number;
  formattedResult: string;
  fromUnitId: string;
  toUnitId: string;
  fromSymbol: string;
  toSymbol: string;
  fromCode: string;
  toCode: string;
  exchangeRate: number;
  inverseRate: number;
  formulaText: string;
  inverseFormulaText: string;
  rateSourceLabel: string;
  rateDate: string;
  isManualRate: boolean;
  isStale: boolean;
}

export interface UnitPairToolOptions {
  table: UnitTableDefinition;
  categoryId: string;
  fromUnit: UnitTableEntry;
  toUnit: UnitTableEntry;
  extraKeywords?: string[];
}

export function createUnitConverterTool(options: UnitPairToolOptions): EngineToolDefinition {
  const { table, categoryId, fromUnit, toUnit, extraKeywords = [] } = options;
  const unitIds = table.units.map((u) => u.id);

  if (table.id === 'time-zone') {
    const tzFrom = fromUnit as TimeZoneUnitEntry;
    const tzTo = toUnit as TimeZoneUnitEntry;
    const slug = `${fromUnit.slugPart}-to-${toUnit.slugPart}-time-converter`;
    const titleEn = `${fromUnit.name.en} to ${toUnit.name.en} Time Converter`;
    const titleUr = `${fromUnit.name.ur} سے ${toUnit.name.ur} وقت کنورٹر`;
    const summaryEn = `Convert local date and time from ${fromUnit.name.en} (${tzFrom.timeZone}) to ${toUnit.name.en} (${tzTo.timeZone}) in your browser with automatic DST and UTC offsets for any date.`;
    const summaryUr = `${fromUnit.name.ur} سے ${toUnit.name.ur} کا مقامی وقت اور تاریخ درست DST اور UTC فرق کے ساتھ براہِ راست براؤزر میں تبدیل کریں۔`;

    const combinedKeywords = Array.from(
      new Set([
        slug,
        `${fromUnit.slugPart} to ${toUnit.slugPart}`,
        `${fromUnit.slugPart} to ${toUnit.slugPart} time`,
        `${fromUnit.name.en.toLowerCase()} to ${toUnit.name.en.toLowerCase()} time`,
        `${fromUnit.name.en.toLowerCase()} to ${toUnit.name.en.toLowerCase()}`,
        `${fromUnit.symbol} to ${toUnit.symbol}`,
        ...fromUnit.aliases,
        ...toUnit.aliases,
        ...extraKeywords,
      ]),
    );

    return defineTool<TimeZoneConversionInput, TimeZoneConversionOutput>({
      id: `${table.id}-${slug}`,
      slug,
      categorySlug: table.categorySlug,
      categoryId,
      filterGroup: 'time-zone',
      layout: 'unit-converter',
      maxInputBytes: 8192,
      timeoutMs: 5000,
      metadata: {
        title: { en: titleEn, ur: titleUr },
        summary: { en: summaryEn, ur: summaryUr },
        seoTitle: {
          en: `${titleEn} (${fromUnit.symbol} to ${toUnit.symbol}) — ToolKoraHub`,
          ur: `${titleUr} (${fromUnit.symbol} → ${toUnit.symbol}) — ToolKoraHub`,
        },
        seoDescription: { en: summaryEn, ur: summaryUr },
        categoryName: table.title,
        keywords: combinedKeywords,
        formats: [fromUnit.symbol, toUnit.symbol, 'DST-aware'],
        unitTableId: table.id,
        defaultFromUnit: fromUnit.id,
        defaultToUnit: toUnit.id,
      },
      fields: [
        {
          name: 'date',
          kind: 'text',
          label: { en: 'Date (Source city)', ur: 'تاریخ (پہلا شہر)' },
          defaultValue: '2026-01-15',
        },
        {
          name: 'time',
          kind: 'text',
          label: { en: 'Time (24h)', ur: 'وقت (24 گھنٹے)' },
          defaultValue: '12:00',
        },
        {
          name: 'fromUnitId',
          kind: 'unit-select',
          label: { en: 'From city', ur: 'اس شہر سے' },
          defaultValue: fromUnit.id,
          unitTableId: table.id,
        },
        {
          name: 'toUnitId',
          kind: 'unit-select',
          label: { en: 'To city', ur: 'اس شہر میں' },
          defaultValue: toUnit.id,
          unitTableId: table.id,
        },
      ],
      inputSchema: tv.object({
        date: tv.string({ label: 'Date', minLength: 8, maxLength: 16, trim: true }),
        time: tv.string({ label: 'Time', minLength: 4, maxLength: 10, trim: true }),
        fromUnitId: tv.enum(unitIds, 'Source city'),
        toUnitId: tv.enum(unitIds, 'Target city'),
      }),
      outputSchema: tv.object({
        formattedResult: tv.string({ label: 'Converted time' }),
        fromUnitId: tv.enum(unitIds, 'Source city'),
        toUnitId: tv.enum(unitIds, 'Target city'),
        fromSymbol: tv.string({ label: 'Source code' }),
        toSymbol: tv.string({ label: 'Target code' }),
        formulaText: tv.string({ label: 'Offset summary' }),
        inverseFormulaText: tv.string({ label: 'Difference summary' }),
        sourceDate: tv.string({ label: 'Source ISO date' }),
        sourceTime24: tv.string({ label: 'Source 24h time' }),
        sourceTime12: tv.string({ label: 'Source 12h time' }),
        sourceDisplayDate: tv.string({ label: 'Source display date' }),
        sourceOffsetLabel: tv.string({ label: 'Source UTC offset' }),
        sourceZoneAbbr: tv.string({ label: 'Source zone label' }),
        targetDate: tv.string({ label: 'Target ISO date' }),
        targetTime24: tv.string({ label: 'Target 24h time' }),
        targetTime12: tv.string({ label: 'Target 12h time' }),
        targetDisplayDate: tv.string({ label: 'Target display date' }),
        targetOffsetLabel: tv.string({ label: 'Target UTC offset' }),
        targetZoneAbbr: tv.string({ label: 'Target zone label' }),
        dayDelta: tv.number({ label: 'Day offset' }),
        dayDeltaLabelEn: tv.string({ label: 'Day label EN' }),
        dayDeltaLabelUr: tv.string({ label: 'Day label UR' }),
        diffMinutes: tv.number({ label: 'Offset difference minutes' }),
        diffLabelEn: tv.string({ label: 'Difference EN' }),
        diffLabelUr: tv.string({ label: 'Difference UR' }),
        fromTimeZone: tv.string({ label: 'Source zone' }),
        toTimeZone: tv.string({ label: 'Target zone' }),
      }),
      execute(input) {
        const activeFrom = table.units.find((u) => u.id === input.fromUnitId) as TimeZoneUnitEntry;
        const activeTo = table.units.find((u) => u.id === input.toUnitId) as TimeZoneUnitEntry;
        const converted = convertTimeZoneDateTime(
          input.date,
          input.time,
          activeFrom.timeZone,
          activeTo.timeZone,
        );

        return {
          formattedResult: `${converted.targetTime24} (${converted.targetDisplayDate}, ${converted.dayDeltaLabelEn})`,
          fromUnitId: activeFrom.id,
          toUnitId: activeTo.id,
          fromSymbol: activeFrom.symbol,
          toSymbol: activeTo.symbol,
          formulaText: `${activeFrom.name.en}: ${converted.sourceOffsetLabel} (${converted.sourceZoneAbbr}) -> ${activeTo.name.en}: ${converted.targetOffsetLabel} (${converted.targetZoneAbbr})`,
          inverseFormulaText: `${activeTo.name.en} is ${converted.diffLabelEn}`,
          sourceDate: converted.sourceDate,
          sourceTime24: converted.sourceTime24,
          sourceTime12: converted.sourceTime12,
          sourceDisplayDate: converted.sourceDisplayDate,
          sourceOffsetLabel: converted.sourceOffsetLabel,
          sourceZoneAbbr: converted.sourceZoneAbbr,
          targetDate: converted.targetDate,
          targetTime24: converted.targetTime24,
          targetTime12: converted.targetTime12,
          targetDisplayDate: converted.targetDisplayDate,
          targetOffsetLabel: converted.targetOffsetLabel,
          targetZoneAbbr: converted.targetZoneAbbr,
          dayDelta: converted.dayDelta,
          dayDeltaLabelEn: converted.dayDeltaLabelEn,
          dayDeltaLabelUr: converted.dayDeltaLabelUr,
          diffMinutes: converted.diffMinutes,
          diffLabelEn: converted.diffLabelEn,
          diffLabelUr: converted.diffLabelUr,
          fromTimeZone: activeFrom.timeZone,
          toTimeZone: activeTo.timeZone,
        };
      },
    }) as unknown as EngineToolDefinition;
  }

  if (table.id === 'currency') {
    const slug = `${fromUnit.slugPart}-to-${toUnit.slugPart}-converter`;
    const fromCode = fromUnit.id.toUpperCase();
    const toCode = toUnit.id.toUpperCase();
    const titleEn = `${fromUnit.name.en} (${fromCode}) to ${toUnit.name.en} (${toCode}) Converter`;
    const titleUr = `${fromUnit.name.ur} (${fromCode}) سے ${toUnit.name.ur} (${toCode}) کرنسی کنورٹر`;
    const summaryEn = `Convert ${fromUnit.name.en} (${fromCode}) to ${toUnit.name.en} (${toCode}) using live exchange rates cached daily in your browser, with optional manual rate override. Your typed amounts never leave your device.`;
    const summaryUr = `${fromUnit.name.ur} (${fromCode}) کو ${toUnit.name.ur} (${toCode}) میں روزانہ اپڈیٹ ہونے والے لائیو ریٹ یا دستی ریٹ کے ساتھ براؤزر میں تبدیل کریں۔ آپ کی درج کردہ رقم آپ کے آلے سے باہر نہیں جاتی۔`;

    const combinedKeywords = Array.from(
      new Set([
        slug,
        `${fromUnit.slugPart} to ${toUnit.slugPart}`,
        `${fromUnit.slugPart} ${toUnit.slugPart}`,
        `${fromUnit.name.en.toLowerCase()} to ${toUnit.name.en.toLowerCase()}`,
        `${fromCode} to ${toCode}`,
        `${fromUnit.symbol} to ${toUnit.symbol}`,
        ...fromUnit.aliases,
        ...toUnit.aliases,
        ...extraKeywords,
      ]),
    );

    return defineTool<CurrencyConversionInput, CurrencyConversionOutput>({
      id: `${table.id}-${slug}`,
      slug,
      categorySlug: table.categorySlug,
      categoryId,
      filterGroup: 'currency',
      layout: 'unit-converter',
      maxInputBytes: 8192,
      timeoutMs: 5000,
      metadata: {
        title: { en: titleEn, ur: titleUr },
        summary: { en: summaryEn, ur: summaryUr },
        seoTitle: {
          en: `${titleEn} — Live Rate — ToolKoraHub`,
          ur: `${titleUr} — لائیو ریٹ — ToolKoraHub`,
        },
        seoDescription: { en: summaryEn, ur: summaryUr },
        categoryName: table.title,
        keywords: combinedKeywords,
        formats: [fromCode, toCode, 'live rate'],
        unitTableId: table.id,
        defaultFromUnit: fromUnit.id,
        defaultToUnit: toUnit.id,
      },
      fields: [
        {
          name: 'value',
          kind: 'number',
          label: { en: 'Amount', ur: 'رقم' },
          defaultValue: 1,
        },
        {
          name: 'fromUnitId',
          kind: 'unit-select',
          label: { en: 'From currency', ur: 'اس کرنسی سے' },
          defaultValue: fromUnit.id,
          unitTableId: table.id,
        },
        {
          name: 'toUnitId',
          kind: 'unit-select',
          label: { en: 'To currency', ur: 'اس کرنسی میں' },
          defaultValue: toUnit.id,
          unitTableId: table.id,
        },
      ],
      inputSchema: tv.object({
        value: tv.number({ label: 'Amount', min: 0 }),
        fromUnitId: tv.enum(unitIds, 'Source currency'),
        toUnitId: tv.enum(unitIds, 'Target currency'),
        exchangeRate: tv.number({ label: 'Exchange rate', min: 1e-12 }),
        rateSourceLabel: tv.string({ label: 'Rate source' }),
        rateDate: tv.string({ label: 'Rate date' }),
        isManualRate: tv.boolean('Manual override'),
        isStale: tv.boolean('Stale indicator'),
      }),
      outputSchema: tv.object({
        inputValue: tv.number({ label: 'Input amount' }),
        resultValue: tv.number({ label: 'Converted amount' }),
        formattedResult: tv.string({ label: 'Formatted amount' }),
        fromUnitId: tv.enum(unitIds, 'Source currency'),
        toUnitId: tv.enum(unitIds, 'Target currency'),
        fromSymbol: tv.string({ label: 'Source symbol' }),
        toSymbol: tv.string({ label: 'Target symbol' }),
        fromCode: tv.string({ label: 'Source code' }),
        toCode: tv.string({ label: 'Target code' }),
        exchangeRate: tv.number({ label: 'Exchange rate' }),
        inverseRate: tv.number({ label: 'Inverse rate' }),
        formulaText: tv.string({ label: 'Rate formula' }),
        inverseFormulaText: tv.string({ label: 'Inverse formula' }),
        rateSourceLabel: tv.string({ label: 'Rate source' }),
        rateDate: tv.string({ label: 'Rate date' }),
        isManualRate: tv.boolean('Manual override'),
        isStale: tv.boolean('Stale indicator'),
      }),
      execute(input) {
        const activeFrom = table.units.find((u) => u.id === input.fromUnitId)!;
        const activeTo = table.units.find((u) => u.id === input.toUnitId)!;
        const activeFromCode = activeFrom.id.toUpperCase();
        const activeToCode = activeTo.id.toUpperCase();

        const effectiveRate = activeFrom.id === activeTo.id ? 1 : input.exchangeRate;
        const rawResult = input.value * effectiveRate;
        if (!Number.isFinite(rawResult)) {
          throw new Error('Unable to calculate currency conversion for this amount.');
        }

        const resultValue = Number(rawResult.toPrecision(13));
        const formattedResult = formatConvertedNumber(rawResult);
        const inverseRate = 1 / effectiveRate;
        const forwardRateText = formatConvertedNumber(effectiveRate);
        const inverseRateText = formatConvertedNumber(inverseRate);

        return {
          inputValue: input.value,
          resultValue,
          formattedResult,
          fromUnitId: activeFrom.id,
          toUnitId: activeTo.id,
          fromSymbol: activeFrom.symbol,
          toSymbol: activeTo.symbol,
          fromCode: activeFromCode,
          toCode: activeToCode,
          exchangeRate: effectiveRate,
          inverseRate,
          formulaText: `1 ${activeFromCode} = ${forwardRateText} ${activeToCode}`,
          inverseFormulaText: `1 ${activeToCode} = ${inverseRateText} ${activeFromCode}`,
          rateSourceLabel: input.rateSourceLabel,
          rateDate: input.rateDate,
          isManualRate: input.isManualRate,
          isStale: input.isStale,
        };
      },
    }) as unknown as EngineToolDefinition;
  }

  const slug = `${fromUnit.slugPart}-to-${toUnit.slugPart}-converter`;
  const sigDigits =
    table.id === 'unit-conversion-density'
      ? 17
      : table.id === 'unit-conversion-frequency'
        ? 16
        : table.id === 'unit-conversion-dynamic-viscosity' ||
            table.id === 'unit-conversion-electric-charge' ||
            table.id === 'unit-conversion-magnetic-flux' ||
            table.id === 'unit-conversion-mass-flow-rate' ||
            table.id === 'unit-conversion-electric-voltage' ||
            table.id === 'unit-conversion-molar-amount' ||
            table.id === 'unit-conversion-radiation-dose' ||
            table.id === 'unit-conversion-typography' ||
            table.id === 'unit-conversion-fuel-economy' ||
            table.id === 'unit-conversion-conductance' ||
            table.id === 'unit-conversion-electric-resistance' ||
            table.id === 'unit-conversion-inductance' ||
            table.id === 'unit-conversion-electric-field' ||
            table.id === 'unit-conversion-wave-number' ||
            table.id === 'unit-conversion-thermal-conductivity' ||
            table.id === 'unit-conversion-surface-tension' ||
            table.id === 'unit-conversion-specific-volume' ||
            table.id === 'unit-conversion-moment-of-inertia' ||
            table.id === 'unit-conversion-specific-heat' ||
            table.id === 'unit-conversion-heat-transfer-coefficient' ||
            table.id === 'unit-conversion-molar-volume' ||
            table.id === 'unit-conversion-angular-momentum' ||
            table.id === 'unit-conversion-impulse' ||
            table.id === 'unit-conversion-magnetic-field-strength' ||
            table.id === 'unit-conversion-energy-density' ||
            table.id === 'unit-conversion-engine-displacement' ||
            table.id === 'unit-conversion-blood-glucose' ||
            table.id === 'unit-conversion-cholesterol' ||
            table.id === 'unit-conversion-power-density' ||
            table.id === 'unit-conversion-cooking-volume'
          ? 15
          : table.id === 'unit-conversion-force'
            ? 14
            : 13;

  const oneForward = formatConvertedNumber(convertUnitValue(1, fromUnit, toUnit), sigDigits);
  // DEC-142 (F-49): summaries showed 13-17 significant digits and
  // lowercased acronyms ("us gallons", "hpa"). Display only: internal
  // conversion precision above is unchanged.
  const displayForward = formatConvertedNumber(convertUnitValue(1, fromUnit, toUnit), 6);
  const lowerPlural = (s: string) =>
    s.split(' ').map((w) => (/^[A-Z][A-Z0-9]*$/.test(w) || /[A-Z]/.test(w.slice(1)) ? w : w.toLowerCase())).join(' ');
  const oneInverse = formatConvertedNumber(convertUnitValue(1, toUnit, fromUnit), sigDigits);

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

  const isPaperSize = table.id === 'unit-conversion-paper-size';
  const paperFrom = isPaperSize ? (fromUnit as PaperSizeUnitEntry) : undefined;
  const paperTo = isPaperSize ? (toUnit as PaperSizeUnitEntry) : undefined;
  const paperDimEn =
    paperFrom && paperTo
      ? ` ${fromUnit.name.en} (${paperFrom.dimensionsMm} / ${paperFrom.dimensionsIn}) vs ${toUnit.name.en} (${paperTo.dimensionsMm} / ${paperTo.dimensionsIn}).`
      : '';
  const paperDimUr =
    paperFrom && paperTo
      ? ` پیمائش: ${fromUnit.name.ur} (${paperFrom.dimensionsMm} / ${paperFrom.dimensionsIn}) اور ${toUnit.name.ur} (${paperTo.dimensionsMm} / ${paperTo.dimensionsIn})۔`
      : '';

  const isElectricCurrent = table.id === 'electric-current';
  const hasGilbert =
    isElectricCurrent && (fromUnit.id === 'gilbert' || toUnit.id === 'gilbert');
  const hasCgsCurrent =
    isElectricCurrent &&
    (fromUnit.id === 'statampere' ||
      toUnit.id === 'statampere' ||
      fromUnit.id === 'franklin-per-second' ||
      toUnit.id === 'franklin-per-second');
  const electricNoteEn = [
    hasGilbert
      ? ' Note: Gilbert (Gi) is strictly a magnetomotive-force unit listed here at the conventional converter value 0.795774715 A.'
      : '',
    hasCgsCurrent
      ? ' Exact relation: 1 A = 2,997,924,580 Statampere (1 Statampere = 1 Franklin per Second).'
      : '',
  ]
    .filter(Boolean)
    .join('');
  const electricNoteUr = [
    hasGilbert
      ? ' نوٹ: گلبرٹ (Gi) دراصل مقناطیسی محرک قوت (MMF) کی اکائی ہے جسے یہاں روایتی کنورٹر قدر 0.795774715 A کے مطابق شامل کیا گیا ہے۔'
      : '',
    hasCgsCurrent
      ? ' قطعی نسبت: 1 A = 2,997,924,580 Statampere (1 Statampere = 1 Franklin per Second)۔'
      : '',
  ]
    .filter(Boolean)
    .join('');

  const isFrequency = table.id === 'unit-conversion-frequency';
  const angularUnitIds = new Set(['rpm', 'radians-per-second', 'degrees-per-second']);
  const hasAngularFreq =
    isFrequency && (angularUnitIds.has(fromUnit.id) || angularUnitIds.has(toUnit.id));
  const freqNoteEn = hasAngularFreq
    ? ' Note: RPM (1/60 Hz = 60 RPM per Hz), Radians per Second (1/(2π) Hz, 1 Hz = 6.283185307179586 rad/s), and Degrees per Second (1/360 Hz = 360 °/s per Hz) are angular-frequency units.'
    : '';
  const freqNoteUr = hasAngularFreq
    ? ' نوٹ: RPM (1/60 ہرٹز)، ریڈین فی سیکنڈ (1/(2π) ہرٹز، 1 Hz = 6.283185307179586 rad/s) اور ڈگری فی سیکنڈ (1/360 ہرٹز) زاویائی تعدد (Angular Frequency) کی اکائیاں ہیں۔'
    : '';

  const isTemperature = table.id === 'unit-conversion-temperature';
  const tempFormulaPair = isTemperature
    ? getTemperatureFormulaPair(fromUnit as TemperatureUnitEntry, toUnit as TemperatureUnitEntry)
    : undefined;
  const hasKelvinOrRankine =
    isTemperature &&
    (fromUnit.id === 'kelvin' ||
      toUnit.id === 'kelvin' ||
      fromUnit.id === 'rankine' ||
      toUnit.id === 'rankine');
  const hasDelisle =
    isTemperature && (fromUnit.id === 'delisle' || toUnit.id === 'delisle');
  const tempNoteEn = [
    hasKelvinOrRankine ? ' Absolute zero is −273.15°C = 0 K = 0°R.' : '',
    hasDelisle
      ? ' Delisle is a reversed scale — hotter temperatures yield a smaller value (100°C = 0°De, 0°C = 150°De).'
      : '',
  ]
    .filter(Boolean)
    .join('');
  const tempNoteUr = [
    hasKelvinOrRankine ? ' مطلق صفر (Absolute zero) = −273.15°C = 0 K = 0°R ہے۔' : '',
    hasDelisle
      ? ' ڈیلائل الٹا (reversed) پیمانہ ہے — زیادہ گرمی پر عدد کم ہوتا ہے (100°C = 0°De، 0°C = 150°De)۔'
      : '',
  ]
    .filter(Boolean)
    .join('');

  const isForce = table.id === 'unit-conversion-force';
  const hasTonForce = isForce && (fromUnit.id === 'ton-force' || toUnit.id === 'ton-force');
  const forceNoteEn = hasTonForce
    ? ' Note: Ton Force uses metric tonne-force (1,000 kgf) = 9,806.65 N exactly (not US short or UK long ton-force).'
    : '';
  const forceNoteUr = hasTonForce
    ? ' نوٹ: ٹن فورس سے مراد metric tonne-force (1,000 kgf) = 9,806.65 N ہے (امریکی شارٹ یا برطانوی لانگ ٹن فورس نہیں)۔'
    : '';

  const isDensity = table.id === 'unit-conversion-density';
  const hasLbPerGallon = isDensity && (fromUnit.id === 'lb-per-gallon' || toUnit.id === 'lb-per-gallon');
  const hasSlugDensity = isDensity && (fromUnit.id === 'slug-per-cubic-foot' || toUnit.id === 'slug-per-cubic-foot');
  const hasSameBaseGPerL =
    isDensity &&
    ((fromUnit.id === 'g-per-liter' && toUnit.id === 'kg-per-cubic-meter') ||
      (fromUnit.id === 'kg-per-cubic-meter' && toUnit.id === 'g-per-liter'));
  const densityNoteEn = [
    hasLbPerGallon
      ? ' Uses the US gallon (3.785411784 L; 1 lb/gal = 119.82642731689663 kg/m³), not the imperial gallon.'
      : '',
    hasSlugDensity
      ? ' slug per Cubic Foot is the imperial mass-density unit (1 slug = 14.5939029372 kg).'
      : '',
    hasSameBaseGPerL ? ' Note: 1 g/L equals 1 kg/m³ exactly (equivalent densities).' : '',
  ]
    .filter(Boolean)
    .join('');
  const densityNoteUr = [
    hasLbPerGallon
      ? ' نوٹ: اس میں US gallon (3.785411784 لیٹر) استعمال ہوتا ہے (1 lb/gal = 119.82642731689663 kg/m³)، برطانوی امپیریل گیلن نہیں۔'
      : '',
    hasSlugDensity
      ? ' سلگ فی مکعب فٹ (slug/ft³) کثافت کی امپیریل (imperial) اکائی ہے (1 slug = 14.5939029372 kg)۔'
      : '',
    hasSameBaseGPerL ? ' نوٹ: 1 g/L اور 1 kg/m³ عددی طور پر برابر ہیں (1 g/L = 1 kg/m³)۔' : '',
  ]
    .filter(Boolean)
    .join('');

  const isFlowRate = table.id === 'unit-conversion-flow-rate';
  const hasBarrelDay = isFlowRate && (fromUnit.id === 'barrels-per-day' || toUnit.id === 'barrels-per-day');
  const hasGallonMinute = isFlowRate && (fromUnit.id === 'gallons-per-minute' || toUnit.id === 'gallons-per-minute');
  const flowRateNoteEn = [
    hasBarrelDay
      ? ' Note: Barrels per Day is pinned strictly to the oil barrel = 42 US gallons = 158.987294928 L exactly.'
      : '',
    hasGallonMinute
      ? ' Uses the US gallon (3.785411784 L), not the imperial gallon.'
      : '',
  ]
    .filter(Boolean)
    .join('');
  const flowRateNoteUr = [
    hasBarrelDay
      ? ' نوٹ: بیرل فی دن (bbl/day) تیل کے معیار کے مطابق 42 امریکی گیلن = 158.987294928 لیٹر پر طے ہے۔'
      : '',
    hasGallonMinute
      ? ' نوٹ: اس میں US gallon (3.785411784 لیٹر) استعمال ہوتا ہے۔'
      : '',
  ]
    .filter(Boolean)
    .join('');

  const isScreenSize = table.id === 'unit-conversion-screen-size';
  const screenSizeNoteEn = isScreenSize
    ? ' Stated assumptions: 96 DPI and 16px root font size (1 in = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem). Note: px, em, and rem are relative CSS/typographic units, not physical screen size.'
    : '';
  const screenSizeNoteUr = isScreenSize
    ? ' طے شدہ مفروضات: 96 DPI اور 16px root font size (1 in = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem)۔ نوٹ: px، em اور rem اضافی (relative) سی ایس ایس/ٹائپوگرافک اکائیاں ہیں، اصل جسمانی اسکرین سائز نہیں۔'
    : '';

  const isDynamicViscosity = table.id === 'unit-conversion-dynamic-viscosity';
  const hasMpasCp =
    isDynamicViscosity &&
    (fromUnit.id === 'millipascal-second' ||
      toUnit.id === 'millipascal-second' ||
      fromUnit.id === 'centipoise' ||
      toUnit.id === 'centipoise');
  const hasImperialViscosity =
    isDynamicViscosity &&
    (fromUnit.id === 'pound-per-foot-second' ||
      toUnit.id === 'pound-per-foot-second' ||
      fromUnit.id === 'poundal-second-per-sq-ft' ||
      toUnit.id === 'poundal-second-per-sq-ft');
  const viscosityNoteEn = [
    hasMpasCp
      ? ' Note: 1 mPa·s equals 1 cP (0.001 Pa·s) exactly — kept as separate converters.'
      : '',
    hasImperialViscosity
      ? ' Exact factors: 1 lb/(ft·s) = 0.45359237 / 0.3048 = 1.4881639435695538 Pa·s; 1 pdl·s/ft² = 0.138254954376 N·s / 0.09290304 m² = 1.4881639435695538 Pa·s (physically identical to lb/(ft·s) since 1 pdl = 1 lb·ft/s²).'
      : '',
  ]
    .filter(Boolean)
    .join('');
  const viscosityNoteUr = [
    hasMpasCp
      ? ' نوٹ: 1 mPa·s اور 1 cP عددی طور پر برابر ہیں (0.001 Pa·s)، اور دونوں الگ الگ کنورٹر کے طور پر موجود ہیں۔'
      : '',
    hasImperialViscosity
      ? ' قطعی عوامل: 1 lb/(ft·s) = 1.4881639435695538 Pa·s اور 1 pdl·s/ft² = 0.138254954376 / 0.09290304 = 1.4881639435695538 Pa·s (دونوں طبعی طور پر برابر ہیں)۔'
      : '',
  ]
    .filter(Boolean)
    .join('');

  const isElectricCharge = table.id === 'unit-conversion-electric-charge';
  const hasFranklin =
    isElectricCharge && (fromUnit.id === 'franklin' || toUnit.id === 'franklin');
  const chargeNoteEn = hasFranklin
    ? ' Note: Franklin (Fr, CGS-ESU statcoulomb) equals 1 / 2,997,924,580 C = 3.33564095198152e-10 C (1 C = 2,997,924,580 Fr).'
    : '';
  const chargeNoteUr = hasFranklin
    ? ' نوٹ: فرینکلن (Fr / statcoulomb) = 1 / 2,997,924,580 کولمب = 3.33564095198152e-10 C ہے۔'
    : '';

  const isMagneticFlux = table.id === 'unit-conversion-magnetic-flux';
  const hasCgsFlux =
    isMagneticFlux &&
    (fromUnit.id === 'maxwell' ||
      toUnit.id === 'maxwell' ||
      fromUnit.id === 'gauss-sq-cm' ||
      toUnit.id === 'gauss-sq-cm');
  const hasSiFluxAlias =
    isMagneticFlux &&
    (fromUnit.id === 'volt-second' ||
      toUnit.id === 'volt-second' ||
      fromUnit.id === 'tesla-sq-meter' ||
      toUnit.id === 'tesla-sq-meter');
  const magneticFluxNoteEn = [
    hasCgsFlux
      ? ' Exact relation: 1 Wb = 10⁸ Mx = 10⁸ G·cm² (1 Maxwell = 1 G·cm² = 10⁻⁸ Wb; kept as separate converters).'
      : '',
    hasSiFluxAlias
      ? ' Exact SI identity: 1 Wb = 1 V·s = 1 T·m² (kept as separate converters).'
      : '',
  ]
    .filter(Boolean)
    .join('');
  const magneticFluxNoteUr = [
    hasCgsFlux
      ? ' قطعی نسبت: 1 Wb = 10⁸ Mx = 10⁸ G·cm² (1 میکسویل = 1 G·cm² = 10⁻⁸ ویبر، اور دونوں الگ الگ کنورٹر کے طور پر موجود ہیں)۔'
      : '',
    hasSiFluxAlias
      ? ' قطعی SI مساوات: 1 Wb = 1 V·s = 1 T·m² (الگ الگ کنورٹر کے طور پر موجود ہیں)۔'
      : '',
  ]
    .filter(Boolean)
    .join('');

  const isRadiationDose = table.id === 'unit-conversion-radiation-dose';
  const absorbedDoseIds = new Set(['gray', 'milligray', 'rad']);
  const equivalentDoseIds = new Set(['sievert', 'millisievert', 'rem']);
  const crossesDoseKind =
    isRadiationDose &&
    ((absorbedDoseIds.has(fromUnit.id) && equivalentDoseIds.has(toUnit.id)) ||
      (equivalentDoseIds.has(fromUnit.id) && absorbedDoseIds.has(toUnit.id)));
  const radiationNoteEn = crossesDoseKind
    ? ' Note: Gray/Rad measure absorbed dose and Sievert/Rem measure equivalent dose. Assumes quality factor 1 — for other radiation types the equivalent dose differs. Not medical advice.'
    : '';
  const radiationNoteUr = crossesDoseKind
    ? ' نوٹ: گرے/ریڈ جذب شدہ خوراک اور سیورٹ/ریم مساوی خوراک ناپتے ہیں۔ کوالٹی فیکٹر 1 فرض کیا گیا ہے — دیگر تابکاری اقسام کے لیے مساوی خوراک مختلف ہوتی ہے۔ یہ طبی مشورہ نہیں ہے۔'
    : '';

  const isTypography = table.id === 'unit-conversion-typography';
  const relativeFontIds = new Set(['em', 'rem', 'percent']);
  const typographyNoteEn =
    isTypography && (relativeFontIds.has(fromUnit.id) || relativeFontIds.has(toUnit.id))
      ? ' Assumes a 16px base font size — if your base differs, scale the result.'
      : '';
  const typographyNoteUr =
    isTypography && (relativeFontIds.has(fromUnit.id) || relativeFontIds.has(toUnit.id))
      ? ' نوٹ: بنیادی فونٹ سائز 16px فرض کیا گیا ہے — اگر آپ کا بنیادی سائز مختلف ہے تو نتیجہ اسی تناسب سے بدل لیں۔'
      : '';

  const isFuelEconomy = table.id === 'unit-conversion-fuel-economy';
  const fuelNoteEn = isFuelEconomy
    ? ' Converted via Kilometers per Liter (reciprocal formula for consumption units). US gallon = 3.785411784 L, UK gallon = 4.54609 L.'
    : '';
  const fuelNoteUr = isFuelEconomy
    ? ' نوٹ: تبدیلی کلومیٹر فی لیٹر کے ذریعے ہوتی ہے (کھپت والی اکائیوں کے لیے الٹا فارمولا)۔'
    : '';

  const isMedicalUnit =
    table.id === 'unit-conversion-blood-glucose' ||
    table.id === 'unit-conversion-cholesterol';
  const medicalNoteEn = isMedicalUnit
    ? ' Standard conversion factor only — not medical advice.'
    : '';
  const medicalNoteUr = isMedicalUnit
    ? ' نوٹ: یہ صرف معیاری تبدیلی کا حساب ہے — طبی مشورہ نہیں ہے۔'
    : '';

  const titleEn = isPaperSize
    ? `${fromUnit.name.en} Paper Size to ${toUnit.name.en} Paper Size Converter`
    : `${fromUnit.name.en} to ${toUnit.name.en} Converter`;
  const titleUr = isPaperSize
    ? `${fromUnit.name.ur} سے ${toUnit.name.ur} کاغذ سائز کنورٹر`
    : `${fromUnit.name.ur} سے ${toUnit.name.ur} کنورٹر`;

  const summaryEn = isFuelEconomy
    ? `Convert ${lowerPlural(fromUnit.pluralName.en)} (${fromUnit.symbol}) to ${lowerPlural(toUnit.pluralName.en)} (${toUnit.symbol}) in your browser with the exact reciprocal formula via Kilometers per Liter.${fuelNoteEn}`
    : hasPace
    ? `Convert ${lowerPlural(fromUnit.pluralName.en)} (${fromUnit.symbol}) to ${lowerPlural(toUnit.pluralName.en)} (${toUnit.symbol}) in your browser — at 1 ${fromUnit.symbol} = ${displayForward} ${toUnit.symbol}.${paceNoteEn}${machNoteEn}`
    : isPaperSize
      ? `Convert ${fromUnit.name.en} to ${toUnit.name.en} paper area in your browser (1 ${fromUnit.symbol} = ${displayForward} ${toUnit.symbol}).${paperDimEn}`
      : isTemperature && tempFormulaPair
        ? `Convert ${fromUnit.name.en} (${fromUnit.symbol}) to ${toUnit.name.en} (${toUnit.symbol}) in your browser using formula mode (${tempFormulaPair.forwardFormula}).${tempNoteEn}`
        : `Convert ${lowerPlural(fromUnit.pluralName.en)} (${fromUnit.symbol}) to ${lowerPlural(toUnit.pluralName.en)} (${toUnit.symbol}) in your browser with exact factors — 1 ${fromUnit.symbol} = ${displayForward} ${toUnit.symbol}.${machNoteEn}${hpNoteEn}${electricNoteEn}${freqNoteEn}${forceNoteEn}${densityNoteEn}${flowRateNoteEn}${screenSizeNoteEn}${viscosityNoteEn}${chargeNoteEn}${magneticFluxNoteEn}${radiationNoteEn}${typographyNoteEn}${fuelNoteEn}${medicalNoteEn}`;
  const summaryUr = isPaperSize
    ? `${fromUnit.name.ur} (${fromUnit.symbol}) کو ${toUnit.name.ur} (${toUnit.symbol}) کے رقبے میں تبدیل کریں (1 ${fromUnit.symbol} = ${displayForward} ${toUnit.symbol})۔${paperDimUr}`
    : isTemperature && tempFormulaPair
      ? `${fromUnit.name.ur} (${fromUnit.symbol}) کو ${toUnit.name.ur} (${toUnit.symbol}) میں درست فارمولے (${tempFormulaPair.forwardFormula}) کے ساتھ براہِ راست براؤزر میں تبدیل کریں۔${tempNoteUr}`
      : `${fromUnit.name.ur} (${fromUnit.symbol}) کو ${toUnit.name.ur} (${toUnit.symbol}) میں درست حساب کے ساتھ براہِ راست براؤزر میں تبدیل کریں۔${paceNoteUr}${machNoteUr}${hpNoteUr}${electricNoteUr}${freqNoteUr}${forceNoteUr}${densityNoteUr}${flowRateNoteUr}${screenSizeNoteUr}${viscosityNoteUr}${chargeNoteUr}${magneticFluxNoteUr}${radiationNoteUr}${typographyNoteUr}${fuelNoteUr}${medicalNoteUr}`;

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
                              : table.id === 'torque'
                                ? 'torque'
                                : table.id === 'unit-conversion-torque'
                                  ? 'unit-conversion-torque'
                                  : table.id === 'luminance'
                                    ? 'luminance'
                                    : table.id === 'unit-conversion-paper-size'
                                      ? 'unit-conversion-paper-size'
                                      : table.id === 'electric-current'
                                        ? 'electric-current'
                                        : table.id === 'unit-conversion-frequency'
                                          ? 'unit-conversion-frequency'
                                          : table.id === 'unit-conversion-temperature'
                                            ? 'unit-conversion-temperature'
                                            : table.id === 'unit-conversion-force'
                                              ? 'unit-conversion-force'
                                              : table.id === 'unit-conversion-density'
                                                ? 'unit-conversion-density'
                                                : table.id === 'unit-conversion-flow-rate'
                                                  ? 'unit-conversion-flow-rate'
                                                  : table.id === 'unit-conversion-screen-size'
                                                    ? 'unit-conversion-screen-size'
                                                    : table.id === 'unit-conversion-acceleration'
                                                      ? 'unit-conversion-acceleration'
                                                      : table.id === 'unit-conversion-capacitance'
                                                        ? 'unit-conversion-capacitance'
                                                        : table.id === 'unit-conversion-dynamic-viscosity'
                                                          ? 'unit-conversion-dynamic-viscosity'
                                                          : table.id === 'unit-conversion-electric-charge'
                                                            ? 'unit-conversion-electric-charge'
                                                            : table.id === 'unit-conversion-magnetic-flux'
                                                              ? 'unit-conversion-magnetic-flux'
                                                              : table.id === 'unit-conversion-mass-flow-rate'
                                                                ? 'unit-conversion-mass-flow-rate'
                                                                : table.id === 'unit-conversion-electric-voltage'
                                                                  ? 'unit-conversion-electric-voltage'
                                                                  : table.id === 'unit-conversion-molar-amount'
                                                                    ? 'unit-conversion-molar-amount'
                                                                    : table.id === 'unit-conversion-radiation-dose'
                                                                      ? 'unit-conversion-radiation-dose'
                                                                      : table.id === 'unit-conversion-typography'
                                                                        ? 'unit-conversion-typography'
                                                                      : table.id === 'unit-conversion-fuel-economy'
                                                                        ? 'unit-conversion-fuel-economy'
                                                                      : table.id === 'unit-conversion-conductance'
                                                                        ? 'unit-conversion-conductance'
                                                                      : table.id === 'unit-conversion-electric-resistance'
                                                                        ? 'unit-conversion-electric-resistance'
                                                                      : table.id === 'unit-conversion-inductance'
                                                                        ? 'unit-conversion-inductance'
                                                                      : table.id === 'unit-conversion-electric-field'
                                                                        ? 'unit-conversion-electric-field'
                                                                      : table.id === 'unit-conversion-wave-number'
                                                                        ? 'unit-conversion-wave-number'
                                                                      : table.id === 'unit-conversion-thermal-conductivity'
                                                                        ? 'unit-conversion-thermal-conductivity'
                                                                      : table.id === 'unit-conversion-surface-tension'
                                                                        ? 'unit-conversion-surface-tension'
                                                                      : table.id === 'unit-conversion-specific-volume'
                                                                        ? 'unit-conversion-specific-volume'
                                                                      : table.id === 'unit-conversion-moment-of-inertia'
                                                                        ? 'unit-conversion-moment-of-inertia'
                                                                      : table.id === 'unit-conversion-specific-heat'
                                                                        ? 'unit-conversion-specific-heat'
                                                                      : table.id === 'unit-conversion-heat-transfer-coefficient'
                                                                        ? 'unit-conversion-heat-transfer-coefficient'
                                                                      : table.id === 'unit-conversion-molar-volume'
                                                                        ? 'unit-conversion-molar-volume'
                                                                      : table.id === 'unit-conversion-angular-momentum'
                                                                        ? 'unit-conversion-angular-momentum'
                                                                      : table.id === 'unit-conversion-impulse'
                                                                        ? 'unit-conversion-impulse'
                                                                      : table.id === 'unit-conversion-magnetic-field-strength'
                                                                        ? 'unit-conversion-magnetic-field-strength'
                                                                      : table.id === 'unit-conversion-energy-density'
                                                                        ? 'unit-conversion-energy-density'
                                                                      : table.id === 'unit-conversion-engine-displacement'
                                                                        ? 'unit-conversion-engine-displacement'
                                                                      : table.id === 'unit-conversion-blood-glucose'
                                                                        ? 'unit-conversion-blood-glucose'
                                                                      : table.id === 'unit-conversion-cholesterol'
                                                                        ? 'unit-conversion-cholesterol'
                                                                      : table.id === 'unit-conversion-power-density'
                                                                        ? 'unit-conversion-power-density'
                                                                      : table.id === 'unit-conversion-cooking-volume'
                                                                        ? 'unit-conversion-cooking-volume'
                                                                      : 'everyday',
    layout: 'unit-converter',
    maxInputBytes: 8192,
    timeoutMs: 5000,
    metadata: {
      title: { en: titleEn, ur: titleUr },
      summary: { en: summaryEn, ur: summaryUr },
      seoTitle: {
        en: `${titleEn} (${fromUnit.symbol} to ${toUnit.symbol}) — ToolKoraHub`,
        ur: `${titleUr} (${fromUnit.symbol} → ${toUnit.symbol}) — ToolKoraHub`,
      },
      seoDescription: { en: summaryEn, ur: summaryUr },
      categoryName: table.title,
      keywords: combinedKeywords,
      formats: isTemperature
        ? [fromUnit.symbol, toUnit.symbol, 'formula mode']
        : [fromUnit.symbol, toUnit.symbol, 'exact SI'],
      unitTableId: table.id,
      defaultFromUnit: fromUnit.id,
      defaultToUnit: toUnit.id,
    },
    fields: [
      {
        name: 'value',
        kind: 'number',
        label: { en: 'Value', ur: 'مقدار' },
        defaultValue: isTemperature ? 0 : 1,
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

      if (isFuelEconomy && (!Number.isFinite(input.value) || input.value <= 0)) {
        throw new Error('Fuel economy conversions require a positive value greater than 0.');
      }
      const raw = convertUnitValue(input.value, activeFrom, activeTo);
      if (!Number.isFinite(raw)) {
        throw new Error('Unable to compute conversion for the supplied value.');
      }
      const resultValue = Number(raw.toPrecision(sigDigits));
      const formattedResult = formatConvertedNumber(raw, sigDigits);
      const unitFactorForward = formatConvertedNumber(convertUnitValue(1, activeFrom, activeTo), sigDigits);
      const unitFactorInverse = formatConvertedNumber(convertUnitValue(1, activeTo, activeFrom), sigDigits);

      let formulaText = `1 ${activeFrom.symbol} = ${unitFactorForward} ${activeTo.symbol}`;
      let inverseFormulaText = `1 ${activeTo.symbol} = ${unitFactorInverse} ${activeFrom.symbol}`;

      if (isFuelEconomy && activeFrom.id !== activeTo.id) {
        formulaText = `${activeFrom.symbol} → km/L → ${activeTo.symbol} (reciprocal formula)`;
        inverseFormulaText = `${activeTo.symbol} → km/L → ${activeFrom.symbol} (reciprocal formula)`;
      } else if (isTemperature) {
        const pairFormulas = getTemperatureFormulaPair(
          activeFrom as TemperatureUnitEntry,
          activeTo as TemperatureUnitEntry,
        );
        formulaText = pairFormulas.forwardFormula;
        inverseFormulaText = pairFormulas.inverseFormula;
      } else if (involvesPace && activeFrom.id !== activeTo.id) {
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
  }) as unknown as EngineToolDefinition;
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
