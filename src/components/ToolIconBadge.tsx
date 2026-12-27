import React from 'react';
import {
  Activity,
  ArrowRightLeft,
  Binary,
  Braces,
  Cable,
  Calculator,
  CircuitBoard,
  CalendarDays,
  CaseSensitive,
  Clock,
  Coins,
  Combine,
  Compass,
  Droplets,
  Eraser,
  FileCode2,
  FileDown,
  FileImage,
  FilePlus2,
  FileText,
  FlaskConical,
  Fuel,
  Fingerprint,
  Gauge,
  GitCompareArrows,
  HardDrive,
  Image as ImageIcon,
  Images,
  Maximize2,
  Monitor,
  Palette,
  Radiation,
  Ruler,
  Scale,
  Scaling,
  ShieldCheck,
  Scissors,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Thermometer,
  Type,
  Wind,
  Wrench,
  Zap,
  Waves,
} from 'lucide-react';
import type { ToolFilterGroup } from '../data/benchData';
import { cssomStyle } from '../lib/cssomStyle';

interface ToolIconBadgeProps {
  toolId: string;
  size?: 'xs' | 'sm' | 'md';
  className?: string;
}

interface PastelPalette {
  bg: string;
  ink: string;
  border: string;
  darkBg: string;
  darkInk: string;
  darkBorder: string;
}

const PASTEL_TONES: Record<string, PastelPalette> = {
  lavender: {
    bg: '#F1EEFF',
    ink: '#48329B',
    border: 'rgba(72, 50, 155, 0.16)',
    darkBg: 'rgba(166, 148, 255, 0.16)',
    darkInk: '#D5C8FF',
    darkBorder: 'rgba(182, 166, 255, 0.28)',
  },
  sky: {
    bg: '#EAF3FE',
    ink: '#1C528A',
    border: 'rgba(28, 82, 138, 0.16)',
    darkBg: 'rgba(120, 184, 255, 0.16)',
    darkInk: '#C4E1FF',
    darkBorder: 'rgba(140, 196, 255, 0.28)',
  },
  mint: {
    bg: '#E8F7EF',
    ink: '#166141',
    border: 'rgba(22, 97, 65, 0.16)',
    darkBg: 'rgba(110, 224, 172, 0.15)',
    darkInk: '#B8F2D6',
    darkBorder: 'rgba(128, 230, 184, 0.28)',
  },
  rose: {
    bg: '#FFEDF2',
    ink: '#98264C',
    border: 'rgba(152, 38, 76, 0.16)',
    darkBg: 'rgba(255, 140, 178, 0.16)',
    darkInk: '#FFC7D9',
    darkBorder: 'rgba(255, 160, 192, 0.28)',
  },
  coral: {
    bg: '#FFEEEA',
    ink: '#9B3524',
    border: 'rgba(155, 53, 36, 0.16)',
    darkBg: 'rgba(255, 154, 132, 0.16)',
    darkInk: '#FFD0C4',
    darkBorder: 'rgba(255, 168, 148, 0.28)',
  },
  amber: {
    bg: '#FFF6E3',
    ink: '#85520A',
    border: 'rgba(133, 82, 10, 0.16)',
    darkBg: 'rgba(255, 200, 110, 0.16)',
    darkInk: '#FFE0AE',
    darkBorder: 'rgba(255, 208, 128, 0.28)',
  },
  teal: {
    bg: '#E6F6F6',
    ink: '#125B63',
    border: 'rgba(18, 91, 99, 0.16)',
    darkBg: 'rgba(110, 220, 226, 0.16)',
    darkInk: '#BCEFF2',
    darkBorder: 'rgba(132, 228, 234, 0.28)',
  },
  plum: {
    bg: '#F8ECFA',
    ink: '#742B82',
    border: 'rgba(116, 43, 130, 0.16)',
    darkBg: 'rgba(222, 148, 240, 0.16)',
    darkInk: '#F0C9FA',
    darkBorder: 'rgba(232, 166, 246, 0.28)',
  },
  cobalt: {
    bg: '#ECF0FF',
    ink: '#28459B',
    border: 'rgba(40, 69, 155, 0.16)',
    darkBg: 'rgba(136, 164, 255, 0.16)',
    darkInk: '#C9D7FF',
    darkBorder: 'rgba(154, 178, 255, 0.28)',
  },
  sage: {
    bg: '#EBF5EC',
    ink: '#225932',
    border: 'rgba(34, 89, 50, 0.16)',
    darkBg: 'rgba(132, 214, 154, 0.16)',
    darkInk: '#C2F0CE',
    darkBorder: 'rgba(148, 222, 168, 0.28)',
  },
  peach: {
    bg: '#FFF1E5',
    ink: '#914612',
    border: 'rgba(145, 70, 18, 0.16)',
    darkBg: 'rgba(255, 176, 118, 0.16)',
    darkInk: '#FFD8BA',
    darkBorder: 'rgba(255, 188, 136, 0.28)',
  },
  aqua: {
    bg: '#E8F7FD',
    ink: '#125A7A',
    border: 'rgba(18, 90, 122, 0.16)',
    darkBg: 'rgba(110, 210, 245, 0.16)',
    darkInk: '#BCEBFF',
    darkBorder: 'rgba(134, 220, 250, 0.28)',
  },
  berry: {
    bg: '#FCEBF5',
    ink: '#8C2561',
    border: 'rgba(140, 37, 97, 0.16)',
    darkBg: 'rgba(245, 140, 198, 0.16)',
    darkInk: '#FFCAE6',
    darkBorder: 'rgba(250, 162, 210, 0.28)',
  },
  slate: {
    bg: '#EDF1F6',
    ink: '#294059',
    border: 'rgba(41, 64, 89, 0.16)',
    darkBg: 'rgba(164, 192, 220, 0.16)',
    darkInk: '#CFE0F2',
    darkBorder: 'rgba(178, 204, 230, 0.28)',
  },
  indigo: {
    bg: '#EEF0FF',
    ink: '#363B99',
    border: 'rgba(54, 59, 153, 0.16)',
    darkBg: 'rgba(148, 154, 255, 0.16)',
    darkInk: '#CFD3FF',
    darkBorder: 'rgba(166, 172, 255, 0.28)',
  },
  emerald: {
    bg: '#E6F6EE',
    ink: '#105A3D',
    border: 'rgba(16, 90, 61, 0.16)',
    darkBg: 'rgba(110, 220, 174, 0.16)',
    darkInk: '#B8F2DA',
    darkBorder: 'rgba(130, 228, 188, 0.28)',
  },
  ochre: {
    bg: '#FBF3E0',
    ink: '#78500B',
    border: 'rgba(120, 80, 11, 0.16)',
    darkBg: 'rgba(244, 196, 110, 0.16)',
    darkInk: '#FCE0AA',
    darkBorder: 'rgba(250, 208, 130, 0.28)',
  },
};

type IconComponent = React.FC<{ className?: string; strokeWidth?: number }>;

const TOOL_ICON_MAP: Record<string, { tone: PastelPalette; Icon: IconComponent }> = {
  'word-counter': { tone: PASTEL_TONES.indigo, Icon: FileText },
  'case-converter': { tone: PASTEL_TONES.sky, Icon: CaseSensitive },
  'text-cleaner': { tone: PASTEL_TONES.mint, Icon: Eraser },
  'text-diff-checker': { tone: PASTEL_TONES.plum, Icon: GitCompareArrows },
  'image-compressor': { tone: PASTEL_TONES.emerald, Icon: SlidersHorizontal },
  'image-resizer': { tone: PASTEL_TONES.aqua, Icon: Scaling },
  'image-format-converter': { tone: PASTEL_TONES.teal, Icon: ImageIcon },
  'batch-image-processor': { tone: PASTEL_TONES.emerald, Icon: Images },
  'image-cropper': { tone: PASTEL_TONES.emerald, Icon: Scissors },
  'image-metadata-remover': { tone: PASTEL_TONES.teal, Icon: ShieldCheck },
  'image-blur-tool': { tone: PASTEL_TONES.aqua, Icon: ImageIcon },
  'watermark-adder': { tone: PASTEL_TONES.plum, Icon: Type },
  'pdf-merger': { tone: PASTEL_TONES.rose, Icon: Combine },
  'pdf-splitter': { tone: PASTEL_TONES.coral, Icon: Scissors },
  'pdf-to-image': { tone: PASTEL_TONES.amber, Icon: FileImage },
  'image-to-pdf': { tone: PASTEL_TONES.berry, Icon: FilePlus2 },
  'pdf-size-target': { tone: PASTEL_TONES.peach, Icon: FileDown },
  'json-formatter': { tone: PASTEL_TONES.cobalt, Icon: Braces },
  'base64-encoder': { tone: PASTEL_TONES.slate, Icon: Binary },
  'uuid-generator': { tone: PASTEL_TONES.lavender, Icon: Fingerprint },
  calculator: { tone: PASTEL_TONES.sage, Icon: Calculator },
  'date-calculator': { tone: PASTEL_TONES.ochre, Icon: CalendarDays },
  'unit-converter': { tone: PASTEL_TONES.teal, Icon: ArrowRightLeft },
};

