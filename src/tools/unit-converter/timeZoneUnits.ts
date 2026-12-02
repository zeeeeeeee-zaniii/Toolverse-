import type { Lang, LocalizedText } from '../../data/benchData.ts';
import type { UnitTableDefinition, UnitTableEntry } from './lengthUnits.ts';

export type TimeZoneCityTier = 'hub' | 'spoke';

export interface TimeZoneUnitEntry extends UnitTableEntry {
  tier: TimeZoneCityTier;
  timeZone: string;
  zoneNotes: LocalizedText;
}

/**
 * 20-city IANA Time Zone table (4 hubs + 16 spokes).
 * Conversions ALWAYS run through Intl.DateTimeFormat with the city's IANA timeZone —
 * NEVER a fixed offset table — so DST transitions are handled automatically per chosen date.
 */
export const TIME_ZONE_UNITS: readonly TimeZoneUnitEntry[] = [
  // 4 Hubs
  {
    id: 'new-york',
    slugPart: 'new-york',
    symbol: 'NYC',
    tier: 'hub',
    timeZone: 'America/New_York',
    name: { en: 'New York', ur: 'نیو یارک' },
    pluralName: { en: 'New York', ur: 'نیو یارک' },
    factorToBase: 1,
    zoneNotes: {
      en: 'EST (UTC−5) in winter / EDT (UTC−4) in summer · observes DST',
      ur: 'موسمِ سرما میں EST (UTC−5) / گرما میں EDT (UTC−4) · DST لاگو',
    },
    aliases: ['new york', 'new-york', 'nyc', 'america/new_york', 'est', 'edt', 'new york time'],
  },
  {
    id: 'london',
    slugPart: 'london',
    symbol: 'LON',
    tier: 'hub',
    timeZone: 'Europe/London',
    name: { en: 'London', ur: 'لندن' },
    pluralName: { en: 'London', ur: 'لندن' },
    factorToBase: 1,
    zoneNotes: {
      en: 'GMT (UTC+0) in winter / BST (UTC+1) in summer · observes DST',
      ur: 'موسمِ سرما میں GMT (UTC+0) / گرما میں BST (UTC+1) · DST لاگو',
    },
    aliases: ['london', 'uk', 'europe/london', 'gmt', 'bst', 'london time'],
  },
  {
    id: 'dubai',
    slugPart: 'dubai',
    symbol: 'DXB',
    tier: 'hub',
    timeZone: 'Asia/Dubai',
    name: { en: 'Dubai', ur: 'دبئی' },
    pluralName: { en: 'Dubai', ur: 'دبئی' },
    factorToBase: 1,
    zoneNotes: {
      en: 'GST (UTC+4) year-round · no DST',
      ur: 'پورا سال GST (UTC+4) · کوئی DST نہیں',
    },
    aliases: ['dubai', 'dxb', 'uae', 'asia/dubai', 'gst', 'dubai time'],
  },
  {
    id: 'karachi',
    slugPart: 'karachi',
    symbol: 'KHI',
    tier: 'hub',
    timeZone: 'Asia/Karachi',
    name: { en: 'Karachi', ur: 'کراچی' },
    pluralName: { en: 'Karachi', ur: 'کراچی' },
    factorToBase: 1,
    zoneNotes: {
      en: 'PKT (UTC+5) year-round · no DST',
      ur: 'پورا سال PKT (UTC+5) · کوئی DST نہیں',
    },
    aliases: ['karachi', 'khi', 'pkt', 'asia/karachi', 'karachi time', 'pakistan time'],
  },

  // 16 Spokes
  {
    id: 'paris',
    slugPart: 'paris',
    symbol: 'PAR',
    tier: 'spoke',
    timeZone: 'Europe/Paris',
    name: { en: 'Paris', ur: 'پیرس' },
    pluralName: { en: 'Paris', ur: 'پیرس' },
    factorToBase: 1,
    zoneNotes: {
      en: 'CET (UTC+1) in winter / CEST (UTC+2) in summer · observes DST',
      ur: 'موسمِ سرما میں CET (UTC+1) / گرما میں CEST (UTC+2) · DST لاگو',
    },
    aliases: ['paris', 'par', 'europe/paris', 'cet', 'cest', 'paris time'],
  },
  {
    id: 'berlin',
    slugPart: 'berlin',
    symbol: 'BER',
    tier: 'spoke',
    timeZone: 'Europe/Berlin',
    name: { en: 'Berlin', ur: 'برلن' },
    pluralName: { en: 'Berlin', ur: 'برلن' },
    factorToBase: 1,
    zoneNotes: {
      en: 'CET (UTC+1) in winter / CEST (UTC+2) in summer · observes DST',
      ur: 'موسمِ سرما میں CET (UTC+1) / گرما میں CEST (UTC+2) · DST لاگو',
    },
    aliases: ['berlin', 'ber', 'europe/berlin', 'cet', 'cest', 'berlin time'],
  },
  {
    id: 'lahore',
    slugPart: 'lahore',
    symbol: 'LHE',
    tier: 'spoke',
    timeZone: 'Asia/Karachi',
    name: { en: 'Lahore', ur: 'لاہور' },
    pluralName: { en: 'Lahore', ur: 'لاہور' },
    factorToBase: 1,
    zoneNotes: {
      en: 'PKT (UTC+5) year-round · no DST · same time zone as Karachi',
      ur: 'پورا سال PKT (UTC+5) · کوئی DST نہیں · کراچی والا ہی ٹائم زون',
    },
    aliases: ['lahore', 'lhe', 'pkt', 'asia/karachi', 'lahore time'],
  },
  {
    id: 'mumbai',
    slugPart: 'mumbai',
    symbol: 'BOM',
    tier: 'spoke',
    timeZone: 'Asia/Kolkata',
    name: { en: 'Mumbai', ur: 'ممبئی' },
    pluralName: { en: 'Mumbai', ur: 'ممبئی' },
    factorToBase: 1,
    zoneNotes: {
      en: 'IST (UTC+5:30) year-round · no DST',
      ur: 'پورا سال IST (UTC+5:30) · کوئی DST نہیں',
    },
    aliases: ['mumbai', 'bom', 'bombay', 'asia/kolkata', 'ist', 'mumbai time'],
  },
  {
    id: 'delhi',
    slugPart: 'delhi',
    symbol: 'DEL',
    tier: 'spoke',
    timeZone: 'Asia/Kolkata',
    name: { en: 'Delhi', ur: 'دہلی' },
    pluralName: { en: 'Delhi', ur: 'دہلی' },
    factorToBase: 1,
    zoneNotes: {
      en: 'IST (UTC+5:30) year-round · no DST · same time zone as Mumbai',
      ur: 'پورا سال IST (UTC+5:30) · کوئی DST نہیں · ممبئی والا ہی ٹائم زون',
    },
    aliases: ['delhi', 'new delhi', 'del', 'asia/kolkata', 'ist', 'delhi time'],
  },
  {
    id: 'dhaka',
    slugPart: 'dhaka',
    symbol: 'DAC',
    tier: 'spoke',
    timeZone: 'Asia/Dhaka',
    name: { en: 'Dhaka', ur: 'ڈھاکہ' },
    pluralName: { en: 'Dhaka', ur: 'ڈھاکہ' },
    factorToBase: 1,
    zoneNotes: {
      en: 'BST (UTC+6) year-round · no DST',
      ur: 'پورا سال BST (UTC+6) · کوئی DST نہیں',
    },
    aliases: ['dhaka', 'dac', 'asia/dhaka', 'dhaka time'],
  },
  {
    id: 'tokyo',
    slugPart: 'tokyo',
    symbol: 'TYO',
    tier: 'spoke',
    timeZone: 'Asia/Tokyo',
    name: { en: 'Tokyo', ur: 'ٹوکیو' },
    pluralName: { en: 'Tokyo', ur: 'ٹوکیو' },
    factorToBase: 1,
    zoneNotes: {
      en: 'JST (UTC+9) year-round · no DST',
      ur: 'پورا سال JST (UTC+9) · کوئی DST نہیں',
    },
    aliases: ['tokyo', 'tyo', 'jst', 'asia/tokyo', 'tokyo time'],
  },
  {
    id: 'sydney',
    slugPart: 'sydney',
    symbol: 'SYD',
    tier: 'spoke',
    timeZone: 'Australia/Sydney',
    name: { en: 'Sydney', ur: 'سڈنی' },
    pluralName: { en: 'Sydney', ur: 'سڈنی' },
    factorToBase: 1,
    zoneNotes: {
      en: 'AEDT (UTC+11) Oct–Apr / AEST (UTC+10) Apr–Oct · southern hemisphere DST',
      ur: 'اکتوبر–اپریل AEDT (UTC+11) / اپریل–اکتوبر AEST (UTC+10) · جنوبی نصف کرہ DST',
    },
    aliases: ['sydney', 'syd', 'aest', 'aedt', 'australia/sydney', 'sydney time'],
  },
  {
    id: 'singapore',
    slugPart: 'singapore',
    symbol: 'SIN',
    tier: 'spoke',
    timeZone: 'Asia/Singapore',
    name: { en: 'Singapore', ur: 'سنگاپور' },
    pluralName: { en: 'Singapore', ur: 'سنگاپور' },
    factorToBase: 1,
    zoneNotes: {
      en: 'SGT (UTC+8) year-round · no DST',
      ur: 'پورا سال SGT (UTC+8) · کوئی DST نہیں',
    },
    aliases: ['singapore', 'sin', 'sgt', 'asia/singapore', 'singapore time'],
  },
  {
    id: 'toronto',
    slugPart: 'toronto',
    symbol: 'YYZ',
    tier: 'spoke',
    timeZone: 'America/Toronto',
    name: { en: 'Toronto', ur: 'ٹورنٹو' },
    pluralName: { en: 'Toronto', ur: 'ٹورنٹو' },
    factorToBase: 1,
    zoneNotes: {
      en: 'EST (UTC−5) in winter / EDT (UTC−4) in summer · observes DST',
      ur: 'موسمِ سرما میں EST (UTC−5) / گرما میں EDT (UTC−4) · DST لاگو',
    },
    aliases: ['toronto', 'yyz', 'america/toronto', 'toronto time'],
  },
  {
    id: 'los-angeles',
    slugPart: 'los-angeles',
    symbol: 'LAX',
    tier: 'spoke',
    timeZone: 'America/Los_Angeles',
    name: { en: 'Los Angeles', ur: 'لاس اینجلس' },
    pluralName: { en: 'Los Angeles', ur: 'لاس اینجلس' },
    factorToBase: 1,
    zoneNotes: {
      en: 'PST (UTC−8) in winter / PDT (UTC−7) in summer · observes DST',
      ur: 'موسمِ سرما میں PST (UTC−8) / گرما میں PDT (UTC−7) · DST لاگو',
    },
    aliases: ['los angeles', 'los-angeles', 'la', 'lax', 'pst', 'pdt', 'america/los_angeles', 'los angeles time'],
  },
  {
    id: 'chicago',
    slugPart: 'chicago',
    symbol: 'CHI',
    tier: 'spoke',
    timeZone: 'America/Chicago',
    name: { en: 'Chicago', ur: 'شکاگو' },
    pluralName: { en: 'Chicago', ur: 'شکاگو' },
    factorToBase: 1,
    zoneNotes: {
      en: 'CST (UTC−6) in winter / CDT (UTC−5) in summer · observes DST',
      ur: 'موسمِ سرما میں CST (UTC−6) / گرما میں CDT (UTC−5) · DST لاگو',
    },
    aliases: ['chicago', 'chi', 'ord', 'cst', 'cdt', 'america/chicago', 'chicago time'],
  },
  {
    id: 'moscow',
    slugPart: 'moscow',
    symbol: 'MOW',
    tier: 'spoke',
    timeZone: 'Europe/Moscow',
    name: { en: 'Moscow', ur: 'ماسکو' },
    pluralName: { en: 'Moscow', ur: 'ماسکو' },
    factorToBase: 1,
    zoneNotes: {
      en: 'MSK (UTC+3) year-round · no DST',
      ur: 'پورا سال MSK (UTC+3) · کوئی DST نہیں',
    },
    aliases: ['moscow', 'mow', 'msk', 'europe/moscow', 'moscow time'],
  },
  {
    id: 'istanbul',
    slugPart: 'istanbul',
    symbol: 'IST',
    tier: 'spoke',
    timeZone: 'Europe/Istanbul',
    name: { en: 'Istanbul', ur: 'استنبول' },
    pluralName: { en: 'Istanbul', ur: 'استنبول' },
    factorToBase: 1,
    zoneNotes: {
      en: 'TRT (UTC+3) year-round · no DST',
      ur: 'پورا سال TRT (UTC+3) · کوئی DST نہیں',
    },
    aliases: ['istanbul', 'trt', 'europe/istanbul', 'istanbul time'],
  },
  {
    id: 'cairo',
    slugPart: 'cairo',
    symbol: 'CAI',
    tier: 'spoke',
    timeZone: 'Africa/Cairo',
    name: { en: 'Cairo', ur: 'قاہرہ' },
    pluralName: { en: 'Cairo', ur: 'قاہرہ' },
    factorToBase: 1,
    zoneNotes: {
      en: 'EET (UTC+2) in winter / EEST (UTC+3) in summer · DST observed since 2023',
      ur: 'موسمِ سرما میں EET (UTC+2) / گرما میں EEST (UTC+3) · 2023 سے DST لاگو',
    },
    aliases: ['cairo', 'cai', 'eet', 'eest', 'africa/cairo', 'cairo time'],
  },
  {
    id: 'jakarta',
    slugPart: 'jakarta',
    symbol: 'JKT',
    tier: 'spoke',
    timeZone: 'Asia/Jakarta',
    name: { en: 'Jakarta', ur: 'جکارتہ' },
    pluralName: { en: 'Jakarta', ur: 'جکارتہ' },
    factorToBase: 1,
    zoneNotes: {
      en: 'WIB (UTC+7) year-round · no DST',
      ur: 'پورا سال WIB (UTC+7) · کوئی DST نہیں',
    },
    aliases: ['jakarta', 'jkt', 'wib', 'asia/jakarta', 'jakarta time'],
  },
] as const;

