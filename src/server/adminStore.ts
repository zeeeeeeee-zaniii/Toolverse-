import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {
  AdminCategory,
  AdminLocale,
  AdminProgressSummary,
  AdminSettings,
  AdminTool,
  AuditEntry,
  BulkImportReport,
  BulkImportRowResult,
  CategoryProgressItem,
  DeployEvent,
  LocaleProgressItem,
  PaginatedToolsResponse,
  RoleSummary,
  ToolStatus,
  ToolTranslation,
  ToolVersionSnapshot,
  TranslationStatus,
} from '../admin/types.ts';
import {
  buildEmptyTranslation,
  normalizeSlug,
  parseCsvRows,
  validateToolPayload,
  type ToolUpsertPayload,
} from './adminValidation.ts';
import { discoverServerEngineTools } from './toolDiscovery.ts';

const NOW_BASE = new Date('2026-11-24T12:00:00.000Z').getTime();
const isoAtOffset = (hoursOffset: number): string =>
  new Date(NOW_BASE + hoursOffset * 3600 * 1000).toISOString();

const locales: AdminLocale[] = [
  { code: 'en', endonym: 'English', direction: 'ltr', supportLevel: 'A', wave: 1, isActive: true },
  { code: 'ur', endonym: 'اردو', direction: 'rtl', supportLevel: 'A', wave: 1, isActive: true },
  { code: 'ar', endonym: 'العربية', direction: 'rtl', supportLevel: 'B', wave: 2, isActive: true },
  { code: 'hi', endonym: 'हिन्दी', direction: 'ltr', supportLevel: 'B', wave: 2, isActive: true },
  { code: 'bn', endonym: 'বাংলা', direction: 'ltr', supportLevel: 'B', wave: 2, isActive: true },
  { code: 'es', endonym: 'Español', direction: 'ltr', supportLevel: 'C', wave: 3, isActive: true },
  { code: 'fr', endonym: 'Français', direction: 'ltr', supportLevel: 'C', wave: 3, isActive: true },
  { code: 'pt', endonym: 'Português', direction: 'ltr', supportLevel: 'C', wave: 3, isActive: true },
  { code: 'id', endonym: 'Bahasa Indonesia', direction: 'ltr', supportLevel: 'C', wave: 3, isActive: true },
  { code: 'ru', endonym: 'Русский', direction: 'ltr', supportLevel: 'C', wave: 3, isActive: true },
  { code: 'de', endonym: 'Deutsch', direction: 'ltr', supportLevel: 'C', wave: 4, isActive: true },
  { code: 'ja', endonym: '日本語', direction: 'ltr', supportLevel: 'C', wave: 4, isActive: true },
  { code: 'vi', endonym: 'Tiếng Việt', direction: 'ltr', supportLevel: 'C', wave: 4, isActive: true },
  { code: 'tr', endonym: 'Türkçe', direction: 'ltr', supportLevel: 'C', wave: 4, isActive: true },
  { code: 'ko', endonym: '한국어', direction: 'ltr', supportLevel: 'C', wave: 4, isActive: true },
  { code: 'zh', endonym: '中文', direction: 'ltr', supportLevel: 'C', wave: 5, isActive: true },
  { code: 'th', endonym: 'ไทย', direction: 'ltr', supportLevel: 'C', wave: 5, isActive: true },
  { code: 'fa', endonym: 'فارسی', direction: 'rtl', supportLevel: 'C', wave: 5, isActive: true },
  { code: 'tl', endonym: 'Tagalog', direction: 'ltr', supportLevel: 'C', wave: 5, isActive: true },
  { code: 'sw', endonym: 'Kiswahili', direction: 'ltr', supportLevel: 'C', wave: 5, isActive: true },
  { code: 'pa', endonym: 'پنجابی / ਪੰਜਾਬੀ', direction: 'rtl', supportLevel: 'C', wave: 6, isActive: true },
  { code: 'ps', endonym: 'پښتو', direction: 'rtl', supportLevel: 'C', wave: 6, isActive: true },
  { code: 'sd', endonym: 'سنڌي', direction: 'rtl', supportLevel: 'C', wave: 6, isActive: true },
  { code: 'ms', endonym: 'Bahasa Melayu', direction: 'ltr', supportLevel: 'C', wave: 6, isActive: true },
  { code: 'it', endonym: 'Italiano', direction: 'ltr', supportLevel: 'C', wave: 6, isActive: true },
  { code: 'nl', endonym: 'Nederlands', direction: 'ltr', supportLevel: 'C', wave: 7, isActive: true },
  { code: 'pl', endonym: 'Polski', direction: 'ltr', supportLevel: 'C', wave: 7, isActive: true },
  { code: 'uk', endonym: 'Українська', direction: 'ltr', supportLevel: 'C', wave: 7, isActive: true },
  { code: 'ta', endonym: 'தமிழ்', direction: 'ltr', supportLevel: 'C', wave: 7, isActive: true },
  { code: 'te', endonym: 'తెలుగు', direction: 'ltr', supportLevel: 'C', wave: 7, isActive: true },
];