const UNIT_SHORT_CODES: Record<string, string> = {
  // Length
  millimeter: 'mm',
  millimetre: 'mm',
  centimeter: 'cm',
  centimetre: 'cm',
  meter: 'm',
  metre: 'm',
  kilometer: 'km',
  kilometre: 'km',
  inch: 'in',
  foot: 'ft',
  yard: 'yd',
  mile: 'mi',
  'nautical-mile': 'nmi',
  micrometer: 'μm',
  micrometre: 'μm',
  nanometer: 'nm',
  nanometre: 'nm',
  'light-year': 'ly',
  // Volume
  milliliter: 'mL',
  liter: 'L',
  'cubic-centimeter': 'cm³',
  'cubic-meter': 'm³',
  'cubic-inch': 'in³',
  'cubic-foot': 'ft³',
  'us-gallon': 'USg',
  'uk-gallon': 'UKg',
  'us-fluid-ounce': 'floz',
  cup: 'cup',
  pint: 'pt',
  quart: 'qt',
  tablespoon: 'tbsp',
  teaspoon: 'tsp',
  // Data transfer
  'bit-per-second': 'b/s',
  'kbit-per-second': 'Kb/s',
  'mbit-per-second': 'Mb/s',
  'gbit-per-second': 'Gb/s',
  'tbit-per-second': 'Tb/s',
  'pbit-per-second': 'Pb/s',
  'byte-per-second': 'B/s',
  'kb-per-second': 'KB/s',
  'mb-per-second': 'MB/s',
  'gb-per-second': 'GB/s',
  'tb-per-second': 'TB/s',
  'pb-per-second': 'PB/s',
  'kibibit-per-second': 'Kib',
  'mebibit-per-second': 'Mib',
  // Colour
  hex: 'HEX',
  rgb: 'RGB',
  rgba: 'RGBA',
  hsl: 'HSL',
  hsv: 'HSV',
  hsb: 'HSB',
  cmyk: 'CMYK',
  xyz: 'XYZ',
  yuv: 'YUV',
  lab: 'LAB',
  lch: 'LCH',
  ncs: 'NCS',
  pantone: 'PMS',
  ral: 'RAL',
  // Angle
  radian: 'rad',
  degree: 'deg',
  gradian: 'grad',
  turn: 'turn',
  revolution: 'rev',
  cycle: 'cyc',
  milliradian: 'mrd',
  microradian: 'μrd',
  arcminute: 'arc′',
  arcsecond: 'arc″',
  quadrant: 'quad',
  sextant: 'sext',
  octant: 'oct',
  sign: 'sign',
  mil: 'mil',
  // Time
  nanosecond: 'ns',
  microsecond: 'μs',
  millisecond: 'ms',
  second: 's',
  minute: 'min',
  hour: 'hr',
  day: 'd',
  week: 'wk',
  month: 'mo',
  year: 'yr',
  decade: 'dec',
  century: 'cen',
  // Pressure
  pascal: 'Pa',
  kilopascal: 'kPa',
  megapascal: 'MPa',
  bar: 'bar',
  millibar: 'mbar',
  hpa: 'hPa',
  atmosphere: 'atm',
  psi: 'psi',
  torr: 'Torr',
  mmhg: 'mmHg',
  inhg: 'inHg',
  'kg-per-sq-cm': 'kgf',
  // Mass & Weight
  'atomic-mass-unit': 'u',
  carat: 'ct',
  gram: 'g',
  kilogram: 'kg',
  milligram: 'mg',
  ounce: 'oz',
  pound: 'lb',
  stone: 'st',
  tonne: 't',
  'troy-ounce': 'ozt',
  'uk-ton': 'UKt',
  'us-ton': 'USt',
  // Energy
  btu: 'BTU',
  calorie: 'cal',
  electronvolt: 'eV',
  erg: 'erg',
  'foot-pound': 'ftlb',
  joule: 'J',
  kilocalorie: 'kcal',
  kilojoule: 'kJ',
  'kilowatt-hour': 'kWh',
  therm: 'thm',
  'ton-tnt': 'TNT',
  'watt-hour': 'Wh',
  // Data Storage
  bit: 'b',
  byte: 'B',
  exabyte: 'EB',
  gibibyte: 'GiB',
  gigabyte: 'GB',
  kibibyte: 'KiB',
  kilobyte: 'KB',
  mebibyte: 'MiB',
  megabyte: 'MB',
  petabyte: 'PB',
  tebibyte: 'TiB',
  terabyte: 'TB',
  // Speed & Pace
  'meters-per-second': 'm/s',
  'kilometers-per-hour': 'km/h',
  'miles-per-hour': 'mph',
  'feet-per-second': 'ft/s',
  knots: 'kt',
  mach: 'Mach',
  'speed-of-light': 'c',
  'minutes-per-kilometer': '/km',
  'minutes-per-mile': '/mi',
  'centimeters-per-second': 'cm/s',
  // Power
  watt: 'W',
  kilowatt: 'kW',
  megawatt: 'MW',
  horsepower: 'hp',
  'metric-horsepower': 'PS',
  'btu-per-hour': 'BTU/h',
  'calorie-per-second': 'cal/s',
  'erg-per-second': 'erg/s',
  'foot-pound-per-second': 'ftlb/s',
  'ton-of-refrigeration': 'TR',
  // Area
  'square-meter': 'm²',
  'square-kilometer': 'km²',
  'square-centimeter': 'cm²',
  'square-millimeter': 'mm²',
  'square-mile': 'mi²',
  'square-yard': 'yd²',
  'square-foot': 'ft²',
  'square-inch': 'in²',
  acre: 'ac',
  hectare: 'ha',
  // Torque
  'newton-meter': 'N·m',
  'kilonewton-meter': 'kN·m',
  'millinewton-meter': 'mN·m',
  'dyne-centimeter': 'dyn·cm',
  'kilogram-meter': 'kgf·m',
  'gram-centimeter': 'g·cm',
  'kilogram-centimeter': 'kg·cm',
  'pound-foot': 'lbf·ft',
  'inch-pound': 'in·lbf',
  'pound-inch': 'lbf·in',
  'ounce-inch': 'oz·in',
  'kilogram-force-meter': 'kgf·m',
  // Luminance
  'candela-per-sq-m': 'cd/m²',
  nit: 'nt',
  'candela-per-sq-cm': 'cd/cm²',
  'candela-per-sq-ft': 'cd/ft²',
  stilb: 'sb',
  lambert: 'L',
  'foot-lambert': 'fL',
  apostilb: 'asb',
  millilambert: 'mL',
  microlambert: 'µL',
  // Time Zone Cities
  'new-york': 'NYC',
  london: 'LON',
  dubai: 'DXB',
  karachi: 'KHI',
  paris: 'PAR',
  berlin: 'BER',
  lahore: 'LHE',
  mumbai: 'BOM',
  delhi: 'DEL',
  dhaka: 'DAC',
  tokyo: 'TYO',
  sydney: 'SYD',
  singapore: 'SIN',
  toronto: 'YYZ',
  'los-angeles': 'LAX',
  chicago: 'CHI',
  moscow: 'MOW',
  istanbul: 'IST',
  cairo: 'CAI',
  jakarta: 'JKT',
  // Currencies
  usd: 'USD',
  pkr: 'PKR',
  eur: 'EUR',
  gbp: 'GBP',
  inr: 'INR',
  aed: 'AED',
  aud: 'AUD',
  bdt: 'BDT',
  brl: 'BRL',
  cad: 'CAD',
  chf: 'CHF',
  cny: 'CNY',
  idr: 'IDR',
  jpy: 'JPY',
  krw: 'KRW',
  mxn: 'MXN',
  rub: 'RUB',
  sar: 'SAR',
  try: 'TRY',
  zar: 'ZAR',
  // Paper Sizes
  'a0-paper-size': 'A0',
  'a1-paper-size': 'A1',
  'a2-paper-size': 'A2',
  'a3-paper-size': 'A3',
  'a4-paper-size': 'A4',
  'a5-paper-size': 'A5',
  'letter-paper-size': 'LTR',
  'legal-paper-size': 'LGL',
  'tabloid-paper-size': 'TBL',
  // Electric Current
  ampere: 'A',
  milliampere: 'mA',
  microampere: 'µA',
  nanoampere: 'nA',
  kiloampere: 'kA',
  abampere: 'abA',
  biot: 'Bi',
  statampere: 'stA',
  'franklin-per-second': 'Fr/s',
  gilbert: 'Gi',
  // Data Formats
  json: 'JSON',
  csv: 'CSV',
  tsv: 'TSV',
  xml: 'XML',
  yaml: 'YAML',
  toml: 'TOML',
  sql: 'SQL',
  html: 'HTML',
  md: 'MD',
  txt: 'TXT',
  // Frequency
  hertz: 'Hz',
  kilohertz: 'kHz',
  megahertz: 'MHz',
  gigahertz: 'GHz',
  terahertz: 'THz',
  rpm: 'RPM',
  'radians-per-second': 'rad/s',
  'degrees-per-second': '°/s',
  // Temperature
  celsius: '°C',
  fahrenheit: '°F',
  kelvin: 'K',
  rankine: '°R',
  reaumur: '°Ré',
  delisle: '°De',
  newton: '°N',
  romer: '°Rø',
  // Force
  kilonewton: 'kN',
  dyne: 'dyn',
  'pound-force': 'lbf',
  'ounce-force': 'ozf',
  poundal: 'pdl',
  'kilogram-force': 'kgf',
  'ton-force': 'tf',
  // Density
  'kg-per-cubic-meter': 'kg/m³',
  'g-per-cubic-centimeter': 'g/cm³',
  'g-per-liter': 'g/L',
  'kg-per-liter': 'kg/L',
  'lb-per-cubic-foot': 'lb/ft³',
  'lb-per-gallon': 'lb/gal',
  'oz-per-cubic-inch': 'oz/in³',
  'slug-per-cubic-foot': 'slug/ft³',
  // Screen Size
  'inches-screen-size': 'in',
  'centimeters-screen-size': 'cm',
  'pixels-screen-size': 'px',
  'points-screen-size': 'pt',
  'picas-screen-size': 'pc',
  'em-screen-size': 'em',
  'rem-screen-size': 'rem',
  // Acceleration
  'meters-per-second-squared': 'm/s²',
  'feet-per-second-squared': 'ft/s²',
  'g-force': 'g',
  gal: 'Gal',
  'kilometers-per-hour-per-second': 'km/h/s',
  'miles-per-hour-per-second': 'mph/s',
  // Capacitance
  farad: 'F',
  millifarad: 'mF',
  microfarad: 'µF',
  nanofarad: 'nF',
  picofarad: 'pF',
  abfarad: 'abF',
  // Dynamic Viscosity
  'pascal-second': 'Pa·s',
  'millipascal-second': 'mPa·s',
  centipoise: 'cP',
  poise: 'P',
  'pound-per-foot-second': 'lb/ft·s',
  'poundal-second-per-sq-ft': 'pdl·s/ft²',
  // Electric Charge
  coulomb: 'C',
  millicoulomb: 'mC',
  microcoulomb: 'µC',
  'ampere-hour': 'Ah',
  'milliampere-hour': 'mAh',
  franklin: 'Fr',
  // Magnetic Flux
  weber: 'Wb',
  milliweber: 'mWb',
  maxwell: 'Mx',
  'volt-second': 'V·s',
  'tesla-sq-meter': 'T·m²',
  'gauss-sq-cm': 'G·cm²',
  // Mass Flow Rate
  'kg-per-second': 'kg/s',
  'g-per-second': 'g/s',
  'lb-per-second': 'lb/s',
  'tonnes-per-hour': 't/h',
  'kg-per-hour': 'kg/h',
  'lb-per-hour': 'lb/h',
  // Electric Voltage
  volt: 'V',
  millivolt: 'mV',
  microvolt: 'µV',
  kilovolt: 'kV',
  megavolt: 'MV',
  abvolt: 'abV',
  // Molar Amount
  mole: 'mol',
  millimole: 'mmol',
  micromole: 'µmol',
  kilomole: 'kmol',
  'pound-mole': 'lb-mol',
  'gram-mole': 'g-mol',
  // Radiation Dose
  gray: 'Gy',
  milligray: 'mGy',
  sievert: 'Sv',
  millisievert: 'mSv',
  rad: 'rad',
  rem: 'rem',
  // Typography
  point: 'pt',
  pixel: 'px',
  pica: 'pc',
  em: 'em',
  percent: '%',
  // Fuel Economy
  'miles-per-gallon-us': 'mpg US',
  'miles-per-gallon-uk': 'mpg UK',
  'kilometers-per-liter': 'km/L',
  'liters-per-100-km': 'L/100km',
  'miles-per-liter': 'mi/L',
  'gallons-per-100-miles': 'gal/100mi',
  // Conductance
  siemens: 'S',
  millisiemens: 'mS',
  microsiemens: 'µS',
  mho: '℧',
  kilomho: 'k℧',
  // Electric Resistance
  ohm: 'Ω',
  kiloohm: 'kΩ',
  megaohm: 'MΩ',
  milliohm: 'mΩ',
  abohm: 'abΩ',
  // Inductance
  henry: 'H',
  millihenry: 'mH',
  microhenry: 'µH',
  nanohenry: 'nH',
  abhenry: 'abH',
  // Electric Field
  'volts-per-meter': 'V/m',
  'kilovolts-per-meter': 'kV/m',
  'millivolts-per-meter': 'mV/m',
  'newtons-per-coulomb': 'N/C',
  'statvolt-per-cm': 'statV/cm',  // Wave Number
  'per-meter': 'm⁻¹',
  'per-centimeter': 'cm⁻¹',
  'per-millimeter': 'mm⁻¹',
  'per-inch': 'in⁻¹',
  'kayser': 'K',  // Thermal Conductivity
  'watts-per-meter-kelvin': 'W/(m·K)',
  'btu-per-hour-foot-fahrenheit': 'BTU/(h·ft·°F)',
  'cal-per-second-cm-celsius': 'cal/(s·cm·°C)',
  'kcal-per-hour-meter-celsius': 'kcal/(h·m·°C)',  // Surface Tension
  'newtons-per-meter': 'N/m',
  'dynes-per-centimeter': 'dyn/cm',
  'pound-per-foot': 'lbf/ft',
  'erg-per-sq-cm': 'erg/cm²',
  // Specific Volume
  'cubic-meters-per-kg': 'm³/kg',
  'cubic-feet-per-lb': 'ft³/lb',
  'liters-per-kg': 'L/kg',
  'gallons-per-lb': 'gal/lb',
  // Moment of Inertia
  'kg-sq-meter': 'kg·m²',
  'g-sq-centimeter': 'g·cm²',
  'lb-sq-foot': 'lb·ft²',
  'slug-sq-foot': 'slug·ft²',
  // Specific Heat
  'joules-per-kg-kelvin': 'J/(kg·K)',
  'btu-per-lb-fahrenheit': 'BTU/(lb·°F)',
  'cal-per-g-celsius': 'cal/(g·°C)',
  'kj-per-kg-kelvin': 'kJ/(kg·K)',
  // Heat Transfer Coefficient
  'watts-per-sq-meter-kelvin': 'W/(m²·K)',
  'btu-per-hour-sq-foot-fahrenheit': 'BTU/(h·ft²·°F)',
  'cal-per-second-sq-cm-celsius': 'cal/(s·cm²·°C)',
  // Molar Volume
  'cubic-meters-per-mole': 'm³/mol',
  'liters-per-mole': 'L/mol',
  'cubic-feet-per-mole': 'ft³/mol',
  // Angular Momentum
  'kg-sq-meter-per-second': 'kg·m²/s',
  'joule-second': 'J·s',
  'erg-second': 'erg·s',
  // Impulse
  'newton-second': 'N·s',
  'pound-second': 'lbf·s',
  'dyne-second': 'dyn·s',
  // Magnetic Field Strength
  'ampere-per-meter': 'A/m',
  'oersted': 'Oe',
  'gilbert-per-cm': 'Gi/cm',
  // Energy Density
  'joules-per-liter': 'J/L',
  'btu-per-gallon': 'BTU/gal',
  'kwh-per-liter': 'kWh/L',
  // Engine Displacement
  'cubic-centimeters-displacement': 'cc',
  'cubic-inches-displacement': 'in³',
  'liters-displacement': 'L',
  // Blood Glucose
  'mg-per-dl-glucose': 'mg/dL',
  'mmol-per-l-glucose': 'mmol/L',
  'g-per-l-glucose': 'g/L',
  'mg-percent-glucose': 'mg%',
  // Cholesterol
  'mg-per-dl-cholesterol': 'mg/dL',
  'mmol-per-l-cholesterol': 'mmol/L',
  // Power Density
  'watts-per-sq-meter': 'W/m²',
  'btu-per-hour-sq-foot': 'BTU/(h·ft²)',
  // Cooking Volume units reuse existing Volume badge codes
};

