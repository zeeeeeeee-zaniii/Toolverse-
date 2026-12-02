import type { EngineToolDefinition } from '../../engine/types.ts';
import { createUnitConverterTool } from '../unit-converter/template.ts';
import { CURRENCY_UNITS, CURRENCY_UNIT_TABLE } from '../unit-converter/currencyUnits.ts';

const SHARED_CURRENCY_KEYWORDS = [
  'currency converter',
  'exchange rate',
  'live forex',
  'currency badlo',
  'dollar to rupee',
  'usd to pkr',
  'pkr to usd',
  'کرنسی تبدیلی',
  'ایکسچینج ریٹ',
];

/**
 * Generates strictly 74 Currency converters in hub-and-spoke topology:
 *  - Hubs (2): USD (US Dollar), PKR (Pakistani Rupee)
 *  - Spokes (18): EUR, GBP, INR, AED, AUD, BDT, BRL, CAD, CHF, CNY, IDR, JPY, KRW, MXN, RUB, SAR, TRY, ZAR
 *  - USD <-> each of the 18 spokes (36 tools)
 *  - PKR <-> each of the 18 spokes (36 tools)
 *  - USD <-> PKR (2 directed tools: usd-to-pkr-converter & pkr-to-usd-converter)
 *  Total = 36 + 36 + 2 = 74 tools. Zero pairs between two non-hub currencies.
 */
function buildCurrencyPairTools(): EngineToolDefinition[] {
  const hubs = CURRENCY_UNITS.filter((c) => c.tier === 'hub');
  const spokes = CURRENCY_UNITS.filter((c) => c.tier === 'spoke');
  const tools: EngineToolDefinition[] = [];

  // 1. Hub -> Hub (2 pairs: usd-to-pkr-converter & pkr-to-usd-converter)
  for (const fromHub of hubs) {
    for (const toHub of hubs) {
      if (fromHub.id === toHub.id) continue;
      tools.push(
        createUnitConverterTool({
          table: CURRENCY_UNIT_TABLE,
          categoryId: 'cat-currency',
          fromUnit: fromHub,
          toUnit: toHub,
          extraKeywords: SHARED_CURRENCY_KEYWORDS,
        }),
      );
    }
  }

  // 2. Each Hub <-> Each Spoke (18 * 2 * 2 = 72 pairs)
  for (const hub of hubs) {
    for (const spoke of spokes) {
      tools.push(
        createUnitConverterTool({
          table: CURRENCY_UNIT_TABLE,
          categoryId: 'cat-currency',
          fromUnit: hub,
          toUnit: spoke,
          extraKeywords: SHARED_CURRENCY_KEYWORDS,
        }),
      );
      tools.push(
        createUnitConverterTool({
          table: CURRENCY_UNIT_TABLE,
          categoryId: 'cat-currency',
          fromUnit: spoke,
          toUnit: hub,
          extraKeywords: SHARED_CURRENCY_KEYWORDS,
        }),
      );
    }
  }

  return tools;
}

export const tools = buildCurrencyPairTools();
export default tools;