const categories: AdminCategory[] = [
  {
    id: 'cat-01',
    slug: 'writing-text',
    nameEn: 'Writing & Text',
    nameUr: 'تحریر اور متن',
    descriptionEn: 'Measure, inspect, and clean everyday text in any language.',
    sortOrder: 1,
    isActive: true,
  },
  {
    id: 'cat-02',
    slug: 'everyday-math',
    nameEn: 'Everyday & Math',
    nameUr: 'روزمرہ اور ریاضی',
    descriptionEn: 'Quick calculations, date offsets, and unit conversions in your browser.',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-03',
    slug: 'image-visuals',
    nameEn: 'Image & Visuals',
    nameUr: 'تصاویر اور بصریات',
    descriptionEn: 'Resize, crop, and convert raster images privately in the browser.',
    sortOrder: 2,
    isActive: true,
  },
  {
    id: 'cat-08',
    slug: 'code-data',
    nameEn: 'Code & Data',
    nameUr: 'کوڈ اور ڈیٹا',
    descriptionEn: 'Format, validate, and compare structured developer text.',
    sortOrder: 3,
    isActive: true,
  },
  {
    id: 'cat-19',
    slug: 'pdf-documents',
    nameEn: 'PDF & Documents',
    nameUr: 'پی ڈی ایف اور دستاویزات',
    descriptionEn: 'Compress, split, and prepare documents without leaving your device.',
    sortOrder: 4,
    isActive: true,
  },
  {
    id: 'cat-20',
    slug: 'converters-formatters',
    nameEn: 'Converters & Formatters',
    nameUr: 'کنورٹرز اور فارمیٹرز',
    descriptionEn: 'Clean multi-format conversions for names, slugs, and units.',
    sortOrder: 5,
    isActive: true,
  },
  {
    id: 'cat-length',
    slug: 'length',
    nameEn: 'Length Converters',
    nameUr: 'لمبائی کنورٹرز',
    descriptionEn: 'Exact data-driven metric, imperial, nautical, and astronomical length converters.',
    sortOrder: 6,
    isActive: true,
  },
  {
    id: 'cat-volume',
    slug: 'volume',
    nameEn: 'Volume Converters',
    nameUr: 'حجم کنورٹرز',
    descriptionEn: 'Exact data-driven metric, US customary, and UK imperial volume converters.',
    sortOrder: 7,
    isActive: true,
  },
  {
    id: 'cat-data-transfer',
    slug: 'data-transfer',
    nameEn: 'Data Transfer Rate',
    nameUr: 'ڈیٹا ٹرانسفر ریٹ',
    descriptionEn: 'Exact data-driven bit, byte, SI decimal, and IEC binary data transfer rate converters.',
    sortOrder: 8,
    isActive: true,
  },
  {
    id: 'cat-colour',
    slug: 'colour',
    nameEn: 'Colour Converters',
    nameUr: 'رنگ کنورٹرز',
    descriptionEn: 'Exact sRGB/D65 mathematical conversions and closest CIELAB swatch matches across 14 colour formats.',
    sortOrder: 9,
    isActive: true,
  },
  {
    id: 'cat-angle',
    slug: 'angle',
    nameEn: 'Angle Converters',
    nameUr: 'زاویہ کنورٹرز',
    descriptionEn: 'Exact data-driven radian, degree, gradian, arcminute, arcsecond, and mil angle converters.',
    sortOrder: 10,
    isActive: true,
  },
  {
    id: 'cat-time',
    slug: 'time',
    nameEn: 'Time Converters',
    nameUr: 'وقت کے کنورٹرز',
    descriptionEn: 'Exact data-driven nanosecond, second, minute, hour, day, week, month, year, decade, and century converters.',
    sortOrder: 11,
    isActive: true,
  },
  {
    id: 'cat-pressure',
    slug: 'pressure',
    nameEn: 'Pressure Converters',
    nameUr: 'دباؤ کے کنورٹرز',
    descriptionEn: 'Exact data-driven Pascal, Kilopascal, Megapascal, Bar, Millibar, hPa, Atmosphere, PSI, Torr, mmHg, inHg, and kg/cm² converters.',
    sortOrder: 12,
    isActive: true,
  },
  {
    id: 'cat-mass-weight',
    slug: 'mass-weight',
    nameEn: 'Mass & Weight Converters',
    nameUr: 'کمیت اور وزن کے کنورٹرز',
    descriptionEn: 'Exact data-driven kilogram, gram, milligram, tonne, UK ton, US ton, pound, ounce, troy ounce, stone, carat, and AMU converters.',
    sortOrder: 13,
    isActive: true,
  },
  {
    id: 'cat-energy',
    slug: 'energy',
    nameEn: 'Energy Converters',
    nameUr: 'توانائی کے کنورٹرز',
    descriptionEn: 'Exact data-driven Joule, Kilojoule, Calorie, Kilocalorie, BTU, Foot Pound, Erg, eV, Watt Hour, kWh, Therm, and Ton TNT converters.',
    sortOrder: 14,
    isActive: true,
  },
  {
    id: 'cat-data-storage',
    slug: 'data-storage',
    nameEn: 'Data Storage Converters',
    nameUr: 'ڈیٹا اسٹوریج کنورٹرز',
    descriptionEn: 'Exact data-driven Decimal SI (KB–EB, powers of 1000) and Binary IEC (KiB–TiB, powers of 1024) data storage converters.',
    sortOrder: 15,
    isActive: true,
  },
  {
    id: 'cat-speed',
    slug: 'speed',
    nameEn: 'Speed Converters',
    nameUr: 'رفتار اور پیس کنورٹرز',
    descriptionEn: 'Exact data-driven speed and reciprocal running pace converters across m/s, km/h, mph, ft/s, knots, Mach, speed of light, min/km, min/mile & cm/s.',
    sortOrder: 16,
    isActive: true,
  },
  {
    id: 'cat-power',
    slug: 'power',
    nameEn: 'Power Converters',
    nameUr: 'پاور (طاقت) کنورٹرز',
    descriptionEn: 'Exact data-driven Watt, Kilowatt, Megawatt, Imperial Horsepower, Metric Horsepower (PS), BTU/h, cal/s, erg/s, ft·lb/s, and Ton of Refrigeration converters.',
    sortOrder: 17,
    isActive: true,
  },
  {
    id: 'cat-area',
    slug: 'area',
    nameEn: 'Area Converters',
    nameUr: 'رقبہ کنورٹرز',
    descriptionEn: 'Exact data-driven Square Meter, Square Kilometer, Square Centimeter, Square Millimeter, Square Mile, Square Yard, Square Foot, Square Inch, Acre, and Hectare converters.',
    sortOrder: 18,
    isActive: true,
  },
  {
    id: 'cat-torque',
    slug: 'torque',
    nameEn: 'Torque Converters',
    nameUr: 'ٹর্ক کنورٹرز',
    descriptionEn: 'Exact data-driven Newton Meter, Kilonewton Meter, Millinewton Meter, Dyne Centimeter, Kilogram Meter, Gram Centimeter, Kilogram Centimeter, Foot Pound, Inch Pound, and Ounce Inch asymmetric converters.',
    sortOrder: 19,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-torque',
    slug: 'unit-conversion-torque',
    nameEn: 'Unit Conversion — Torque',
    nameUr: 'یونٹ تبدیلی — ٹرک',
    descriptionEn: 'Exact data-driven full-matrix torque converters across Newton Meter, Kilonewton Meter, Kilogram Force Meter, Foot Pound, Pound Foot, Pound Inch, Ounce Inch, and Dyne Centimeter.',
    sortOrder: 20,
    isActive: true,
  },
  {
    id: 'cat-luminance',
    slug: 'luminance',
    nameEn: 'Luminance Conversion',
    nameUr: 'چمک (Luminance) کنورٹرز',
    descriptionEn: 'Exact data-driven Candela per sq m, Nit, Candela per sq cm, Candela per sq ft, Stilb, Lambert, Foot-lambert, Apostilb, Millilambert, and Microlambert luminance converters.',
    sortOrder: 21,
    isActive: true,
  },
  {
    id: 'cat-time-zone',
    slug: 'time-zone',
    nameEn: 'Time Zone Conversion',
    nameUr: 'ٹائم زون کنورٹرز',
    descriptionEn: 'DST-aware city time zone converters across 20 global cities (4 hubs and 16 spokes) using live browser time zone rules.',
    sortOrder: 22,
    isActive: true,
  },
  {
    id: 'cat-currency',
    slug: 'currency',
    nameEn: 'Currency Conversion',
    nameUr: 'کرنسی کنورٹرز',
    descriptionEn: 'Live-rate USD & PKR hub currency converters across 20 world currencies with daily browser caching and manual rate override.',
    sortOrder: 23,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-paper-size',
    slug: 'unit-conversion-paper-size',
    nameEn: 'Unit Conversion — Paper Size',
    nameUr: 'یونٹ تبدیلی — کاغذ کا سائز',
    descriptionEn: 'Exact definition-area paper size converters across A0, A1, A2, A3, A4, A5, Letter, Legal, and Tabloid with mm and inch dimensions.',
    sortOrder: 24,
    isActive: true,
  },
  {
    id: 'cat-electric-current',
    slug: 'electric-current',
    nameEn: 'Electric Current Conversion',
    nameUr: 'برقی رو (Electric Current) کنورٹرز',
    descriptionEn: 'Exact 70 asymmetric electric current converters across Ampere, Milliampere, Microampere, Nanoampere, Kiloampere, Abampere, Biot, Statampere, Franklin per Second, and Gilbert.',
    sortOrder: 25,
    isActive: true,
  },
  {
    id: 'cat-data-format',
    slug: 'data-format',
    nameEn: 'Data Format Conversion',
    nameUr: 'ڈیٹا فارمیٹ کنورٹرز',
    descriptionEn: 'Full 90 browser-only data format converters across JSON, CSV, TSV, XML, YAML, TOML, SQL, HTML, Markdown, and TXT with local FileReader upload and Blob download.',
    sortOrder: 26,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-frequency',
    slug: 'unit-conversion-frequency',
    nameEn: 'Unit Conversion — Frequency',
    nameUr: 'یونٹ تبدیلی — تعدد (Frequency)',
    descriptionEn: 'Full 56 frequency and angular-frequency converters across Hertz, Kilohertz, Megahertz, Gigahertz, Terahertz, RPM, Radians per Second, and Degrees per Second.',
    sortOrder: 27,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-temperature',
    slug: 'unit-conversion-temperature',
    nameEn: 'Unit Conversion — Temperature',
    nameUr: 'یونٹ تبدیلی — درجہ حرارت (Temperature)',
    descriptionEn: 'Full 56 formula-mode temperature converters across Celsius, Fahrenheit, Kelvin, Rankine, Réaumur, Delisle, Newton, and Rømer routed via Celsius.',
    sortOrder: 28,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-force',
    slug: 'unit-conversion-force',
    nameEn: 'Unit Conversion — Force',
    nameUr: 'یونٹ تبدیلی — قوت (Force)',
    descriptionEn: 'Full 56 exact force converters across Newton, Kilonewton, Dyne, Pound Force, Ounce Force, Poundal, Kilogram Force, and metric Ton Force.',
    sortOrder: 29,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-density',
    slug: 'unit-conversion-density',
    nameEn: 'Unit Conversion — Density',
    nameUr: 'یونٹ تبدیلی — کثافت (Density)',
    descriptionEn: 'Full 56 exact mass-density converters across kg/m³, g/cm³, g/L, kg/L, lb/ft³, lb/gal (US gallon), oz/in³, and imperial slug/ft³.',
    sortOrder: 30,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-flow-rate',
    slug: 'unit-conversion-flow-rate',
    nameEn: 'Unit Conversion — Flow Rate',
    nameUr: 'یونٹ تبدیلی — فلو ریٹ (Flow Rate)',
    descriptionEn: 'Full 56 exact flow rate converters across cubic meters per second, liters per second, liters per minute, milliliters per second, cubic feet per second, cubic feet per minute, gallons per minute, and barrels per day.',
    sortOrder: 31,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-screen-size',
    slug: 'unit-conversion-screen-size',
    nameEn: 'Unit Conversion — Screen Size',
    nameUr: 'یونٹ تبدیلی — اسکرین سائز (Screen Size)',
    descriptionEn: 'Full 42 screen size and CSS/typographic converters across Inches, Centimeters, Pixels, Points, Picas, Em, and Rem (stated 96 DPI and 16px root font size; relative units noted).',
    sortOrder: 32,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-acceleration',
    slug: 'unit-conversion-acceleration',
    nameEn: 'Unit Conversion — Acceleration',
    nameUr: 'یونٹ تبدیلی — اسراع (Acceleration)',
    descriptionEn: 'Full 30 exact acceleration converters across Meters per Second Squared, Feet per Second Squared, g-force, Gal, Kilometers per Hour per Second, and Miles per Hour per Second.',
    sortOrder: 33,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-capacitance',
    slug: 'unit-conversion-capacitance',
    nameEn: 'Unit Conversion — Capacitance',
    nameUr: 'یونٹ تبدیلی — گنجائشِ برقی (Capacitance)',
    descriptionEn: 'Full 30 exact capacitance converters across Farad, Millifarad, Microfarad, Nanofarad, Picofarad, and Abfarad.',
    sortOrder: 34,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-dynamic-viscosity',
    slug: 'unit-conversion-dynamic-viscosity',
    nameEn: 'Unit Conversion — Dynamic Viscosity',
    nameUr: 'یونٹ تبدیلی — حرکی لزوجت (Dynamic Viscosity)',
    descriptionEn: 'Full 30 exact dynamic viscosity converters across Pascal Second, Millipascal Second, Centipoise, Poise, Pound per Foot Second, and Poundal Second per sq ft.',
    sortOrder: 35,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-electric-charge',
    slug: 'unit-conversion-electric-charge',
    nameEn: 'Unit Conversion — Electric Charge',
    nameUr: 'یونٹ تبدیلی — برقی چارج (Electric Charge)',
    descriptionEn: 'Full 30 exact electric charge converters across Coulomb, Millicoulomb, Microcoulomb, Ampere Hour, Milliampere Hour, and Franklin (statcoulomb).',
    sortOrder: 36,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-magnetic-flux',
    slug: 'unit-conversion-magnetic-flux',
    nameEn: 'Unit Conversion — Magnetic Flux',
    nameUr: 'یونٹ تبدیلی — مقناطیسی فلکس (Magnetic Flux)',
    descriptionEn: 'Full 30 exact magnetic flux converters across Weber, Milliweber, Maxwell, Volt Second, Tesla sq Meter, and Gauss sq cm.',
    sortOrder: 37,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-mass-flow-rate',
    slug: 'unit-conversion-mass-flow-rate',
    nameEn: 'Unit Conversion — Mass Flow Rate',
    nameUr: 'یونٹ تبدیلی — کمیت بہاؤ کی شرح (Mass Flow Rate)',
    descriptionEn: 'Full 30 exact mass flow rate converters across kg per Second, g per Second, lb per Second, Tonnes per Hour, kg per Hour, and lb per Hour.',
    sortOrder: 38,
    isActive: true,
  },
  {
    id: 'cat-unit-conversion-electric-voltage',
    slug: 'unit-conversion-electric-voltage',
    nameEn: 'Unit Conversion — Electric Voltage',
    nameUr: 'یونٹ تبدیلی — برقی وولٹیج (Electric Voltage)',
    descriptionEn: 'Full 30 exact electric voltage converters across Volt, Millivolt, Microvolt, Kilovolt, Megavolt, and Abvolt.',
    sortOrder: 39,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-molar-amount',
    slug: 'unit-conversion-molar-amount',
    nameEn: 'Unit Conversion — Molar Amount',
    nameUr: 'یونٹ تبدیلی — مولر مقدار (Molar Amount)',
    descriptionEn: 'Full 30 exact molar amount converters across Mole, Millimole, Micromole, Kilomole, Pound Mole, and Gram Mole.',
    sortOrder: 40,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-radiation-dose',
    slug: 'unit-conversion-radiation-dose',
    nameEn: 'Unit Conversion — Radiation Dose',
    nameUr: 'یونٹ تبدیلی — تابکاری خوراک (Radiation Dose)',
    descriptionEn: 'Full 30 exact radiation dose converters across Gray, Milligray, Sievert, Millisievert, Rad, and Rem.',
    sortOrder: 41,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-typography',
    slug: 'unit-conversion-typography',
    nameEn: 'Unit Conversion — Typography',
    nameUr: 'یونٹ تبدیلی — ٹائپوگرافی (Typography)',
    descriptionEn: 'Full 30 exact typography converters across Point, Pixel, Pica, Em, Rem, and Percent.',
    sortOrder: 42,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-fuel-economy',
    slug: 'unit-conversion-fuel-economy',
    nameEn: 'Unit Conversion — Fuel Economy',
    nameUr: 'یونٹ تبدیلی — ایندھن اوسط (Fuel Economy)',
    descriptionEn: 'Full 30 exact fuel economy converters across Miles per Gallon US, Miles per Gallon UK, Kilometers per Liter, Liters per 100 km, Miles per Liter, and Gallons per 100 Miles.',
    sortOrder: 43,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-conductance',
    slug: 'unit-conversion-conductance',
    nameEn: 'Unit Conversion — Conductance',
    nameUr: 'یونٹ تبدیلی — کنڈکٹنس (Conductance)',
    descriptionEn: 'Full 20 exact conductance converters across Siemens, Millisiemens, Microsiemens, Mho, and Kilomho.',
    sortOrder: 44,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-electric-resistance',
    slug: 'unit-conversion-electric-resistance',
    nameEn: 'Unit Conversion — Electric Resistance',
    nameUr: 'یونٹ تبدیلی — برقی مزاحمت (Electric Resistance)',
    descriptionEn: 'Full 20 exact electric resistance converters across Ohm, Kiloohm, Megaohm, Milliohm, and Abohm.',
    sortOrder: 45,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-inductance',
    slug: 'unit-conversion-inductance',
    nameEn: 'Unit Conversion — Inductance',
    nameUr: 'یونٹ تبدیلی — انڈکٹنس (Inductance)',
    descriptionEn: 'Full 20 exact inductance converters across Henry, Millihenry, Microhenry, Nanohenry, and Abhenry.',
    sortOrder: 46,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-electric-field',
    slug: 'unit-conversion-electric-field',
    nameEn: 'Unit Conversion — Electric Field',
    nameUr: 'یونٹ تبدیلی — برقی میدان (Electric Field)',
    descriptionEn: 'Full 20 exact electric field converters across Volts per Meter, Kilovolts per Meter, Millivolts per Meter, Newtons per Coulomb, and Statvolt per cm.',
    sortOrder: 47,
    isActive: true,  },  {
    id: 'cat-unit-conversion-wave-number',
    slug: 'unit-conversion-wave-number',
    nameEn: 'Unit Conversion — Wave Number',
    nameUr: 'یونٹ تبدیلی — ویو نمبر (Wave Number)',
    descriptionEn: 'Full 20 exact wave number converters across per Meter, per Centimeter, per Millimeter, per Inch, Kayser.',
    sortOrder: 48,
    isActive: true,  },  {
    id: 'cat-unit-conversion-thermal-conductivity',
    slug: 'unit-conversion-thermal-conductivity',
    nameEn: 'Unit Conversion — Thermal Conductivity',
    nameUr: 'یونٹ تبدیلی — حرارتی موصلیت (Thermal Conductivity)',
    descriptionEn: 'Full 12 exact thermal conductivity converters across Watts per Meter Kelvin, BTU per Hour Foot Fahrenheit, cal per Second cm Celsius, kcal per Hour Meter Celsius.',
    sortOrder: 49,
    isActive: true,  },  {
    id: 'cat-unit-conversion-surface-tension',
    slug: 'unit-conversion-surface-tension',
    nameEn: 'Unit Conversion — Surface Tension',
    nameUr: 'یونٹ تبدیلی — سطحی تناؤ (Surface Tension)',
    descriptionEn: 'Full 12 exact surface tension converters across Newtons per Meter, Dynes per Centimeter, Pound per Foot, Erg per sq cm.',
    sortOrder: 50,
    isActive: true,  },  {
    id: 'cat-unit-conversion-specific-volume',
    slug: 'unit-conversion-specific-volume',
    nameEn: 'Unit Conversion — Specific Volume',
    nameUr: 'یونٹ تبدیلی — مخصوص حجم (Specific Volume)',
    descriptionEn: 'Full 12 exact specific volume converters across Cubic Meters per kg, Cubic Feet per lb, Liters per kg, Gallons per lb.',
    sortOrder: 51,
    isActive: true,  },  {
    id: 'cat-unit-conversion-moment-of-inertia',
    slug: 'unit-conversion-moment-of-inertia',
    nameEn: 'Unit Conversion — Moment of Inertia',
    nameUr: 'یونٹ تبدیلی — مومنٹ آف انرشیا (Moment of Inertia)',
    descriptionEn: 'Full 12 exact moment of inertia converters across kg sq Meter, g sq Centimeter, lb sq Foot, slug sq Foot.',
    sortOrder: 52,
    isActive: true,  },  {
    id: 'cat-unit-conversion-specific-heat',
    slug: 'unit-conversion-specific-heat',
    nameEn: 'Unit Conversion — Specific Heat',
    nameUr: 'یونٹ تبدیلی — مخصوص حرارت (Specific Heat)',
    descriptionEn: 'Full 12 exact specific heat converters across Joules per kg Kelvin, BTU per lb Fahrenheit, cal per g Celsius, kJ per kg Kelvin.',
    sortOrder: 53,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-heat-transfer-coefficient',
    slug: 'unit-conversion-heat-transfer-coefficient',
    nameEn: 'Unit Conversion — Heat Transfer Coefficient',
    nameUr: 'یونٹ تبدیلی — حرارت منتقلی گتانک (Heat Transfer Coefficient)',
    descriptionEn: 'Full 6 exact heat transfer coefficient converters across Watts per sq Meter Kelvin, BTU per Hour sq Foot Fahrenheit, cal per Second sq cm Celsius.',
    sortOrder: 54,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-molar-volume',
    slug: 'unit-conversion-molar-volume',
    nameEn: 'Unit Conversion — Molar Volume',
    nameUr: 'یونٹ تبدیلی — مولر حجم (Molar Volume)',
    descriptionEn: 'Full 6 exact molar volume converters across Cubic Meters per Mole, Liters per Mole, Cubic Feet per Mole.',
    sortOrder: 55,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-angular-momentum',
    slug: 'unit-conversion-angular-momentum',
    nameEn: 'Unit Conversion — Angular Momentum',
    nameUr: 'یونٹ تبدیلی — زاویائی مومینٹم (Angular Momentum)',
    descriptionEn: 'Full 6 exact angular momentum converters across kg sq Meter per Second, Joule Second, Erg Second.',
    sortOrder: 56,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-impulse',
    slug: 'unit-conversion-impulse',
    nameEn: 'Unit Conversion — Impulse',
    nameUr: 'یونٹ تبدیلی — امپلس (Impulse)',
    descriptionEn: 'Full 6 exact impulse converters across Newton Second, Pound Second, Dyne Second.',
    sortOrder: 57,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-magnetic-field-strength',
    slug: 'unit-conversion-magnetic-field-strength',
    nameEn: 'Unit Conversion — Magnetic Field Strength',
    nameUr: 'یونٹ تبدیلی — مقناطیسی میدان کی طاقت (Magnetic Field Strength)',
    descriptionEn: 'Full 6 exact magnetic field strength converters across Ampere per Meter, Oersted, Gilbert per cm.',
    sortOrder: 58,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-energy-density',
    slug: 'unit-conversion-energy-density',
    nameEn: 'Unit Conversion — Energy Density',
    nameUr: 'یونٹ تبدیلی — توانائی کثافت (Energy Density)',
    descriptionEn: 'Full 6 exact energy density converters across Joules per Liter, BTU per Gallon, kWh per Liter.',
    sortOrder: 59,
    isActive: true,
  },  {
    id: 'cat-unit-conversion-engine-displacement',
    slug: 'unit-conversion-engine-displacement',
    nameEn: 'Unit Conversion — Engine Displacement',
    nameUr: 'یونٹ تبدیلی — انجن ڈسپلیسمنٹ (Engine Displacement)',
    descriptionEn: 'Full 6 exact engine displacement converters across Cubic Centimeters Displacement, Cubic Inches Displacement, Liters Displacement.',
    sortOrder: 60,
    isActive: true,
  }, {
    id: 'cat-unit-conversion-blood-glucose',
    slug: 'unit-conversion-blood-glucose',
    nameEn: 'Unit Conversion — Blood Glucose',
    nameUr: 'یونٹ تبدیلی — خون میں گلوکوز (Blood Glucose)',
    descriptionEn: 'Full 12 exact blood glucose converters across mg per dL Glucose, mmol per L Glucose, g per L Glucose, mg Percent Glucose.',
    sortOrder: 61,
    isActive: true,
  }, {
    id: 'cat-unit-conversion-cholesterol',
    slug: 'unit-conversion-cholesterol',
    nameEn: 'Unit Conversion — Cholesterol',
    nameUr: 'یونٹ تبدیلی — کولیسٹرول (Cholesterol)',
    descriptionEn: 'Full 2 exact cholesterol converters across mg per dL Cholesterol, mmol per L Cholesterol.',
    sortOrder: 62,
    isActive: true,
  }, {
    id: 'cat-unit-conversion-power-density',
    slug: 'unit-conversion-power-density',
    nameEn: 'Unit Conversion — Power Density',
    nameUr: 'یونٹ تبدیلی — طاقت کثافت (Power Density)',
    descriptionEn: 'Full 2 exact power density converters across Watts per sq Meter, BTU per Hour sq Foot.',
    sortOrder: 63,
    isActive: true,
  }, {
    id: 'cat-unit-conversion-cooking-volume',
    slug: 'unit-conversion-cooking-volume',
    nameEn: 'Unit Conversion — Cooking Volume',
    nameUr: 'یونٹ تبدیلی — کھانا پکانے کا حجم (Cooking Volume)',
    descriptionEn: 'Full 14 exact cooking volume converters across Cup, Tablespoon, Teaspoon, Milliliter, Fluid Ounce, Liter, Pint, Quart.',
    sortOrder: 64,
    isActive: true,
  }, {
    id: 'cat-calculator-math',
    slug: 'calculator-math',
    nameEn: 'Math Calculators',
    nameUr: 'ریاضی کیلکولیٹر (Math Calculators)',
    descriptionEn: '74 exact-formula math calculators: percentage, roots, equations, sequences, trigonometry, matrices, vectors, fractions, scientific expressions, sets, graphs, probability and more.',
    sortOrder: 65,
    isActive: true,
  }, {
    id: 'cat-text-utilities',
    slug: 'text-utilities',
    nameEn: 'Text Utilities',
    nameUr: 'متن کے اوزار (Text Utilities)',
    descriptionEn: '97 mega text tools (incl. Bifid/Trifid/Four-Square/Hill/Enigma ciphers, glitch/unicode, text-to-image SVG, letter generators): duplicate-line removal, line sorting/shuffling, find & replace, XML/HTML/CSS/SQL formatters, Morse code, slug, URL/HTML-entity coding, bold/italic/small-caps/strikethrough text, word frequency, emoji removal and Lorem Ipsum. Browser-only, 0 bytes uploaded.',
    sortOrder: 66,
    isActive: true,
  }, {
    id: 'cat-developer-utilities',
    slug: 'developer-utilities',
    nameEn: 'Developer Utilities',
    nameUr: 'ڈویلپر اوزار (Developer Utilities)',
    descriptionEn: '54 mega developer tools: JSON minifier/beautifier/validator, XML validator, YAML/TOML/CSV formatters, SQL minifier, regex tester, Unicode/ASCII converters, SHA-1/256/512, ULID, Nano ID, random string/token, cron explainer, timestamp converters, HTTP/MIME lookup, Markdown table converters, HTML<->text. Browser-only, 0 bytes uploaded.',
    sortOrder: 67,
    isActive: true,
  }, {
    id: 'cat-generators',
    slug: 'generators',
    nameEn: 'Generators',
    nameUr: 'جنریٹرز (Generators)',
    descriptionEn: '74 mega generators (incl. product/app/cafe/salon/gym/course/event names, character/world/city/planet/ship names, quotes, notes, pitches, press release, speech, vows, poem/haiku): password, memorable password, PIN, passphrase, random colour/letter/yes-no/picker, dice roller, coin flip, lottery, bingo, magic 8 ball, Instagram/TikTok/gaming usernames, business/brand/blog/domain names, wedding hashtags, slogans, taglines. Crypto randomness, browser-only.',
    sortOrder: 68,
    isActive: true,
  }, {
    id: 'cat-design-utilities',
    slug: 'design-utilities',
    nameEn: 'Design & Colour Tools',
    nameUr: 'ڈیزائن اور رنگ اوزار (Design & Colour Tools)',
    descriptionEn: '50 mega design tools (incl. font pairs, favicon, logo/business-card/social-post/thumbnail/chart/graph/diagram/flowchart/mind-map/wireframe/mockup makers, texture, table/form/pricing/timeline/avatar/wallpaper/poster/certificate, colour scheme): colour picker, gradient/palette generators, WCAG contrast checker, box-shadow/border-radius/button/gradient-text CSS makers, placeholder SVG, favicon tags, colour-blindness simulator, clip-path/grid/flexbox/animation CSS, SVG icons, patterns, blob/wave, glass/neumorphism, loader and scrollbar CSS, colour-name finder. Browser-only, 0 bytes uploaded.',
    sortOrder: 69,
    isActive: true,
  }, {
    id: 'cat-finance-calculators',
    slug: 'finance-calculators',
    nameEn: 'Finance Calculators',
    nameUr: 'مالی کیلکولیٹر (Finance Calculators)',
    descriptionEn: '100 finance/specialised calculators incl. VAT/GST, markup/margin, profit, ratios, turnover, ROA/ROE, P/E, EPS, market cap: real estate, rental, freight, customs, wedding, EMI, loan, EMI, loan, mortgage, compound interest, SIP, FD, RD, retirement, savings goal, credit-card/debt payoff, loan comparison, refinance, down payment, salary, take-home pay, overtime, freelance rate, break-even, ROI, CAGR, NPV, IRR, inflation, gratuity. Assumptions stated in every result.',
    sortOrder: 70,
    isActive: true,
  }, {
    id: 'cat-everyday-calculators',
    slug: 'everyday-calculators',
    nameEn: 'Everyday & Health Calculators',
    nameUr: 'روزمرہ اور صحت کیلکولیٹر (Everyday & Health Calculators)',
    descriptionEn: '65 everyday/date-time calculators: Eid/Ramadan/exam countdowns, sunrise/sunset, moon phase, age, age, date difference, business days, grade/GPA/final grade, attendance, reading/typing speed, paint, tiles, flooring, fuel cost, electricity bill estimate, data usage, BMI, BMR, TDEE, macros, water intake, heart-rate zones, sleep cycles, pregnancy due date, Pythagorean theorem, concrete volume. Health results are estimates with disclaimers.',
    sortOrder: 71,
    isActive: true,
  }, {
    id: 'cat-geometry-calculators', slug: 'geometry-calculators',
    nameEn: 'Geometry Calculators', nameUr: 'جیومیٹری کیلکولیٹر (Geometry Calculators)',
    descriptionEn: '25 geometry calculators: circle/triangle/trapezoid/ellipse/sector/annulus/pentagon/hexagon/octagon area, cube/cuboid/cylinder/sphere/cone/pyramid/torus/hemisphere/capsule/frustum volume, distance, midpoint, slope, arc, chord, regular polygon. Browser-only.',
    sortOrder: 72, isActive: true,
  }, {
    id: 'cat-statistics-calculators', slug: 'statistics-calculators',
    nameEn: 'Statistics Calculators', nameUr: 'شماریات کیلکولیٹر (Statistics Calculators)',
    descriptionEn: '46 statistics calculators incl. skewness, kurtosis, covariance, moving average, R², outliers, histogram, distributions: mean, median, mode, range, variance, population/sample standard deviation, quartiles, IQR, z-score, percentile, correlation, linear regression, combinations, permutations, binomial/normal/Poisson, confidence interval, sample size, standard error, geometric/harmonic/weighted mean, five-number summary. Browser-only.',
    sortOrder: 73, isActive: true,
  }, {
    id: 'cat-physics-calculators', slug: 'physics-calculators',
    nameEn: 'Physics Calculators', nameUr: 'طبیعیات کیلکولیٹر (Physics Calculators)',
    descriptionEn: '50 physics calculators incl. angular motion, collisions, SHM, decibel, gas laws, Bernoulli: velocity, acceleration, force, kinetic/potential energy, momentum, work, power, pressure, density, Ohm law, capacitance, gravity, escape velocity, centripetal force, projectile, free fall, friction, pendulum, Doppler, ideal gas, buoyancy, photon energy, Snell law, lens equation. SI units, constants pinned.',
    sortOrder: 74, isActive: true,
  }, {
    id: 'cat-engineering-calculators', slug: 'engineering-calculators',
    nameEn: 'Engineering Calculators', nameUr: 'انجینئرنگ کیلکولیٹر (Engineering Calculators)',
    descriptionEn: '39 engineering calculators incl. beam stress, wire gauge, fit, vibration, weld/rivet, column buckling, pipe/plate weight: beam deflection, gear ratio, bolt torque, bearing life, spring rate, voltage drop, pipe flow, pump power, stress, strain, Young modulus, section modulus, buckling, belt/pulley, hydraulics, duct sizing, lighting, sound level, shaft diameter, cantilever/simply supported beams, concrete mix, steel weight, cubic yard. Estimates with assumptions stated.',
    sortOrder: 75, isActive: true,
  }, {
    id: 'cat-chemistry-calculators', slug: 'chemistry-calculators',
    nameEn: 'Chemistry Calculators', nameUr: 'کیمسٹری کیلکولیٹر (Chemistry Calculators)',
    descriptionEn: '38 chemistry calculators incl. empirical/molecular formula, stoichiometry, limiting reactant, dilution, colligative properties, Ka: molarity, dilution, pH, pOH, percent yield, concentration, titration, buffer pH, equilibrium constant, enthalpy, entropy, Gibbs energy, moles, atoms/grams conversions, percent composition, gas volume, partial pressure, mass/volume percent, mole fraction, molality, Arrhenius, Faraday law. Constants pinned.',
    sortOrder: 76, isActive: true,
  }, {
    id: 'cat-business-calculators', slug: 'business-calculators',
    nameEn: 'Business Calculators', nameUr: 'کاروباری کیلکولیٹر (Business Calculators)',
    descriptionEn: '25 business calculators: profit, revenue, pricing, invoice, budget, runway, burn rate, CAC, LTV, churn, MRR, ARR, conversion rate, CTR, CPC, CPM, ROAS, AOV, retention, market share, growth rate, payback, valuation, equity, quote. Currency-agnostic.',
    sortOrder: 77, isActive: true,
  }, {
    id: 'cat-electrical-calculators', slug: 'electrical-calculators',
    nameEn: 'Electrical Calculators', nameUr: 'بجلی کیلکولیٹر (Electrical Calculators)',
    descriptionEn: '25 electrical calculators: energy consumption, circuit breaker, load, generator/UPS/battery sizing, solar panel, inverter, transformer, motor, capacitor, inductor, resistor colour code, LED resistor, PCB trace width, antenna length, dBm/watts, decibel, gain, attenuation, impedance, reactance, resonance, RC filter. Estimates; follow local code.',
    sortOrder: 78, isActive: true,
  }, {
    id: 'cat-cooking-calculators', slug: 'cooking-calculators',
    nameEn: 'Cooking Calculators', nameUr: 'کھانا پکانے کیلکولیٹر (Cooking Calculators)',
    descriptionEn: '25 cooking calculators: baker percentage, pizza dough, bread hydration, coffee ratio, cold brew, brine, turkey cooking time, egg timer, pasta/rice water, sugar syrup, chocolate tempering, ice cream, jam, pickling brine, fermentation salt, sourdough starter, yeast converter, oven temperature, flour/sugar/butter/honey/milk/water cups to grams with pins stated.',
    sortOrder: 79, isActive: true,
  }, {
    id: 'cat-sports-calculators', slug: 'sports-calculators',
    nameEn: 'Sports Calculators', nameUr: 'کھیل کیلکولیٹر (Sports Calculators)',
    descriptionEn: '25 sports calculators: rowing pace, golf handicap, bowling average, cricket run rate, football points, basketball efficiency, baseball ERA, tennis Elo, marathon, triathlon, calories per sport, Wilks, Sinclair, power to weight, FTP, TSS, CTL, ATL, swim CSS, VDOT, bike FTP, ski/skate speed, climbing grade, surfboard volume.',
    sortOrder: 80, isActive: true,
  }, {
    id: 'cat-pdf-utilities', slug: 'pdf-utilities',
    nameEn: 'PDF Tools', nameUr: 'پی ڈی ایف ٹولز (PDF Tools)',
    descriptionEn: '19 real PDF tools: compressor, rotator, watermark, unlocker, page deleter/extractor/reorderer, signature, form filler, highlighter, annotator, metadata editor/viewer, page numbers, header, footer, size checker, page counter, PDF to ZIP. Browser-only, 0 bytes uploaded.',
    sortOrder: 81, isActive: true,
  }, {
    id: 'cat-image-utilities', slug: 'image-utilities',
    nameEn: 'Image Tools', nameUr: 'تصویری ٹولز (Image Tools)',
    descriptionEn: '56 real image tools: crop, rotate, flip, watermark, meme, blur, sharpen, brightness/contrast/saturation/hue, invert, pixelate, grayscale, sepia, filters, border, rounded corners, frame, splitter, combiner, collage, metadata viewer/remover, colour picker/palette/histogram, aspect ratio, DPI checker/changer, Base64, ASCII, CSS, pixel art, emoji, mosaic, puzzle, wallpaper, passport/ID photo, ICO, SVG optimizer/converter, WebP/BMP/TIFF, comparison/difference. Browser-only, 0 bytes uploaded.',
    sortOrder: 82, isActive: true,
  }, {
    id: 'cat-file-utilities', slug: 'file-utilities',
    nameEn: 'File Tools', nameUr: 'فائل ٹولز (File Tools)',
    descriptionEn: '38 real file tools: ZIP creator/extractor, Excel to CSV, CSV to Excel, file size/type checker, renamer, splitter, joiner, file to Base64/hex/binary and back, comparison tools, format identifier, extension changer/finder, MIME finder, preview and text/CSV/JSON/XML/log/Markdown viewers, Markdown editor, resume/CV/cover letter/quote/contract builders, barcode generator. Browser-only, 0 bytes uploaded.',
    sortOrder: 83, isActive: true,
  }, {
    id: 'cat-creator-utilities', slug: 'creator-utilities',
    nameEn: 'Creator & Social Tools', nameUr: 'کریئیٹر اور سوشل ٹولز (Creator & Social Tools)',
    descriptionEn: '35 creator tools: bio, Instagram/TikTok captions, YouTube title/description/tags, engagement rate, comment/giveaway pickers, grid planner, LinkedIn/Facebook/X formatters, viral hooks, CTA, emoji keyboard. Browser-only, 0 bytes uploaded.',
    sortOrder: 84, isActive: true,
  }, {
    id: 'cat-seo-marketing-utilities', slug: 'seo-marketing-utilities',
    nameEn: 'SEO & Marketing Tools', nameUr: 'ایس ای او اور مارکیٹنگ ٹولز (SEO & Marketing Tools)',
    descriptionEn: '40 SEO/marketing/security tools: sitemap/canonical/alt/internal-link/anchor/lazy-load checkers on pasted HTML, OG/Twitter previews, review/product/event schema, ad copy, Google/Facebook ads, subject lines, keyword and content ideas, SWOT, persona. Browser-only.',
    sortOrder: 85, isActive: true,
  }, {
    id: 'cat-everyday-education-utilities', slug: 'everyday-education-utilities',
    nameEn: 'Everyday & Education Tools', nameUr: 'روزمرہ اور تعلیمی ٹولز (Everyday & Education Tools)',
    descriptionEn: '70 everyday/education/health tools: CGPA, study plan, timetable, report card, Pomodoro, Pomodoro schedule, countdowns, world clock, work hours, bill/tip splitter, recipe scaler, meal/grocery/packing planners, invoice/receipt, Secret Santa, privacy/terms/cookie drafts, GDPR checklist, TOTP, JWT generator, quiz/flashcards, citations, study planner. Browser-only.',
    sortOrder: 86, isActive: true,
  }, {
    id: 'cat-audio-video-utilities', slug: 'audio-video-utilities',
    nameEn: 'Audio & Video Tools', nameUr: 'آڈیو اور ویڈیو ٹولز (Audio & Video Tools)',
    descriptionEn: '25 audio/video tools: WAV cutter/joiner/volume booster/looper, metadata/format checkers, bitrate/duration calculators, tone/frequency/noise/rain/ocean/lullaby/sleep generators, piano, guitar tuner, beat maker, drum machine, subtitle converter, video bitrate/size/duration calculators. Browser-only, 0 bytes uploaded.',
    sortOrder: 87, isActive: true,
  }, {
    id: 'cat-construction-calculators', slug: 'construction-calculators',
    nameEn: 'Construction Calculators', nameUr: 'تعمیراتی کیلکولیٹر (Construction Calculators)',
    descriptionEn: '25 construction calculators: cement, aggregate, bricks, blocks, steel, rebar, excavation, backfill, asphalt, paving, stairs, insulation, plaster, grout, adhesive, screws, nails, pipe, cable, septic tank, driveway, patio, house building cost, swimming pool cost, solar panel cost. Assumptions stated.',
    sortOrder: 88, isActive: true,
  }, {
    id: 'cat-automotive-calculators', slug: 'automotive-calculators',
    nameEn: 'Automotive Calculators', nameUr: 'گاڑی کیلکولیٹر (Automotive Calculators)',
    descriptionEn: '25 automotive calculators: fuel economy, mpg, liters per 100 km, trip cost, tire size, engine displacement, horsepower, zero to sixty estimate, braking/stopping distance, towing capacity, payload, oil change interval, battery, EV range/charging time/cost, depreciation, lease, emissions, rpm, wheel size, affordability, car payment, total cost of ownership.',
    sortOrder: 89, isActive: true,
  }, {
    id: 'cat-music-calculators', slug: 'music-calculators',
    nameEn: 'Music Calculators', nameUr: 'موسیقی کیلکولیٹر (Music Calculators)',
    descriptionEn: '25 music calculators: BPM, BPM to milliseconds, milliseconds to BPM, tempo converter, note frequency, chord finder, scale finder, interval, transposition, capo, delay time, reverb time RT60, audio latency, sample rate, bit depth, audio file size, concert pitch, cents/semitones, frequency to note, note to frequency, chord progression generator, setlist, gig pay, royalty.',
    sortOrder: 90, isActive: true,
  }, {
    id: 'cat-photography-calculators', slug: 'photography-calculators',
    nameEn: 'Photography Calculators', nameUr: 'فوٹوگرافی کیلکولیٹر (Photography Calculators)',
    descriptionEn: '25 photography calculators: depth of field, exposure EV, aperture, shutter speed, ISO, hyperfocal distance, field of view, crop factor, equivalent focal length, print size, megapixels, image resolution, aspect ratio, rule of thirds, sunrise/sunset golden hour, blue hour, light meter, flash guide number, studio lighting, portrait distance, macro magnification, extension tube, filter factor, ND filter. Assumptions stated.',
    sortOrder: 91, isActive: true,
  }, {
    id: 'cat-ecommerce-calculators', slug: 'ecommerce-calculators',
    nameEn: 'E-commerce Calculators', nameUr: 'ای کامرس کیلکولیٹر (E-commerce Calculators)',
    descriptionEn: '25 e-commerce calculators: shipping cost, volumetric weight, profit margin, Amazon FBA, eBay, Etsy, Shopify, PayPal, Stripe and Square fees with editable percentages, dropshipping profit, product pricing, reorder point, safety stock, EOQ, lead time, return rate, refund, chargeback, marketplace/listing/final-value/referral/storage/fulfillment fees.',
    sortOrder: 92, isActive: true,
  }, {
    id: 'cat-science-calculators', slug: 'science-calculators',
    nameEn: 'Science Calculators', nameUr: 'سائنس کیلکولیٹر (Science Calculators)',
    descriptionEn: '25 science calculators: gas law, viscosity, surface tension, refractive index, specific gravity, API gravity, Baumé, Brix, Plato, ABV, proof, osmolarity, osmolality, tonicity, buffer, cell culture, PCR, primer Tm, DNA/RNA/protein concentration, enzyme activity, microbial/population/logistic growth.',
    sortOrder: 93, isActive: true,
  },
];