const FORCE_BADGE_UNITS = new Set([
  'newton',
  'kilonewton',
  'dyne',
  'pound-force',
  'ounce-force',
  'poundal',
  'kilogram-force',
  'ton-force',
]);

const TEMPERATURE_BADGE_UNITS = new Set([
  'celsius',
  'fahrenheit',
  'kelvin',
  'rankine',
  'reaumur',
  'delisle',
  'newton',
  'romer',
]);

const UNIT_FAMILY_META: Record<
  'length' | 'volume' | 'data-transfer' | 'colour' | 'angle' | 'time' | 'time-zone' | 'currency' | 'unit-conversion-paper-size' | 'electric-current' | 'data-format' | 'unit-conversion-frequency' | 'unit-conversion-temperature' | 'unit-conversion-force' | 'unit-conversion-density' | 'unit-conversion-flow-rate' | 'unit-conversion-screen-size' | 'unit-conversion-acceleration' | 'unit-conversion-capacitance' | 'unit-conversion-dynamic-viscosity' | 'unit-conversion-electric-charge' | 'unit-conversion-magnetic-flux' | 'unit-conversion-mass-flow-rate' | 'unit-conversion-electric-voltage' | 'unit-conversion-molar-amount' | 'unit-conversion-radiation-dose' | 'unit-conversion-typography' | 'unit-conversion-fuel-economy' | 'unit-conversion-conductance' | 'unit-conversion-electric-resistance' | 'unit-conversion-inductance' | 'unit-conversion-electric-field' | 'unit-conversion-wave-number' | 'unit-conversion-thermal-conductivity' | 'unit-conversion-surface-tension' | 'unit-conversion-specific-volume' | 'unit-conversion-moment-of-inertia' | 'unit-conversion-specific-heat' | 'unit-conversion-heat-transfer-coefficient' | 'unit-conversion-molar-volume' | 'unit-conversion-angular-momentum' | 'unit-conversion-impulse' | 'unit-conversion-magnetic-field-strength' | 'unit-conversion-energy-density' | 'unit-conversion-engine-displacement' | 'unit-conversion-blood-glucose' | 'unit-conversion-cholesterol' | 'unit-conversion-power-density' | 'unit-conversion-cooking-volume' | 'pressure' | 'mass-weight' | 'energy' | 'data-storage' | 'speed' | 'power' | 'area' | 'torque' | 'unit-conversion-torque' | 'luminance',
  { Icon: IconComponent; palettes: PastelPalette[] }
> = {
  length: {
    Icon: Ruler,
    palettes: [PASTEL_TONES.sky, PASTEL_TONES.cobalt, PASTEL_TONES.aqua],
  },
  volume: {
    Icon: Droplets,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.aqua, PASTEL_TONES.mint],
  },
  'data-transfer': {
    Icon: Gauge,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.sky, PASTEL_TONES.slate],
  },
  colour: {
    Icon: Palette,
    palettes: [PASTEL_TONES.rose, PASTEL_TONES.plum, PASTEL_TONES.berry, PASTEL_TONES.lavender],
  },
  angle: {
    Icon: Compass,
    palettes: [PASTEL_TONES.peach, PASTEL_TONES.amber, PASTEL_TONES.coral],
  },
  time: {
    Icon: Clock,
    palettes: [PASTEL_TONES.lavender, PASTEL_TONES.indigo, PASTEL_TONES.plum],
  },
  pressure: {
    Icon: Activity,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.peach, PASTEL_TONES.rose],
  },
  'mass-weight': {
    Icon: Scale,
    palettes: [PASTEL_TONES.sage, PASTEL_TONES.emerald, PASTEL_TONES.mint],
  },
  energy: {
    Icon: Zap,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.peach],
  },
  'data-storage': {
    Icon: HardDrive,
    palettes: [PASTEL_TONES.slate, PASTEL_TONES.cobalt, PASTEL_TONES.teal],
  },
  speed: {
    Icon: Wind,
    palettes: [PASTEL_TONES.aqua, PASTEL_TONES.teal, PASTEL_TONES.cobalt],
  },
  power: {
    Icon: Zap,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.amber, PASTEL_TONES.ochre],
  },
  area: {
    Icon: Maximize2,
    palettes: [PASTEL_TONES.mint, PASTEL_TONES.sage, PASTEL_TONES.emerald],
  },
  torque: {
    Icon: Gauge,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.peach],
  },
  'unit-conversion-torque': {
    Icon: Gauge,
    palettes: [PASTEL_TONES.ochre, PASTEL_TONES.amber, PASTEL_TONES.coral],
  },
  luminance: {
    Icon: Sun,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.peach, PASTEL_TONES.ochre],
  },
  'time-zone': {
    Icon: Clock,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.cobalt, PASTEL_TONES.sky],
  },
  currency: {
    Icon: Coins,
    palettes: [PASTEL_TONES.emerald, PASTEL_TONES.mint, PASTEL_TONES.sage],
  },
  'unit-conversion-paper-size': {
    Icon: FileText,
    palettes: [PASTEL_TONES.slate, PASTEL_TONES.indigo, PASTEL_TONES.sky],
  },
  'electric-current': {
    Icon: Zap,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.coral],
  },
  'data-format': {
    Icon: FileCode2,
    palettes: [PASTEL_TONES.cobalt, PASTEL_TONES.indigo, PASTEL_TONES.teal],
  },
  'unit-conversion-frequency': {
    Icon: Activity,
    palettes: [PASTEL_TONES.aqua, PASTEL_TONES.sky, PASTEL_TONES.indigo],
  },
  'unit-conversion-temperature': {
    Icon: Thermometer,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.amber, PASTEL_TONES.rose],
  },
  'unit-conversion-force': {
    Icon: Gauge,
    palettes: [PASTEL_TONES.cobalt, PASTEL_TONES.coral, PASTEL_TONES.amber],
  },
  'unit-conversion-density': {
    Icon: Droplets,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.aqua, PASTEL_TONES.indigo],
  },
  'unit-conversion-flow-rate': {
    Icon: Waves,
    palettes: [PASTEL_TONES.sky, PASTEL_TONES.teal, PASTEL_TONES.cobalt],
  },
  'unit-conversion-screen-size': {
    Icon: Monitor,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.slate, PASTEL_TONES.sky],
  },
  'unit-conversion-acceleration': {
    Icon: Gauge,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.coral, PASTEL_TONES.ochre],
  },
  'unit-conversion-capacitance': {
    Icon: Zap,
    palettes: [PASTEL_TONES.cobalt, PASTEL_TONES.indigo, PASTEL_TONES.amber],
  },
  'unit-conversion-dynamic-viscosity': {
    Icon: Droplets,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.sky, PASTEL_TONES.sage],
  },
  'unit-conversion-electric-charge': {
    Icon: Zap,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.cobalt, PASTEL_TONES.ochre],
  },
  'unit-conversion-magnetic-flux': {
    Icon: Compass,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.cobalt, PASTEL_TONES.aqua],
  },
  'unit-conversion-mass-flow-rate': {
    Icon: Waves,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.emerald, PASTEL_TONES.sky],
  },
  'unit-conversion-electric-voltage': {
    Icon: Zap,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.cobalt],
  },
  'unit-conversion-molar-amount': {
    Icon: FlaskConical,
    palettes: [PASTEL_TONES.plum, PASTEL_TONES.lavender, PASTEL_TONES.berry],
  },
  'unit-conversion-radiation-dose': {
    Icon: Radiation,
    palettes: [PASTEL_TONES.ochre, PASTEL_TONES.amber, PASTEL_TONES.rose],
  },
  'unit-conversion-typography': {
    Icon: Type,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.lavender, PASTEL_TONES.cobalt],
  },
  'unit-conversion-fuel-economy': {
    Icon: Fuel,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.amber, PASTEL_TONES.ochre],
  },  'unit-conversion-conductance': {
    Icon: CircuitBoard,
    palettes: [PASTEL_TONES.cobalt, PASTEL_TONES.sky, PASTEL_TONES.aqua],
  },  'unit-conversion-electric-resistance': {
    Icon: Cable,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.amber, PASTEL_TONES.rose],
  },  'unit-conversion-inductance': {
    Icon: CircuitBoard,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.cobalt, PASTEL_TONES.sky],
  },  'unit-conversion-electric-field': {
    Icon: Zap,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.coral],
  },  'unit-conversion-wave-number': {
    Icon: Waves,
    palettes: [PASTEL_TONES.sky, PASTEL_TONES.aqua, PASTEL_TONES.cobalt],
  },  'unit-conversion-thermal-conductivity': {
    Icon: Thermometer,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.amber, PASTEL_TONES.rose],
  },  'unit-conversion-surface-tension': {
    Icon: Droplets,
    palettes: [PASTEL_TONES.aqua, PASTEL_TONES.sky, PASTEL_TONES.teal],
  },  'unit-conversion-specific-volume': {
    Icon: Droplets,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.aqua, PASTEL_TONES.mint],
  },  'unit-conversion-moment-of-inertia': {
    Icon: Scaling,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.cobalt, PASTEL_TONES.sky],
  },  'unit-conversion-specific-heat': {
    Icon: Thermometer,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.amber, PASTEL_TONES.rose],
  },  'unit-conversion-heat-transfer-coefficient': {
    Icon: Thermometer,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.amber, PASTEL_TONES.rose],
  },  'unit-conversion-molar-volume': {
    Icon: FlaskConical,
    palettes: [PASTEL_TONES.plum, PASTEL_TONES.lavender, PASTEL_TONES.berry],
  },  'unit-conversion-angular-momentum': {
    Icon: Scaling,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.cobalt, PASTEL_TONES.sky],
  },  'unit-conversion-impulse': {
    Icon: Gauge,
    palettes: [PASTEL_TONES.cobalt, PASTEL_TONES.sky, PASTEL_TONES.aqua],
  },  'unit-conversion-magnetic-field-strength': {
    Icon: Compass,
    palettes: [PASTEL_TONES.indigo, PASTEL_TONES.cobalt, PASTEL_TONES.sky],
  },  'unit-conversion-energy-density': {
    Icon: Zap,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.peach],
  },  'unit-conversion-engine-displacement': {
    Icon: Fuel,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.amber, PASTEL_TONES.ochre],
  },  'unit-conversion-blood-glucose': {
    Icon: Activity,
    palettes: [PASTEL_TONES.coral, PASTEL_TONES.peach, PASTEL_TONES.amber],
  },  'unit-conversion-cholesterol': {
    Icon: FlaskConical,
    palettes: [PASTEL_TONES.amber, PASTEL_TONES.ochre, PASTEL_TONES.peach],
  },
  'unit-conversion-power-density': {
    Icon: Zap,
    palettes: [PASTEL_TONES.ochre, PASTEL_TONES.amber, PASTEL_TONES.peach],
  },
  'unit-conversion-cooking-volume': {
    Icon: Scale,
    palettes: [PASTEL_TONES.teal, PASTEL_TONES.aqua, PASTEL_TONES.sky],
  },
};

