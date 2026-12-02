import { GoogleGenAI } from '@google/genai';
import {
  CURRENCY_CODES,
  getTodayUtcIsoDate,
  isValidCurrencyRatesMap,
  type CurrencyRateSnapshot,
} from '../tools/unit-converter/currencyUnits.ts';

const OPEN_ER_API_USD_URL = 'https://open.er-api.com/v6/latest/USD';
const CACHE_TTL_MS = 30 * 60 * 1000;

let serverCachedSnapshot: CurrencyRateSnapshot | null = null;
let serverCachedAtMs = 0;

function extractJsonObject(rawText: string): unknown {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end <= start) {
    throw new Error('No JSON object found in grounded rate response');
  }
  return JSON.parse(cleaned.slice(start, end + 1));
}

function normalizeCurrencyRates(rawRates: Record<string, unknown>): Record<string, number> | null {
  const normalized: Record<string, number> = { USD: 1 };
  for (const code of CURRENCY_CODES) {
    if (code === 'USD') continue;
    const raw = rawRates[code];
    const num = typeof raw === 'number' ? raw : typeof raw === 'string' ? Number(raw) : Number.NaN;
    if (!Number.isFinite(num) || num <= 0) {
      return null;
    }
    normalized[code] = num;
  }
  return isValidCurrencyRatesMap(normalized) ? normalized : null;
}

async function fetchFromGeminiSearch(): Promise<CurrencyRateSnapshot | null> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey) return null;

  const todayUtc = getTodayUtcIsoDate();
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const nonUsdCodes = CURRENCY_CODES.filter((c) => c !== 'USD').join(', ');
  const prompt = `Look up today's (${todayUtc}) live market foreign exchange mid-market rates for 1 USD against these 19 currencies: ${nonUsdCodes}.
Return ONLY a single valid JSON object (no commentary) with exact keys:
{"date":"${todayUtc}","rates":{"USD":1,"PKR":...}}
Every value in "rates" must be a positive number representing how many units of that currency equal 1 USD right now.`;

  const response = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text;
  if (!text) return null;

  const parsed = extractJsonObject(text) as { date?: unknown; rates?: Record<string, unknown> };
  if (!parsed || !parsed.rates || typeof parsed.rates !== 'object') {
    return null;
  }
  const normalized = normalizeCurrencyRates(parsed.rates);
  if (!normalized) return null;

  const parsedDate =
    typeof parsed.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.date.trim())
      ? parsed.date.trim()
      : todayUtc;

  return {
    base: 'USD',
    rates: normalized,
    rateDate: parsedDate,
    fetchedAtIso: new Date().toISOString(),
    sourceLabelEn: 'Google Search live market rate',
    sourceLabelUr: 'گوگل سرچ لائیو مارکیٹ ریٹ',
    providerKind: 'gemini-search',
    isStale: false,
  };
}

async function fetchFromOpenExchangeApi(): Promise<CurrencyRateSnapshot | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(OPEN_ER_API_USD_URL, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      result?: string;
      time_last_update_unix?: number;
      rates?: Record<string, unknown>;
    };
    if (data.result !== 'success' || !data.rates || typeof data.rates !== 'object') {
      return null;
    }
    const normalized = normalizeCurrencyRates(data.rates);
    if (!normalized) return null;

    const todayUtc = getTodayUtcIsoDate();
    let rateDate = todayUtc;
    if (typeof data.time_last_update_unix === 'number' && Number.isFinite(data.time_last_update_unix)) {
      const feedIso = new Date(data.time_last_update_unix * 1000).toISOString().slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(feedIso)) {
        rateDate = feedIso;
      }
    }

    return {
      base: 'USD',
      rates: normalized,
      rateDate,
      fetchedAtIso: new Date().toISOString(),
      sourceLabelEn: 'Open Exchange Rates (open.er-api.com)',
      sourceLabelUr: 'اوپن ایکسچینج ریٹس (open.er-api.com)',
      providerKind: 'open-er-api',
      isStale: false,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchLiveCurrencyRates(options?: {
  forceRefresh?: boolean;
}): Promise<CurrencyRateSnapshot> {
  const forceRefresh = options?.forceRefresh ?? false;
  const now = Date.now();
  const todayUtc = getTodayUtcIsoDate();

  if (
    !forceRefresh &&
    serverCachedSnapshot &&
    serverCachedSnapshot.rateDate === todayUtc &&
    now - serverCachedAtMs < CACHE_TTL_MS
  ) {
    return serverCachedSnapshot;
  }

  let live: CurrencyRateSnapshot | null = null;

  try {
    live = await fetchFromGeminiSearch();
  } catch {
    live = null;
  }

  if (!live) {
    live = await fetchFromOpenExchangeApi();
  }

  if (!live) {
    throw new Error('Unable to fetch live currency exchange rates from primary or fallback feeds.');
  }

  serverCachedSnapshot = live;
  serverCachedAtMs = now;
  return live;
}