function isEngineCategoryId(categoryId: string): boolean {
  return (
    categoryId === 'cat-length' ||
    categoryId === 'cat-volume' ||
    categoryId === 'cat-data-transfer' ||
    categoryId === 'cat-colour' ||
    categoryId === 'cat-angle' ||
    categoryId === 'cat-time' ||
    categoryId === 'cat-pressure' ||
    categoryId === 'cat-mass-weight' ||
    categoryId === 'cat-energy' ||
    categoryId === 'cat-data-storage' ||
    categoryId === 'cat-speed' ||
    categoryId === 'cat-power' ||
    categoryId === 'cat-area' ||
    categoryId === 'cat-torque' ||
    categoryId === 'cat-unit-conversion-torque' ||
    categoryId === 'cat-luminance' ||
    categoryId === 'cat-time-zone' ||
    categoryId === 'cat-currency' ||
    categoryId === 'cat-unit-conversion-paper-size' ||
    categoryId === 'cat-electric-current' ||
    categoryId === 'cat-data-format' ||
    categoryId === 'cat-unit-conversion-frequency' ||
    categoryId === 'cat-unit-conversion-temperature' ||
    categoryId === 'cat-unit-conversion-force' ||
    categoryId === 'cat-unit-conversion-density' ||
    categoryId === 'cat-unit-conversion-flow-rate' ||
    categoryId === 'cat-unit-conversion-screen-size' ||
    categoryId === 'cat-unit-conversion-acceleration' ||
    categoryId === 'cat-unit-conversion-capacitance' ||
    categoryId === 'cat-unit-conversion-dynamic-viscosity' ||
    categoryId === 'cat-unit-conversion-electric-charge' ||
    categoryId === 'cat-unit-conversion-magnetic-flux' ||
    categoryId === 'cat-unit-conversion-mass-flow-rate' ||
    categoryId === 'cat-unit-conversion-electric-voltage' ||
    categoryId === 'cat-unit-conversion-molar-amount' ||
    categoryId === 'cat-unit-conversion-radiation-dose' ||
    categoryId === 'cat-unit-conversion-typography' ||
    categoryId === 'cat-unit-conversion-fuel-economy' ||
    categoryId === 'cat-unit-conversion-conductance' ||
    categoryId === 'cat-unit-conversion-electric-resistance' ||
    categoryId === 'cat-unit-conversion-inductance' ||
    categoryId === 'cat-unit-conversion-electric-field' ||
    categoryId === 'cat-unit-conversion-wave-number' ||
    categoryId === 'cat-unit-conversion-thermal-conductivity' ||
    categoryId === 'cat-unit-conversion-surface-tension' ||
    categoryId === 'cat-unit-conversion-specific-volume' ||
    categoryId === 'cat-unit-conversion-moment-of-inertia' ||
    categoryId === 'cat-unit-conversion-specific-heat' ||
    categoryId === 'cat-unit-conversion-heat-transfer-coefficient' ||
    categoryId === 'cat-unit-conversion-molar-volume' ||
    categoryId === 'cat-unit-conversion-angular-momentum' ||
    categoryId === 'cat-unit-conversion-impulse' ||
    categoryId === 'cat-unit-conversion-magnetic-field-strength' ||
    categoryId === 'cat-unit-conversion-energy-density' ||
    categoryId === 'cat-unit-conversion-engine-displacement' ||
    categoryId === 'cat-unit-conversion-blood-glucose' ||
    categoryId === 'cat-unit-conversion-cholesterol' ||
    categoryId === 'cat-unit-conversion-power-density' ||
    categoryId === 'cat-unit-conversion-cooking-volume' ||
    categoryId === 'cat-calculator-math' ||
    categoryId === 'cat-text-utilities' ||
    categoryId === 'cat-developer-utilities' ||
    categoryId === 'cat-generators' ||
    categoryId === 'cat-design-utilities' ||
    categoryId === 'cat-finance-calculators' ||
    categoryId === 'cat-everyday-calculators' ||
    categoryId === 'cat-geometry-calculators' ||
    categoryId === 'cat-statistics-calculators' ||
    categoryId === 'cat-physics-calculators' ||
    categoryId === 'cat-engineering-calculators' ||
    categoryId === 'cat-chemistry-calculators' ||
    categoryId === 'cat-business-calculators' ||
    categoryId === 'cat-electrical-calculators' ||
    categoryId === 'cat-cooking-calculators' ||
    categoryId === 'cat-sports-calculators' ||
    categoryId === 'cat-pdf-utilities' ||
    categoryId === 'cat-image-utilities' ||
    categoryId === 'cat-file-utilities' ||
    categoryId === 'cat-creator-utilities' ||
    categoryId === 'cat-seo-marketing-utilities' ||
    categoryId === 'cat-everyday-education-utilities' ||
    categoryId === 'cat-audio-video-utilities' ||
    categoryId === 'cat-construction-calculators' ||
    categoryId === 'cat-automotive-calculators' ||
    categoryId === 'cat-music-calculators' ||
    categoryId === 'cat-photography-calculators' ||
    categoryId === 'cat-ecommerce-calculators' ||
    categoryId === 'cat-science-calculators'
  );
}

