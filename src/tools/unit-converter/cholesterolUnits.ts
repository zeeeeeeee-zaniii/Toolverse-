import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 2-unit Unit Conversion — Cholesterol table relative to 1 mg per dL Cholesterol:
 * - 2 ordered pair converters from the verified CSV (TV-T-6057–TV-T-6058).
 * - Base = mg per dL Cholesterol: 1 mmol per L Cholesterol = 38.67 mg per dL Cholesterol (standard cholesterol conversion factor). Not medical advice.
 */
export const UNIT_CONVERSION_CHOLESTEROL_UNITS: readonly UnitTableEntry[] = [
  { id: 'mg-per-dl-cholesterol', slugPart: 'mg-per-dl-cholesterol', symbol: 'mg/dL', name: { en: 'mg per dL Cholesterol', ur: 'ملی گرام فی ڈیسی لیٹر کولیسٹرول (mg/dL)' }, pluralName: { en: 'mg per dL Cholesterol', ur: 'ملی گرام فی ڈیسی لیٹر کولیسٹرول' }, factorToBase: 1, aliases: ['mg per dl cholesterol', 'cholesterol badlo'] },
  { id: 'mmol-per-l-cholesterol', slugPart: 'mmol-per-l-cholesterol', symbol: 'mmol/L', name: { en: 'mmol per L Cholesterol', ur: 'ملی مول فی لیٹر کولیسٹرول (mmol/L)' }, pluralName: { en: 'mmol per L Cholesterol', ur: 'ملی مول فی لیٹر کولیسٹرول' }, factorToBase: 38.67, aliases: ['mmol per l cholesterol', 'cholesterol badlo'] },
] as const;

export const UNIT_CONVERSION_CHOLESTEROL_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-cholesterol',
  categorySlug: 'unit-conversion-cholesterol',
  baseUnitId: 'mg-per-dl-cholesterol',
  title: { en: 'Unit Conversion — Cholesterol', ur: 'یونٹ تبدیلی — کولیسٹرول (Cholesterol)' },
  units: UNIT_CONVERSION_CHOLESTEROL_UNITS,
};