const SLUG_TO_FAMILY: Record<string, keyof typeof UNIT_FAMILY_META> = {};
const FAMILY_GROUPS: Array<[keyof typeof UNIT_FAMILY_META, string[]]> = [
  ['speed', ['meters-per-second', 'kilometers-per-hour', 'miles-per-hour', 'feet-per-second', 'knots', 'mach', 'speed-of-light', 'minutes-per-kilometer', 'minutes-per-mile', 'centimeters-per-second']],
  ['power', ['watt', 'kilowatt', 'megawatt', 'horsepower', 'metric-horsepower', 'btu-per-hour', 'calorie-per-second', 'erg-per-second', 'foot-pound-per-second', 'ton-of-refrigeration']],
  ['area', ['square-meter', 'square-kilometer', 'square-centimeter', 'square-millimeter', 'square-mile', 'square-yard', 'square-foot', 'square-inch', 'acre', 'hectare']],
  ['torque', ['newton-meter', 'kilonewton-meter', 'millinewton-meter', 'dyne-centimeter', 'kilogram-meter', 'gram-centimeter', 'kilogram-centimeter', 'foot-pound', 'pound-foot', 'inch-pound', 'pound-inch', 'ounce-inch']],
  ['unit-conversion-torque', ['kilogram-force-meter']],
  ['luminance', ['candela-per-sq-m', 'nit', 'candela-per-sq-cm', 'candela-per-sq-ft', 'stilb', 'lambert', 'foot-lambert', 'apostilb', 'millilambert', 'microlambert']],
  ['time-zone', ['new-york', 'london', 'dubai', 'karachi', 'paris', 'berlin', 'lahore', 'mumbai', 'delhi', 'dhaka', 'tokyo', 'sydney', 'singapore', 'toronto', 'los-angeles', 'chicago', 'moscow', 'istanbul', 'cairo', 'jakarta']],
  ['currency', ['usd', 'pkr', 'eur', 'gbp', 'inr', 'aed', 'aud', 'bdt', 'brl', 'cad', 'chf', 'cny', 'idr', 'jpy', 'krw', 'mxn', 'rub', 'sar', 'try', 'zar']],
  ['unit-conversion-paper-size', ['a0-paper-size', 'a1-paper-size', 'a2-paper-size', 'a3-paper-size', 'a4-paper-size', 'a5-paper-size', 'letter-paper-size', 'legal-paper-size', 'tabloid-paper-size']],
  ['electric-current', ['ampere', 'milliampere', 'microampere', 'nanoampere', 'kiloampere', 'abampere', 'biot', 'statampere', 'franklin-per-second', 'gilbert']],
  ['data-format', ['json', 'csv', 'tsv', 'xml', 'yaml', 'toml', 'sql', 'html', 'md', 'txt']],
  ['unit-conversion-frequency', ['hertz', 'kilohertz', 'megahertz', 'gigahertz', 'terahertz', 'rpm', 'radians-per-second', 'degrees-per-second']],
  ['unit-conversion-temperature', ['celsius', 'fahrenheit', 'kelvin', 'rankine', 'reaumur', 'delisle', 'newton', 'romer']],
  ['unit-conversion-force', ['kilonewton', 'dyne', 'pound-force', 'ounce-force', 'poundal', 'kilogram-force', 'ton-force']],
  ['unit-conversion-density', ['kg-per-cubic-meter', 'g-per-cubic-centimeter', 'g-per-liter', 'kg-per-liter', 'lb-per-cubic-foot', 'lb-per-gallon', 'oz-per-cubic-inch', 'slug-per-cubic-foot']],
  ['unit-conversion-flow-rate', ['cubic-meters-per-second', 'liters-per-second', 'liters-per-minute', 'milliliters-per-second', 'cubic-feet-per-second', 'cubic-feet-per-minute', 'gallons-per-minute', 'barrels-per-day']],
  ['unit-conversion-screen-size', ['inches-screen-size', 'centimeters-screen-size', 'pixels-screen-size', 'points-screen-size', 'picas-screen-size', 'em-screen-size', 'rem-screen-size']],
  ['unit-conversion-acceleration', ['meters-per-second-squared', 'feet-per-second-squared', 'g-force', 'gal', 'kilometers-per-hour-per-second', 'miles-per-hour-per-second']],
  ['unit-conversion-capacitance', ['farad', 'millifarad', 'microfarad', 'nanofarad', 'picofarad', 'abfarad']],
  ['unit-conversion-dynamic-viscosity', ['pascal-second', 'millipascal-second', 'centipoise', 'poise', 'pound-per-foot-second', 'poundal-second-per-sq-ft']],
  ['unit-conversion-electric-charge', ['coulomb', 'millicoulomb', 'microcoulomb', 'ampere-hour', 'milliampere-hour', 'franklin']],
  ['unit-conversion-magnetic-flux', ['weber', 'milliweber', 'maxwell', 'volt-second', 'tesla-sq-meter', 'gauss-sq-cm']],
  ['unit-conversion-mass-flow-rate', ['kg-per-second', 'g-per-second', 'lb-per-second', 'tonnes-per-hour', 'kg-per-hour', 'lb-per-hour']],
  ['unit-conversion-electric-voltage', ['volt', 'millivolt', 'microvolt', 'kilovolt', 'megavolt', 'abvolt']],
  ['unit-conversion-molar-amount', ['mole', 'millimole', 'micromole', 'kilomole', 'pound-mole', 'gram-mole']],
  ['unit-conversion-radiation-dose', ['gray', 'milligray', 'sievert', 'millisievert', 'rad', 'rem']],
  ['unit-conversion-typography', ['point', 'pixel', 'pica', 'em', 'percent']],
  ['unit-conversion-fuel-economy', ['miles-per-gallon-us', 'miles-per-gallon-uk', 'kilometers-per-liter', 'liters-per-100-km', 'miles-per-liter', 'gallons-per-100-miles']],
  ['unit-conversion-conductance', ['siemens', 'millisiemens', 'microsiemens', 'mho', 'kilomho']],
  ['unit-conversion-electric-resistance', ['ohm', 'kiloohm', 'megaohm', 'milliohm', 'abohm']],
  ['unit-conversion-inductance', ['henry', 'millihenry', 'microhenry', 'nanohenry', 'abhenry']],
  ['unit-conversion-electric-field', ['volts-per-meter', 'kilovolts-per-meter', 'millivolts-per-meter', 'newtons-per-coulomb', 'statvolt-per-cm']],
  ['unit-conversion-wave-number', ['per-meter', 'per-centimeter', 'per-millimeter', 'per-inch', 'kayser']],
  ['unit-conversion-thermal-conductivity', ['watts-per-meter-kelvin', 'btu-per-hour-foot-fahrenheit', 'cal-per-second-cm-celsius', 'kcal-per-hour-meter-celsius']],
  ['unit-conversion-specific-heat', ['joules-per-kg-kelvin', 'btu-per-lb-fahrenheit', 'cal-per-g-celsius', 'kj-per-kg-kelvin']],
  ['unit-conversion-moment-of-inertia', ['kg-sq-meter', 'g-sq-centimeter', 'lb-sq-foot', 'slug-sq-foot']],
  ['unit-conversion-specific-volume', ['cubic-meters-per-kg', 'cubic-feet-per-lb', 'liters-per-kg', 'gallons-per-lb']],
  ['unit-conversion-surface-tension', ['newtons-per-meter', 'dynes-per-centimeter', 'pound-per-foot', 'erg-per-sq-cm']],
  ['unit-conversion-heat-transfer-coefficient', ['watts-per-sq-meter-kelvin', 'btu-per-hour-sq-foot-fahrenheit', 'cal-per-second-sq-cm-celsius']],
  ['unit-conversion-molar-volume', ['cubic-meters-per-mole', 'liters-per-mole', 'cubic-feet-per-mole']],
  ['unit-conversion-angular-momentum', ['kg-sq-meter-per-second', 'joule-second', 'erg-second']],
  ['unit-conversion-impulse', ['newton-second', 'pound-second', 'dyne-second']],
  ['unit-conversion-magnetic-field-strength', ['ampere-per-meter', 'oersted', 'gilbert-per-cm']],
  ['unit-conversion-energy-density', ['joules-per-liter', 'btu-per-gallon', 'kwh-per-liter']],
  ['unit-conversion-engine-displacement', ['cubic-centimeters-displacement', 'cubic-inches-displacement', 'liters-displacement']],
  ['unit-conversion-cooking-volume', ['cup', 'tablespoon', 'teaspoon', 'milliliter', 'fluid-ounce', 'liter', 'pint', 'quart']],
  ['unit-conversion-power-density', ['watts-per-sq-meter', 'btu-per-hour-sq-foot']],
  ['unit-conversion-cholesterol', ['mg-per-dl-cholesterol', 'mmol-per-l-cholesterol']],
  ['unit-conversion-blood-glucose', ['mg-per-dl-glucose', 'mmol-per-l-glucose', 'g-per-l-glucose', 'mg-percent-glucose']],
  ['length', ['millimeter', 'millimetre', 'centimeter', 'centimetre', 'meter', 'metre', 'kilometer', 'kilometre', 'inch', 'foot', 'yard', 'mile', 'nautical-mile', 'micrometer', 'micrometre', 'nanometer', 'nanometre', 'light-year']],
  ['volume', ['milliliter', 'liter', 'cubic-centimeter', 'cubic-meter', 'cubic-inch', 'cubic-foot', 'us-gallon', 'uk-gallon', 'us-fluid-ounce', 'cup', 'pint', 'quart', 'tablespoon', 'teaspoon']],
  ['data-transfer', ['bit-per-second', 'kbit-per-second', 'mbit-per-second', 'gbit-per-second', 'tbit-per-second', 'pbit-per-second', 'byte-per-second', 'kb-per-second', 'mb-per-second', 'gb-per-second', 'tb-per-second', 'pb-per-second', 'kibibit-per-second', 'mebibit-per-second']],
  ['colour', ['hex', 'rgb', 'rgba', 'hsl', 'hsv', 'hsb', 'cmyk', 'xyz', 'yuv', 'lab', 'lch', 'ncs', 'pantone', 'ral']],
  ['angle', ['radian', 'degree', 'gradian', 'turn', 'revolution', 'cycle', 'milliradian', 'microradian', 'arcminute', 'arcsecond', 'quadrant', 'sextant', 'octant', 'sign', 'mil']],
  ['time', ['nanosecond', 'microsecond', 'millisecond', 'second', 'minute', 'hour', 'day', 'week', 'month', 'year', 'decade', 'century']],
  ['pressure', ['pascal', 'kilopascal', 'megapascal', 'bar', 'millibar', 'hpa', 'atmosphere', 'psi', 'torr', 'mmhg', 'inhg', 'kg-per-sq-cm']],
  ['mass-weight', ['atomic-mass-unit', 'carat', 'gram', 'kilogram', 'milligram', 'ounce', 'pound', 'stone', 'tonne', 'troy-ounce', 'uk-ton', 'us-ton']],
  ['energy', ['btu', 'calorie', 'electronvolt', 'erg', 'foot-pound', 'joule', 'kilocalorie', 'kilojoule', 'kilowatt-hour', 'therm', 'ton-tnt', 'watt-hour']],
  ['data-storage', ['bit', 'byte', 'exabyte', 'gibibyte', 'gigabyte', 'kibibyte', 'kilobyte', 'mebibyte', 'megabyte', 'petabyte', 'tebibyte', 'terabyte']],
];
for (const [fam, keys] of FAMILY_GROUPS) {
  for (const k of keys) SLUG_TO_FAMILY[k] = fam;
}

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function getShortUnitCode(slugPart: string): string {
  const known = UNIT_SHORT_CODES[slugPart];
  if (known) return known;
  return slugPart
    .split('-')
    .map((p) => p.slice(0, 2))
    .join('')
    .slice(0, 4)
    .toUpperCase();
}