function makeTranslation(
  locale: string,
  title: string,
  summary: string,
  seoTitle: string,
  seoDescription: string,
  translationStatus: TranslationStatus,
  hoursOffset = -6,
): ToolTranslation {
  const ts = isoAtOffset(hoursOffset);
  return {
    locale,
    title,
    summary,
    seoTitle,
    seoDescription,
    h1: title,
    translationStatus,
    reviewedBy: translationStatus === 'reviewed' ? 'Zainab Fatima' : null,
    reviewedAt: translationStatus === 'reviewed' ? ts : null,
    updatedAt: ts,
  };
}

function makeSeedTool(params: {
  id: string;
  slug: string;
  categoryId: string;
  primarySubcategory: string;
  status: ToolStatus;
  processingMode: 'browser' | 'server';
  scheduledAt?: string | null;
  publishedAt?: string | null;
  tags: string[];
  supportedLanguages: string[];
  accepts: string;
  produces: string;
  fields: AdminTool['ioSchema']['fields'];
  translations: Record<string, ToolTranslation>;
  hoursAgo: number;
}): AdminTool {
  const cat = categories.find((c) => c.id === params.categoryId)!;
  const canonicalPath = `${cat.slug}/${params.slug}`;
  const updatedAt = isoAtOffset(params.hoursAgo);
  const fullTranslations: Record<string, ToolTranslation> = {};
  for (const loc of locales) {
    fullTranslations[loc.code] =
      params.translations[loc.code] ?? buildEmptyTranslation(loc.code);
  }
  const baseState: ToolVersionSnapshot['state'] = {
    slug: params.slug,
    categoryId: params.categoryId,
    primarySubcategory: params.primarySubcategory,
    canonicalPath,
    status: params.status,
    processingMode: params.processingMode,
    scheduledAt: params.scheduledAt ?? null,
    tags: params.tags,
    supportedLanguages: params.supportedLanguages,
    ioSchema: {
      accepts: params.accepts,
      produces: params.produces,
      fields: params.fields,
    },
    translations: JSON.parse(JSON.stringify(fullTranslations)) as Record<string, ToolTranslation>,
  };

  return {
    id: params.id,
    slug: params.slug,
    categoryId: params.categoryId,
    primarySubcategory: params.primarySubcategory,
    canonicalPath,
    status: params.status,
    processingMode: params.processingMode,
    scheduledAt: params.scheduledAt ?? null,
    publishedAt: params.publishedAt ?? null,
    currentVersion: 2,
    tags: params.tags,
    supportedLanguages: params.supportedLanguages,
    ioSchema: baseState.ioSchema,
    translations: fullTranslations,
    versions: [
      {
        version: 1,
        createdAt: isoAtOffset(params.hoursAgo - 24),
        createdBy: 'Zainab Fatima',
        changeNote: 'Initial test fixture draft created',
        state: {
          ...JSON.parse(JSON.stringify(baseState)),
          status: 'draft',
        },
      },
      {
        version: 2,
        createdAt: updatedAt,
        createdBy: 'Zainab Fatima',
        changeNote: 'Validated input/output contract and bilingual metadata',
        state: JSON.parse(JSON.stringify(baseState)),
      },
    ],
    updatedAt,
    updatedBy: 'Zainab Fatima',
  };
}

