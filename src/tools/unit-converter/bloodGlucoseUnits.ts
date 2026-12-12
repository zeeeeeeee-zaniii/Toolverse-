import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 4-unit Unit Conversion — Blood Glucose table relative to 1 mg per dL Glucose:
 * - 12 ordered pair converters from the verified CSV (TV-T-6045–TV-T-6056).
 * - Base = mg per dL Glucose: 1 mmol per L Glucose = 18.01559 mg per dL Glucose (standard glucose factor, molar mass 180.1559 g/mol); 1 g per L Glucose = 100 mg per dL Glucose exactly; 1 mg Percent Glucose = 1 mg per dL Glucose exactly (identity, kept separate). Not medical advice.
 */
export const UNIT_CONVERSION_BLOOD_GLUCOSE_UNITS: readonly UnitTableEntry[] = [
  { id: 'mg-per-dl-glucose', slugPart: 'mg-per-dl-glucose', symbol: 'mg/dL', name: { en: 'mg per dL Glucose', ur: 'ملی گرام فی ڈیسی لیٹر گلوکوز (mg/dL)' }, pluralName: { en: 'mg per dL Glucose', ur: 'ملی گرام فی ڈیسی لیٹر گلوکوز' }, factorToBase: 1, aliases: ['mg per dl glucose', 'blood glucose badlo'] },
  { id: 'mmol-per-l-glucose', slugPart: 'mmol-per-l-glucose', symbol: 'mmol/L', name: { en: 'mmol per L Glucose', ur: 'ملی مول فی لیٹر گلوکوز (mmol/L)' }, pluralName: { en: 'mmol per L Glucose', ur: 'ملی مول فی لیٹر گلوکوز' }, factorToBase: 18.01559, aliases: ['mmol per l glucose', 'blood glucose badlo'] },
  { id: 'g-per-l-glucose', slugPart: 'g-per-l-glucose', symbol: 'g/L', name: { en: 'g per L Glucose', ur: 'گرام فی لیٹر گلوکوز (g/L)' }, pluralName: { en: 'g per L Glucose', ur: 'گرام فی لیٹر گلوکوز' }, factorToBase: 100, aliases: ['g per l glucose', 'blood glucose badlo'] },
  { id: 'mg-percent-glucose', slugPart: 'mg-percent-glucose', symbol: 'mg%', name: { en: 'mg Percent Glucose', ur: 'ملی گرام فیصد گلوکوز (mg%)' }, pluralName: { en: 'mg Percent Glucose', ur: 'ملی گرام فیصد گلوکوز' }, factorToBase: 1, aliases: ['mg percent glucose', 'blood glucose badlo'] },
] as const;

export const UNIT_CONVERSION_BLOOD_GLUCOSE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-blood-glucose',
  categorySlug: 'unit-conversion-blood-glucose',
  baseUnitId: 'mg-per-dl-glucose',
  title: { en: 'Unit Conversion — Blood Glucose', ur: 'یونٹ تبدیلی — خون میں گلوکوز (Blood Glucose)' },
  units: UNIT_CONVERSION_BLOOD_GLUCOSE_UNITS,
};
