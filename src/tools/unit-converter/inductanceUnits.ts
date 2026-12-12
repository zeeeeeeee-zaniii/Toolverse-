import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

/**
 * Exact 5-unit Unit Conversion — Inductance table relative to 1 Henry (H):
 * - Full 5 × 4 = 20 ordered pair converters.
 * - Exact factors:
 *   - Henry (H) = 1
 *   - Millihenry (mH) = 0.001
 *   - Microhenry (µH) = 0.000001
 *   - Nanohenry (nH) = 0.000000001
 *   - Abhenry (abH) = 0.000000001 (1 abhenry = 1 nanohenry exactly; kept separate)
 */
export const UNIT_CONVERSION_INDUCTANCE_UNITS: readonly UnitTableEntry[] = [
  { id: 'henry', slugPart: 'henry', symbol: 'H', name: { en: 'Henry', ur: 'ہنری (H)' }, pluralName: { en: 'Henries', ur: 'ہنری' }, factorToBase: 1, aliases: ['henry', 'henries', 'inductance badlo', 'henry badlo'] },
  { id: 'millihenry', slugPart: 'millihenry', symbol: 'mH', name: { en: 'Millihenry', ur: 'ملی ہنری (mH)' }, pluralName: { en: 'Millihenries', ur: 'ملی ہنری' }, factorToBase: 0.001, aliases: ['millihenry', 'millihenries', 'inductance badlo'] },
  { id: 'microhenry', slugPart: 'microhenry', symbol: 'µH', name: { en: 'Microhenry', ur: 'مائیکرو ہنری (µH)' }, pluralName: { en: 'Microhenries', ur: 'مائیکرو ہنری' }, factorToBase: 0.000001, aliases: ['microhenry', 'microhenries', 'inductance badlo'] },
  { id: 'nanohenry', slugPart: 'nanohenry', symbol: 'nH', name: { en: 'Nanohenry', ur: 'نینو ہنری (nH)' }, pluralName: { en: 'Nanohenries', ur: 'نینو ہنری' }, factorToBase: 0.000000001, aliases: ['nanohenry', 'nanohenries', 'inductance badlo'] },
  { id: 'abhenry', slugPart: 'abhenry', symbol: 'abH', name: { en: 'Abhenry', ur: 'ایب ہنری (abH)' }, pluralName: { en: 'Abhenries', ur: 'ایب ہنری' }, factorToBase: 0.000000001, aliases: ['abhenry', 'abhenries', 'inductance badlo'] },
] as const;

export const UNIT_CONVERSION_INDUCTANCE_UNIT_TABLE: UnitTableDefinition = {
  id: 'unit-conversion-inductance',
  categorySlug: 'unit-conversion-inductance',
  baseUnitId: 'henry',
  title: { en: 'Unit Conversion — Inductance', ur: 'یونٹ تبدیلی — انڈکٹنس (Inductance)' },
  units: UNIT_CONVERSION_INDUCTANCE_UNITS,
};