// Isolated TEST tool definitions (Phase 2 verification fixtures only; public homepage stays untouched)
const tools: AdminTool[] = [
  makeSeedTool({
    id: 'tool-test-001',
    slug: 'word-counter',
    categoryId: 'cat-01',
    primarySubcategory: 'Word & Text Metrics',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-48),
    tags: [
      'word',
      'words',
      'count words',
      'character',
      'characters',
      'alfaz ginti',
      'alfaz',
      'ginti',
      '.txt',
      '.md',
      'markdown',
      'plain text',
      'utf-8',
      'reading time',
      'urdu',
      'writing',
    ],
    supportedLanguages: ['en', 'ur', 'ar'],
    accepts: 'Plain text, Markdown (.md), or .txt file',
    produces: 'Live word, character, sentence, byte, and reading-time metrics',
    fields: [
      { name: 'strip_whitespace', label: 'Exclude spaces in secondary count', kind: 'boolean', required: false },
      { name: 'reading_wpm', label: 'Reading speed (WPM)', kind: 'number', required: true },
    ],
    translations: {
      en: makeTranslation(
        'en',
        'Combined Word & Character Counter',
        'Count words, characters with or without spaces, sentences, paragraphs, reading time, and UTF-8 bytes in real time.',
        'Combined Word & Character Counter — Free Zero-Upload Tool',
        'Count words and characters across English and Urdu with zero uploads and instant browser-side metrics.',
        'reviewed',
        -48,
      ),
      ur: makeTranslation(
        'ur',
        'لفظ اور حرف شمار کنندہ',
        'الفاظ، حروف (فاصلے سمیت اور بغیر)، جملے، پیراگراف، مطالعہ کا وقت اور متن کا حجم فوری گنیں۔',
        'لفظ اور حرف شمار کنندہ — ToolKoraHub',
        'انگریزی اور اردو متن کے الفاظ، حروف اور جملے بغیر کسی فائل اپ لوڈ کے گنیں۔',
        'reviewed',
        -36,
      ),
      ar: makeTranslation(
        'ar',
        'عداد الكلمات والأحرف',
        'احسب الكلمات والأحرف والجمل وزمن القراءة مباشرة داخل المتصفح.',
        'عداد الكلمات والأحرف — مجاني بدون رفع ملفات',
        'أداة مجانية لحساب الكلمات والأحرف بدقة داخل المتصفح دون رفع أي بيانات.',
        'translated',
        -20,
      ),
      hi: makeTranslation(
        'hi',
        'शब्द और अक्षर गणक',
        'ब्राउज़र के भीतर शब्द, अक्षर और पढ़ने का समय तुरंत गिनें।',
        'शब्द और अक्षर गणक — टूलवर्स',
        'बिना किसी अपलोड के शब्दों और अक्षरों की गिनती करें।',
        'draft',
        -12,
      ),
      bn: makeTranslation(
        'bn',
        'যৌথ শব্দ ও অক্ষর গণনাকারী',
        'আপলোড ছাড়াই আপনার ব্রাউজারে তাৎক্ষণিকভাবে শব্দ, অক্ষর, বাক্য ও পড়ার সময় গুনুন।',
        'যৌথ শব্দ ও অক্ষর গণনাকারী — ToolKoraHub',
        'কোনো ফাইল আপলোড ছাড়াই আপনার ব্রাউজারে দ্রুত শব্দ ও অক্ষর গুনুন।',
        'draft',
        -6,
      ),
    },
    hoursAgo: -12,
  }),
  makeSeedTool({
    id: 'tool-test-011',
    slug: 'case-converter',
    categoryId: 'cat-01',
    primarySubcategory: 'Casing & Slugs',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-40),
    tags: ['case', 'uppercase', 'lowercase', 'title case', 'slug', 'kebab-case', 'snake_case', 'camelCase', 'chotay harf', 'baray harf'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Plain text heading or sentence',
    produces: 'Instant conversions for uppercase, lowercase, title case, camelCase, snake_case, kebab-case, and URL slugs',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Text Case Converter & Slug Formatter',
        'Convert text between UPPERCASE, lowercase, Title Case, camelCase, snake_case, kebab-case, and clean URL slugs instantly.',
        'Text Case Converter & Slug Formatter — ToolKoraHub',
        'Convert text casing and format clean URL slugs right inside your browser.',
        'reviewed',
        -40,
      ),
      ur: makeTranslation(
        'ur',
        'حروف کی ترتیب اور سلیگ کنورٹر',
        'متن کو بڑے، چھوٹے، ٹائٹل کیس یا سلیگ فارمیٹ میں فوری تبدیل کریں۔',
        'حروف کی ترتیب اور سلیگ کنورٹر — ToolKoraHub',
        'انگریزی اور اردو تحریر کے حروف کی ترتیب اور سلیگ فارمیٹ تبدیل کریں۔',
        'reviewed',
        -30,
      ),
    },
    hoursAgo: -10,
  }),
  makeSeedTool({
    id: 'tool-test-012',
    slug: 'text-cleaner',
    categoryId: 'cat-01',
    primarySubcategory: 'Text Cleaning',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-38),
    tags: ['clean text', 'remove spaces', 'whitespace', 'strip lines', 'duplicate lines', 'matn saaf', 'faslay khatam'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Raw unformatted text with extra spacing or breaks',
    produces: 'Cleaned text with trimmed lines and collapsed whitespace',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Text Cleaner & Whitespace Remover',
        'Remove extra spaces, duplicate line breaks, trailing whitespace, and unwanted punctuation in real time.',
        'Text Cleaner & Whitespace Remover — ToolKoraHub',
        'Clean raw text and remove redundant whitespace instantly in your browser.',
        'reviewed',
        -38,
      ),
      ur: makeTranslation(
        'ur',
        'متن صاف کرنے والا اور اضافی فاصلے ہٹانے والا',
        'اضافی فاصلے، خالی سطریں اور فالتو علامات فوری طور پر صاف کریں۔',
        'متن صاف کرنے والا — ToolKoraHub',
        'اپنے براؤزر میں متن کے اضافی فاصلے اور بے قاعدگی صاف کریں۔',
        'reviewed',
        -28,
      ),
    },
    hoursAgo: -9,
  }),
  makeSeedTool({
    id: 'tool-test-013',
    slug: 'text-diff-checker',
    categoryId: 'cat-01',
    primarySubcategory: 'Text Comparison',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-35),
    tags: ['diff', 'compare text', 'text diff', 'changes', 'text comparison', 'farq', 'mawazna'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Two text inputs (Original and Modified)',
    produces: 'Side-by-side or line-by-line diff comparison with additions and deletions highlighted',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Side-by-Side Text Diff & Comparison',
        'Compare two blocks of text side-by-side or line-by-line to instantly spot additions, deletions, and differences.',
        'Side-by-Side Text Diff & Comparison — ToolKoraHub',
        'Compare text versions locally in your browser with clear diff highlighting.',
        'reviewed',
        -35,
      ),
      ur: makeTranslation(
        'ur',
        'متن کا موازنہ اور فرق جانچنے والا',
        'دو مختلف متون کا آپس میں موازنہ کریں اور تبدیلیاں نمایاں دیکھیں۔',
        'متن کا موازنہ اور فرق — ToolKoraHub',
        'براؤزر میں دو تحریروں کا فرق اور موازنہ فوری جانچیں۔',
        'reviewed',
        -25,
      ),
    },
    hoursAgo: -8,
  }),
  makeSeedTool({
    id: 'tool-test-002',
    slug: 'json-formatter',
    categoryId: 'cat-08',
    primarySubcategory: 'JSON Utilities',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-65),
    tags: ['json', 'formatter', 'validator', 'pretty', 'minify', 'json check'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Raw JSON string',
    produces: 'Formatted or minified JSON with syntax diagnostics',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'JSON Formatter & Validator',
        'Inspect, format, and validate structured JSON text locally in your browser with zero server uploads.',
        'JSON Formatter & Validator — ToolKoraHub',
        'Format and validate JSON cleanly in your browser with line diagnostics.',
        'reviewed',
        -65,
      ),
      ur: makeTranslation(
        'ur',
        'جے سون فارمیٹر اور جانچ کار',
        'اپنے براؤزر میں ساختہ متن کو صاف کریں اور املائی غلطیاں فوراً شناخت کریں۔',
        'جے سون فارمیٹر — ToolKoraHub',
        'براؤزر میں محفوظ طریقے سے ڈیٹا کو ترتیب دیں اور غلطیاں تلاش کریں۔',
        'reviewed',
        -55,
      ),
    },
    hoursAgo: -22,
  }),
  makeSeedTool({
    id: 'tool-test-042',
    slug: 'base64-encoder',
    categoryId: 'cat-08',
    primarySubcategory: 'Base64 Coding',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-62),
    tags: ['base64', 'encode', 'decode', 'base64 code', 'base64 decode'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Plain text or Base64 string',
    produces: 'Base64 encoded string or decoded plain text',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Base64 Encoder & Decoder',
        'Encode text to Base64 or decode Base64 strings locally in your browser with zero server uploads.',
        'Base64 Encoder & Decoder — ToolKoraHub',
        'Encode and decode Base64 strings privately in your browser.',
        'reviewed',
        -62,
      ),
      ur: makeTranslation(
        'ur',
        'بیس 64 انکوڈر اور ڈیکوڈر',
        'متن کو بیس 64 میں انکوڈ کریں یا ڈیکوڈ کریں، بغیر کسی سرور اپ لوڈ کے۔',
        'بیس 64 انکوڈر — ToolKoraHub',
        'براؤزر میں بیس 64 انکوڈنگ اور ڈیکوڈنگ کریں۔',
        'reviewed',
        -52,
      ),
    },
    hoursAgo: -21,
  }),
  makeSeedTool({
    id: 'tool-test-043',
    slug: 'uuid-generator',
    categoryId: 'cat-08',
    primarySubcategory: 'UUID Generation',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-59),
    tags: ['uuid', 'uuidv4', 'guid', 'uuid generator', 'random id'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Batch count selection',
    produces: 'Batch of random cryptographic UUID v4 identifiers',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'UUID v4 Generator',
        'Generate random UUID v4 identifiers locally in your browser with zero server calls.',
        'UUID v4 Generator — ToolKoraHub',
        'Generate secure random UUID v4 strings instantly.',
        'reviewed',
        -59,
      ),
      ur: makeTranslation(
        'ur',
        'UUID v4 جنریٹر',
        'براؤزر میں محفوظ اور بے ترتیب UUID v4 شناختی نمبر تیار کریں۔',
        'UUID v4 جنریٹر — ToolKoraHub',
        'فوری طور پر رینڈم UUID v4 تیار کریں۔',
        'reviewed',
        -49,
      ),
    },
    hoursAgo: -20,
  }),
  makeSeedTool({
    id: 'tool-test-051',
    slug: 'calculator',
    categoryId: 'cat-02',
    primarySubcategory: 'Everyday Arithmetic',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-65),
    tags: ['calculator', 'calc', 'standard calculator', 'percentage calculator', 'hisab kitab', 'kalkuleta'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Arithmetic expression or percentage values',
    produces: 'Calculation result and step-by-step percentage breakdown',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Calculator (Standard & Percentage)',
        'Perform standard arithmetic calculations and determine percentage values, proportions, and percentage changes locally.',
        'Online Calculator & Percentage Tool — ToolKoraHub',
        'Free browser-based standard calculator and percentage increase/decrease utility.',
        'reviewed',
        -65,
      ),
      ur: makeTranslation(
        'ur',
        'کیلکولیٹر اور فیصد حساب کار',
        'معیاری ریاضی کے حسابات اور فیصد کی تبدیلیاں براؤزر میں فوری حل کریں۔',
        'کیلکولیٹر اور فیصد ٹول — ToolKoraHub',
        'براؤزر میں مفت معیاری کیلکولیٹر اور فیصد کا حساب۔',
        'reviewed',
        -55,
      ),
    },
    hoursAgo: -22,
  }),
  makeSeedTool({
    id: 'tool-test-052',
    slug: 'date-calculator',
    categoryId: 'cat-02',
    primarySubcategory: 'Date Calculations',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-64),
    tags: ['date calculator', 'days between dates', 'date diff', 'add days', 'subtract days', 'workdays', 'tarikh hisab', 'dino ka farq'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Two dates or a base date with an offset count',
    produces: 'Total days, weeks, business days, or target calendar date',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Date Calculator & Duration Counter',
        'Calculate exact days between two dates, business days vs weekend breakdown, or add and subtract days from any date.',
        'Date Calculator — Days Between Dates & Date Math — ToolKoraHub',
        'Calculate days between dates and add or subtract days locally in your browser.',
        'reviewed',
        -64,
      ),
      ur: makeTranslation(
        'ur',
        'تاریخ اور دنوں کا کیلکولیٹر',
        'دو تاریخوں کے درمیان کل دن معلوم کریں یا کسی تاریخ میں دن جمع یا منہا کریں۔',
        'تاریخ اور دنوں کا کیلکولیٹر — ToolKoraHub',
        'براؤزر میں تاریخوں کے درمیان دن اور مدت کا حساب لگائیں۔',
        'reviewed',
        -54,
      ),
    },
    hoursAgo: -22,
  }),
  makeSeedTool({
    id: 'tool-test-053',
    slug: 'unit-converter',
    categoryId: 'cat-02',
    primarySubcategory: 'Unit Conversion',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-63),
    tags: ['unit converter', 'convert length', 'weight converter', 'temperature converter', 'unit tabdili', 'wazan', 'lambai'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Input measurement with source and target units',
    produces: 'Converted measurement value with mathematical formula reference',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Unit Converter (Length, Weight, Temperature)',
        'Convert measurements across length, weight, and temperature instantly in your browser with zero server uploads.',
        'Unit Converter — Length, Weight & Temperature — ToolKoraHub',
        'Fast, private browser unit conversion for meters, feet, kilograms, pounds, Celsius, Fahrenheit and more.',
        'reviewed',
        -63,
      ),
      ur: makeTranslation(
        'ur',
        'یونٹ کنورٹر (پیمائشوں کی تبدیلی)',
        'لمبائی، وزن اور درجہ حرارت کی پیمائشیں مقامی طور پر براؤزر میں تبدیل کریں۔',
        'یونٹ کنورٹر — ToolKoraHub',
        'براؤزر میں لمبائی، وزن اور درجہ حرارت کے یونٹس تبدیل کریں۔',
        'reviewed',
        -53,
      ),
    },
    hoursAgo: -21,
  }),
  makeSeedTool({
    id: 'tool-test-031',
    slug: 'pdf-merger',
    categoryId: 'cat-19',
    primarySubcategory: 'PDF Merging',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-60),
    tags: ['pdf merger', 'combine pdf', 'join pdf', 'pdf jorna', 'milana'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Multiple PDF or document files',
    produces: 'Single merged PDF file generated locally with zero uploads',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Browser PDF Merger',
        'Combine multiple PDF or document files into a single merged PDF locally with zero uploads.',
        'Browser PDF Merger — ToolKoraHub',
        'Merge PDF documents securely inside your browser without uploading files.',
        'reviewed',
        -60,
      ),
      ur: makeTranslation(
        'ur',
        'پی ڈی ایف مرجر (ضم کرنے والا)',
        'متعدد پی ڈی ایف فائلوں کو ایک دستاویز میں براؤزر کے اندر ضم کریں۔',
        'پی ڈی ایف مرجر — ToolKoraHub',
        'براؤزر میں محفوظ طریقے سے پی ڈی ایف فائلیں آپس میں جوڑیں۔',
        'reviewed',
        -50,
      ),
    },
    hoursAgo: -20,
  }),
  makeSeedTool({
    id: 'tool-test-032',
    slug: 'pdf-splitter',
    categoryId: 'cat-19',
    primarySubcategory: 'PDF Splitting',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-58),
    tags: ['pdf splitter', 'split pdf', 'extract pages', 'pdf alag karna'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Single PDF document',
    produces: 'Extracted PDF pages or ranges generated locally',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Browser PDF Splitter',
        'Split PDF pages or extract specific page ranges locally in your browser with zero uploads.',
        'Browser PDF Splitter — ToolKoraHub',
        'Extract and split PDF pages privately on your device.',
        'reviewed',
        -58,
      ),
      ur: makeTranslation(
        'ur',
        'براؤزر پی ڈی ایف اسپلٹر',
        'پی ڈی ایف کے صفحات کو الگ کریں یا مخصوص صفحات نکالیں۔',
        'براؤزر پی ڈی ایف اسپلٹر — ToolKoraHub',
        'براؤزر میں پی ڈی ایف کے صفحات علیحدہ کریں۔',
        'reviewed',
        -48,
      ),
    },
    hoursAgo: -19,
  }),
  makeSeedTool({
    id: 'tool-test-033',
    slug: 'pdf-to-image',
    categoryId: 'cat-19',
    primarySubcategory: 'PDF Rendering',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-55),
    tags: ['pdf to image', 'convert pdf to png', 'pdf tasveer', 'render pdf'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Single PDF document',
    produces: 'High-resolution PNG/JPG images rendered from PDF pages',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Browser PDF to Image Converter',
        'Convert PDF pages into high-resolution PNG images locally in your browser.',
        'Browser PDF to Image Converter — ToolKoraHub',
        'Render PDF pages as crisp images directly inside your browser.',
        'reviewed',
        -55,
      ),
      ur: makeTranslation(
        'ur',
        'پی ڈی ایف سے تصویر کنورٹر',
        'پی ڈی ایف کے صفحات کو پی این جی تصاویر میں تبدیل کریں۔',
        'پی ڈی ایف سے تصویر کنورٹر — ToolKoraHub',
        'براؤزر میں پی ڈی ایف صفحات کو تصاویر میں بدلیں۔',
        'reviewed',
        -45,
      ),
    },
    hoursAgo: -18,
  }),
  makeSeedTool({
    id: 'tool-test-034',
    slug: 'image-to-pdf',
    categoryId: 'cat-19',
    primarySubcategory: 'Image to PDF Generation',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-52),
    tags: ['image to pdf', 'convert photos to pdf', 'tasveer se pdf'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Multiple PNG, JPEG, or WebP images',
    produces: 'Structured PDF document containing source images',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Browser Image to PDF Converter',
        'Convert JPG, PNG, or WebP images into a structured PDF document locally with zero uploads.',
        'Browser Image to PDF Converter — ToolKoraHub',
        'Create professional PDF documents from photos and scans directly in your browser.',
        'reviewed',
        -52,
      ),
      ur: makeTranslation(
        'ur',
        'تصویر سے پی ڈی ایف کنورٹر',
        'تصاویر کو ایک منظم پی ڈی ایف دستاویز میں تبدیل کریں۔',
        'تصویر سے پی ڈی ایف کنورٹر — ToolKoraHub',
        'براؤزر میں تصاویر سے پی ڈی ایف فائل بنائیں۔',
        'reviewed',
        -42,
      ),
    },
    hoursAgo: -17,
  }),
  makeSeedTool({
    id: 'tool-test-021',
    slug: 'image-compressor',
    categoryId: 'cat-03',
    primarySubcategory: 'Image Compression',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-50),
    tags: ['image', 'compress', 'jpg', 'png', 'webp', 'tasveer compress', 'chota karna'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'PNG, JPEG, or WebP image file',
    produces: 'Locally compressed image file with reduced file size and zero uploads',
    fields: [
      { name: 'quality', label: 'Compression quality percentage', kind: 'number', required: true },
    ],
    translations: {
      en: makeTranslation(
        'en',
        'Browser Image Compressor',
        'Compress JPEG, PNG, and WebP images locally in your browser with adjustable quality and zero uploads.',
        'Browser Image Compressor — ToolKoraHub',
        'Shrink image file size directly in your browser without uploading private photos.',
        'reviewed',
        -50,
      ),
      ur: makeTranslation(
        'ur',
        'براؤزر امیج کمپریسر',
        'براؤزر میں جے پی جی، پی این جی اور ویب پی تصویر کا حجم بغیر اپ لوڈ کے کم کریں۔',
        'براؤزر امیج کمپریسر — ToolKoraHub',
        'تصویر کا حجم محفوظ طریقے سے براؤزر کے اندر کم کریں۔',
        'reviewed',
        -40,
      ),
    },
    hoursAgo: -15,
  }),
  makeSeedTool({
    id: 'tool-test-022',
    slug: 'image-resizer',
    categoryId: 'cat-03',
    primarySubcategory: 'Image Resize & Export',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-45),
    tags: ['image', 'resize', 'dimensions', 'width', 'height', 'tasveer resize', 'paimaish'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'PNG, JPEG, or WebP image file',
    produces: 'Resized image file with custom pixel dimensions and locked aspect ratio',
    fields: [
      { name: 'target_width', label: 'Target width in pixels', kind: 'number', required: true },
    ],
    translations: {
      en: makeTranslation(
        'en',
        'Browser Image Resizer & Dimension Adjuster',
        'Resize photos and illustrations by exact pixel dimensions locally in your browser.',
        'Browser Image Resizer & Dimension Adjuster — ToolKoraHub',
        'Change image width and height privately in your browser with zero file uploads.',
        'reviewed',
        -45,
      ),
      ur: makeTranslation(
        'ur',
        'براؤزر امیج ری سائزر',
        'تصویر کی چوڑائی اور اونچائی پکسلز میں تبدیل کریں، بغیر کسی سرور اپ لوڈ کے۔',
        'براؤزر امیج ری سائزر — ToolKoraHub',
        'براؤزر میں تصاویر کا سائز اور ابعاد درست کریں۔',
        'reviewed',
        -35,
      ),
    },
    hoursAgo: -14,
  }),
  makeSeedTool({
    id: 'tool-test-023',
    slug: 'image-format-converter',
    categoryId: 'cat-03',
    primarySubcategory: 'Image Format Conversion',
    status: 'published',
    processingMode: 'browser',
    publishedAt: isoAtOffset(-42),
    tags: ['image converter', 'webp', 'png', 'jpeg', 'convert format', 'format badalna'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'PNG, JPEG, or WebP image file',
    produces: 'Converted image file in PNG, JPEG, or WebP format',
    fields: [],
    translations: {
      en: makeTranslation(
        'en',
        'Browser Image Format Converter',
        'Convert image formats between PNG, JPEG, and WebP instantly inside your browser.',
        'Browser Image Format Converter — ToolKoraHub',
        'Switch image formats between WebP, PNG, and JPEG locally with zero uploads.',
        'reviewed',
        -42,
      ),
      ur: makeTranslation(
        'ur',
        'براؤزر امیج فارمیٹ کنورٹر',
        'تصاویر کے فارمیٹ کو پی این جی، جے پی جی اور ویب پی میں فوری تبدیل کریں۔',
        'براؤزر امیج فارمیٹ کنورٹر — ToolKoraHub',
        'تصویر کا فارمیٹ براؤزر کے اندر تبدیل کریں۔',
        'reviewed',
        -32,
      ),
    },
    hoursAgo: -13,
  }),
  makeSeedTool({
    id: 'tool-test-005',
    slug: 'case-slug-converter',
    categoryId: 'cat-20',
    primarySubcategory: 'Slug & Case Utilities',
    status: 'draft',
    processingMode: 'browser',
    scheduledAt: isoAtOffset(48),
    tags: ['slug', 'case', 'kebab', 'title-case'],
    supportedLanguages: ['en'],
    accepts: 'Text lines or headings',
    produces: 'URL-safe slugs, camelCase, snake_case, and Title Case strings',
    fields: [
      { name: 'target_case', label: 'Target case style', kind: 'select', required: true },
      { name: 'preserve_unicode', label: 'Keep transliterated characters', kind: 'boolean', required: false },
    ],
    translations: {
      en: makeTranslation(
        'en',
        'Case & Slug Converter',
        'Convert headings and filenames between clean URL slugs, Title Case, and snake case instantly.',
        'Case & Slug Converter — Clean Formatting Utility',
        'Convert text into URL slugs and clean casing formats privately in the browser.',
        'translated',
        -15,
      ),
    },
    hoursAgo: -4,
  }),
  makeSeedTool({
    id: 'tool-test-006',
    slug: 'urdu-roman-transliteration-pad',
    categoryId: 'cat-01',
    primarySubcategory: 'Multilingual Writing Aids',
    status: 'review',
    processingMode: 'browser',
    tags: ['urdu', 'roman-urdu', 'transliteration', 'rtl'],
    supportedLanguages: ['en', 'ur'],
    accepts: 'Roman Urdu or Urdu script text',
    produces: 'Cleaned Nastaliq-ready Urdu draft with punctuation spacing',
    fields: [
      { name: 'normalize_punctuation', label: 'Apply Urdu dash and question mark rules', kind: 'boolean', required: false },
    ],
    translations: {
      en: makeTranslation(
        'en',
        'Urdu & Roman Script Normalizer',
        'Clean spacing, punctuation marks, and directional isolation for mixed English and Urdu drafts.',
        'Urdu & Roman Script Normalizer — Clean RTL Text',
        'Format mixed Urdu and English drafts cleanly with right-to-left punctuation spacing.',
        'reviewed',
        -9,
      ),
      ur: makeTranslation(
        'ur',
        'اردو اور رومن متن ترتیب کار',
        'انگریزی اور اردو مخلوط تحریر میں وقفوں اور علامات کو درست کریں۔',
        'اردو متن ترتیب کار — ٹول ورس',
        'اردو تحریر کی ترتیب اور رموزِ اوقاف کو براؤزر میں درست کریں۔',
        'reviewed',
        -7,
      ),
    },
    hoursAgo: -2,
  }),
];

const auditLog: AuditEntry[] = [
  {
    id: 'aud-seed-001',
    toolId: 'tool-test-001',
    actor: 'Zainab Fatima',
    action: 'tool.published',
    before: { status: 'review' },
    after: { status: 'published', affectedLocales: ['en', 'ur'] },
    at: isoAtOffset(-48),
  },
  {
    id: 'aud-seed-002',
    toolId: 'tool-test-004',
    actor: 'Zainab Fatima',
    action: 'tool.published',
    before: { status: 'review' },
    after: { status: 'published', affectedLocales: ['en', 'ur'] },
    at: isoAtOffset(-72),
  },
  {
    id: 'aud-seed-003',
    toolId: 'tool-test-002',
    actor: 'Zainab Fatima',
    action: 'workflow.submitted_for_review',
    before: { status: 'draft' },
    after: { status: 'review' },
    at: isoAtOffset(-8),
  },
  {
    id: 'aud-seed-004',
    toolId: 'tool-test-005',
    actor: 'Zainab Fatima',
    action: 'workflow.scheduled',
    before: { scheduledAt: null },
    after: { scheduledAt: isoAtOffset(48) },
    at: isoAtOffset(-4),
  },
];

