import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

export type CurrencyTier = 'hub' | 'spoke';

export interface CurrencyUnitEntry extends UnitTableEntry {
  code: string;
  tier: CurrencyTier;
}

export interface CurrencyRateSnapshot {
  base: 'USD';
  rates: Record<string, number>;
  rateDate: string;
  fetchedAtIso: string;
  sourceLabelEn: string;
  sourceLabelUr: string;
  providerKind: 'gemini-search' | 'open-er-api';
  isStale: boolean;
  staleReason?: 'offline' | 'network-fallback' | 'aged-cache';
}

export const CURRENCY_RATE_CACHE_KEY = 'tv_currency_usd_rates_v1';

/**
 * 20 named world currencies (2 hubs: USD & PKR; 18 spokes).
 * factorToBase is strictly a neutral placeholder (`1`); all currency calculations
 * multiply by the live fetched (or user-overridden) exchange rate at runtime.
 */
export const CURRENCY_UNITS: readonly CurrencyUnitEntry[] = [
  {
    id: 'usd',
    code: 'USD',
    tier: 'hub',
    slugPart: 'usd',
    symbol: '$',
    name: { en: 'US Dollar', ur: 'امریکی ڈالر' },
    pluralName: { en: 'US Dollars', ur: 'امریکی ڈالر' },
    factorToBase: 1,
    aliases: [
      'usd',
      'us dollar',
      'us dollars',
      'dollar',
      'dollars',
      'dolar',
      'amriki dollar',
      'currency badlo',
      'currency',
      'forex',
      '$',
    ],
  },
  {
    id: 'pkr',
    code: 'PKR',
    tier: 'hub',
    slugPart: 'pkr',
    symbol: '₨',
    name: { en: 'Pakistani Rupee', ur: 'پاکستانی روپیہ' },
    pluralName: { en: 'Pakistani Rupees', ur: 'پاکستانی روپے' },
    factorToBase: 1,
    aliases: [
      'pkr',
      'pakistani rupee',
      'pakistani rupees',
      'rupee',
      'rupees',
      'rupay',
      'rupaya',
      'pak rupee',
      'pakistani rupaya',
      'currency badlo',
      '₨',
    ],
  },
  {
    id: 'eur',
    code: 'EUR',
    tier: 'spoke',
    slugPart: 'eur',
    symbol: '€',
    name: { en: 'Euro', ur: 'یورو' },
    pluralName: { en: 'Euros', ur: 'یورو' },
    factorToBase: 1,
    aliases: ['eur', 'euro', 'euros', 'yuro', 'europe currency', '€'],
  },
  {
    id: 'gbp',
    code: 'GBP',
    tier: 'spoke',
    slugPart: 'gbp',
    symbol: '£',
    name: { en: 'British Pound', ur: 'برطانوی پاؤنڈ' },
    pluralName: { en: 'British Pounds', ur: 'برطانوی پاؤنڈ' },
    factorToBase: 1,
    aliases: ['gbp', 'british pound', 'uk pound', 'pound', 'pounds', 'sterling', 'paond', '£'],
  },
  {
    id: 'inr',
    code: 'INR',
    tier: 'spoke',
    slugPart: 'inr',
    symbol: '₹',
    name: { en: 'Indian Rupee', ur: 'بھارتی روپیہ' },
    pluralName: { en: 'Indian Rupees', ur: 'بھارتی روپے' },
    factorToBase: 1,
    aliases: ['inr', 'indian rupee', 'indian rupees', 'bharti rupaya', 'india rupee', '₹'],
  },
  {
    id: 'aed',
    code: 'AED',
    tier: 'spoke',
    slugPart: 'aed',
    symbol: 'AED',
    name: { en: 'UAE Dirham', ur: 'اماراتی درہم' },
    pluralName: { en: 'UAE Dirhams', ur: 'اماراتی درہم' },
    factorToBase: 1,
    aliases: ['aed', 'uae dirham', 'dirham', 'dirhams', 'dubai dirham', 'emirates dirham'],
  },
  {
    id: 'aud',
    code: 'AUD',
    tier: 'spoke',
    slugPart: 'aud',
    symbol: 'A$',
    name: { en: 'Australian Dollar', ur: 'آسٹریلوی ڈالر' },
    pluralName: { en: 'Australian Dollars', ur: 'آسٹریلوی ڈالر' },
    factorToBase: 1,
    aliases: ['aud', 'australian dollar', 'aussie dollar', 'australia dollar', 'a$'],
  },
  {
    id: 'bdt',
    code: 'BDT',
    tier: 'spoke',
    slugPart: 'bdt',
    symbol: '৳',
    name: { en: 'Bangladeshi Taka', ur: 'بنگلہ دیشی ٹکا' },
    pluralName: { en: 'Bangladeshi Takas', ur: 'بنگلہ دیشی ٹکا' },
    factorToBase: 1,
    aliases: ['bdt', 'bangladeshi taka', 'taka', 'bangladesh taka', '৳'],
  },
  {
    id: 'brl',
    code: 'BRL',
    tier: 'spoke',
    slugPart: 'brl',
    symbol: 'R$',
    name: { en: 'Brazilian Real', ur: 'برازیلی ریال' },
    pluralName: { en: 'Brazilian Reals', ur: 'برازیلی ریال' },
    factorToBase: 1,
    aliases: ['brl', 'brazilian real', 'brazil real', 'real', 'r$'],
  },
  {
    id: 'cad',
    code: 'CAD',
    tier: 'spoke',
    slugPart: 'cad',
    symbol: 'C$',
    name: { en: 'Canadian Dollar', ur: 'کینیڈین ڈالر' },
    pluralName: { en: 'Canadian Dollars', ur: 'کینیڈین ڈالر' },
    factorToBase: 1,
    aliases: ['cad', 'canadian dollar', 'canada dollar', 'c$'],
  },
  {
    id: 'chf',
    code: 'CHF',
    tier: 'spoke',
    slugPart: 'chf',
    symbol: 'CHF',
    name: { en: 'Swiss Franc', ur: 'سوئس فرانک' },
    pluralName: { en: 'Swiss Francs', ur: 'سوئس فرانک' },
    factorToBase: 1,
    aliases: ['chf', 'swiss franc', 'franc', 'switzerland franc'],
  },
  {
    id: 'cny',
    code: 'CNY',
    tier: 'spoke',
    slugPart: 'cny',
    symbol: 'CN¥',
    name: { en: 'Chinese Yuan', ur: 'چینی یوآن' },
    pluralName: { en: 'Chinese Yuan', ur: 'چینی یوآن' },
    factorToBase: 1,
    aliases: ['cny', 'chinese yuan', 'yuan', 'rmb', 'renminbi', 'china yuan'],
  },
  {
    id: 'idr',
    code: 'IDR',
    tier: 'spoke',
    slugPart: 'idr',
    symbol: 'Rp',
    name: { en: 'Indonesian Rupiah', ur: 'انڈونیشی روپیہ' },
    pluralName: { en: 'Indonesian Rupiahs', ur: 'انڈونیشی روپیہ' },
    factorToBase: 1,
    aliases: ['idr', 'indonesian rupiah', 'rupiah', 'indonesia rupiah', 'rp'],
  },
  {
    id: 'jpy',
    code: 'JPY',
    tier: 'spoke',
    slugPart: 'jpy',
    symbol: '¥',
    name: { en: 'Japanese Yen', ur: 'جاپانی ین' },
    pluralName: { en: 'Japanese Yen', ur: 'جاپانی ین' },
    factorToBase: 1,
    aliases: ['jpy', 'japanese yen', 'yen', 'japan yen', '¥'],
  },
  {
    id: 'krw',
    code: 'KRW',
    tier: 'spoke',
    slugPart: 'krw',
    symbol: '₩',
    name: { en: 'South Korean Won', ur: 'جنوبی کوریائی وون' },
    pluralName: { en: 'South Korean Won', ur: 'جنوبی کوریائی وون' },
    factorToBase: 1,
    aliases: ['krw', 'south korean won', 'korean won', 'won', 'korea won', '₩'],
  },
  {
    id: 'mxn',
    code: 'MXN',
    tier: 'spoke',
    slugPart: 'mxn',
    symbol: 'Mex$',
    name: { en: 'Mexican Peso', ur: 'میکسیکن پیسو' },
    pluralName: { en: 'Mexican Pesos', ur: 'میکسیکن پیسو' },
    factorToBase: 1,
    aliases: ['mxn', 'mexican peso', 'peso', 'mexico peso'],
  },
  {
    id: 'rub',
    code: 'RUB',
    tier: 'spoke',
    slugPart: 'rub',
    symbol: '₽',
    name: { en: 'Russian Ruble', ur: 'روسی روبل' },
    pluralName: { en: 'Russian Rubles', ur: 'روسی روبل' },
    factorToBase: 1,
    aliases: ['rub', 'russian ruble', 'ruble', 'rouble', 'russia ruble', '₽'],
  },
  {
    id: 'sar',
    code: 'SAR',
    tier: 'spoke',
    slugPart: 'sar',
    symbol: 'SAR',
    name: { en: 'Saudi Riyal', ur: 'سعودی ریال' },
    pluralName: { en: 'Saudi Riyals', ur: 'سعودی ریال' },
    factorToBase: 1,
    aliases: ['sar', 'saudi riyal', 'riyal', 'saudi rial', 'rial', '﷼'],
  },
  {
    id: 'try',
    code: 'TRY',
    tier: 'spoke',
    slugPart: 'try',
    symbol: '₺',
    name: { en: 'Turkish Lira', ur: 'ترکی لیرا' },
    pluralName: { en: 'Turkish Liras', ur: 'ترکی لیرا' },
    factorToBase: 1,
    aliases: ['try', 'turkish lira', 'lira', 'turkey lira', '₺'],
  },
  {
    id: 'zar',
    code: 'ZAR',
    tier: 'spoke',
    slugPart: 'zar',
    symbol: 'R',
    name: { en: 'South African Rand', ur: 'جنوبی افریقی رینڈ' },
    pluralName: { en: 'South African Rand', ur: 'جنوبی افریقی رینڈ' },
    factorToBase: 1,
    aliases: ['zar', 'south african rand', 'rand', 'south africa rand'],
  },
] as const;

