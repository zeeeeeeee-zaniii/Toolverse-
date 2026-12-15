import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  PLANNED_LANGUAGES,
  TOOL_FILTER_CATEGORIES,
  UI_COPY,
  getToolFilterGroup,
  isRtlLang,
  loc,
  searchTools,
  type BenchToolItem,
  type Lang,
  type PageView,
  type ToolFilterGroup,
} from '../data/benchData';
import { benchMotionLoop } from '../lib/motionLoop';
import { ToolIconBadge } from './ToolIconBadge';

interface HeaderProps {
  lang: Lang;
  view: PageView;
  tools: BenchToolItem[];
  onSetLang: (nextLang: Lang) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onSelectCategory: (category: 'all' | ToolFilterGroup) => void;
  onOpenTool: (tool: BenchToolItem) => void;
  onOpenSearch: () => void;
  onOpenShortcuts: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

/**
 * Curated most-popular picks shown inside the Smallpdf-style "Tools" mega-menu.
 * Each category column shows 2-3 headline tools + a "View all" link to the full category.
 */
const POPULAR_TOOLS_BY_GROUP: Record<ToolFilterGroup, string[]> = {
  text: ['word-counter', 'case-converter', 'text-cleaner'],
  pdf: ['pdf-merger', 'pdf-compressor', 'pdf-splitter'],
  image: ['image-compressor', 'image-cropper', 'image-metadata-remover'],
  developer: ['json-formatter', 'base64-encoder', 'uuid-generator'],
  everyday: ['calculator', 'unit-converter', 'date-calculator'],
  length: ['meter-to-foot-converter', 'kilometer-to-mile-converter'],
  volume: ['liter-to-milliliter-converter', 'us-gallon-to-liter-converter'],
  'data-transfer': ['mbit-per-second-to-kbit-per-second-converter', 'mb-per-second-to-mbit-per-second-converter'],
  colour: ['hex-to-rgb-converter', 'rgb-to-hsl-converter'],
  angle: ['degree-to-radian-converter', 'radian-to-degree-converter'],
  time: ['hour-to-minute-converter', 'day-to-hour-converter'],
  pressure: ['bar-to-psi-converter', 'atmosphere-to-pascal-converter'],
  'mass-weight': ['kilogram-to-pound-converter', 'pound-to-kilogram-converter'],
  energy: ['kilowatt-hour-to-joule-converter', 'joule-to-calorie-converter'],
  'data-storage': ['kilobyte-to-megabyte-converter', 'kibibyte-to-byte-converter'],
  speed: [
    'meters-per-second-to-kilometers-per-hour-converter',
    'minutes-per-kilometer-to-kilometers-per-hour-converter',
  ],
  power: [
    'watt-to-kilowatt-converter',
    'horsepower-to-metric-horsepower-converter',
  ],
  area: [
    'square-meter-to-square-foot-converter',
    'acre-to-hectare-converter',
  ],
  torque: [
    'millinewton-meter-to-newton-meter-converter',
    'kilogram-meter-to-newton-meter-converter',
  ],
  'unit-conversion-torque': [
    'newton-meter-to-foot-pound-converter',
    'foot-pound-to-newton-meter-converter',
  ],
  luminance: [
    'candela-per-sq-m-to-nit-converter',
    'lambert-to-candela-per-sq-m-converter',
  ],
  'time-zone': [
    'new-york-to-london-time-converter',
    'karachi-to-dubai-time-converter',
    'paris-to-karachi-time-converter',
  ],
  currency: [
    'usd-to-pkr-converter',
    'pkr-to-usd-converter',
    'eur-to-pkr-converter',
  ],
  'unit-conversion-paper-size': [
    'a0-paper-size-to-a4-paper-size-converter',
    'a4-paper-size-to-letter-paper-size-converter',
    'tabloid-paper-size-to-letter-paper-size-converter',
  ],
  'electric-current': [
    'ampere-to-nanoampere-converter',
    'biot-to-ampere-converter',
    'ampere-to-statampere-converter',
  ],
  'data-format': [
    'json-to-csv-converter',
    'csv-to-json-converter',
    'json-to-yaml-converter',
  ],
  'unit-conversion-frequency': [
    'hertz-to-kilohertz-converter',
    'rpm-to-hertz-converter',
    'megahertz-to-gigahertz-converter',
  ],
  'unit-conversion-temperature': [
    'celsius-to-fahrenheit-converter',
    'fahrenheit-to-celsius-converter',
    'celsius-to-kelvin-converter',
  ],
  'unit-conversion-force': [
    'newton-to-kilonewton-converter',
    'pound-force-to-newton-converter',
    'kilogram-force-to-newton-converter',
  ],
  'unit-conversion-density': [
    'kg-per-cubic-meter-to-g-per-cubic-centimeter-converter',
    'lb-per-gallon-to-kg-per-cubic-meter-converter',
    'g-per-liter-to-kg-per-cubic-meter-converter',
  ],
  'unit-conversion-flow-rate': [
    'cubic-meters-per-second-to-liters-per-second-converter',
    'liters-per-second-to-liters-per-minute-converter',
    'gallons-per-minute-to-liters-per-minute-converter',
  ],
  'unit-conversion-screen-size': [
    'inches-screen-size-to-pixels-screen-size-converter',
    'pixels-screen-size-to-rem-screen-size-converter',
    'points-screen-size-to-picas-screen-size-converter',
  ],
  'unit-conversion-acceleration': [
    'g-force-to-meters-per-second-squared-converter',
    'gal-to-meters-per-second-squared-converter',
    'kilometers-per-hour-per-second-to-meters-per-second-squared-converter',
  ],
  'unit-conversion-capacitance': [
    'farad-to-microfarad-converter',
    'microfarad-to-picofarad-converter',
    'abfarad-to-farad-converter',
  ],
  'unit-conversion-dynamic-viscosity': [
    'pascal-second-to-centipoise-converter',
    'centipoise-to-pascal-second-converter',
    'pascal-second-to-poise-converter',
  ],
  'unit-conversion-electric-charge': [
    'ampere-hour-to-coulomb-converter',
    'coulomb-to-millicoulomb-converter',
    'milliampere-hour-to-coulomb-converter',
  ],
  'unit-conversion-magnetic-flux': [
    'weber-to-maxwell-converter',
    'weber-to-milliweber-converter',
    'maxwell-to-weber-converter',
  ],
  'unit-conversion-mass-flow-rate': [
    'kg-per-second-to-kg-per-hour-converter',
    'kg-per-second-to-tonnes-per-hour-converter',
    'lb-per-second-to-kg-per-second-converter',
  ],
  'unit-conversion-electric-voltage': [
    'volt-to-millivolt-converter',
    'kilovolt-to-volt-converter',
    'volt-to-kilovolt-converter',
  ],
  'unit-conversion-molar-amount': [
    'mole-to-millimole-converter',
    'kilomole-to-mole-converter',
    'mole-to-kilomole-converter',
  ],
  'unit-conversion-radiation-dose': [
    'gray-to-rad-converter',
    'sievert-to-rem-converter',
    'millisievert-to-rem-converter',
  ],
  'unit-conversion-typography': [
    'pixel-to-rem-converter',
    'point-to-pixel-converter',
    'pixel-to-em-converter',
  ],
  'unit-conversion-fuel-economy': [
    'kilometers-per-liter-to-miles-per-gallon-us-converter',
    'liters-per-100-km-to-kilometers-per-liter-converter',
    'miles-per-gallon-us-to-liters-per-100-km-converter',
  ],  'unit-conversion-conductance': [
    'siemens-to-millisiemens-converter',
    'siemens-to-mho-converter',
    'millisiemens-to-siemens-converter',
  ],  'unit-conversion-electric-resistance': [
    'ohm-to-kiloohm-converter',
    'kiloohm-to-ohm-converter',
    'megaohm-to-kiloohm-converter',
  ],  'unit-conversion-inductance': [
    'henry-to-millihenry-converter',
    'henry-to-microhenry-converter',
    'millihenry-to-henry-converter',
  ],  'unit-conversion-electric-field': [
    'volts-per-meter-to-kilovolts-per-meter-converter',
    'volts-per-meter-to-newtons-per-coulomb-converter',
    'kilovolts-per-meter-to-volts-per-meter-converter',  ],  'unit-conversion-wave-number': [
    'per-meter-to-per-centimeter-converter',
    'per-meter-to-kayser-converter',
    'per-centimeter-to-per-meter-converter',  ],  'unit-conversion-thermal-conductivity': [
    'watts-per-meter-kelvin-to-btu-per-hour-foot-fahrenheit-converter',
    'watts-per-meter-kelvin-to-kcal-per-hour-meter-celsius-converter',
    'btu-per-hour-foot-fahrenheit-to-watts-per-meter-kelvin-converter',  ],  'unit-conversion-surface-tension': [
    'newtons-per-meter-to-dynes-per-centimeter-converter',
    'newtons-per-meter-to-pound-per-foot-converter',
    'dynes-per-centimeter-to-newtons-per-meter-converter',
  ],  'unit-conversion-specific-volume': [
    'cubic-meters-per-kg-to-cubic-feet-per-lb-converter',
    'cubic-meters-per-kg-to-liters-per-kg-converter',
    'cubic-feet-per-lb-to-cubic-meters-per-kg-converter',
  ],  'unit-conversion-moment-of-inertia': [
    'kg-sq-meter-to-g-sq-centimeter-converter',
    'kg-sq-meter-to-lb-sq-foot-converter',
    'g-sq-centimeter-to-kg-sq-meter-converter',
  ],  'unit-conversion-specific-heat': [
    'joules-per-kg-kelvin-to-btu-per-lb-fahrenheit-converter',
    'joules-per-kg-kelvin-to-cal-per-g-celsius-converter',
    'btu-per-lb-fahrenheit-to-joules-per-kg-kelvin-converter',
  ],
  'unit-conversion-heat-transfer-coefficient': [
    'watts-per-sq-meter-kelvin-to-btu-per-hour-sq-foot-fahrenheit-converter',
    'watts-per-sq-meter-kelvin-to-cal-per-second-sq-cm-celsius-converter',
    'btu-per-hour-sq-foot-fahrenheit-to-watts-per-sq-meter-kelvin-converter',
  ],
  'unit-conversion-molar-volume': [
    'cubic-meters-per-mole-to-liters-per-mole-converter',
    'cubic-meters-per-mole-to-cubic-feet-per-mole-converter',
    'liters-per-mole-to-cubic-meters-per-mole-converter',
  ],
  'unit-conversion-angular-momentum': [
    'kg-sq-meter-per-second-to-joule-second-converter',
    'kg-sq-meter-per-second-to-erg-second-converter',
    'joule-second-to-kg-sq-meter-per-second-converter',
  ],
  'unit-conversion-impulse': [
    'newton-second-to-pound-second-converter',
    'newton-second-to-dyne-second-converter',
    'pound-second-to-newton-second-converter',
  ],
  'unit-conversion-magnetic-field-strength': [
    'ampere-per-meter-to-oersted-converter',
    'ampere-per-meter-to-gilbert-per-cm-converter',
    'oersted-to-ampere-per-meter-converter',
  ],
  'unit-conversion-energy-density': [
    'joules-per-liter-to-btu-per-gallon-converter',
    'joules-per-liter-to-kwh-per-liter-converter',
    'btu-per-gallon-to-joules-per-liter-converter',
  ],
  'unit-conversion-engine-displacement': [
    'cubic-centimeters-displacement-to-cubic-inches-displacement-converter',
    'cubic-centimeters-displacement-to-liters-displacement-converter',
    'cubic-inches-displacement-to-cubic-centimeters-displacement-converter',
  ],
  'unit-conversion-blood-glucose': [
    'mg-per-dl-glucose-to-mmol-per-l-glucose-converter',
    'mmol-per-l-glucose-to-mg-per-dl-glucose-converter',
    'mg-per-dl-glucose-to-g-per-l-glucose-converter',
  ],
  'unit-conversion-cholesterol': [
    'mg-per-dl-cholesterol-to-mmol-per-l-cholesterol-converter',
    'mmol-per-l-cholesterol-to-mg-per-dl-cholesterol-converter',
  ],
  'unit-conversion-power-density': [
    'watts-per-sq-meter-to-btu-per-hour-sq-foot-converter',
    'btu-per-hour-sq-foot-to-watts-per-sq-meter-converter',
  ],
  'unit-conversion-cooking-volume': [
    'cup-to-fluid-ounce-converter',
    'fluid-ounce-to-cup-converter',
    'tablespoon-to-fluid-ounce-converter',
  ],
  'calculator-math': [
    'percentage-calculator',
    'square-root-calculator',
    'quadratic-equation-solver',
  ],
  'text-utilities': [
    'remove-duplicate-lines',
    'bold-text-generator',
    'find-and-replace',
  ],
  'developer-utilities': [
    'json-beautifier',
    'regex-tester',
    'sha-256-generator',
  ],
  'file-utilities': [
    'zip-creator',
    'zip-extractor',
    'excel-to-csv-converter',
  ],
  'creator-utilities': [
    'instagram-caption-generator',
    'giveaway-picker',
    'youtube-title-generator',
  ],
  'seo-marketing-utilities': [
    'sitemap-checker',
    'product-schema-generator',
    'ad-copy-generator',
  ],
  'everyday-education-utilities': [
    'bill-splitter',
    'pomodoro-timer',
    'study-planner',
  ],
  'audio-video-utilities': [
    'audio-cutter',
    'tone-generator',
    'subtitle-converter',
  ],
  'generators': [
    'password-generator',
    'random-picker',
    'instagram-username-generator',
  ],
  'design-utilities': [
    'colour-picker',
    'palette-generator',
    'contrast-checker',
  ],
  'finance-calculators': [
    'emi-calculator',
    'loan-calculator',
    'sip-calculator',
  ],
  'everyday-calculators': [
    'age-calculator',
    'bmi-calculator',
    'electricity-bill-calculator',
  ],
  'geometry-calculators': [
    'area-of-a-circle-calculator',
    'volume-of-a-cylinder-calculator',
    'slope-calculator',
  ],
  'statistics-calculators': [
    'mean-calculator',
    'sample-standard-deviation-calculator',
    'correlation-calculator',
  ],
  'physics-calculators': [
    'ohms-law-calculator',
    'projectile-motion-calculator',
    'kinetic-energy-calculator',
  ],
  'engineering-calculators': [
    'beam-deflection-calculator',
    'gear-ratio-calculator',
    'concrete-mix-calculator',
  ],
  'chemistry-calculators': [
    'molarity-calculator',
    'ph-calculator',
    'dilution-calculator',
  ],
  'business-calculators': [
    'profit-calculator',
    'invoice-calculator',
    'roas-calculator',
  ],
  'electrical-calculators': [
    'solar-panel-calculator',
    'ups-sizing-calculator',
    'energy-consumption-calculator',
  ],
  'cooking-calculators': [
    'pizza-dough-calculator',
    'coffee-ratio-calculator',
    'rice-water-calculator',
  ],
  'sports-calculators': [
    'cricket-run-rate-calculator',
    'marathon-time-calculator',
    'ftp-calculator',
  ],
  'construction-calculators': [
    'cement-calculator',
    'bricks-calculator',
    'house-building-cost-calculator',
  ],
  'automotive-calculators': [
    'fuel-economy-calculator',
    'trip-cost-calculator',
    'car-payment-calculator',
  ],
  'music-calculators': [
    'bpm-calculator',
    'chord-finder-calculator',
    'delay-time-calculator',
  ],
  'photography-calculators': [
    'depth-of-field-calculator',
    'nd-filter-calculator',
    'sunset-golden-hour-calculator',
  ],
  'ecommerce-calculators': [
    'shipping-cost-calculator',
    'volumetric-weight-calculator',
    'profit-margin-calculator',
  ],
  'science-calculators': [
    'gas-law-calculator',
    'primer-calculator',
    'dna-concentration-calculator',
  ],
};

export const Header: React.FC<HeaderProps> = ({
  lang,
  view,
  tools,
  onSetLang,
  onNavigate,
  onSelectCategory,
  onOpenTool,
  onOpenSearch,
  onOpenShortcuts,
  theme,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [activeCatId, setActiveCatId] = useState<ToolFilterGroup>('text');
  const [catSearchQuery, setCatSearchQuery] = useState('');
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollId = useId();
  const t = UI_COPY[lang];
  const rtl = isRtlLang(lang);

  const liveTools = useMemo(() => tools.filter((item) => item.status === 'live'), [tools]);
  const fmt = useMemo(
    () =>
      new Intl.NumberFormat(
        lang === 'ur'
          ? 'ur-PK'
          : lang === 'hi'
            ? 'hi-IN'
            : lang === 'ar'
              ? 'ar'
              : lang === 'bn'
                ? 'bn-BD'
                : 'en-US',
      ),
    [lang],
  );

  const toolBySlugOrId = useMemo(() => {
    const map = new Map<string, BenchToolItem>();
    for (const item of liveTools) {
      map.set(item.id, item);
      map.set(item.slug, item);
    }
    return map;
  }, [liveTools]);

  const categoryCounts = useMemo(() => {
    const counts: Partial<Record<ToolFilterGroup, BenchToolItem[]>> = {};
    for (const cat of TOOL_FILTER_CATEGORIES) {
      counts[cat.id] = liveTools.filter((tool) => getToolFilterGroup(tool) === cat.id);
    }
    return counts;
  }, [liveTools]);

  const popularColumns = useMemo(
    () =>
      TOOL_FILTER_CATEGORIES.map((cat) => {
        const pickedIds = POPULAR_TOOLS_BY_GROUP[cat.id] ?? [];
        const pickedTools = pickedIds
          .map((id) => toolBySlugOrId.get(id))
          .filter((item): item is BenchToolItem => Boolean(item));
        const fallback = pickedTools.length > 0 ? pickedTools : (categoryCounts[cat.id] ?? []).slice(0, 2);
        return {
          cat,
          tools: fallback,
          totalCount: (categoryCounts[cat.id] ?? []).length,
        };
      }),
    [categoryCounts, toolBySlugOrId],
  );

  const activeCategoryMeta =
    TOOL_FILTER_CATEGORIES.find((c) => c.id === activeCatId) ?? TOOL_FILTER_CATEGORIES[0];
  const activeCategoryTools = categoryCounts[activeCatId] ?? [];
  const filteredCategoryTools = useMemo(() => {
    if (!catSearchQuery.trim()) return activeCategoryTools;
    return searchTools(catSearchQuery, activeCategoryTools);
  }, [activeCategoryTools, catSearchQuery]);

  // Shared rAF scroll progress bar directly under header
  useEffect(() => {
    const unregister = benchMotionLoop.registerScroll(
      `header-progress-${scrollId}`,
      ({ progress }) => {
        if (!progressBarRef.current) return;
        const clamped = Math.max(0, Math.min(1, progress));
        progressBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
      },
    );
    return unregister;
  }, [scrollId]);

  // Close popovers on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setToolsMenuOpen(false);
        setCategoriesOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setToolsMenuOpen(false);
        setCategoriesOpen(false);
        setLangMenuOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeAllMenus = () => {
    setToolsMenuOpen(false);
    setCategoriesOpen(false);
    setLangMenuOpen(false);
    setMobileOpen(false);
    setCatSearchQuery('');
  };

  const handleLink = (targetView: PageView, sectionId?: string) => {
    closeAllMenus();
    if (targetView === 'home') {
      onSelectCategory('all');
      if (!sectionId) {
        onNavigate('home');
      }
      return;
    }
    onNavigate(targetView, sectionId);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--tv-ground) 92%, transparent)',
        borderColor: 'rgba(110, 71, 51, 0.22)',
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Custom Crafted Coffee-Brown Logo & Wordmark */}
        <a
          href={`/${lang}/`}
          onClick={(e) => {
            e.preventDefault();
            closeAllMenus();
            onNavigate('home');
          }}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap min-w-0 shrink min-h-[44px]"
          style={{ color: 'var(--tv-heading-ink)' }}
        >
          <span
            className="w-9 h-9 rounded-xl inline-flex items-center justify-center border shrink-0 tv-shortcut-chip"
            style={{
              backgroundColor: 'var(--tv-espresso-card)',
              borderColor: 'var(--tv-espresso-border)',
              color: 'var(--tv-espresso-ink)',
            }}
            dir="ltr"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <rect
                x="3.5"
                y="3.5"
                width="17"
                height="17"
                rx="4.5"
                stroke="#eadbc8"
                strokeOpacity="0.45"
                strokeWidth="1.25"
              />
              <path
                d="M7.5 8.5H16.5M12 8.5V16.5"
                stroke="#fdf6ee"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <circle cx="16.5" cy="15.5" r="1.4" fill="#eadbc8" />
            </svg>
          </span>
          <span
            className="hidden min-[420px]:inline text-lg sm:text-[1.2rem] font-bold tracking-tight transition-opacity group-hover:opacity-85"
            style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-heading-ink)' }}
            dir="ltr"
          >
            {t.brand}
          </span>
        </a>

        {/* Zone 2: Primary Navigation (Tools Mega-Menu + Categories Browser + Word Counter) */}
        <nav className="hidden md:flex items-center gap-2.5 lg:gap-3.5 text-sm font-semibold" aria-label="Primary">
          {/* Smallpdf-Style "Tools" Mega-Menu (Popular Tools Per Category) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setToolsMenuOpen((prev) => !prev);
                setCategoriesOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={toolsMenuOpen}
              aria-haspopup="true"
              className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 tv-control tv-shortcut-chip border"
              style={{
                backgroundColor: toolsMenuOpen ? 'var(--tv-espresso-box)' : 'var(--tv-espresso-card)',
                borderColor: 'var(--tv-espresso-border)',
                color: 'var(--tv-espresso-ink)',
              }}
            >
              <LayoutGrid
                className="w-4 h-4 shrink-0"
                style={{ color: 'var(--tv-espresso-muted)' }}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{t.navHome}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${toolsMenuOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--tv-espresso-muted)' }}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            {toolsMenuOpen && (
              <div
                className="fixed inset-x-4 top-[70px] md:inset-x-auto md:absolute md:start-0 md:top-[calc(100%+10px)] md:w-[min(94vw,880px)] tv-stage p-5 z-50 border max-h-[78vh] overflow-y-auto"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
              >
                <div
                  className="flex items-center justify-between gap-3 pb-3 mb-4 border-b"
                  style={{ borderColor: 'var(--tv-hairline)' }}
                >
                  <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--tv-accent-ink)' }}>
                    {lang === 'ur'
                      ? 'مقبول اوزار زمرے کے لحاظ سے'
                      : lang === 'hi'
                        ? 'श्रेणी के अनुसार लोकप्रिय टूल'
                        : lang === 'ar'
                          ? 'الأدوات الشائعة حسب القسم'
                          : lang === 'bn'
                            ? 'বিভাগ অনুযায়ী জনপ্রিয় টুল'
                            : 'Popular Tools by Category'}
                  </span>
                  <span className="tv-mono text-xs" style={{ color: 'var(--tv-sage-ink)' }}>
                    {lang === 'ur'
                      ? '0 B اپلوڈ · مکمل مفت'
                      : lang === 'hi'
                        ? '0 बाइट अपलोड · हमेशा मुफ़्त'
                        : lang === 'ar'
                          ? '0 بايت مرفوع · مجاني للأبد'
                          : lang === 'bn'
                            ? '0 B আপলোড · চিরকাল ফ্রি'
                            : '0 B Uploaded · Always Free'}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-5">
                  {popularColumns.map(({ cat, tools: popTools, totalCount }) => (
                    <div key={cat.id} className="space-y-2 min-w-0">
                      <div
                        className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b truncate"
                        style={{ color: 'var(--tv-primary-ink)', borderColor: 'var(--tv-hairline)' }}
                      >
                        {loc(cat.label, lang)}
                      </div>
                      <ul className="space-y-1">
                        {popTools.map((tool) => {
                          const href = tool.categorySlug
                            ? `/${lang}/${tool.categorySlug}/${tool.slug}/`
                            : `/${lang}/${tool.slug}/`;
                          return (
                            <li key={tool.id}>
                              <a
                                href={href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  closeAllMenus();
                                  onOpenTool(tool);
                                }}
                                className="tv-control flex items-center gap-2 px-1.5 py-1.5 min-h-[36px] text-xs font-medium transition-colors hover:bg-[var(--tv-surface-lift)]"
                                style={{ color: 'var(--tv-ink)' }}
                              >
                                <ToolIconBadge toolId={tool.id} size="xs" />
                                <span className="truncate">{loc(tool.title, lang)}</span>
                              </a>
                            </li>
                          );
                        })}
                        <li>
                          <a
                            href={`/${lang}/#cat-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              closeAllMenus();
                              onSelectCategory(cat.id);
                            }}
                            className="tv-control flex items-center justify-between px-1.5 py-1.5 min-h-[34px] text-xs font-bold hover:underline"
                            style={{ color: 'var(--tv-accent-ink)' }}
                          >
                            <span>
                              {lang === 'ur'
                                ? `تمام ${fmt.format(totalCount)} دیکھیں`
                                : lang === 'hi'
                                  ? `सभी ${fmt.format(totalCount)} देखें`
                                  : lang === 'ar'
                                    ? `عرض الكل (${fmt.format(totalCount)})`
                                    : lang === 'bn'
                                      ? `সব ${fmt.format(totalCount)}টি দেখুন`
                                      : `View all`}
                            </span>
                            <ArrowRight
                              className={`w-3 h-3 shrink-0 ${rtl ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <button
                    type="button"
                    onClick={() => {
                      closeAllMenus();
                      onSelectCategory('all');
                    }}
                    className="tv-control w-full min-h-[44px] px-4 border text-sm font-bold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--tv-primary)',
                      borderColor: 'var(--tv-primary)',
                      color: 'var(--tv-primary-contrast)',
                    }}
                  >
                    <LayoutGrid className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    <span>
                      {lang === 'ur'
                        ? 'تمام اوزار دیکھیں'
                        : lang === 'hi'
                          ? 'सभी टूल देखें'
                          : lang === 'ar'
                            ? 'عرض جميع الأدوات'
                            : lang === 'bn'
                              ? 'সব টুল দেখুন'
                              : 'View all tools'}
                    </span>
                    <ArrowRight className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Existing Two-Pane Categories Browser Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setCategoriesOpen((prev) => {
                  const next = !prev;
                  if (!next) setCatSearchQuery('');
                  return next;
                });
                setToolsMenuOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
              className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 tv-control tv-shortcut-chip border"
              style={{
                backgroundColor: categoriesOpen ? 'var(--tv-espresso-box)' : 'var(--tv-espresso-card)',
                borderColor: 'var(--tv-espresso-border)',
                color: 'var(--tv-espresso-ink)',
              }}
            >
              <span>{t.navTasks}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--tv-espresso-muted)' }}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            {categoriesOpen && (
              <div
                className="fixed inset-x-4 top-[70px] md:inset-x-auto md:absolute md:start-1/2 md:-translate-x-1/2 md:rtl:translate-x-1/2 md:top-[calc(100%+10px)] md:w-[min(92vw,740px)] tv-stage overflow-hidden z-50 border flex flex-col sm:flex-row"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
              >
                {/* Left Pane: Category List */}
                <div
                  className="sm:w-60 shrink-0 border-b sm:border-b-0 sm:border-e p-2.5 space-y-1 max-h-[220px] sm:max-h-[420px] overflow-y-auto"
                  style={{
                    backgroundColor: 'var(--tv-ground)',
                    borderColor: 'var(--tv-hairline)',
                  }}
                  role="tablist"
                  aria-label={t.navTasks}
                >
                  <button
                    type="button"
                    onClick={() => {
                      closeAllMenus();
                      onSelectCategory('all');
                    }}
                    className="tv-control w-full min-h-[38px] px-2.5 py-1.5 text-start flex items-center justify-between gap-2 text-xs font-bold transition-colors"
                    style={{ backgroundColor: 'var(--tv-surface-lift)', color: 'var(--tv-accent-ink)' }}
                  >
                    <span className="truncate">
                      {lang === 'ur'
                        ? 'تمام زمرے'
                        : lang === 'hi'
                          ? 'सभी श्रेणियाँ'
                          : lang === 'ar'
                            ? 'جميع الفئات'
                            : lang === 'bn'
                              ? 'সব বিভাগ'
                              : 'All categories'}
                    </span>
                    <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${rtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                  {TOOL_FILTER_CATEGORIES.map((cat) => {
                    const count = (categoryCounts[cat.id] ?? []).length;
                    const isSelected = activeCatId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => {
                          setActiveCatId(cat.id);
                          setCatSearchQuery('');
                        }}
                        className="tv-control w-full min-h-[38px] px-2.5 py-1.5 text-start flex items-center justify-between gap-2 text-xs font-semibold transition-colors"
                        style={{
                          backgroundColor: isSelected ? 'var(--tv-primary)' : 'transparent',
                          color: isSelected ? 'var(--tv-primary-contrast)' : 'var(--tv-ink)',
                        }}
                      >
                        <span className="truncate">{loc(cat.label, lang)}</span>
                        <span
                          className="tv-mono text-[11px] shrink-0"
                          style={{
                            color: isSelected ? 'var(--tv-primary-contrast)' : 'var(--tv-ink-muted)',
                            opacity: isSelected ? 0.9 : 0.85,
                          }}
                        >
                          {fmt.format(count)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right Pane: Selected Category's Tools List */}
                <div className="flex-1 min-w-0 p-3.5 flex flex-col gap-3">
                  <div
                    className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b"
                    style={{ borderColor: 'var(--tv-hairline)' }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-bold truncate" style={{ color: 'var(--tv-ink)' }}>
                        {loc(activeCategoryMeta.label, lang)}
                      </span>
                      <span
                        className="tv-mono text-[11px] px-2 py-0.5 rounded border shrink-0"
                        style={{
                          backgroundColor: 'var(--tv-ground)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-sage-ink)',
                        }}
                      >
                        {fmt.format(activeCategoryTools.length)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const target = activeCatId;
                        closeAllMenus();
                        onSelectCategory(target);
                      }}
                      className="tv-control min-h-[32px] px-2.5 text-xs font-semibold border transition-colors hover:border-[var(--tv-accent)] shrink-0"
                      style={{
                        backgroundColor: 'var(--tv-ground)',
                        borderColor: 'var(--tv-hairline)',
                        color: 'var(--tv-accent-ink)',
                      }}
                    >
                      {lang === 'ur'
                        ? 'مکمل زمرہ دیکھیں'
                        : lang === 'hi'
                          ? 'श्रेणी देखें'
                          : lang === 'ar'
                            ? 'عرض القسم'
                            : lang === 'bn'
                              ? 'বিভাগ দেখুন'
                              : 'View category'}
                    </button>
                  </div>

                  {activeCategoryTools.length > 8 && (
                    <div className="relative flex items-center">
                      <Search
                        className="w-3.5 h-3.5 absolute start-3 pointer-events-none"
                        style={{ color: 'var(--tv-accent-ink)' }}
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={catSearchQuery}
                        onChange={(e) => setCatSearchQuery(e.target.value)}
                        placeholder={
                          lang === 'ur'
                            ? `${loc(activeCategoryMeta.label, lang)} میں تلاش کریں...`
                            : lang === 'hi'
                              ? `${loc(activeCategoryMeta.label, lang)} में खोजें...`
                              : lang === 'ar'
                                ? `ابحث في ${loc(activeCategoryMeta.label, lang)}...`
                                : lang === 'bn'
                                  ? `${loc(activeCategoryMeta.label, lang)}-এ খুঁজুন...`
                                  : `Filter ${loc(activeCategoryMeta.label, lang).toLowerCase()}...`
                        }
                        aria-label={
                          lang === 'ur'
                            ? `${loc(activeCategoryMeta.label, lang)} میں تلاش کریں`
                            : lang === 'bn'
                              ? `${loc(activeCategoryMeta.label, lang)}-এ খুঁজুন`
                              : `Filter ${loc(activeCategoryMeta.label, lang)}`
                        }
                        className="tv-control w-full min-h-[36px] ps-8 pe-3 border text-xs bg-transparent"
                        style={{
                          backgroundColor: 'var(--tv-ground)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      />
                    </div>
                  )}

                  <div className="max-h-[310px] overflow-y-auto pe-1 space-y-1">
                    {filteredCategoryTools.length > 0 ? (
                      filteredCategoryTools.map((tool) => {
                        const href = tool.categorySlug
                          ? `/${lang}/${tool.categorySlug}/${tool.slug}/`
                          : `/${lang}/${tool.slug}/`;
                        const isActiveTool =
                          view === tool.id || view === `${tool.categorySlug}/${tool.slug}`;
                        return (
                          <a
                            key={tool.id}
                            href={href}
                            onClick={(e) => {
                              e.preventDefault();
                              closeAllMenus();
                              onOpenTool(tool);
                            }}
                            className="tv-control flex items-center justify-between gap-2.5 px-2.5 py-2 min-h-[40px] border transition-colors hover:border-[var(--tv-accent)]"
                            style={{
                              backgroundColor: isActiveTool
                                ? 'var(--tv-surface-lift)'
                                : 'var(--tv-ground)',
                              borderColor: isActiveTool ? 'var(--tv-accent)' : 'var(--tv-hairline)',
                              color: isActiveTool ? 'var(--tv-accent-ink)' : 'var(--tv-ink)',
                            }}
                          >
                            <span className="flex items-center gap-2.5 min-w-0">
                              <ToolIconBadge toolId={tool.id} size="xs" />
                              <span className="text-xs font-semibold truncate">{loc(tool.title, lang)}</span>
                            </span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 ${rtl ? 'rotate-180' : ''}`}
                              style={{ color: 'var(--tv-accent-ink)' }}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })
                    ) : (
                      <p className="text-xs py-6 text-center" style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur'
                          ? 'اس زمرے میں کوئی آلہ نہیں ملا۔'
                          : lang === 'hi'
                            ? 'इस श्रेणी में कोई टूल नहीं मिला।'
                            : lang === 'ar'
                              ? 'لم يتم العثور على أدوات مطابقة في هذا القسم.'
                              : lang === 'bn'
                                ? 'এই বিভাগে কোনো মিল পাওয়া যায়নি।'
                                : 'No tools matched that filter.'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href={`/${lang}/word-counter/`}
            onClick={(e) => {
              e.preventDefault();
              handleLink('word-counter');
            }}
            className="min-h-[40px] px-1.5 inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors hover:opacity-80"
            style={{
              color: view === 'word-counter' ? 'var(--tv-heading-ink)' : 'var(--tv-heading-accent)',
              borderColor: view === 'word-counter' ? 'var(--tv-heading-ink)' : 'transparent',
            }}
          >
            {t.navCounter}
          </a>
        </nav>

        {/* Zone 3: Search | Shortcuts | Languages | Mobile Menu (Deep Espresso Embossed Tiles) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Light / Dark Theme Switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
            aria-pressed={theme === 'dark'}
            className="tv-control tv-shortcut-chip inline-flex items-center justify-center min-h-[40px] w-10 min-w-[40px] border text-xs font-bold"
            style={{
              backgroundColor: 'var(--tv-espresso-card)',
              borderColor: 'var(--tv-espresso-border)',
              color: 'var(--tv-espresso-ink)',
            }}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            )}
          </button>

          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => {
              closeAllMenus();
              onOpenSearch();
            }}
            aria-label={t.searchTriggerLabel}
            className="tv-control tv-shortcut-chip inline-flex items-center justify-center gap-1.5 min-h-[40px] w-10 sm:w-auto sm:min-w-[40px] px-0 sm:px-3 border text-xs font-semibold whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--tv-espresso-card)',
              borderColor: 'var(--tv-espresso-border)',
              color: 'var(--tv-espresso-ink)',
            }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-espresso-muted)' }} strokeWidth={2} aria-hidden="true" />
            <span className="hidden xl:inline">{t.searchTriggerLabel}</span>
            <kbd
              className="tv-mono hidden xl:inline-block px-1.5 py-0.5 text-[11px] rounded border"
              style={{
                backgroundColor: 'var(--tv-espresso-box)',
                borderColor: 'var(--tv-espresso-border)',
                color: 'var(--tv-espresso-muted)',
              }}
              dir="ltr"
            >
              {t.searchShortcutHint}
            </kbd>
          </button>

          {/* Keyboard Shortcuts Help Button (?) */}
          <button
            type="button"
            onClick={() => {
              closeAllMenus();
              onOpenShortcuts();
            }}
            aria-label={
              lang === 'ur'
                ? 'کی بورڈ شارٹ کٹس'
                : lang === 'bn'
                  ? 'কীবোর্ড শর্টকাট'
                  : 'Keyboard Shortcuts'
            }
            title={
              lang === 'ur'
                ? 'کی بورڈ شارٹ کٹس (?)'
                : lang === 'bn'
                  ? 'কীবোর্ড শর্টকাট (?)'
                  : 'Keyboard Shortcuts (?)'
            }
            className="tv-control tv-shortcut-chip inline-flex items-center justify-center min-h-[40px] w-10 min-w-[40px] border text-xs font-bold"
            style={{
              backgroundColor: 'var(--tv-espresso-card)',
              borderColor: 'var(--tv-espresso-border)',
              color: 'var(--tv-espresso-ink)',
            }}
          >
            ?
          </button>

          {/* Languages Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setToolsMenuOpen(false);
                setCategoriesOpen(false);
              }}
              aria-expanded={langMenuOpen}
              aria-haspopup="true"
              aria-label={t.switchLangAria}
              className="tv-control tv-shortcut-chip inline-flex items-center justify-center gap-1.5 min-h-[40px] w-10 sm:w-auto sm:min-w-[40px] px-0 sm:px-3 border text-xs font-semibold whitespace-nowrap shrink-0"
              style={{
                backgroundColor: langMenuOpen ? 'var(--tv-espresso-box)' : 'var(--tv-espresso-card)',
                borderColor: 'var(--tv-espresso-border)',
                color: 'var(--tv-espresso-ink)',
              }}
            >
              <Globe className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-espresso-muted)' }} strokeWidth={2} aria-hidden="true" />
              <span className="hidden sm:inline">{t.langName}</span>
            </button>

            {langMenuOpen && (
              <div
                className="fixed inset-x-3 top-[68px] sm:inset-x-auto sm:absolute sm:end-0 sm:top-[calc(100%+10px)] sm:w-[360px] tv-stage p-3.5 z-50 border space-y-3"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
              >
                <div className="flex items-center justify-between px-1 pb-2 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <span className="tv-smallcaps text-[11px]" style={{ color: 'var(--tv-accent-ink)' }}>
                    {t.langMenuSummary}
                  </span>
                  <span className="tv-mono text-[11px]" style={{ color: 'var(--tv-ink-muted)' }}>
                    {fmt.format(30)}
                  </span>
                </div>

                {/* Live & Draft Languages (English, اردو, हिन्दी, العربية) */}
                <div className="grid grid-cols-2 gap-2 max-h-[62vh] overflow-y-auto pe-1">
                  {PLANNED_LANGUAGES.filter((l) => l.status === 'live' || l.status === 'draft').map((item) => {
                    const active = lang === item.code;
                    const isDraft = item.status === 'draft';
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          onSetLang(item.code as Lang);
                          setLangMenuOpen(false);
                        }}
                        className="tv-control min-h-[44px] px-3 py-2 border text-start flex items-center justify-between gap-2 transition-colors"
                        style={{
                          backgroundColor: active ? 'var(--tv-primary)' : 'var(--tv-ground)',
                          borderColor: active ? 'var(--tv-primary)' : 'var(--tv-hairline)',
                          color: active ? 'var(--tv-primary-contrast)' : 'var(--tv-ink)',
                        }}
                      >
                        <span className="text-xs font-bold flex items-center gap-1.5" dir={item.dir ?? 'ltr'}>
                          {item.endonym}
                          {isDraft && (
                            <span
                              className="text-[9px] font-semibold uppercase tracking-wider px-1 py-0.2 rounded"
                              style={{
                                backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'var(--tv-surface-lift)',
                                color: active ? 'var(--tv-primary-contrast)' : 'var(--tv-gold-ink)',
                              }}
                            >
                              {t.langDraftBadge}
                            </span>
                          )}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>

                {/* Honest 26 Planned Languages ("Soon") */}
                <div className="max-h-52 overflow-y-auto pe-1 mt-2">
                  <div className="grid grid-cols-2 gap-1.5">
                    {PLANNED_LANGUAGES.filter((l) => l.status === 'soon').map((item) => (
                      <div
                        key={item.code}
                        className="tv-control px-2.5 py-2 border flex items-center justify-between gap-1.5 text-xs"
                        style={{
                          backgroundColor: 'var(--tv-surface-lift)',
                          borderColor: 'var(--tv-hairline)',
                          color: 'var(--tv-ink-muted)',
                        }}
                      >
                        <span className="truncate font-medium" dir={item.dir ?? 'ltr'}>
                          {item.endonym}
                        </span>
                        <span
                          className="text-[10px] font-semibold uppercase tracking-wider shrink-0 px-1.5 py-0.5 rounded"
                          style={{
                            backgroundColor: 'var(--tv-surface)',
                            color: 'var(--tv-ink-faint)',
                          }}
                        >
                          {t.langSoonBadge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Drawer Trigger (shown only below md) */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setToolsMenuOpen(false);
              setCategoriesOpen(false);
              setLangMenuOpen(false);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="tv-control tv-shortcut-chip md:hidden inline-flex items-center justify-center min-h-[40px] w-10 border shrink-0"
            style={{
              backgroundColor: mobileOpen ? 'var(--tv-espresso-box)' : 'var(--tv-espresso-card)',
              borderColor: 'var(--tv-espresso-border)',
              color: 'var(--tv-espresso-ink)',
            }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Thin Scroll Progress Bar directly under header */}
      <div
        className="h-[2.5px] w-full overflow-hidden"
        style={{ backgroundColor: 'rgba(110, 71, 51, 0.14)' }}
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full"
          style={{
            backgroundColor: 'var(--tv-heading-ink)',
            transformOrigin: rtl ? 'right center' : 'left center',
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Mobile Navigation Drawer (< md) */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-4 max-h-[78vh] overflow-y-auto"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-hairline)',
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`/${lang}/`}
              onClick={(e) => {
                e.preventDefault();
                handleLink('home');
              }}
              className="tv-control min-h-[44px] px-3 text-xs font-semibold border flex items-center justify-center gap-1.5"
              style={{
                backgroundColor: view === 'home' ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.navHome}</span>
            </a>
            <a
              href={`/${lang}/word-counter/`}
              onClick={(e) => {
                e.preventDefault();
                handleLink('word-counter');
              }}
              className="tv-control min-h-[44px] px-3 text-xs font-semibold border flex items-center justify-center"
              style={{
                backgroundColor: view === 'word-counter' ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              {t.navCounter}
            </a>
          </div>

          {/* Mobile Popular Picks */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--tv-accent-ink)' }}>
              {lang === 'ur'
                ? 'مقبول اوزار'
                : lang === 'hi'
                  ? 'लोकप्रिय टूल'
                  : lang === 'ar'
                    ? 'الأدوات الشائعة'
                    : lang === 'bn'
                      ? 'জনপ্রিয় টুল'
                      : 'Popular Tools'}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {['pdf-merger', 'image-compressor', 'json-formatter', 'calculator'].map((id) => {
                const tool = toolBySlugOrId.get(id);
                if (!tool) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      closeAllMenus();
                      onOpenTool(tool);
                    }}
                    className="tv-control min-h-[40px] px-2.5 border flex items-center gap-2 text-xs font-medium text-start"
                    style={{
                      backgroundColor: 'var(--tv-ground)',
                      borderColor: 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <ToolIconBadge toolId={tool.id} size="xs" />
                    <span className="truncate">{loc(tool.title, lang)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Interactive Category Selector + Selected Category Tool List */}
          <div className="space-y-2.5 pt-1 border-t" style={{ borderColor: 'var(--tv-hairline)' }}>
            <div className="flex items-center justify-between gap-2 pt-1">
              <label htmlFor="mobile-category-select" className="text-xs font-bold" style={{ color: 'var(--tv-ink)' }}>
                {t.navTasks}
              </label>
              <button
                type="button"
                onClick={() => {
                  const target = activeCatId;
                  closeAllMenus();
                  onSelectCategory(target);
                }}
                className="text-xs font-semibold underline"
                style={{ color: 'var(--tv-accent-ink)' }}
              >
                {lang === 'ur'
                  ? 'زمرہ کھولیں'
                  : lang === 'hi'
                    ? 'श्रेणी देखें'
                    : lang === 'ar'
                      ? 'عرض القسم'
                      : lang === 'bn'
                        ? 'বিভাগ দেখুন'
                        : 'View category'}
              </button>
            </div>

            <select
              id="mobile-category-select"
              value={activeCatId}
              onChange={(e) => {
                setActiveCatId(e.target.value as ToolFilterGroup);
                setCatSearchQuery('');
              }}
              className="tv-control w-full min-h-[42px] px-3 border text-xs font-semibold"
              style={{
                backgroundColor: 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            >
              {TOOL_FILTER_CATEGORIES.map((cat) => {
                const count = (categoryCounts[cat.id] ?? []).length;
                return (
                  <option key={cat.id} value={cat.id}>
                    {loc(cat.label, lang)} ({fmt.format(count)})
                  </option>
                );
              })}
            </select>

            {activeCategoryTools.length > 8 && (
              <div className="relative flex items-center">
                <Search
                  className="w-3.5 h-3.5 absolute start-3 pointer-events-none"
                  style={{ color: 'var(--tv-accent-ink)' }}
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={catSearchQuery}
                  onChange={(e) => setCatSearchQuery(e.target.value)}
                  placeholder={
                    lang === 'ur'
                      ? `${loc(activeCategoryMeta.label, lang)} میں تلاش کریں...`
                      : lang === 'hi'
                        ? `${loc(activeCategoryMeta.label, lang)} में खोजें...`
                        : lang === 'ar'
                          ? `ابحث في ${loc(activeCategoryMeta.label, lang)}...`
                          : lang === 'bn'
                            ? `${loc(activeCategoryMeta.label, lang)}-এ খুঁজুন...`
                            : `Filter ${loc(activeCategoryMeta.label, lang).toLowerCase()}...`
                  }
                  className="tv-control w-full min-h-[38px] ps-8 pe-3 border text-xs bg-transparent"
                  style={{
                    backgroundColor: 'var(--tv-ground)',
                    borderColor: 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                />
              </div>
            )}

            <div className="space-y-1.5 max-h-52 overflow-y-auto pe-1">
              {filteredCategoryTools.map((tool) => {
                const href = tool.categorySlug
                  ? `/${lang}/${tool.categorySlug}/${tool.slug}/`
                  : `/${lang}/${tool.slug}/`;
                return (
                  <a
                    key={tool.id}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      closeAllMenus();
                      onOpenTool(tool);
                    }}
                    className="tv-control min-h-[42px] px-2.5 py-2 border flex items-center justify-between gap-2 text-xs font-medium"
                    style={{
                      backgroundColor: 'var(--tv-ground)',
                      borderColor: 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <ToolIconBadge toolId={tool.id} size="xs" />
                      <span className="truncate">{loc(tool.title, lang)}</span>
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 ${rtl ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--tv-accent-ink)' }}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