const deployHistory: DeployEvent[] = [
  {
    id: 'dep-seed-001',
    toolId: 'tool-test-001',
    toolSlug: 'word-counter',
    action: 'publish',
    affectedPaths: [
      '/en/word-counter/',
      '/ur/word-counter/',
      '/en/',
      '/ur/',
      '/slice1-manifest.json',
      '/sitemap.xml',
    ],
    sitemapUpdated: true,
    searchIndexLocales: ['en', 'ur'],
    webhookStatus: 'dry-run',
    webhookDetail: 'Slice 1 baseline published manifest ready',
    at: isoAtOffset(-48),
  },
];

const settings: AdminSettings = {
  siteName: 'ToolKoraHub',
  defaultLocale: 'en',
  requireReviewBeforePublish: true,
  previewTokenTtlMinutes: 30,
  deployHookConfigured: Boolean(process.env.DEPLOY_WEBHOOK_URL?.trim()),
  remoteStoreConfigured: Boolean(
    process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
  ),
};

export function appendAudit(entry: Omit<AuditEntry, 'id' | 'at'>): AuditEntry {
  const full: AuditEntry = {
    id: `aud-${crypto.randomUUID().slice(0, 8)}`,
    at: new Date().toISOString(),
    ...entry,
  };
  auditLog.unshift(full);
  return full;
}

export function listTools(query: {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: string;
  categoryId?: string;
  missingLocale?: string;
}): PaginatedToolsResponse {
  const countsByStatus: Record<ToolStatus, number> = {
    draft: 0,
    review: 0,
    published: 0,
    disabled: 0,
  };
  for (const item of tools) {
    countsByStatus[item.status] += 1;
  }

  const searchTerm = (query.search ?? '').trim().toLowerCase();
  const statusFilter = (query.status ?? '').trim();
  const categoryFilter = (query.categoryId ?? '').trim();
  const missingLocale = (query.missingLocale ?? '').trim();

  const filtered = tools.filter((tool) => {
    if (statusFilter && statusFilter !== 'all' && tool.status !== statusFilter) {
      return false;
    }
    if (categoryFilter && categoryFilter !== 'all' && tool.categoryId !== categoryFilter) {
      return false;
    }
    if (missingLocale && missingLocale !== 'all') {
      const tr = tool.translations[missingLocale];
      if (tr && tr.translationStatus === 'reviewed') {
        return false;
      }
    }
    if (searchTerm) {
      const enTitle = tool.translations.en?.title.toLowerCase() ?? '';
      const urTitle = tool.translations.ur?.title.toLowerCase() ?? '';
      const hit =
        tool.slug.toLowerCase().includes(searchTerm) ||
        tool.canonicalPath.toLowerCase().includes(searchTerm) ||
        enTitle.includes(searchTerm) ||
        urTitle.includes(searchTerm) ||
        tool.tags.some((tag) => tag.toLowerCase().includes(searchTerm));
      if (!hit) return false;
    }
    return true;
  });

  filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  const pageSize = Math.max(1, Math.min(1500, Number(query.pageSize) || 10));
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.max(1, Math.min(totalPages, Number(query.page) || 1));
  const start = (page - 1) * pageSize;

  return {
    items: filtered.slice(start, start + pageSize),
    page,
    pageSize,
    total,
    totalPages,
    countsByStatus,
  };
}

export function getToolById(id: string): AdminTool | undefined {
  return tools.find((t) => t.id === id);
}

export function checkSlugAvailability(slugRaw: string, excludeId?: string): {
  normalized: string;
  available: boolean;
  reason?: string;
} {
  const normalized = normalizeSlug(slugRaw);
  if (normalized.length < 3) {
    return { normalized, available: false, reason: 'Slug must be at least 3 characters.' };
  }
  const existing = tools.find((t) => t.slug.toLowerCase() === normalized && t.id !== excludeId);
  if (existing) {
    return {
      normalized,
      available: false,
      reason: `Already used by "${existing.translations.en?.title ?? existing.slug}".`,
    };
  }
  return { normalized, available: true };
}

function createVersionSnapshot(tool: AdminTool, version: number, changeNote: string): ToolVersionSnapshot {
  return {
    version,
    createdAt: new Date().toISOString(),
    createdBy: 'Zainab Fatima',
    changeNote: changeNote || `Snapshot v${version}`,
    state: {
      slug: tool.slug,
      categoryId: tool.categoryId,
      primarySubcategory: tool.primarySubcategory,
      canonicalPath: tool.canonicalPath,
      status: tool.status,
      processingMode: tool.processingMode,
      scheduledAt: tool.scheduledAt,
      tags: [...tool.tags],
      supportedLanguages: [...tool.supportedLanguages],
      ioSchema: JSON.parse(JSON.stringify(tool.ioSchema)),
      translations: JSON.parse(JSON.stringify(tool.translations)),
    },
  };
}

export function createToolRecord(payloadInput: unknown):
  | { ok: true; tool: AdminTool }
  | { ok: false; errors: Record<string, string> } {
  const validation = validateToolPayload(payloadInput, categories, tools);
  if (!validation.ok) {
    return validation;
  }

  const data: ToolUpsertPayload = validation.data;
  const cat = categories.find((c) => c.id === data.categoryId)!;
  const now = new Date().toISOString();
  const fullTranslations: Record<string, ToolTranslation> = {};
  for (const loc of locales) {
    const incoming = data.translations[loc.code];
    if (incoming && (incoming.title || incoming.summary)) {
      fullTranslations[loc.code] = {
        locale: loc.code,
        title: incoming.title,
        summary: incoming.summary,
        seoTitle: incoming.seoTitle,
        seoDescription: incoming.seoDescription,
        h1: incoming.h1 || incoming.title,
        translationStatus: incoming.translationStatus,
        reviewedBy: incoming.translationStatus === 'reviewed' ? 'Zainab Fatima' : null,
        reviewedAt: incoming.translationStatus === 'reviewed' ? now : null,
        updatedAt: now,
      };
    } else {
      fullTranslations[loc.code] = buildEmptyTranslation(loc.code);
    }
  }

  const newTool: AdminTool = {
    id: `tool-${crypto.randomUUID().slice(0, 8)}`,
    slug: data.slug,
    categoryId: data.categoryId,
    primarySubcategory: data.primarySubcategory,
    canonicalPath: `${cat.slug}/${data.slug}`,
    status: data.status,
    processingMode: data.processingMode,
    scheduledAt: data.scheduledAt,
    publishedAt: data.status === 'published' ? now : null,
    currentVersion: 1,
    tags: data.tags,
    supportedLanguages: data.supportedLanguages,
    ioSchema: data.ioSchema,
    translations: fullTranslations,
    versions: [],
    updatedAt: now,
    updatedBy: 'Zainab Fatima',
  };

  newTool.versions.push(
    createVersionSnapshot(newTool, 1, data.changeNote || 'Created new tool definition'),
  );
  tools.unshift(newTool);

  appendAudit({
    toolId: newTool.id,
    actor: 'Zainab Fatima',
    action: 'tool.created',
    before: null,
    after: {
      slug: newTool.slug,
      status: newTool.status,
      canonicalPath: newTool.canonicalPath,
    },
  });

  return { ok: true, tool: newTool };
}

export function updateToolRecord(id: string, payloadInput: unknown):
  | { ok: true; tool: AdminTool }
  | { ok: false; notFound?: boolean; errors: Record<string, string> } {
  const existing = getToolById(id);
  if (!existing) {
    return { ok: false, notFound: true, errors: { _form: 'Tool definition not found.' } };
  }

  const validation = validateToolPayload(payloadInput, categories, tools, id);
  if (!validation.ok) {
    return validation;
  }

  const data = validation.data;
  const cat = categories.find((c) => c.id === data.categoryId)!;
  const now = new Date().toISOString();
  const beforeSummary = {
    slug: existing.slug,
    categoryId: existing.categoryId,
    status: existing.status,
    scheduledAt: existing.scheduledAt,
    version: existing.currentVersion,
  };

  existing.slug = data.slug;
  existing.categoryId = data.categoryId;
  existing.primarySubcategory = data.primarySubcategory;
  existing.canonicalPath = `${cat.slug}/${data.slug}`;
  existing.status = data.status;
  existing.processingMode = data.processingMode;
  existing.scheduledAt = data.scheduledAt;
  if (data.status === 'published' && !existing.publishedAt) {
    existing.publishedAt = now;
  }
  existing.tags = data.tags;
  existing.supportedLanguages = data.supportedLanguages;
  existing.ioSchema = data.ioSchema;

  for (const loc of locales) {
    const incoming = data.translations[loc.code];
    if (incoming && (incoming.title || incoming.summary)) {
      existing.translations[loc.code] = {
        locale: loc.code,
        title: incoming.title,
        summary: incoming.summary,
        seoTitle: incoming.seoTitle,
        seoDescription: incoming.seoDescription,
        h1: incoming.h1 || incoming.title,
        translationStatus: incoming.translationStatus,
        reviewedBy:
          incoming.translationStatus === 'reviewed'
            ? existing.translations[loc.code]?.reviewedBy ?? 'Zainab Fatima'
            : null,
        reviewedAt:
          incoming.translationStatus === 'reviewed'
            ? existing.translations[loc.code]?.reviewedAt ?? now
            : null,
        updatedAt: now,
      };
    }
  }

  existing.currentVersion += 1;
  existing.updatedAt = now;
  existing.updatedBy = 'Zainab Fatima';
  existing.versions.unshift(
    createVersionSnapshot(existing, existing.currentVersion, data.changeNote || 'Edited tool definition'),
  );

  appendAudit({
    toolId: existing.id,
    actor: 'Zainab Fatima',
    action: 'tool.updated',
    before: beforeSummary,
    after: {
      slug: existing.slug,
      categoryId: existing.categoryId,
      status: existing.status,
      scheduledAt: existing.scheduledAt,
      version: existing.currentVersion,
    },
  });

  if (
    existing.slug === 'word-counter' ||
    beforeSummary.slug === 'word-counter' ||
    isEngineCategoryId(existing.categoryId)
  ) {
    syncStaticPublicManifest();
  }

  return { ok: true, tool: existing };
}

export async function triggerDeployHook(
  tool: AdminTool,
  action: 'publish' | 'unpublish',
): Promise<DeployEvent> {
  syncStaticPublicManifest();
  const reviewedLocales = locales
    .filter((loc) =>
      (loc.code === 'en' || loc.code === 'ur') &&
      tool.translations[loc.code]?.translationStatus === 'reviewed',
    )
    .map((loc) => loc.code);
  const effectiveLocales = reviewedLocales.length > 0 ? reviewedLocales : ['en'];
  const affectedPaths = [
    ...effectiveLocales.map((loc) =>
      isEngineCategoryId(tool.categoryId)
        ? `/${loc}/${tool.canonicalPath}/`
        : `/${loc}/${tool.slug}/`,
    ),
    ...effectiveLocales.map((loc) => `/${loc}/`),
    '/slice1-manifest.json',
    '/sitemap.xml',
  ];

  const webhookUrl = process.env.DEPLOY_WEBHOOK_URL?.trim() ?? '';
  let webhookStatus: DeployEvent['webhookStatus'] = 'dry-run';
  let webhookDetail = 'Revalidated affected paths locally (webhook URL not configured)';

  if (webhookUrl) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          event: `tool.${action}`,
          toolSlug: tool.slug,
          affectedPaths,
          sitemapUpdated: true,
          searchIndexLocales: effectiveLocales,
          timestamp: new Date().toISOString(),
        }),
      });
      clearTimeout(timer);
      webhookStatus = response.ok ? 'dispatched' : 'error';
      webhookDetail = response.ok
        ? 'External deploy hook acknowledged incremental revalidation'
        : 'External deploy hook returned a non-success response';
    } catch {
      webhookStatus = 'error';
      webhookDetail = 'Could not reach configured deploy hook endpoint';
    }
  }

  const event: DeployEvent = {
    id: `dep-${crypto.randomUUID().slice(0, 8)}`,
    toolId: tool.id,
    toolSlug: tool.slug,
    action,
    affectedPaths,
    sitemapUpdated: true,
    searchIndexLocales: effectiveLocales,
    webhookStatus,
    webhookDetail,
    at: new Date().toISOString(),
  };
  deployHistory.unshift(event);
  return event;
}

export async function transitionWorkflow(
  id: string,
  targetStatus: ToolStatus,
  scheduledAtInput?: string | null,
): Promise<
  | { ok: true; tool: AdminTool; deployEvent?: DeployEvent }
  | { ok: false; notFound?: boolean; error: string }
> {
  const tool = getToolById(id);
  if (!tool) {
    return { ok: false, notFound: true, error: 'Tool definition not found.' };
  }

  if (!['draft', 'review', 'published', 'disabled'].includes(targetStatus)) {
    return { ok: false, error: 'Unsupported workflow status.' };
  }

  if (targetStatus === 'published') {
    if (settings.requireReviewBeforePublish && tool.status === 'draft') {
      return {
        ok: false,
        error: 'Move this tool through Review before publishing while review gate is enabled.',
      };
    }
    const enTr = tool.translations.en;
    if (!enTr || !enTr.title || !enTr.seoTitle || !enTr.seoDescription) {
      return {
        ok: false,
        error: 'English title and search metadata must be complete before publishing.',
      };
    }
  }

  let parsedSchedule: string | null = tool.scheduledAt;
  if (scheduledAtInput !== undefined) {
    if (scheduledAtInput === null || String(scheduledAtInput).trim() === '') {
      parsedSchedule = null;
    } else {
      const dt = new Date(scheduledAtInput);
      if (Number.isNaN(dt.getTime())) {
        return { ok: false, error: 'Provide a valid scheduled date and time.' };
      }
      parsedSchedule = dt.toISOString();
    }
  }

  const beforeState = { status: tool.status, scheduledAt: tool.scheduledAt };
  const now = new Date().toISOString();
  const previousStatus = tool.status;

  tool.status = targetStatus;
  tool.scheduledAt = parsedSchedule;
  if (targetStatus === 'published') {
    tool.publishedAt = now;
  }
  tool.currentVersion += 1;
  tool.updatedAt = now;
  tool.updatedBy = 'Zainab Fatima';
  tool.versions.unshift(
    createVersionSnapshot(
      tool,
      tool.currentVersion,
      `Workflow changed from ${previousStatus} to ${targetStatus}`,
    ),
  );

  appendAudit({
    toolId: tool.id,
    actor: 'Zainab Fatima',
    action: `workflow.${targetStatus}`,
    before: beforeState,
    after: { status: tool.status, scheduledAt: tool.scheduledAt },
  });

  let deployEvent: DeployEvent | undefined;
  if (targetStatus === 'published' || previousStatus === 'published') {
    deployEvent = await triggerDeployHook(
      tool,
      targetStatus === 'published' ? 'publish' : 'unpublish',
    );
  }

  return { ok: true, tool, deployEvent };
}

export function rollbackToolVersion(
  id: string,
  targetVersion: number,
): { ok: true; tool: AdminTool } | { ok: false; error: string } {
  const tool = getToolById(id);
  if (!tool) {
    return { ok: false, error: 'Tool definition not found.' };
  }
  const snapshot = tool.versions.find((v) => v.version === targetVersion);
  if (!snapshot) {
    return { ok: false, error: 'Selected version snapshot was not found.' };
  }

  const conflict = tools.find(
    (other) => other.id !== tool.id && other.slug === snapshot.state.slug,
  );
  if (conflict) {
    return {
      ok: false,
      error: `Cannot restore because slug "${snapshot.state.slug}" is now assigned elsewhere.`,
    };
  }

  const beforeState = {
    version: tool.currentVersion,
    slug: tool.slug,
    status: tool.status,
  };
  const now = new Date().toISOString();
  const s = JSON.parse(JSON.stringify(snapshot.state)) as ToolVersionSnapshot['state'];

  tool.slug = s.slug;
  tool.categoryId = s.categoryId;
  tool.primarySubcategory = s.primarySubcategory;
  tool.canonicalPath = s.canonicalPath;
  tool.status = s.status;
  tool.processingMode = s.processingMode;
  tool.scheduledAt = s.scheduledAt;
  tool.tags = s.tags;
  tool.supportedLanguages = s.supportedLanguages;
  tool.ioSchema = s.ioSchema;
  tool.translations = s.translations;
  tool.currentVersion += 1;
  tool.updatedAt = now;
  tool.updatedBy = 'Zainab Fatima';

  tool.versions.unshift(
    createVersionSnapshot(tool, tool.currentVersion, `Rolled back to v${targetVersion}`),
  );

  appendAudit({
    toolId: tool.id,
    actor: 'Zainab Fatima',
    action: 'tool.rollback',
    before: beforeState,
    after: {
      restoredFromVersion: targetVersion,
      newVersion: tool.currentVersion,
      status: tool.status,
    },
  });

  if (tool.slug === 'word-counter' || beforeState.slug === 'word-counter') {
    syncStaticPublicManifest();
  }

  return { ok: true, tool };
}