export const TIME_ZONE_UNIT_TABLE: UnitTableDefinition = {
  id: 'time-zone',
  categorySlug: 'time-zone',
  baseUnitId: 'dubai',
  title: {
    en: 'Time Zone Conversion',
    ur: 'ٹائم زون تبدیلی',
  },
  units: TIME_ZONE_UNITS,
};

interface ZonedWallClock {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
  wallAsUtcMs: number;
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

function getWallClockInZone(epochMs: number, timeZone: string): ZonedWallClock {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = formatter.formatToParts(new Date(epochMs));
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== 'literal') {
      map[part.type] = Number(part.value);
    }
  }
  const year = map.year ?? 1970;
  const month = map.month ?? 1;
  const day = map.day ?? 1;
  const hour = (map.hour ?? 0) === 24 ? 0 : (map.hour ?? 0);
  const minute = map.minute ?? 0;
  const second = map.second ?? 0;
  return {
    year,
    month,
    day,
    hour,
    minute,
    second,
    wallAsUtcMs: Date.UTC(year, month - 1, day, hour, minute, second),
  };
}

function getZoneOffsetMinutes(utcMs: number, timeZone: string): number {
  const zoned = getWallClockInZone(utcMs, timeZone);
  return Math.round((zoned.wallAsUtcMs - utcMs) / 60000);
}