export const CURRENCY_CODES = CURRENCY_UNITS.map((c) => c.code);

export const CURRENCY_UNIT_TABLE: UnitTableDefinition = {
  id: 'currency',
  categorySlug: 'currency',
  baseUnitId: 'usd',
  title: {
    en: 'Currency Conversion',
    ur: 'کرنسی تبدیلی',
  },
  units: CURRENCY_UNITS,
};

export function getTodayUtcIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function isValidCurrencyRatesMap(rates: unknown): rates is Record<string, number> {
  if (!rates || typeof rates !== 'object') return false;
  const map = rates as Record<string, unknown>;
  for (const code of CURRENCY_CODES) {
    const val = map[code];
    if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) {
      return false;
    }
  }
  return true;
}

export function computeLiveCurrencyPairRate(
  fromUnitId: string,
  toUnitId: string,
  usdRates: Record<string, number>,
): number {
  const fromCode = fromUnitId.trim().toUpperCase();
  const toCode = toUnitId.trim().toUpperCase();
  if (fromCode === toCode) return 1;
  const fromPerUsd = usdRates[fromCode];
  const toPerUsd = usdRates[toCode];
  if (
    typeof fromPerUsd !== 'number' ||
    !Number.isFinite(fromPerUsd) ||
    fromPerUsd <= 0 ||
    typeof toPerUsd !== 'number' ||
    !Number.isFinite(toPerUsd) ||
    toPerUsd <= 0
  ) {
    return Number.NaN;
  }
  if (fromCode === 'USD') return toPerUsd;
  if (toCode === 'USD') return 1 / fromPerUsd;
  return toPerUsd / fromPerUsd;
}