// Pastel tile variables go through the CSSOM (CSP: no style attribute);
// .tv-pastel-tile in index.css reads these custom properties.
function tileStyleRef(tone: PastelPalette) {
  return cssomStyle({
    '--tv-tile-bg': tone.bg,
    '--tv-tile-ink': tone.ink,
    '--tv-tile-border': tone.border,
    '--tv-tile-dark-bg': tone.darkBg,
    '--tv-tile-dark-ink': tone.darkInk,
    '--tv-tile-dark-border': tone.darkBorder,
  });
}

export const ToolIconBadge: React.FC<ToolIconBadgeProps> = ({
  toolId,
  size = 'sm',
  className = '',
}) => {
  const coreEntry = TOOL_ICON_MAP[toolId];

  const boxClass =
    size === 'xs'
      ? 'w-7 h-7 rounded-lg'
      : size === 'md'
        ? 'w-11 h-11 rounded-xl'
        : 'w-9 h-9 rounded-lg';

  const iconClass = size === 'xs' ? 'w-3.5 h-3.5' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  if (coreEntry) {
    const { tone, Icon } = coreEntry;
    return (
      <span
        className={`tv-tool-logo tv-pastel-tile ${boxClass} inline-flex items-center justify-center shrink-0 border ${className}`}
        ref={tileStyleRef(tone)}
        aria-hidden="true"
      >
        <Icon className={iconClass} strokeWidth={2} />
      </span>
    );
  }

  if (/(?:-calculator|-checker|-solver)$/.test(toolId)) {
    return (
      <span
        className={`tv-tool-logo tv-pastel-tile ${boxClass} inline-flex items-center justify-center shrink-0 border ${className}`}
        ref={tileStyleRef(PASTEL_TONES.indigo)}
        aria-hidden="true"
      >
        <Calculator className={iconClass} strokeWidth={2} />
      </span>
    );
  }

  // Pair converters: category pastel tile + matching icon / unit pair
  const pairMatch = /^(.+)-to-(.+?)(?:-time)?-converter$/.exec(toolId);
  if (pairMatch) {
    const fromSlug = pairMatch[1];
    const toSlug = pairMatch[2];
    const isForcePair = FORCE_BADGE_UNITS.has(fromSlug) && FORCE_BADGE_UNITS.has(toSlug);
    const isTempPair = TEMPERATURE_BADGE_UNITS.has(fromSlug) && TEMPERATURE_BADGE_UNITS.has(toSlug);
    const fromCode = isForcePair && fromSlug === 'newton' ? 'N' : getShortUnitCode(fromSlug);
    const toCode = isForcePair && toSlug === 'newton' ? 'N' : getShortUnitCode(toSlug);
    const familyKey = isForcePair
      ? 'unit-conversion-force'
      : isTempPair
        ? 'unit-conversion-temperature'
        : SLUG_TO_FAMILY[fromSlug] ?? 'length';
    const familyMeta = UNIT_FAMILY_META[familyKey];
    const tone = familyMeta.palettes[hashString(toolId) % familyMeta.palettes.length];
    const FamilyIcon = familyMeta.Icon;

    if (size === 'xs') {
      return (
        <span
          className={`tv-tool-logo tv-pastel-tile ${boxClass} inline-flex items-center justify-center shrink-0 border ${className}`}
          ref={tileStyleRef(tone)}
          aria-hidden="true"
        >
          <FamilyIcon className={iconClass} strokeWidth={2} />
        </span>
      );
    }

    return (
      <span
        className={`tv-tool-logo tv-pastel-tile ${boxClass} inline-flex flex-col items-center justify-center shrink-0 border font-mono leading-none px-1 gap-0.5 ${className}`}
        ref={tileStyleRef(tone)}
        dir="ltr"
        aria-hidden="true"
      >
        <span className="inline-flex items-center gap-0.5">
          <FamilyIcon className="w-2.5 h-2.5 shrink-0 opacity-85" strokeWidth={2.2} />
          <span className="text-[8.5px] font-bold tracking-tight truncate max-w-[26px]">
            {fromCode}
          </span>
        </span>
        <span className="text-[8px] font-semibold opacity-80 tracking-tight truncate max-w-full">
          →{toCode}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`tv-tool-logo tv-pastel-tile ${boxClass} inline-flex items-center justify-center shrink-0 border ${className}`}
      ref={tileStyleRef(PASTEL_TONES.slate)}
      aria-hidden="true"
    >
      <Wrench className={iconClass} strokeWidth={2} />
    </span>
  );
};

const CATEGORY_VISUAL_MAP: Record<ToolFilterGroup, { tone: PastelPalette; Icon: IconComponent }> = {
  text: { tone: PASTEL_TONES.indigo, Icon: FileText },
  image: { tone: PASTEL_TONES.emerald, Icon: ImageIcon },
  pdf: { tone: PASTEL_TONES.rose, Icon: Combine },
  developer: { tone: PASTEL_TONES.cobalt, Icon: Braces },
  everyday: { tone: PASTEL_TONES.sage, Icon: Calculator },
  length: { tone: PASTEL_TONES.sky, Icon: Ruler },
  volume: { tone: PASTEL_TONES.teal, Icon: Droplets },
  'data-transfer': { tone: PASTEL_TONES.indigo, Icon: Gauge },
  colour: { tone: PASTEL_TONES.plum, Icon: Palette },
  angle: { tone: PASTEL_TONES.peach, Icon: Compass },
  time: { tone: PASTEL_TONES.lavender, Icon: Clock },
  pressure: { tone: PASTEL_TONES.coral, Icon: Activity },
  'mass-weight': { tone: PASTEL_TONES.mint, Icon: Scale },
  energy: { tone: PASTEL_TONES.amber, Icon: Zap },
  'data-storage': { tone: PASTEL_TONES.slate, Icon: HardDrive },
  speed: { tone: PASTEL_TONES.aqua, Icon: Wind },
  power: { tone: PASTEL_TONES.coral, Icon: Zap },
  area: { tone: PASTEL_TONES.mint, Icon: Maximize2 },
  torque: { tone: PASTEL_TONES.amber, Icon: Gauge },
  'unit-conversion-torque': { tone: PASTEL_TONES.ochre, Icon: Gauge },
  luminance: { tone: PASTEL_TONES.amber, Icon: Sun },
  'time-zone': { tone: PASTEL_TONES.indigo, Icon: Clock },
  currency: { tone: PASTEL_TONES.emerald, Icon: Coins },
  'unit-conversion-paper-size': { tone: PASTEL_TONES.slate, Icon: FileText },
  'electric-current': { tone: PASTEL_TONES.amber, Icon: Zap },
  'data-format': { tone: PASTEL_TONES.cobalt, Icon: FileCode2 },
  'unit-conversion-frequency': { tone: PASTEL_TONES.aqua, Icon: Activity },
  'unit-conversion-temperature': { tone: PASTEL_TONES.coral, Icon: Thermometer },
  'unit-conversion-force': { tone: PASTEL_TONES.cobalt, Icon: Gauge },
  'unit-conversion-density': { tone: PASTEL_TONES.teal, Icon: Droplets },
  'unit-conversion-flow-rate': { tone: PASTEL_TONES.sky, Icon: Waves },
  'unit-conversion-screen-size': { tone: PASTEL_TONES.indigo, Icon: Monitor },
  'unit-conversion-acceleration': { tone: PASTEL_TONES.amber, Icon: Gauge },
  'unit-conversion-capacitance': { tone: PASTEL_TONES.cobalt, Icon: Zap },
  'unit-conversion-dynamic-viscosity': { tone: PASTEL_TONES.teal, Icon: Droplets },
  'unit-conversion-electric-charge': { tone: PASTEL_TONES.amber, Icon: Zap },
  'unit-conversion-magnetic-flux': { tone: PASTEL_TONES.indigo, Icon: Compass },
  'unit-conversion-mass-flow-rate': { tone: PASTEL_TONES.teal, Icon: Waves },
  'unit-conversion-electric-voltage': { tone: PASTEL_TONES.amber, Icon: Zap },
  'unit-conversion-molar-amount': { tone: PASTEL_TONES.plum, Icon: FlaskConical },
  'unit-conversion-radiation-dose': { tone: PASTEL_TONES.ochre, Icon: Radiation },
  'unit-conversion-typography': { tone: PASTEL_TONES.indigo, Icon: Type },
  'unit-conversion-fuel-economy': { tone: PASTEL_TONES.teal, Icon: Fuel },
  'unit-conversion-conductance': { tone: PASTEL_TONES.cobalt, Icon: CircuitBoard },
  'unit-conversion-electric-resistance': { tone: PASTEL_TONES.coral, Icon: Cable },
  'unit-conversion-inductance': { tone: PASTEL_TONES.indigo, Icon: CircuitBoard },
  'unit-conversion-electric-field': { tone: PASTEL_TONES.amber, Icon: Zap },
  'unit-conversion-wave-number': { tone: PASTEL_TONES.sky, Icon: Waves },
  'unit-conversion-thermal-conductivity': { tone: PASTEL_TONES.coral, Icon: Thermometer },
  'unit-conversion-surface-tension': { tone: PASTEL_TONES.aqua, Icon: Droplets },
  'unit-conversion-specific-volume': { tone: PASTEL_TONES.teal, Icon: Droplets },
  'unit-conversion-moment-of-inertia': { tone: PASTEL_TONES.indigo, Icon: Scaling },
  'unit-conversion-specific-heat': { tone: PASTEL_TONES.coral, Icon: Thermometer },
  'unit-conversion-heat-transfer-coefficient': { tone: PASTEL_TONES.coral, Icon: Thermometer },
  'unit-conversion-molar-volume': { tone: PASTEL_TONES.plum, Icon: FlaskConical },
  'unit-conversion-angular-momentum': { tone: PASTEL_TONES.indigo, Icon: Scaling },
  'unit-conversion-impulse': { tone: PASTEL_TONES.cobalt, Icon: Gauge },
  'unit-conversion-magnetic-field-strength': { tone: PASTEL_TONES.indigo, Icon: Compass },
  'unit-conversion-energy-density': { tone: PASTEL_TONES.amber, Icon: Zap },
  'unit-conversion-engine-displacement': { tone: PASTEL_TONES.teal, Icon: Fuel },
  'unit-conversion-blood-glucose': { tone: PASTEL_TONES.coral, Icon: Activity },
  'unit-conversion-cholesterol': { tone: PASTEL_TONES.amber, Icon: FlaskConical },
  'unit-conversion-power-density': { tone: PASTEL_TONES.ochre, Icon: Zap },
  'unit-conversion-cooking-volume': { tone: PASTEL_TONES.teal, Icon: Scale },
  'calculator-math': { tone: PASTEL_TONES.indigo, Icon: Calculator },
  'text-utilities': { tone: PASTEL_TONES.plum, Icon: Type },
  'developer-utilities': { tone: PASTEL_TONES.cobalt, Icon: Braces },
  'generators': { tone: PASTEL_TONES.amber, Icon: Sparkles },
  'design-utilities': { tone: PASTEL_TONES.plum, Icon: Palette },
  'finance-calculators': { tone: PASTEL_TONES.teal, Icon: Coins },
  'everyday-calculators': { tone: PASTEL_TONES.coral, Icon: Activity },
  'geometry-calculators': { tone: PASTEL_TONES.teal, Icon: Compass },
  'statistics-calculators': { tone: PASTEL_TONES.cobalt, Icon: Gauge },
  'physics-calculators': { tone: PASTEL_TONES.amber, Icon: Zap },
  'engineering-calculators': { tone: PASTEL_TONES.cobalt, Icon: Wrench },
  'chemistry-calculators': { tone: PASTEL_TONES.teal, Icon: FlaskConical },
  'business-calculators': { tone: PASTEL_TONES.plum, Icon: Coins },
  'electrical-calculators': { tone: PASTEL_TONES.amber, Icon: CircuitBoard },
  'cooking-calculators': { tone: PASTEL_TONES.teal, Icon: Thermometer },
  'sports-calculators': { tone: PASTEL_TONES.cobalt, Icon: Activity },
  'file-utilities': { tone: PASTEL_TONES.teal, Icon: FileDown },
  'creator-utilities': { tone: PASTEL_TONES.plum, Icon: Sparkles },
  'seo-marketing-utilities': { tone: PASTEL_TONES.cobalt, Icon: Gauge },
  'everyday-education-utilities': { tone: PASTEL_TONES.coral, Icon: CalendarDays },
  'audio-video-utilities': { tone: PASTEL_TONES.plum, Icon: Sparkles },
  'construction-calculators': { tone: PASTEL_TONES.amber, Icon: Wrench },
  'automotive-calculators': { tone: PASTEL_TONES.cobalt, Icon: Gauge },
  'music-calculators': { tone: PASTEL_TONES.plum, Icon: Sparkles },
  'photography-calculators': { tone: PASTEL_TONES.plum, Icon: Sparkles },
  'ecommerce-calculators': { tone: PASTEL_TONES.amber, Icon: Coins },
  'science-calculators': { tone: PASTEL_TONES.cobalt, Icon: FlaskConical },
};