export function upsertToolTranslation(
  toolId: string,
  locale: string,
  input: {
    title: string;
    summary: string;
    seoTitle: string;
    seoDescription: string;
    h1?: string;
    translationStatus: TranslationStatus;
  },
): { ok: true; tool: AdminTool } | { ok: false; error: string } {
  const tool = getToolById(toolId);
  if (!tool) {
    return { ok: false, error: 'Tool definition not found.' };
  }
  const loc = locales.find((l) => l.code === locale);
  if (!loc) {
    return { ok: false, error: 'Unsupported locale code.' };
  }

  const title = input.title.trim();
  const summary = input.summary.trim();
  const seoTitle = input.seoTitle.trim();
  const seoDescription = input.seoDescription.trim();
  if (input.translationStatus !== 'missing') {
    if (title.length < 2 || summary.length < 5 || seoTitle.length < 4 || seoDescription.length < 10) {
      return {
        ok: false,
        error: 'Provide complete title, summary, page title, and search description before saving.',
      };
    }
  }

  const now = new Date().toISOString();
  const before = tool.translations[locale] ? { ...tool.translations[locale] } : null;

  tool.translations[locale] = {
    locale,
    title,
    summary,
    seoTitle,
    seoDescription,
    h1: (input.h1 ?? title).trim() || title,
    translationStatus: input.translationStatus,
    reviewedBy: input.translationStatus === 'reviewed' ? 'Zainab Fatima' : null,
    reviewedAt: input.translationStatus === 'reviewed' ? now : null,
    updatedAt: now,
  };

  if (
    (input.translationStatus === 'translated' || input.translationStatus === 'reviewed') &&
    !tool.supportedLanguages.includes(locale)
  ) {
    tool.supportedLanguages.push(locale);
  }
  tool.updatedAt = now;
  tool.updatedBy = 'Zainab Fatima';

  appendAudit({
    toolId: tool.id,
    actor: 'Zainab Fatima',
    action: `translation.${input.translationStatus}`,
    before: before ? { locale, status: before.translationStatus } : null,
    after: { locale, status: input.translationStatus, title },
  });

  if (tool.slug === 'word-counter') {
    syncStaticPublicManifest();
  }

  return { ok: true, tool };
}

export function bulkImportTools(rawPayload: {
  format: 'json' | 'csv';
  content: string;
}): BulkImportReport {
  let candidateRows: Array<Record<string, unknown>> = [];

  if (rawPayload.format === 'json') {
    try {
      const parsed = JSON.parse(rawPayload.content);
      if (!Array.isArray(parsed)) {
        return {
          totalRows: 1,
          acceptedCount: 0,
          skippedCount: 0,
          errorCount: 1,
          rows: [
            {
              rowNumber: 1,
              slug: '-',
              outcome: 'error',
              errors: ['Structured import must be a list of tool entries.'],
            },
          ],
        };
      }
      candidateRows = parsed.filter((r): r is Record<string, unknown> => Boolean(r && typeof r === 'object'));
    } catch {
      return {
        totalRows: 1,
        acceptedCount: 0,
        skippedCount: 0,
        errorCount: 1,
        rows: [
          {
            rowNumber: 1,
            slug: '-',
            outcome: 'error',
            errors: ['Could not parse JSON import text. Check commas and brackets.'],
          },
        ],
      };
    }
  } else {
    const csvParsed = parseCsvRows(rawPayload.content);
    candidateRows = csvParsed.map((row) => ({
      slug: row.slug ?? '',
      categoryId: row.categoryId || row.category_id || 'cat-01',
      primarySubcategory: row.primarySubcategory || row.subcategory || 'General Text',
      status: 'draft',
      processingMode: row.processingMode === 'server' ? 'server' : 'browser',
      tags: (row.tags || '')
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean),
      supportedLanguages: (row.supportedLanguages || 'en')
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean),
      ioSchema: {
        accepts: row.accepts || 'Plain text input',
        produces: row.produces || 'Formatted text output',
        fields: [],
      },
      translations: {
        en: {
          title: row.title || '',
          summary: row.summary || '',
          seoTitle: row.seoTitle || row.title || '',
          seoDescription: row.seoDescription || row.summary || '',
          h1: row.title || '',
          translationStatus: 'draft',
        },
      },
      changeNote: 'Imported via bulk CSV batch',
    }));
  }

  if (candidateRows.length === 0) {
    return {
      totalRows: 0,
      acceptedCount: 0,
      skippedCount: 0,
      errorCount: 1,
      rows: [
        {
          rowNumber: 1,
          slug: '-',
          outcome: 'error',
          errors: ['No import rows found. Include a header row and at least one entry.'],
        },
      ],
    };
  }

  const rowResults: BulkImportRowResult[] = [];
  let acceptedCount = 0;
  let skippedCount = 0;
  let errorCount = 0;

  candidateRows.slice(0, 50).forEach((entry, index) => {
    const rowNumber = index + 1;
    const rawSlug = typeof entry.slug === 'string' ? normalizeSlug(entry.slug) : '';
    const existingDuplicate = rawSlug && tools.some((t) => t.slug.toLowerCase() === rawSlug);
    if (existingDuplicate) {
      skippedCount += 1;
      rowResults.push({
        rowNumber,
        slug: rawSlug,
        outcome: 'skipped',
        errors: [`Duplicate slug "${rawSlug}" skipped to protect existing definition.`],
      });
      return;
    }

    // Force bulk imports into draft/review until reviewed by Zainab Fatima
    const safeEntry = {
      ...entry,
      status: entry.status === 'review' ? 'review' : 'draft',
    };

    const created = createToolRecord(safeEntry);
    if (created.ok) {
      acceptedCount += 1;
      rowResults.push({
        rowNumber,
        slug: created.tool.slug,
        outcome: 'accepted',
        errors: [],
      });
    } else {
      errorCount += 1;
      rowResults.push({
        rowNumber,
        slug: rawSlug || `row-${rowNumber}`,
        outcome: 'error',
        errors: Object.values(created.errors),
      });
    }
  });

  appendAudit({
    toolId: null,
    actor: 'Zainab Fatima',
    action: 'tools.bulk_import',
    before: null,
    after: {
      format: rawPayload.format,
      totalRows: candidateRows.length,
      acceptedCount,
      skippedCount,
      errorCount,
    },
  });

  return {
    totalRows: candidateRows.length,
    acceptedCount,
    skippedCount,
    errorCount,
    rows: rowResults,
  };
}

export function getLocaleProgress(): LocaleProgressItem[] {
  const totalTools = tools.length;
  return locales.map((loc) => {
    let translatedCount = 0;
    let reviewedCount = 0;
    for (const tool of tools) {
      const tr = tool.translations[loc.code];
      if (!tr) continue;
      if (tr.translationStatus === 'translated' || tr.translationStatus === 'reviewed') {
        translatedCount += 1;
      }
      if (tr.translationStatus === 'reviewed') {
        reviewedCount += 1;
      }
    }
    return {
      ...loc,
      totalTools,
      translatedCount,
      reviewedCount,
      translatedPct: totalTools === 0 ? 0 : Math.round((translatedCount / totalTools) * 100),
      reviewedPct: totalTools === 0 ? 0 : Math.round((reviewedCount / totalTools) * 100),
    };
  });
}