function formatUtcOffsetLabel(offsetMinutes: number): string {
  const sign = offsetMinutes >= 0 ? '+' : '-';
  const abs = Math.abs(offsetMinutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  return mins === 0 ? `UTC${sign}${hours}` : `UTC${sign}${hours}:${String(mins).padStart(2, '0')}`;
}

function getZoneShortAbbr(utcMs: number, timeZone: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'short',
    }).formatToParts(new Date(utcMs));
    const abbr = parts.find((p) => p.type === 'timeZoneName')?.value?.trim();
    return abbr || formatUtcOffsetLabel(getZoneOffsetMinutes(utcMs, timeZone));
  } catch {
    return formatUtcOffsetLabel(getZoneOffsetMinutes(utcMs, timeZone));
  }
}

function format12HourTime(utcMs: number, timeZone: string): string {
  return new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(new Date(utcMs));
}

function formatDisplayDate(year: number, month: number, day: number): string {
  return `${day} ${SHORT_MONTHS[month - 1] ?? String(month)} ${year}`;
}

function formatIsoDate(year: number, month: number, day: number): string {
  return `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatIsoTime24(hour: number, minute: number): string {
  return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

function formatHourDiffText(diffMinutes: number, lang: Lang): string {
  if (diffMinutes === 0) {
    return lang === 'ur' ? '0 گھنٹے (یکساں وقت)' : '0 hours (same local time)';
  }
  const ahead = diffMinutes > 0;
  const abs = Math.abs(diffMinutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  const partsEn: string[] = [];
  if (hours > 0) partsEn.push(`${hours} hour${hours === 1 ? '' : 's'}`);
  if (mins > 0) partsEn.push(`${mins} minute${mins === 1 ? '' : 's'}`);
  if (lang === 'en') {
    return `${partsEn.join(' ')} ${ahead ? 'ahead' : 'behind'}`;
  }
  const partsUr: string[] = [];
  if (hours > 0) partsUr.push(`${hours} گھنٹے`);
  if (mins > 0) partsUr.push(`${mins} منٹ`);
  return `${partsUr.join(' ')} ${ahead ? 'آگے' : 'پیچھے'}`;
}

export interface TimeZoneConversionResult {
  utcMs: number;
  sourceDate: string;
  sourceTime24: string;
  sourceTime12: string;
  sourceDisplayDate: string;
  sourceOffsetMinutes: number;
  sourceOffsetLabel: string;
  sourceZoneAbbr: string;
  targetDate: string;
  targetTime24: string;
  targetTime12: string;
  targetDisplayDate: string;
  targetOffsetMinutes: number;
  targetOffsetLabel: string;
  targetZoneAbbr: string;
  dayDelta: number;
  dayDeltaLabelEn: string;
  dayDeltaLabelUr: string;
  diffMinutes: number;
  diffLabelEn: string;
  diffLabelUr: string;
}

/**
 * Pure DST-aware conversion using Intl.DateTimeFormat for both source and target IANA zones.
 */
export function convertTimeZoneDateTime(
  dateStr: string,
  timeStr: string,
  fromZone: string,
  toZone: string,
): TimeZoneConversionResult {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!dateMatch) {
    throw new Error('Enter a valid calendar date in YYYY-MM-DD format.');
  }
  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  const checkCalendar = new Date(Date.UTC(year, month - 1, day));
  if (
    checkCalendar.getUTCFullYear() !== year ||
    checkCalendar.getUTCMonth() + 1 !== month ||
    checkCalendar.getUTCDate() !== day
  ) {
    throw new Error('The chosen calendar date does not exist.');
  }

  const timeMatch = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(timeStr.trim());
  if (!timeMatch) {
    throw new Error('Enter a valid 24-hour time in HH:MM format.');
  }
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  const second = Number(timeMatch[3] ?? '0');
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) {
    throw new Error('Time must be between 00:00 and 23:59.');
  }

  // Two-pass wall-clock -> UTC instant solver in fromZone via Intl.DateTimeFormat
  const targetWallMs = Date.UTC(year, month - 1, day, hour, minute, second);
  const wall1 = getWallClockInZone(targetWallMs, fromZone);
  const guess2 = targetWallMs - (wall1.wallAsUtcMs - targetWallMs);
  const wall2 = getWallClockInZone(guess2, fromZone);
  const utcMs = targetWallMs - (wall2.wallAsUtcMs - guess2);

  const srcActual = getWallClockInZone(utcMs, fromZone);
  const dstActual = getWallClockInZone(utcMs, toZone);

  const sourceOffsetMinutes = getZoneOffsetMinutes(utcMs, fromZone);
  const targetOffsetMinutes = getZoneOffsetMinutes(utcMs, toZone);
  const diffMinutes = targetOffsetMinutes - sourceOffsetMinutes;

  const dayDelta = Math.round(
    (Date.UTC(dstActual.year, dstActual.month - 1, dstActual.day) -
      Date.UTC(srcActual.year, srcActual.month - 1, srcActual.day)) /
      86400000,
  );

  const dayDeltaLabelEn =
    dayDelta === 0
      ? 'same day'
      : dayDelta > 0
        ? `+${dayDelta} day${dayDelta > 1 ? 's' : ''} (next day)`
        : `${dayDelta} day${dayDelta < -1 ? 's' : ''} (previous day)`;

  const dayDeltaLabelUr =
    dayDelta === 0
      ? 'اسی دن'
      : dayDelta > 0
        ? `+${dayDelta} دن (اگلا دن)`
        : `${dayDelta} دن (پچھلا دن)`;

  return {
    utcMs,
    sourceDate: formatIsoDate(srcActual.year, srcActual.month, srcActual.day),
    sourceTime24: formatIsoTime24(srcActual.hour, srcActual.minute),
    sourceTime12: format12HourTime(utcMs, fromZone),
    sourceDisplayDate: formatDisplayDate(srcActual.year, srcActual.month, srcActual.day),
    sourceOffsetMinutes,
    sourceOffsetLabel: formatUtcOffsetLabel(sourceOffsetMinutes),
    sourceZoneAbbr: getZoneShortAbbr(utcMs, fromZone),
    targetDate: formatIsoDate(dstActual.year, dstActual.month, dstActual.day),
    targetTime24: formatIsoTime24(dstActual.hour, dstActual.minute),
    targetTime12: format12HourTime(utcMs, toZone),
    targetDisplayDate: formatDisplayDate(dstActual.year, dstActual.month, dstActual.day),
    targetOffsetMinutes,
    targetOffsetLabel: formatUtcOffsetLabel(targetOffsetMinutes),
    targetZoneAbbr: getZoneShortAbbr(utcMs, toZone),
    dayDelta,
    dayDeltaLabelEn,
    dayDeltaLabelUr,
    diffMinutes,
    diffLabelEn: formatHourDiffText(diffMinutes, 'en'),
    diffLabelUr: formatHourDiffText(diffMinutes, 'ur'),
  };
}

export function getTodayDateTimeInZone(timeZone: string): { date: string; time: string } {
  const parts = getWallClockInZone(Date.now(), timeZone);
  return {
    date: formatIsoDate(parts.year, parts.month, parts.day),
    time: formatIsoTime24(parts.hour, parts.minute),
  };
}