export const CategoryDefiningVisual: React.FC<{ categoryId: ToolFilterGroup }> = ({ categoryId }) => {
  const entry = CATEGORY_VISUAL_MAP[categoryId] ?? CATEGORY_VISUAL_MAP.text;
  const { tone, Icon } = entry;
  const catTheme = CATEGORY_CARD_THEMES[categoryId] ?? CATEGORY_CARD_THEMES.text;

  return (
    <div
      className="w-12 h-12 rounded-xl border inline-flex items-center justify-center shrink-0 relative overflow-hidden transition-transform duration-200"
      ref={cssomStyle({
        backgroundColor: catTheme.badgeBg,
        borderColor: catTheme.cardBorder,
        color: catTheme.primary,
        boxShadow: `0 2px 8px -2px ${catTheme.cardBorder}`,
      })}
      aria-hidden="true"
    >
      <div className="absolute -end-2 -bottom-2 opacity-20">
        <Icon className="w-8 h-8" strokeWidth={1.5} />
      </div>
      <Icon className="w-6 h-6 relative z-10" strokeWidth={2.2} />
    </div>
  );
};

export interface CategoryCardTheme {
  primary: string;
  badgeBg: string;
  badgeInk: string;
  badgeBorder: string;
  cardBorder: string;
  cardHoverBorder: string;
  cardHoverShadow: string;
  accentBand: string;
}