export function getCategories(): AdminCategory[] {
  return [...categories].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function upsertCategory(input: {
  id?: string;
  slug: string;
  nameEn: string;
  nameUr: string;
  descriptionEn: string;
  isActive: boolean;
}): { ok: true; category: AdminCategory } | { ok: false; error: string } {
  const cleanSlug = normalizeSlug(input.slug);
  const nameEn = input.nameEn.trim();
  const nameUr = input.nameUr.trim();
  const descriptionEn = input.descriptionEn.trim();
  if (!cleanSlug || cleanSlug.length < 2 || nameEn.length < 2) {
    return { ok: false, error: 'Category slug and English name are required.' };
  }

  const existing = input.id ? categories.find((c) => c.id === input.id) : undefined;
  const dupSlug = categories.find((c) => c.slug === cleanSlug && c.id !== existing?.id);
  if (dupSlug) {
    return { ok: false, error: `Category slug "${cleanSlug}" already exists.` };
  }

  if (existing) {
    const before = { ...existing };
    existing.slug = cleanSlug;
    existing.nameEn = nameEn;
    existing.nameUr = nameUr;
    existing.descriptionEn = descriptionEn;
    existing.isActive = input.isActive;

    for (const tool of tools) {
      if (tool.categoryId === existing.id) {
        tool.canonicalPath = `${existing.slug}/${tool.slug}`;
      }
    }

    appendAudit({
      toolId: null,
      actor: 'Zainab Fatima',
      action: 'category.updated',
      before: { id: before.id, slug: before.slug, nameEn: before.nameEn },
      after: { id: existing.id, slug: existing.slug, nameEn: existing.nameEn },
    });
    return { ok: true, category: existing };
  }

  const newCat: AdminCategory = {
    id: `cat-${String(categories.length + 21).padStart(2, '0')}`,
    slug: cleanSlug,
    nameEn,
    nameUr,
    descriptionEn,
    sortOrder: categories.length + 1,
    isActive: input.isActive,
  };
  categories.push(newCat);

  appendAudit({
    toolId: null,
    actor: 'Zainab Fatima',
    action: 'category.created',
    before: null,
    after: { id: newCat.id, slug: newCat.slug, nameEn: newCat.nameEn },
  });
  return { ok: true, category: newCat };
}

export function getSettings(): AdminSettings {
  return {
    ...settings,
    deployHookConfigured: Boolean(process.env.DEPLOY_WEBHOOK_URL?.trim()),
    remoteStoreConfigured: Boolean(
      process.env.SUPABASE_URL?.trim() && process.env.SUPABASE_SERVICE_ROLE_KEY?.trim(),
    ),
  };
}

export function updateSettings(input: Partial<AdminSettings>): AdminSettings {
  const before = { ...settings };
  if (typeof input.siteName === 'string' && input.siteName.trim().length >= 2) {
    settings.siteName = input.siteName.trim().slice(0, 48);
  }
  if (typeof input.defaultLocale === 'string' && locales.some((l) => l.code === input.defaultLocale)) {
    settings.defaultLocale = input.defaultLocale;
  }
  if (typeof input.requireReviewBeforePublish === 'boolean') {
    settings.requireReviewBeforePublish = input.requireReviewBeforePublish;
  }
  if (typeof input.previewTokenTtlMinutes === 'number') {
    settings.previewTokenTtlMinutes = Math.max(5, Math.min(240, Math.round(input.previewTokenTtlMinutes)));
  }

  appendAudit({
    toolId: null,
    actor: 'Zainab Fatima',
    action: 'settings.updated',
    before,
    after: { ...settings },
  });
  return getSettings();
}

export function getRolesSummary(): RoleSummary[] {
  return [
    {
      key: 'super-admin',
      label: 'Owner (Super Admin)',
      description: 'Full editorial control, publishing approval, category taxonomy, settings, and member permissions.',
      permissions: ['Create & edit tools', 'Approve & publish', 'Schedule & rollback', 'Manage categories & settings', 'Inspect audit history'],
      isDormant: false,
      accountCount: 1,
      activeAccounts: ['Zainab Fatima'],
    },
    {
      key: 'editor',
      label: 'Editor',
      description: 'Create and edit tool drafts and submit them into the review queue. Cannot publish directly.',
      permissions: ['Create & edit drafts', 'Submit for review', 'Edit English copy'],
      isDormant: true,
      accountCount: 0,
      activeAccounts: [],
    },
    {
      key: 'reviewer',
      label: 'Reviewer / Translator',
      description: 'Translate and mark locale copy as reviewed without modifying tool schemas or publishing.',
      permissions: ['Edit locale copy', 'Mark translations reviewed', 'Inspect draft previews'],
      isDormant: true,
      accountCount: 0,
      activeAccounts: [],
    },
    {
      key: 'viewer',
      label: 'Viewer',
      description: 'Read-only access to tool definitions, locale progress, and draft previews.',
      permissions: ['Read catalog drafts', 'View locale progress'],
      isDormant: true,
      accountCount: 0,
      activeAccounts: [],
    },
  ];
}

export function getAuditLog(limit = 50): AuditEntry[] {
  return auditLog.slice(0, Math.max(1, Math.min(200, limit)));
}

export function getDeployHistory(limit = 25): DeployEvent[] {
  return deployHistory.slice(0, Math.max(1, Math.min(100, limit)));
}

const engineToolSlugs = new Set<string>();
let engineToolsRegistered = false;

export async function registerEngineToolsIntoStore(): Promise<number> {
  if (engineToolsRegistered) {
    return engineToolSlugs.size;
  }
  const discovered = await discoverServerEngineTools();
  let added = 0;

  for (const def of discovered) {
    engineToolSlugs.add(def.slug);
    const exists = tools.some((t) => t.slug === def.slug);
    if (exists) continue;

    const seeded = makeSeedTool({
      id: `engine-${def.slug}`,
      slug: def.slug,
      categoryId: def.categoryId,
      primarySubcategory:
        def.categorySlug === 'colour'
          ? 'Colour Pairs'
          : def.categorySlug === 'data-transfer'
            ? 'Data Transfer Pairs'
            : def.categorySlug === 'volume'
              ? 'Volume Pairs'
              : def.categorySlug === 'angle'
                ? 'Angle Pairs'
                : def.categorySlug === 'time'
                  ? 'Time Pairs'
                  : def.categorySlug === 'pressure'
                    ? 'Pressure Pairs'
                    : def.categorySlug === 'mass-weight'
                      ? 'Mass & Weight Pairs'
                      : def.categorySlug === 'energy'
                        ? 'Energy Pairs'
                        : def.categorySlug === 'data-storage'
                          ? 'Data Storage Pairs'
                          : def.categorySlug === 'speed'
                            ? 'Speed Pairs'
                            : def.categorySlug === 'power'
                              ? 'Power Pairs'
                              : def.categorySlug === 'area'
                                ? 'Area Pairs'
                                : def.categorySlug === 'torque'
                                  ? 'Torque Pairs'
                                  : def.categorySlug === 'unit-conversion-torque'
                                    ? 'Unit Conversion — Torque Pairs'
                                    : def.categorySlug === 'luminance'
                                      ? 'Luminance Pairs'
                                      : def.categorySlug === 'time-zone'
                                        ? 'Time Zone Pairs'
                                        : def.categorySlug === 'currency'
                                          ? 'Currency Pairs'
                                          : def.categorySlug === 'unit-conversion-paper-size'
                                            ? 'Paper Size Pairs'
                                            : def.categorySlug === 'electric-current'
                                              ? 'Electric Current Pairs'
                                              : def.categorySlug === 'data-format'
                                                ? 'Data Format Pairs'
                                                : def.categorySlug === 'unit-conversion-frequency'
                                                  ? 'Frequency Pairs'
                                                  : def.categorySlug === 'unit-conversion-temperature'
                                                    ? 'Temperature Pairs'
                                                    : def.categorySlug === 'unit-conversion-force'
                                                      ? 'Force Pairs'
                                                      : def.categorySlug === 'unit-conversion-density'
                                                        ? 'Density Pairs'
                                                        : def.categorySlug === 'unit-conversion-flow-rate'
                                                          ? 'Flow Rate Pairs'
                                                          : def.categorySlug === 'unit-conversion-screen-size'
                                                            ? 'Screen Size Pairs'
                                                            : def.categorySlug === 'unit-conversion-acceleration'
                                                              ? 'Acceleration Pairs'
                                                              : def.categorySlug === 'unit-conversion-capacitance'
                                                                ? 'Capacitance Pairs'
                                                                : def.categorySlug === 'unit-conversion-dynamic-viscosity'
                                                                  ? 'Dynamic Viscosity Pairs'
                                                                  : def.categorySlug === 'unit-conversion-electric-charge'
                                                                    ? 'Electric Charge Pairs'
                                                                    : def.categorySlug === 'unit-conversion-magnetic-flux'
                                                                      ? 'Magnetic Flux Pairs'
                                                                      : def.categorySlug === 'unit-conversion-mass-flow-rate'
                                                                        ? 'Mass Flow Rate Pairs'
                                                                        : def.categorySlug === 'unit-conversion-electric-voltage'
                                                                          ? 'Electric Voltage Pairs'
                                                                          : def.categorySlug === 'unit-conversion-molar-amount'
                                                                            ? 'Molar Amount Pairs'
                                                                            : def.categorySlug === 'unit-conversion-radiation-dose'
                                                                              ? 'Radiation Dose Pairs'
                                                                              : def.categorySlug === 'unit-conversion-typography'
                                                                                ? 'Typography Pairs'
                                                                                : def.categorySlug === 'unit-conversion-fuel-economy'
                                                                                  ? 'Fuel Economy Pairs'
                                                                                  : def.categorySlug === 'unit-conversion-conductance'
                                                                                    ? 'Conductance Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-electric-resistance'
                                                                                      ? 'Electric Resistance Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-inductance'
                                                                                      ? 'Inductance Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-electric-field'
                                                                                      ? 'Electric Field Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-wave-number'
                                                                                      ? 'Wave Number Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-thermal-conductivity'
                                                                                      ? 'Thermal Conductivity Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-surface-tension'
                                                                                      ? 'Surface Tension Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-specific-volume'
                                                                                      ? 'Specific Volume Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-moment-of-inertia'
                                                                                      ? 'Moment of Inertia Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-specific-heat'
                                                                                      ? 'Specific Heat Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-heat-transfer-coefficient'
                                                                                      ? 'Heat Transfer Coefficient Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-molar-volume'
                                                                                      ? 'Molar Volume Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-angular-momentum'
                                                                                      ? 'Angular Momentum Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-impulse'
                                                                                      ? 'Impulse Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-magnetic-field-strength'
                                                                                      ? 'Magnetic Field Strength Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-energy-density'
                                                                                      ? 'Energy Density Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-engine-displacement'
                                                                                      ? 'Engine Displacement Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-blood-glucose'
                                                                                      ? 'Blood Glucose Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-cholesterol'
                                                                                      ? 'Cholesterol Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-power-density'
                                                                                      ? 'Power Density Pairs'
                                                                                    : def.categorySlug === 'unit-conversion-cooking-volume'
                                                                                      ? 'Cooking Volume Pairs'
                                                                                    : def.categorySlug === 'calculator-math'
                                                                                      ? 'Math Calculators'
                                                                                    : def.categorySlug === 'text-utilities'
                                                                                      ? 'Text Utilities'
                                                                                    : def.categorySlug === 'developer-utilities'
                                                                                      ? 'Developer Utilities'
                                                                                    : def.categorySlug === 'generators'
                                                                                      ? 'Generators'
                                                                                    : def.categorySlug === 'design-utilities'
                                                                                      ? 'Design & Colour Tools'
                                                                                    : def.categorySlug === 'finance-calculators'
                                                                                      ? 'Finance Calculators'
                                                                                    : def.categorySlug === 'everyday-calculators'
                                                                                      ? 'Everyday & Health Calculators'
                                                                                    : def.categorySlug === 'geometry-calculators'
                                                                                      ? 'Geometry Calculators'
                                                                                    : def.categorySlug === 'statistics-calculators'
                                                                                      ? 'Statistics Calculators'
                                                                                    : def.categorySlug === 'physics-calculators'
                                                                                      ? 'Physics Calculators'
                                                                                    : def.categorySlug === 'engineering-calculators'
                                                                                      ? 'Engineering Calculators'
                                                                                    : def.categorySlug === 'chemistry-calculators'
                                                                                      ? 'Chemistry Calculators'
                                                                                    : def.categorySlug === 'business-calculators'
                                                                                      ? 'Business Calculators'
                                                                                    : def.categorySlug === 'electrical-calculators'
                                                                                      ? 'Electrical Calculators'
                                                                                    : def.categorySlug === 'cooking-calculators'
                                                                                      ? 'Cooking Calculators'
                                                                                    : def.categorySlug === 'sports-calculators'
                                                                                      ? 'Sports Calculators'
                                                                                    : def.categorySlug === 'pdf-utilities'
                                                                                      ? 'PDF Tools'
                                                                                    : def.categorySlug === 'image-utilities'
                                                                                      ? 'Image Tools'
                                                                            : def.categorySlug === 'file-utilities'
                                                                              ? 'File Tools'
                                                                            : def.categorySlug === 'creator-utilities'
                                                                              ? 'Creator & Social Tools'
                                                                            : def.categorySlug === 'seo-marketing-utilities'
                                                                              ? 'SEO & Marketing Tools'
                                                                            : def.categorySlug === 'everyday-education-utilities'
                                                                              ? 'Everyday & Education Tools'
                                                                            : def.categorySlug === 'audio-video-utilities'
                                                                              ? 'Audio & Video Tools'
                                                                            : def.categorySlug === 'construction-calculators'
                                                                              ? 'Construction Calculators'
                                                                            : def.categorySlug === 'automotive-calculators'
                                                                              ? 'Automotive Calculators'
                                                                            : def.categorySlug === 'music-calculators'
                                                                              ? 'Music Calculators'
                                                                            : def.categorySlug === 'photography-calculators'
                                                                              ? 'Photography Calculators'
                                                                            : def.categorySlug === 'ecommerce-calculators'
                                                                              ? 'E-commerce Calculators'
                                                                            : def.categorySlug === 'science-calculators'
                                                                              ? 'Science Calculators'
                                                                              : 'Length Pairs',
      status: 'published',
      processingMode: 'browser',
      publishedAt: isoAtOffset(-1),
      tags: def.metadata.keywords,
      supportedLanguages: ['en', 'ur'],
      accepts:
        def.categorySlug === 'colour'
          ? 'Colour notation or swatch code'
          : def.categorySlug === 'time-zone'
            ? 'Date, local time & source/target cities'
            : def.categorySlug === 'currency'
              ? 'Amount, source & target currencies + live or manual rate'
              : def.categorySlug === 'data-format'
                ? 'Pasted text or local file (.json, .csv, .tsv, .xml, .yaml, .toml, .sql, .html, .md, .txt)'
                : def.categorySlug === 'text-utilities' || def.categorySlug === 'developer-utilities' || def.categorySlug === 'generators' || def.categorySlug === 'design-utilities' || def.categorySlug === 'finance-calculators' || def.categorySlug === 'everyday-calculators' || def.categorySlug === 'geometry-calculators' || def.categorySlug === 'statistics-calculators' || def.categorySlug === 'physics-calculators' || def.categorySlug === 'engineering-calculators' || def.categorySlug === 'chemistry-calculators' || def.categorySlug === 'business-calculators' || def.categorySlug === 'electrical-calculators' || def.categorySlug === 'cooking-calculators' || def.categorySlug === 'sports-calculators' || def.categorySlug === 'pdf-utilities' || def.categorySlug === 'image-utilities' || def.categorySlug === 'file-utilities' || def.categorySlug === 'creator-utilities' || def.categorySlug === 'seo-marketing-utilities' || def.categorySlug === 'everyday-education-utilities' || def.categorySlug === 'audio-video-utilities' || def.categorySlug === 'construction-calculators' || def.categorySlug === 'automotive-calculators' || def.categorySlug === 'music-calculators' || def.categorySlug === 'photography-calculators' || def.categorySlug === 'ecommerce-calculators' || def.categorySlug === 'science-calculators'
                  ? 'Local file or options (processed in browser, 0 bytes uploaded)'
                  : def.categorySlug === 'calculator-math'
                    ? 'Numeric or text values for the exact formula'
                    : 'Numeric value + source & target units',
      produces: def.metadata.summary.en,
      fields: def.fields.map((f) => ({
        name: f.name,
        label: f.label.en,
        kind: f.kind === 'number' ? 'number' : f.kind === 'unit-select' ? 'select' : 'text',
        required: true,
      })),
      translations: {
        en: makeTranslation(
          'en',
          def.metadata.title.en,
          def.metadata.summary.en,
          def.metadata.seoTitle.en,
          def.metadata.seoDescription.en,
          'reviewed',
          -1,
        ),
        ur: makeTranslation(
          'ur',
          def.metadata.title.ur,
          def.metadata.summary.ur,
          def.metadata.seoTitle.ur,
          def.metadata.seoDescription.ur,
          'reviewed',
          -1,
        ),
      },
      hoursAgo: -1,
    });
    tools.push(seeded);
    added += 1;
  }

  engineToolsRegistered = true;
  return added;
}

export function getAdminProgressSummary(): AdminProgressSummary {
  const countsByStatus: Record<ToolStatus, number> = {
    draft: 0,
    review: 0,
    published: 0,
    disabled: 0,
  };
  let corePublishedCount = 0;
  let engineToolsCount = 0;

  for (const item of tools) {
    countsByStatus[item.status] += 1;
    const isEngine = engineToolSlugs.has(item.slug) || isEngineCategoryId(item.categoryId);
    if (isEngine) {
      engineToolsCount += 1;
    } else if (item.status === 'published') {
      corePublishedCount += 1;
    }
  }

  const categoryTargets: Record<string, number> = {
    'cat-01': 4,
    'cat-02': 3,
    'cat-03': 3,
    'cat-08': 3,
    'cat-19': 4,
    'cat-length': 132,
    'cat-volume': 182,
    'cat-data-transfer': 182,
    'cat-colour': 182,
    'cat-angle': 154,
    'cat-time': 132,
    'cat-pressure': 132,
    'cat-mass-weight': 132,
    'cat-energy': 132,
    'cat-data-storage': 132,
    'cat-speed': 90,
    'cat-power': 90,
    'cat-area': 90,
    'cat-torque': 90,
    'cat-unit-conversion-torque': 56,
    'cat-luminance': 78,
    'cat-time-zone': 76,
    'cat-currency': 74,
    'cat-unit-conversion-paper-size': 72,
    'cat-electric-current': 70,
    'cat-data-format': 90,
    'cat-unit-conversion-frequency': 56,
    'cat-unit-conversion-temperature': 56,
    'cat-unit-conversion-force': 56,
    'cat-unit-conversion-density': 56,
    'cat-unit-conversion-flow-rate': 56,
    'cat-unit-conversion-screen-size': 42,
    'cat-unit-conversion-acceleration': 30,
    'cat-unit-conversion-capacitance': 30,
    'cat-unit-conversion-dynamic-viscosity': 30,
    'cat-unit-conversion-electric-charge': 30,
    'cat-unit-conversion-magnetic-flux': 30,
    'cat-unit-conversion-mass-flow-rate': 30,
    'cat-unit-conversion-electric-voltage': 30,
    'cat-unit-conversion-molar-amount': 30,
    'cat-unit-conversion-radiation-dose': 30,
    'cat-unit-conversion-typography': 30,
    'cat-unit-conversion-fuel-economy': 30,
    'cat-unit-conversion-conductance': 20,
    'cat-unit-conversion-electric-resistance': 20,
    'cat-unit-conversion-inductance': 20,
    'cat-unit-conversion-electric-field': 20,
    'cat-unit-conversion-wave-number': 20,
    'cat-unit-conversion-thermal-conductivity': 12,
    'cat-unit-conversion-surface-tension': 12,
    'cat-unit-conversion-specific-volume': 12,
    'cat-unit-conversion-moment-of-inertia': 12,
    'cat-unit-conversion-specific-heat': 12,
    'cat-unit-conversion-heat-transfer-coefficient': 6,
    'cat-unit-conversion-molar-volume': 6,
    'cat-unit-conversion-angular-momentum': 6,
    'cat-unit-conversion-impulse': 6,
    'cat-unit-conversion-magnetic-field-strength': 6,
    'cat-unit-conversion-energy-density': 6,
    'cat-unit-conversion-engine-displacement': 6,
    'cat-unit-conversion-blood-glucose': 12,
    'cat-unit-conversion-cholesterol': 2,
    'cat-unit-conversion-power-density': 2,
    'cat-unit-conversion-cooking-volume': 14,
    'cat-calculator-math': 74,
    'cat-text-utilities': 130,
    'cat-developer-utilities': 184,
    'cat-generators': 90,
    'cat-design-utilities': 64,
    'cat-finance-calculators': 175,
    'cat-everyday-calculators': 152,
    'cat-geometry-calculators': 83,
    'cat-statistics-calculators': 62,
    'cat-physics-calculators': 71,
    'cat-engineering-calculators': 52,
    'cat-chemistry-calculators': 50,
    'cat-business-calculators': 35,
    'cat-electrical-calculators': 27,
    'cat-cooking-calculators': 45,
    'cat-sports-calculators': 45,
    'cat-pdf-utilities': 28,
    'cat-image-utilities': 79,
    'cat-file-utilities': 108,
    'cat-creator-utilities': 49,
    'cat-seo-marketing-utilities': 73,
    'cat-everyday-education-utilities': 109,
    'cat-audio-video-utilities': 50,
    'cat-construction-calculators': 49,
    'cat-automotive-calculators': 33,
    'cat-music-calculators': 34,
    'cat-photography-calculators': 31,
    'cat-ecommerce-calculators': 28,
    'cat-science-calculators': 51,
  };

  const categoriesProgress: CategoryProgressItem[] = getCategories().map((cat) => {
    const catTools = tools.filter((t) => t.categoryId === cat.id);
    const published = catTools.filter((t) => t.status === 'published').length;
    const review = catTools.filter((t) => t.status === 'review').length;
    const draft = catTools.filter((t) => t.status === 'draft').length;
    const disabled = catTools.filter((t) => t.status === 'disabled').length;
    return {
      id: cat.id,
      slug: cat.slug,
      nameEn: cat.nameEn,
      nameUr: cat.nameUr,
      total: catTools.length,
      published,
      review,
      draft,
      disabled,
      target: categoryTargets[cat.id] ?? catTools.length,
    };
  });

  return {
    coreToolsCount: corePublishedCount,
    engineToolsCount,
    combinedActiveCount: corePublishedCount + engineToolsCount,
    totalDefinitionsCount: tools.length,
    countsByStatus,
    categoriesProgress,
  };
}

export interface Slice1PublicManifest {
  generatedAt: string;
  verifiedLiveCount: number;
  publishedTools: Array<{
    id: string;
    slug: string;
    categorySlug?: string;
    status: 'live';
    paths: { en: string; ur: string };
    title: { en: string; ur: string };
    summary: { en: string; ur: string };
    seoTitle: { en: string; ur: string };
    seoDescription: { en: string; ur: string };
    category: { en: string; ur: string };
    formats: string[];
    keywords: string[];
    version: number;
    publishedAt: string | null;
  }>;
}

export function getPublishedPublicManifest(): Slice1PublicManifest {
  const publishedTools = tools.filter(
    (item) =>
      (item.categoryId === 'cat-01' ||
        item.categoryId === 'cat-02' ||
        item.categoryId === 'cat-03' ||
        item.categoryId === 'cat-08' ||
        item.categoryId === 'cat-19' ||
        item.categoryId === 'cat-20' ||
        isEngineCategoryId(item.categoryId)) &&
      item.status === 'published',
  );

  if (publishedTools.length === 0) {
    return {
      generatedAt: new Date().toISOString(),
      verifiedLiveCount: 0,
      publishedTools: [],
    };
  }

  const mapped = publishedTools.map((tool) => {
    const cat = categories.find((c) => c.id === tool.categoryId);
    const enTr = tool.translations.en;
    const urTr = tool.translations.ur;
    const urReviewed = urTr && urTr.translationStatus === 'reviewed';
    const isCategoryRouted = isEngineCategoryId(tool.categoryId);
    const catSlug = isCategoryRouted && cat ? cat.slug : undefined;

    return {
      id: tool.slug,
      slug: tool.slug,
      ...(catSlug ? { categorySlug: catSlug } : {}),
      status: 'live' as const,
      paths: {
        en: catSlug ? `/en/${catSlug}/${tool.slug}/` : `/en/${tool.slug}/`,
        ur: catSlug ? `/ur/${catSlug}/${tool.slug}/` : `/ur/${tool.slug}/`,
      },
      title: {
        en: enTr?.title || tool.slug,
        ur: urReviewed && urTr.title ? urTr.title : (enTr?.title || tool.slug),
      },
      summary: {
        en: enTr?.summary || tool.ioSchema.produces,
        ur: urReviewed && urTr.summary ? urTr.summary : (enTr?.summary || tool.ioSchema.produces),
      },
      seoTitle: {
        en: enTr?.seoTitle || `${enTr?.title || tool.slug} — ToolKoraHub`,
        ur: urReviewed && urTr.seoTitle ? urTr.seoTitle : `${urTr?.title || tool.slug} — ToolKoraHub`,
      },
      seoDescription: {
        en: enTr?.seoDescription || enTr?.summary || tool.ioSchema.produces,
        ur: urReviewed && urTr.seoDescription ? urTr.seoDescription : (urTr?.summary || 'متن کی افادیت'),
      },
      category: {
        en: cat?.nameEn || 'Writing & Text',
        ur: cat?.nameUr || 'تحریر اور متن',
      },
      formats: isCategoryRouted ? ['exact SI', 'browser'] : ['.txt', '.md', 'markdown', 'plain text', 'utf-8'],
      keywords: Array.from(new Set([...tool.tags, tool.slug])),
      version: tool.currentVersion,
      publishedAt: tool.publishedAt,
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    verifiedLiveCount: mapped.length,
    publishedTools: mapped,
  };
}

export function syncStaticPublicManifest(): Slice1PublicManifest {
  const manifest = getPublishedPublicManifest();
  const json = `${JSON.stringify(manifest, null, 2)}\n`;
  try {
    const publicDir = path.resolve(process.cwd(), 'public');
    if (fs.existsSync(publicDir)) {
      fs.writeFileSync(path.join(publicDir, 'slice1-manifest.json'), json, 'utf-8');
    }
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      fs.writeFileSync(path.join(distDir, 'slice1-manifest.json'), json, 'utf-8');
    }
  } catch {
    // Non-fatal in read-only environments; /slice1-manifest.json route still serves live manifest
  }
  return manifest;
}