export function readCachedCurrencyRates(): CurrencyRateSnapshot | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  try {
    const raw = window.localStorage.getItem(CURRENCY_RATE_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CurrencyRateSnapshot>;
    if (
      parsed.base !== 'USD' ||
      !isValidCurrencyRatesMap(parsed.rates) ||
      typeof parsed.rateDate !== 'string' ||
      typeof parsed.fetchedAtIso !== 'string' ||
      typeof parsed.sourceLabelEn !== 'string' ||
      typeof parsed.sourceLabelUr !== 'string' ||
      (parsed.providerKind !== 'gemini-search' && parsed.providerKind !== 'open-er-api')
    ) {
      return null;
    }
    const today = getTodayUtcIsoDate();
    const aged = parsed.rateDate !== today;
    return {
      base: 'USD',
      rates: parsed.rates,
      rateDate: parsed.rateDate,
      fetchedAtIso: parsed.fetchedAtIso,
      sourceLabelEn: parsed.sourceLabelEn,
      sourceLabelUr: parsed.sourceLabelUr,
      providerKind: parsed.providerKind,
      isStale: aged,
      staleReason: aged ? 'aged-cache' : undefined,
    };
  } catch {
    return null;
  }
}

export function writeCachedCurrencyRates(snapshot: CurrencyRateSnapshot): void {
  if (typeof window === 'undefined' || !window.localStorage) return;
  try {
    window.localStorage.setItem(
      CURRENCY_RATE_CACHE_KEY,
      JSON.stringify({
        ...snapshot,
        isStale: false,
        staleReason: undefined,
      }),
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export const OPEN_ER_API_USD_URL = 'https://open.er-api.com/v6/latest/USD';

/**
 * Parse an open.er-api.com /v6/latest/USD payload into a snapshot.
 * Pure (no fetch/storage) so smoke tests can verify conversion math
 * against a mocked payload. Returns null on any invalid shape —
 * rates are never invented or partially filled.
 */
export function parseOpenErApiRates(
  payload: unknown,
  fetchedAtIso: string = new Date().toISOString(),
): CurrencyRateSnapshot | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = payload as {
    result?: unknown;
    base_code?: unknown;
    time_last_update_unix?: unknown;
    rates?: unknown;
  };
  if (data.result !== 'success' || data.base_code !== 'USD') return null;
  if (!data.rates || typeof data.rates !== 'object') return null;
  const raw = data.rates as Record<string, unknown>;
  const rates: Record<string, number> = { USD: 1 };
  for (const code of CURRENCY_CODES) {
    if (code === 'USD') continue;
    const val = raw[code];
    if (typeof val !== 'number' || !Number.isFinite(val) || val <= 0) return null;
    rates[code] = val;
  }
  if (!isValidCurrencyRatesMap(rates)) return null;
  const updatedUnix =
    typeof data.time_last_update_unix === 'number' && Number.isFinite(data.time_last_update_unix)
      ? data.time_last_update_unix
      : null;
  const rateDate = updatedUnix
    ? new Date(updatedUnix * 1000).toISOString().slice(0, 10)
    : fetchedAtIso.slice(0, 10);
  return {
    base: 'USD',
    rates,
    rateDate,
    fetchedAtIso,
    sourceLabelEn: 'ExchangeRate-API daily rate (open.er-api.com)',
    sourceLabelUr: 'ایکسچینج ریٹ API کا روزانہ ریٹ (open.er-api.com)',
    providerKind: 'open-er-api',
    // Provider timestamp older than today (UTC) is stale even on a fresh fetch.
    isStale: rateDate !== fetchedAtIso.slice(0, 10),
  };
}

async function fetchBrowserDirectRates(): Promise<CurrencyRateSnapshot | null> {
  // Browser-direct: the live site is static (Cloudflare Pages), so there
  // is no /api server in production. CSP connect-src already allows
  // https://open.er-api.com (public/_headers).
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(OPEN_ER_API_USD_URL, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    return parseOpenErApiRates(await response.json());
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchServerRates(forceRefresh: boolean): Promise<CurrencyRateSnapshot | null> {
  // Local-dev fallback only: server.ts exposes /api/currency/rates when
  // running `npm run dev`. On the static live site this 404s/fails and
  // the browser-direct result (or dated cache) is used instead.
  try {
    const url = forceRefresh ? '/api/currency/rates?refresh=1' : '/api/currency/rates';
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as Partial<CurrencyRateSnapshot>;
    if (
      payload.base !== 'USD' ||
      !isValidCurrencyRatesMap(payload.rates) ||
      typeof payload.rateDate !== 'string' ||
      typeof payload.fetchedAtIso !== 'string' ||
      typeof payload.sourceLabelEn !== 'string' ||
      typeof payload.sourceLabelUr !== 'string' ||
      (payload.providerKind !== 'gemini-search' && payload.providerKind !== 'open-er-api')
    ) {
      return null;
    }
    return {
      base: 'USD',
      rates: { ...payload.rates, USD: 1 },
      rateDate: payload.rateDate,
      fetchedAtIso: payload.fetchedAtIso,
      sourceLabelEn: payload.sourceLabelEn,
      sourceLabelUr: payload.sourceLabelUr,
      providerKind: payload.providerKind,
      isStale: false,
    };
  } catch {
    return null;
  }
}

export async function loadLiveOrCachedCurrencyRates(options?: {
  forceRefresh?: boolean;
}): Promise<CurrencyRateSnapshot | null> {
  const forceRefresh = options?.forceRefresh ?? false;
  const cached = readCachedCurrencyRates();
  const today = getTodayUtcIsoDate();
  const offline = typeof navigator !== 'undefined' && navigator.onLine === false;

  if (offline) {
    if (!cached) return null;
    return {
      ...cached,
      isStale: true,
      staleReason: 'offline',
    };
  }

  // Daily cache: a snapshot fetched for today (UTC) is reused all day.
  if (!forceRefresh && cached && cached.rateDate === today && !cached.isStale) {
    return cached;
  }

  const fresh =
    (await fetchBrowserDirectRates()) ?? (await fetchServerRates(forceRefresh));
  if (fresh) {
    writeCachedCurrencyRates(fresh);
    return fresh;
  }

  if (cached) {
    return {
      ...cached,
      isStale: true,
      staleReason:
        typeof navigator !== 'undefined' && navigator.onLine === false
          ? 'offline'
          : 'network-fallback',
    };
  }
  return null;
}