export const CATEGORY_CARD_THEMES: Record<ToolFilterGroup, CategoryCardTheme> = {
  text: {
    primary: '#7C3AED',
    badgeBg: '#F3E8FF',
    badgeInk: '#6B21A8',
    badgeBorder: 'rgba(124, 58, 237, 0.28)',
    cardBorder: 'rgba(124, 58, 237, 0.22)',
    cardHoverBorder: '#7C3AED',
    cardHoverShadow: '0 8px 24px -4px rgba(124, 58, 237, 0.18)',
    accentBand: '#7C3AED',
  },
  image: {
    primary: '#EA580C',
    badgeBg: '#FFEDD5',
    badgeInk: '#9A3412',
    badgeBorder: 'rgba(234, 88, 12, 0.28)',
    cardBorder: 'rgba(234, 88, 12, 0.22)',
    cardHoverBorder: '#EA580C',
    cardHoverShadow: '0 8px 24px -4px rgba(234, 88, 12, 0.18)',
    accentBand: '#EA580C',
  },
  pdf: {
    primary: '#E11D48',
    badgeBg: '#FFE4E6',
    badgeInk: '#9F1239',
    badgeBorder: 'rgba(225, 29, 72, 0.28)',
    cardBorder: 'rgba(225, 29, 72, 0.22)',
    cardHoverBorder: '#E11D48',
    cardHoverShadow: '0 8px 24px -4px rgba(225, 29, 72, 0.18)',
    accentBand: '#E11D48',
  },
  developer: {
    primary: '#059669',
    badgeBg: '#D1FAE5',
    badgeInk: '#065F46',
    badgeBorder: 'rgba(5, 150, 105, 0.28)',
    cardBorder: 'rgba(5, 150, 105, 0.22)',
    cardHoverBorder: '#059669',
    cardHoverShadow: '0 8px 24px -4px rgba(5, 150, 105, 0.18)',
    accentBand: '#059669',
  },
  everyday: {
    primary: '#2563EB',
    badgeBg: '#DBEAFE',
    badgeInk: '#1E40AF',
    badgeBorder: 'rgba(37, 99, 235, 0.28)',
    cardBorder: 'rgba(37, 99, 235, 0.22)',
    cardHoverBorder: '#2563EB',
    cardHoverShadow: '0 8px 24px -4px rgba(37, 99, 235, 0.18)',
    accentBand: '#2563EB',
  },
  length: {
    primary: '#0284C7',
    badgeBg: '#E0F2FE',
    badgeInk: '#0369A1',
    badgeBorder: 'rgba(2, 132, 199, 0.28)',
    cardBorder: 'rgba(2, 132, 199, 0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: '0 8px 24px -4px rgba(2, 132, 199, 0.18)',
    accentBand: '#0284C7',
  },
  volume: {
    primary: '#4F46E5',
    badgeBg: '#EEF2FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(79, 70, 229, 0.28)',
    cardBorder: 'rgba(79, 70, 229, 0.22)',
    cardHoverBorder: '#4F46E5',
    cardHoverShadow: '0 8px 24px -4px rgba(79, 70, 229, 0.18)',
    accentBand: '#4F46E5',
  },
  'data-transfer': {
    primary: '#0D9488',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(13, 148, 136, 0.28)',
    cardBorder: 'rgba(13, 148, 136, 0.22)',
    cardHoverBorder: '#0D9488',
    cardHoverShadow: '0 8px 24px -4px rgba(13, 148, 136, 0.18)',
    accentBand: '#0D9488',
  },
  colour: {
    primary: '#D946EF',
    badgeBg: '#FAE8FF',
    badgeInk: '#86198F',
    badgeBorder: 'rgba(217, 70, 239, 0.28)',
    cardBorder: 'rgba(217, 70, 239, 0.22)',
    cardHoverBorder: '#D946EF',
    cardHoverShadow: '0 8px 24px -4px rgba(217, 70, 239, 0.18)',
    accentBand: '#D946EF',
  },
  angle: {
    primary: '#D97706',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(217, 119, 6, 0.28)',
    cardBorder: 'rgba(217, 119, 6, 0.22)',
    cardHoverBorder: '#D97706',
    cardHoverShadow: '0 8px 24px -4px rgba(217, 119, 6, 0.18)',
    accentBand: '#D97706',
  },
  time: {
    primary: '#F43F5E',
    badgeBg: '#FFE4E6',
    badgeInk: '#9F1239',
    badgeBorder: 'rgba(244, 63, 94, 0.28)',
    cardBorder: 'rgba(244, 63, 94, 0.22)',
    cardHoverBorder: '#F43F5E',
    cardHoverShadow: '0 8px 24px -4px rgba(244, 63, 94, 0.18)',
    accentBand: '#F43F5E',
  },
  pressure: {
    primary: '#3B82F6',
    badgeBg: '#EFF6FF',
    badgeInk: '#1D4ED8',
    badgeBorder: 'rgba(59, 130, 246, 0.28)',
    cardBorder: 'rgba(59, 130, 246, 0.22)',
    cardHoverBorder: '#3B82F6',
    cardHoverShadow: '0 8px 24px -4px rgba(59, 130, 246, 0.18)',
    accentBand: '#3B82F6',
  },
  'mass-weight': {
    primary: '#10B981',
    badgeBg: '#D1FAE5',
    badgeInk: '#047857',
    badgeBorder: 'rgba(16, 185, 129, 0.28)',
    cardBorder: 'rgba(16, 185, 129, 0.22)',
    cardHoverBorder: '#10B981',
    cardHoverShadow: '0 8px 24px -4px rgba(16, 185, 129, 0.18)',
    accentBand: '#10B981',
  },
  energy: {
    primary: '#CA8A04',
    badgeBg: '#FEF9C3',
    badgeInk: '#854D0E',
    badgeBorder: 'rgba(202, 138, 4, 0.28)',
    cardBorder: 'rgba(202, 138, 4, 0.22)',
    cardHoverBorder: '#CA8A04',
    cardHoverShadow: '0 8px 24px -4px rgba(202, 138, 4, 0.18)',
    accentBand: '#CA8A04',
  },
  'data-storage': {
    primary: '#8B5CF6',
    badgeBg: '#EDE9FE',
    badgeInk: '#5B21B6',
    badgeBorder: 'rgba(139, 92, 246, 0.28)',
    cardBorder: 'rgba(139, 92, 246, 0.22)',
    cardHoverBorder: '#8B5CF6',
    cardHoverShadow: '0 8px 24px -4px rgba(139, 92, 246, 0.18)',
    accentBand: '#8B5CF6',
  },
  speed: {
    primary: '#0891B2',
    badgeBg: '#CFFAFE',
    badgeInk: '#155E75',
    badgeBorder: 'rgba(8, 145, 178, 0.28)',
    cardBorder: 'rgba(8, 145, 178, 0.22)',
    cardHoverBorder: '#0891B2',
    cardHoverShadow: '0 8px 24px -4px rgba(8, 145, 178, 0.18)',
    accentBand: '#0891B2',
  },
  power: {
    primary: '#DC2626',
    badgeBg: '#FEE2E2',
    badgeInk: '#991B1B',
    badgeBorder: 'rgba(220, 38, 38, 0.28)',
    cardBorder: 'rgba(220, 38, 38, 0.22)',
    cardHoverBorder: '#DC2626',
    cardHoverShadow: '0 8px 24px -4px rgba(220, 38, 38, 0.18)',
    accentBand: '#DC2626',
  },
  area: {
    primary: '#15803D',
    badgeBg: '#DCFCE7',
    badgeInk: '#166534',
    badgeBorder: 'rgba(21, 128, 61, 0.28)',
    cardBorder: 'rgba(21, 128, 61, 0.22)',
    cardHoverBorder: '#15803D',
    cardHoverShadow: '0 8px 24px -4px rgba(21, 128, 61, 0.18)',
    accentBand: '#15803D',
  },
  torque: {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(180, 83, 9, 0.28)',
    cardBorder: 'rgba(180, 83, 9, 0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: '0 8px 24px -4px rgba(180, 83, 9, 0.18)',
    accentBand: '#B45309',
  },
  'unit-conversion-torque': {
    primary: '#C2410C',
    badgeBg: '#FFEDD5',
    badgeInk: '#9A3412',
    badgeBorder: 'rgba(194, 65, 12, 0.28)',
    cardBorder: 'rgba(194, 65, 12, 0.22)',
    cardHoverBorder: '#C2410C',
    cardHoverShadow: '0 8px 24px -4px rgba(194, 65, 12, 0.18)',
    accentBand: '#C2410C',
  },
  luminance: {
    primary: '#EAB308',
    badgeBg: '#FEF9C3',
    badgeInk: '#854D0E',
    badgeBorder: 'rgba(234, 179, 8, 0.28)',
    cardBorder: 'rgba(234, 179, 8, 0.22)',
    cardHoverBorder: '#EAB308',
    cardHoverShadow: '0 8px 24px -4px rgba(234, 179, 8, 0.18)',
    accentBand: '#EAB308',
  },
  'time-zone': {
    primary: '#4F46E5',
    badgeBg: '#EEF2FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(79, 70, 229, 0.28)',
    cardBorder: 'rgba(79, 70, 229, 0.22)',
    cardHoverBorder: '#4F46E5',
    cardHoverShadow: '0 8px 24px -4px rgba(79, 70, 229, 0.18)',
    accentBand: '#4F46E5',
  },
  currency: {
    primary: '#059669',
    badgeBg: '#ECFDF5',
    badgeInk: '#065F46',
    badgeBorder: 'rgba(5, 150, 105, 0.28)',
    cardBorder: 'rgba(5, 150, 105, 0.22)',
    cardHoverBorder: '#059669',
    cardHoverShadow: '0 8px 24px -4px rgba(5, 150, 105, 0.18)',
    accentBand: '#059669',
  },
  'unit-conversion-paper-size': {
    primary: '#475569',
    badgeBg: '#F1F5F9',
    badgeInk: '#1E293B',
    badgeBorder: 'rgba(71, 85, 105, 0.28)',
    cardBorder: 'rgba(71, 85, 105, 0.22)',
    cardHoverBorder: '#475569',
    cardHoverShadow: '0 8px 24px -4px rgba(71, 85, 105, 0.18)',
    accentBand: '#475569',
  },
  'electric-current': {
    primary: '#D97706',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(217, 119, 6, 0.28)',
    cardBorder: 'rgba(217, 119, 6, 0.22)',
    cardHoverBorder: '#D97706',
    cardHoverShadow: '0 8px 24px -4px rgba(217, 119, 6, 0.18)',
    accentBand: '#D97706',
  },
  'data-format': {
    primary: '#2563EB',
    badgeBg: '#DBEAFE',
    badgeInk: '#1E40AF',
    badgeBorder: 'rgba(37, 99, 235, 0.28)',
    cardBorder: 'rgba(37, 99, 235, 0.22)',
    cardHoverBorder: '#2563EB',
    cardHoverShadow: '0 8px 24px -4px rgba(37, 99, 235, 0.18)',
    accentBand: '#2563EB',
  },
  'unit-conversion-frequency': {
    primary: '#0891B2',
    badgeBg: '#CFFAFE',
    badgeInk: '#155E75',
    badgeBorder: 'rgba(8, 145, 178, 0.28)',
    cardBorder: 'rgba(8, 145, 178, 0.22)',
    cardHoverBorder: '#0891B2',
    cardHoverShadow: '0 8px 24px -4px rgba(8, 145, 178, 0.18)',
    accentBand: '#0891B2',
  },
  'unit-conversion-temperature': {
    primary: '#EA580C',
    badgeBg: '#FFEDD5',
    badgeInk: '#9A3412',
    badgeBorder: 'rgba(234, 88, 12, 0.28)',
    cardBorder: 'rgba(234, 88, 12, 0.22)',
    cardHoverBorder: '#EA580C',
    cardHoverShadow: '0 8px 24px -4px rgba(234, 88, 12, 0.18)',
    accentBand: '#EA580C',
  },
  'unit-conversion-force': {
    primary: '#1D4ED8',
    badgeBg: '#DBEAFE',
    badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29, 78, 216, 0.28)',
    cardBorder: 'rgba(29, 78, 216, 0.22)',
    cardHoverBorder: '#1D4ED8',
    cardHoverShadow: '0 8px 24px -4px rgba(29, 78, 216, 0.18)',
    accentBand: '#1D4ED8',
  },
  'unit-conversion-density': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#134E4A',
    badgeBorder: 'rgba(15, 118, 110, 0.28)',
    cardBorder: 'rgba(15, 118, 110, 0.22)',
    cardHoverBorder: '#0F766E',
    cardHoverShadow: '0 8px 24px -4px rgba(15, 118, 110, 0.18)',
    accentBand: '#0F766E',
  },
  'unit-conversion-flow-rate': {
    primary: '#0284C7',
    badgeBg: '#E0F2FE',
    badgeInk: '#0369A1',
    badgeBorder: 'rgba(2, 132, 199, 0.28)',
    cardBorder: 'rgba(2, 132, 199, 0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: '0 8px 24px -4px rgba(2, 132, 199, 0.18)',
    accentBand: '#0284C7',
  },
  'unit-conversion-screen-size': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#312E81',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },
  'unit-conversion-acceleration': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#78350F',
    badgeBorder: 'rgba(180, 83, 9, 0.28)',
    cardBorder: 'rgba(180, 83, 9, 0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: '0 8px 24px -4px rgba(180, 83, 9, 0.18)',
    accentBand: '#B45309',
  },
  'unit-conversion-capacitance': {
    primary: '#1D4ED8',
    badgeBg: '#DBEAFE',
    badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29, 78, 216, 0.28)',
    cardBorder: 'rgba(29, 78, 216, 0.22)',
    cardHoverBorder: '#1D4ED8',
    cardHoverShadow: '0 8px 24px -4px rgba(29, 78, 216, 0.18)',
    accentBand: '#1D4ED8',
  },
  'unit-conversion-dynamic-viscosity': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(15, 118, 110, 0.28)',
    cardBorder: 'rgba(15, 118, 110, 0.22)',
    cardHoverBorder: '#0F766E',
    cardHoverShadow: '0 8px 24px -4px rgba(15, 118, 110, 0.18)',
    accentBand: '#0F766E',
  },
  'unit-conversion-electric-charge': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#78350F',
    badgeBorder: 'rgba(180, 83, 9, 0.28)',
    cardBorder: 'rgba(180, 83, 9, 0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: '0 8px 24px -4px rgba(180, 83, 9, 0.18)',
    accentBand: '#B45309',
  },
  'unit-conversion-magnetic-flux': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#312E81',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },
  'unit-conversion-mass-flow-rate': {
    primary: '#0D9488',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(13, 148, 136, 0.28)',
    cardBorder: 'rgba(13, 148, 136, 0.22)',
    cardHoverBorder: '#0D9488',
    cardHoverShadow: '0 8px 24px -4px rgba(13, 148, 136, 0.18)',
    accentBand: '#0D9488',
  },
  'unit-conversion-electric-voltage': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(180, 83, 9, 0.28)',
    cardBorder: 'rgba(180, 83, 9, 0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: '0 8px 24px -4px rgba(180, 83, 9, 0.18)',
    accentBand: '#B45309',
  },  'unit-conversion-molar-amount': {
    primary: '#7E22CE',
    badgeBg: '#F3E8FF',
    badgeInk: '#6B21A8',
    badgeBorder: 'rgba(126, 34, 206, 0.28)',
    cardBorder: 'rgba(126, 34, 206, 0.22)',
    cardHoverBorder: '#7E22CE',
    cardHoverShadow: '0 8px 24px -4px rgba(126, 34, 206, 0.18)',
    accentBand: '#7E22CE',
  },  'unit-conversion-radiation-dose': {
    primary: '#A16207',
    badgeBg: '#FEF9C3',
    badgeInk: '#854D0E',
    badgeBorder: 'rgba(161, 98, 7, 0.28)',
    cardBorder: 'rgba(161, 98, 7, 0.22)',
    cardHoverBorder: '#A16207',
    cardHoverShadow: '0 8px 24px -4px rgba(161, 98, 7, 0.18)',
    accentBand: '#A16207',
  },  'unit-conversion-typography': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },  'unit-conversion-fuel-economy': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(15, 118, 110, 0.28)',
    cardBorder: 'rgba(15, 118, 110, 0.22)',
    cardHoverBorder: '#0F766E',
    cardHoverShadow: '0 8px 24px -4px rgba(15, 118, 110, 0.18)',
    accentBand: '#0F766E',
  },  'unit-conversion-conductance': {
    primary: '#1D4ED8',
    badgeBg: '#DBEAFE',
    badgeInk: '#1E40AF',
    badgeBorder: 'rgba(29, 78, 216, 0.28)',
    cardBorder: 'rgba(29, 78, 216, 0.22)',
    cardHoverBorder: '#1D4ED8',
    cardHoverShadow: '0 8px 24px -4px rgba(29, 78, 216, 0.18)',
    accentBand: '#1D4ED8',
  },  'unit-conversion-electric-resistance': {
    primary: '#B91C1C',
    badgeBg: '#FEE2E2',
    badgeInk: '#991B1B',
    badgeBorder: 'rgba(185, 28, 28, 0.28)',
    cardBorder: 'rgba(185, 28, 28, 0.22)',
    cardHoverBorder: '#B91C1C',
    cardHoverShadow: '0 8px 24px -4px rgba(185, 28, 28, 0.18)',
    accentBand: '#B91C1C',
  },  'unit-conversion-inductance': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },  'unit-conversion-electric-field': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(180, 83, 9, 0.28)',
    cardBorder: 'rgba(180, 83, 9, 0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: '0 8px 24px -4px rgba(180, 83, 9, 0.18)',
    accentBand: '#B45309',  },  'unit-conversion-wave-number': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3, 105, 161, 0.28)',
    cardBorder: 'rgba(3, 105, 161, 0.22)',
    cardHoverBorder: '#0369A1',
    cardHoverShadow: '0 8px 24px -4px rgba(3, 105, 161, 0.18)',
    accentBand: '#0369A1',  },  'unit-conversion-thermal-conductivity': {
    primary: '#C2410C',
    badgeBg: '#FFEDD5',
    badgeInk: '#9A3412',
    badgeBorder: 'rgba(194, 65, 12, 0.28)',
    cardBorder: 'rgba(194, 65, 12, 0.22)',
    cardHoverBorder: '#C2410C',
    cardHoverShadow: '0 8px 24px -4px rgba(194, 65, 12, 0.18)',
    accentBand: '#C2410C',  },  'unit-conversion-surface-tension': {
    primary: '#0E7490',
    badgeBg: '#CFFAFE',
    badgeInk: '#155E75',
    badgeBorder: 'rgba(14, 116, 144, 0.28)',
    cardBorder: 'rgba(14, 116, 144, 0.22)',
    cardHoverBorder: '#0E7490',
    cardHoverShadow: '0 8px 24px -4px rgba(14, 116, 144, 0.18)',
    accentBand: '#0E7490',
  },
  'unit-conversion-specific-volume': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(15, 118, 110, 0.28)',
    cardBorder: 'rgba(15, 118, 110, 0.22)',
    cardHoverBorder: '#0F766E',
    cardHoverShadow: '0 8px 24px -4px rgba(15, 118, 110, 0.18)',
    accentBand: '#0F766E',
  },
  'unit-conversion-moment-of-inertia': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },
  'unit-conversion-specific-heat': {
    primary: '#BE123C',
    badgeBg: '#FFE4E6',
    badgeInk: '#9F1239',
    badgeBorder: 'rgba(190, 18, 60, 0.28)',
    cardBorder: 'rgba(190, 18, 60, 0.22)',
    cardHoverBorder: '#BE123C',
    cardHoverShadow: '0 8px 24px -4px rgba(190, 18, 60, 0.18)',
    accentBand: '#BE123C',
  },
  'unit-conversion-heat-transfer-coefficient': {
    primary: '#BE123C',
    badgeBg: '#FFE4E6',
    badgeInk: '#9F1239',
    badgeBorder: 'rgba(190, 18, 60, 0.28)',
    cardBorder: 'rgba(190, 18, 60, 0.22)',
    cardHoverBorder: '#BE123C',
    cardHoverShadow: '0 8px 24px -4px rgba(190, 18, 60, 0.18)',
    accentBand: '#BE123C',
  },
  'unit-conversion-molar-volume': {
    primary: '#7E22CE',
    badgeBg: '#F3E8FF',
    badgeInk: '#6B21A8',
    badgeBorder: 'rgba(126, 34, 206, 0.28)',
    cardBorder: 'rgba(126, 34, 206, 0.22)',
    cardHoverBorder: '#7E22CE',
    cardHoverShadow: '0 8px 24px -4px rgba(126, 34, 206, 0.18)',
    accentBand: '#7E22CE',
  },
  'unit-conversion-angular-momentum': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },
  'unit-conversion-impulse': {
    primary: '#1D4ED8',
    badgeBg: '#DBEAFE',
    badgeInk: '#1E40AF',
    badgeBorder: 'rgba(29, 78, 216, 0.28)',
    cardBorder: 'rgba(29, 78, 216, 0.22)',
    cardHoverBorder: '#1D4ED8',
    cardHoverShadow: '0 8px 24px -4px rgba(29, 78, 216, 0.18)',
    accentBand: '#1D4ED8',
  },
  'unit-conversion-magnetic-field-strength': {
    primary: '#4338CA',
    badgeBg: '#E0E7FF',
    badgeInk: '#312E81',
    badgeBorder: 'rgba(67, 56, 202, 0.28)',
    cardBorder: 'rgba(67, 56, 202, 0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: '0 8px 24px -4px rgba(67, 56, 202, 0.18)',
    accentBand: '#4338CA',
  },
  'unit-conversion-energy-density': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(180, 83, 9, 0.28)',
    cardBorder: 'rgba(180, 83, 9, 0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: '0 8px 24px -4px rgba(180, 83, 9, 0.18)',
    accentBand: '#B45309',
  },
  'unit-conversion-engine-displacement': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(15, 118, 110, 0.28)',
    cardBorder: 'rgba(15, 118, 110, 0.22)',
    cardHoverBorder: '#0F766E',
    cardHoverShadow: '0 8px 24px -4px rgba(15, 118, 110, 0.18)',
    accentBand: '#0F766E',
  },
  'unit-conversion-blood-glucose': {
    primary: '#E11D48',
    badgeBg: '#FFE4E6',
    badgeInk: '#9F1239',
    badgeBorder: 'rgba(225,29,72,0.28)',
    cardBorder: 'rgba(225,29,72,0.22)',
    cardHoverBorder: '#BE123C',
    cardHoverShadow: 'rgba(225,29,72,0.18)',
    accentBand: '#E11D48',
  },
  'unit-conversion-cholesterol': {
    primary: '#D97706',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(217,119,6,0.28)',
    cardBorder: 'rgba(217,119,6,0.22)',
    cardHoverBorder: '#B45309',
    cardHoverShadow: 'rgba(217,119,6,0.18)',
    accentBand: '#D97706',
  },
  'unit-conversion-power-density': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(180,83,9,0.28)',
    cardBorder: 'rgba(180,83,9,0.22)',
    cardHoverBorder: '#92400E',
    cardHoverShadow: 'rgba(180,83,9,0.18)',
    accentBand: '#B45309',
  },
  'unit-conversion-cooking-volume': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#115E59',
    badgeBorder: 'rgba(15,118,110,0.28)',
    cardBorder: 'rgba(15,118,110,0.22)',
    cardHoverBorder: '#0F766E',
    cardHoverShadow: 'rgba(15,118,110,0.18)',
    accentBand: '#0F766E',
  },
  'calculator-math': {
    primary: '#4F46E5',
    badgeBg: '#E0E7FF',
    badgeInk: '#3730A3',
    badgeBorder: 'rgba(79,70,229,0.28)',
    cardBorder: 'rgba(79,70,229,0.22)',
    cardHoverBorder: '#4338CA',
    cardHoverShadow: 'rgba(79,70,229,0.18)',
    accentBand: '#4F46E5',
  },
  'text-utilities': {
    primary: '#7C3AED',
    badgeBg: '#EDE9FE',
    badgeInk: '#5B21B6',
    badgeBorder: 'rgba(124,58,237,0.28)',
    cardBorder: 'rgba(124,58,237,0.22)',
    cardHoverBorder: '#6D28D9',
    cardHoverShadow: 'rgba(124,58,237,0.18)',
    accentBand: '#7C3AED',
  },
  'developer-utilities': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3,105,161,0.28)',
    cardBorder: 'rgba(3,105,161,0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: 'rgba(3,105,161,0.18)',
    accentBand: '#0369A1',
  },
  'file-utilities': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3,105,161,0.28)',
    cardBorder: 'rgba(3,105,161,0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: 'rgba(3,105,161,0.18)',
    accentBand: '#0369A1',
  },
  'creator-utilities': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3,105,161,0.28)',
    cardBorder: 'rgba(3,105,161,0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: 'rgba(3,105,161,0.18)',
    accentBand: '#0369A1',
  },
  'seo-marketing-utilities': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3,105,161,0.28)',
    cardBorder: 'rgba(3,105,161,0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: 'rgba(3,105,161,0.18)',
    accentBand: '#0369A1',
  },
  'everyday-education-utilities': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3,105,161,0.28)',
    cardBorder: 'rgba(3,105,161,0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: 'rgba(3,105,161,0.18)',
    accentBand: '#0369A1',
  },
  'audio-video-utilities': {
    primary: '#0369A1',
    badgeBg: '#E0F2FE',
    badgeInk: '#075985',
    badgeBorder: 'rgba(3,105,161,0.28)',
    cardBorder: 'rgba(3,105,161,0.22)',
    cardHoverBorder: '#0284C7',
    cardHoverShadow: 'rgba(3,105,161,0.18)',
    accentBand: '#0369A1',
  },
  'generators': {
    primary: '#B45309',
    badgeBg: '#FEF3C7',
    badgeInk: '#92400E',
    badgeBorder: 'rgba(180,83,9,0.28)',
    cardBorder: 'rgba(180,83,9,0.22)',
    cardHoverBorder: '#D97706',
    cardHoverShadow: 'rgba(180,83,9,0.18)',
    accentBand: '#B45309',
  },
  'design-utilities': {
    primary: '#BE185D',
    badgeBg: '#FCE7F3',
    badgeInk: '#831843',
    badgeBorder: 'rgba(190,24,93,0.28)',
    cardBorder: 'rgba(190,24,93,0.22)',
    cardHoverBorder: '#9D174D',
    cardHoverShadow: 'rgba(190,24,93,0.18)',
    accentBand: '#BE185D',
  },
  'finance-calculators': {
    primary: '#0F766E',
    badgeBg: '#CCFBF1',
    badgeInk: '#134E4A',
    badgeBorder: 'rgba(15,118,110,0.28)',
    cardBorder: 'rgba(15,118,110,0.22)',
    cardHoverBorder: '#115E59',
    cardHoverShadow: 'rgba(15,118,110,0.18)',
    accentBand: '#0F766E',
  },
  'everyday-calculators': {
    primary: '#C2410C',
    badgeBg: '#FFEDD5',
    badgeInk: '#7C2D12',
    badgeBorder: 'rgba(194,65,12,0.28)',
    cardBorder: 'rgba(194,65,12,0.22)',
    cardHoverBorder: '#9A3412',
    cardHoverShadow: 'rgba(194,65,12,0.18)',
    accentBand: '#C2410C',
  },
  'geometry-calculators': {
    primary: '#0F766E', badgeBg: '#CCFBF1', badgeInk: '#134E4A',
    badgeBorder: 'rgba(15,118,110,0.28)', cardBorder: 'rgba(15,118,110,0.22)',
    cardHoverBorder: '#115E59', cardHoverShadow: 'rgba(15,118,110,0.18)', accentBand: '#0F766E',
  },
  'statistics-calculators': {
    primary: '#1D4ED8', badgeBg: '#DBEAFE', badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29,78,216,0.28)', cardBorder: 'rgba(29,78,216,0.22)',
    cardHoverBorder: '#1E40AF', cardHoverShadow: 'rgba(29,78,216,0.18)', accentBand: '#1D4ED8',
  },
  'physics-calculators': {
    primary: '#B45309', badgeBg: '#FEF3C7', badgeInk: '#78350F',
    badgeBorder: 'rgba(180,83,9,0.28)', cardBorder: 'rgba(180,83,9,0.22)',
    cardHoverBorder: '#92400E', cardHoverShadow: 'rgba(180,83,9,0.18)', accentBand: '#B45309',
  },
  'engineering-calculators': {
    primary: '#1D4ED8', badgeBg: '#DBEAFE', badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29,78,216,0.28)', cardBorder: 'rgba(29,78,216,0.22)',
    cardHoverBorder: '#1E40AF', cardHoverShadow: 'rgba(29,78,216,0.18)', accentBand: '#1D4ED8',
  },
  'chemistry-calculators': {
    primary: '#0F766E', badgeBg: '#CCFBF1', badgeInk: '#134E4A',
    badgeBorder: 'rgba(15,118,110,0.28)', cardBorder: 'rgba(15,118,110,0.22)',
    cardHoverBorder: '#115E59', cardHoverShadow: 'rgba(15,118,110,0.18)', accentBand: '#0F766E',
  },
  'business-calculators': {
    primary: '#7C3AED', badgeBg: '#EDE9FE', badgeInk: '#4C1D95',
    badgeBorder: 'rgba(124,58,237,0.28)', cardBorder: 'rgba(124,58,237,0.22)',
    cardHoverBorder: '#6D28D9', cardHoverShadow: 'rgba(124,58,237,0.18)', accentBand: '#7C3AED',
  },  'electrical-calculators': {
    primary: '#B45309', badgeBg: '#FEF3C7', badgeInk: '#78350F',
    badgeBorder: 'rgba(180,83,9,0.28)', cardBorder: 'rgba(180,83,9,0.22)',
    cardHoverBorder: '#92400E', cardHoverShadow: 'rgba(180,83,9,0.18)', accentBand: '#B45309',
  },
  'cooking-calculators': {
    primary: '#0F766E', badgeBg: '#CCFBF1', badgeInk: '#134E4A',
    badgeBorder: 'rgba(15,118,110,0.28)', cardBorder: 'rgba(15,118,110,0.22)',
    cardHoverBorder: '#115E59', cardHoverShadow: 'rgba(15,118,110,0.18)', accentBand: '#0F766E',
  },
  'sports-calculators': {
    primary: '#1D4ED8', badgeBg: '#DBEAFE', badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29,78,216,0.28)', cardBorder: 'rgba(29,78,216,0.22)',
    cardHoverBorder: '#1E40AF', cardHoverShadow: 'rgba(29,78,216,0.18)', accentBand: '#1D4ED8',
  },
  'construction-calculators': {
    primary: '#B45309', badgeBg: '#FEF3C7', badgeInk: '#78350F',
    badgeBorder: 'rgba(180,83,9,0.28)', cardBorder: 'rgba(180,83,9,0.22)',
    cardHoverBorder: '#92400E', cardHoverShadow: 'rgba(180,83,9,0.18)', accentBand: '#B45309',
  },
  'automotive-calculators': {
    primary: '#1D4ED8', badgeBg: '#DBEAFE', badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29,78,216,0.28)', cardBorder: 'rgba(29,78,216,0.22)',
    cardHoverBorder: '#1E40AF', cardHoverShadow: 'rgba(29,78,216,0.18)', accentBand: '#1D4ED8',
  },
  'music-calculators': {
    primary: '#7C3AED', badgeBg: '#EDE9FE', badgeInk: '#4C1D95',
    badgeBorder: 'rgba(124,58,237,0.28)', cardBorder: 'rgba(124,58,237,0.22)',
    cardHoverBorder: '#6D28D9', cardHoverShadow: 'rgba(124,58,237,0.18)', accentBand: '#7C3AED',
  },
  'photography-calculators': {
    primary: '#7C3AED', badgeBg: '#EDE9FE', badgeInk: '#4C1D95',
    badgeBorder: 'rgba(124,58,237,0.28)', cardBorder: 'rgba(124,58,237,0.22)',
    cardHoverBorder: '#6D28D9', cardHoverShadow: 'rgba(124,58,237,0.18)', accentBand: '#7C3AED',
  },
  'ecommerce-calculators': {
    primary: '#B45309', badgeBg: '#FEF3C7', badgeInk: '#78350F',
    badgeBorder: 'rgba(180,83,9,0.28)', cardBorder: 'rgba(180,83,9,0.22)',
    cardHoverBorder: '#92400E', cardHoverShadow: 'rgba(180,83,9,0.18)', accentBand: '#B45309',
  },
  'science-calculators': {
    primary: '#1D4ED8', badgeBg: '#DBEAFE', badgeInk: '#1E3A8A',
    badgeBorder: 'rgba(29,78,216,0.28)', cardBorder: 'rgba(29,78,216,0.22)',
    cardHoverBorder: '#1E40AF', cardHoverShadow: 'rgba(29,78,216,0.18)', accentBand: '#1D4ED8',
  },
};

export function getCategoryCardTheme(categoryId: ToolFilterGroup): CategoryCardTheme {
  return CATEGORY_CARD_THEMES[categoryId] ?? CATEGORY_CARD_THEMES.text;
}
