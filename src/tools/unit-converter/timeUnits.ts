import type { Lang } from '../../data/benchData.ts';
import type { UnitTableDefinition } from './lengthUnits.ts';

export const TIME_UNIT_TABLE: UnitTableDefinition = {
  id: 'time',
  categorySlug: 'time',
  title: { en: 'Time Converters', ur: 'وقت کے کنورٹرز' },
  baseUnitId: 'second',
  units: [
    {
      id: 'nanosecond',
      slugPart: 'nanosecond',
      symbol: 'ns',
      name: { en: 'Nanosecond', ur: 'نینو سیکنڈ' },
      pluralName: { en: 'Nanoseconds', ur: 'نینو سیکنڈ' },
      factorToBase: 0.000000001,
      aliases: ['nanosecond', 'nanoseconds', 'ns', 'nano second'],
    },
    {
      id: 'microsecond',
      slugPart: 'microsecond',
      symbol: 'µs',
      name: { en: 'Microsecond', ur: 'مائکرو سیکنڈ' },
      pluralName: { en: 'Microseconds', ur: 'مائکرو سیکنڈ' },
      factorToBase: 0.000001,
      aliases: ['microsecond', 'microseconds', 'us', 'µs', 'micro second'],
    },
    {
      id: 'millisecond',
      slugPart: 'millisecond',
      symbol: 'ms',
      name: { en: 'Millisecond', ur: 'ملہ سیکنڈ' },
      pluralName: { en: 'Milliseconds', ur: 'ملہ سیکنڈ' },
      factorToBase: 0.001,
      aliases: ['millisecond', 'milliseconds', 'ms', 'milli second'],
    },
    {
      id: 'second',
      slugPart: 'second',
      symbol: 's',
      name: { en: 'Second', ur: 'سیکنڈ' },
      pluralName: { en: 'Seconds', ur: 'سیکنڈ' },
      factorToBase: 1,
      aliases: ['second', 'seconds', 's', 'sec', 'seconden'],
    },
    {
      id: 'minute',
      slugPart: 'minute',
      symbol: 'min',
      name: { en: 'Minute', ur: 'منٹ' },
      pluralName: { en: 'Minutes', ur: 'منٹ' },
      factorToBase: 60,
      aliases: ['minute', 'minutes', 'min', 'mins', 'mint'],
    },
    {
      id: 'hour',
      slugPart: 'hour',
      symbol: 'h',
      name: { en: 'Hour', ur: 'گھنٹہ' },
      pluralName: { en: 'Hours', ur: 'گھنٹے' },
      factorToBase: 3600,
      aliases: ['hour', 'hours', 'h', 'hr', 'hrs', 'ghanta'],
    },
    {
      id: 'day',
      slugPart: 'day',
      symbol: 'd',
      name: { en: 'Day', ur: 'دن' },
      pluralName: { en: 'Days', ur: 'دن' },
      factorToBase: 86400,
      aliases: ['day', 'days', 'd', 'din'],
    },
    {
      id: 'week',
      slugPart: 'week',
      symbol: 'wk',
      name: { en: 'Week', ur: 'ہفتہ' },
      pluralName: { en: 'Weeks', ur: 'ہفتے' },
      factorToBase: 604800,
      aliases: ['week', 'weeks', 'wk', 'hafta'],
    },
    {
      id: 'month',
      slugPart: 'month',
      symbol: 'mo',
      name: { en: 'Month (Average)', ur: 'مہینہ (اوسط)' },
      pluralName: { en: 'Months', ur: 'مہینے' },
      factorToBase: 2629800,
      aliases: ['month', 'months', 'mo', 'mahina', 'average month'],
    },
    {
      id: 'year',
      slugPart: 'year',
      symbol: 'yr',
      name: { en: 'Year (Julian)', ur: 'سال (جولیئن)' },
      pluralName: { en: 'Years', ur: 'سال' },
      factorToBase: 31557600,
      aliases: ['year', 'years', 'yr', 'saal', 'julian year'],
    },
    {
      id: 'decade',
      slugPart: 'decade',
      symbol: 'dec',
      name: { en: 'Decade', ur: 'عشرہ (10 سال)' },
      pluralName: { en: 'Decades', ur: 'عشرے' },
      factorToBase: 315576000,
      aliases: ['decade', 'decades', 'dec', 'ashra'],
    },
    {
      id: 'century',
      slugPart: 'century',
      symbol: 'c',
      name: { en: 'Century', ur: 'صدی (100 سال)' },
      pluralName: { en: 'Centuries', ur: 'صدیاں' },
      factorToBase: 3155760000,
      aliases: ['century', 'centuries', 'c', 'sadi'],
    },
  ],
};

export function generateTimePairTools(extraKeywords: string[] = []) {
  const generated = [];
  for (const fromUnit of TIME_UNIT_TABLE.units) {
    for (const toUnit of TIME_UNIT_TABLE.units) {
      if (fromUnit.id === toUnit.id) continue;
      generated.push({
        table: TIME_UNIT_TABLE,
        categoryId: 'cat-time',
        fromUnit,
        toUnit,
        extraKeywords,
      });
    }
  }
  return generated;
}
