import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Globe,
  LayoutGrid,
  Menu,
  Moon,
  Palette,
  Search,
  Sun,
  X,
} from 'lucide-react';
import {
  PLANNED_LANGUAGES,
  THEME_OPTIONS,
  TOOL_FILTER_CATEGORIES,
  UI_COPY,
  getToolFilterGroup,
  searchTools,
  type BenchToolItem,
  type Lang,
  type PageView,
  type ThemeMode,
  type ThemePalette,
  type ToolFilterGroup,
} from '../data/benchData';
import { benchMotionLoop } from '../lib/motionLoop';
import { ToolIconBadge } from './ToolIconBadge';

interface HeaderProps {
  lang: Lang;
  theme: ThemeMode;
  palette: ThemePalette;
  view: PageView;
  tools: BenchToolItem[];
  onSetLang: (nextLang: Lang) => void;
  onToggleTheme: () => void;
  onSelectPalette: (nextPalette: ThemePalette) => void;
  onNavigate: (view: PageView, sectionId?: string) => void;
  onSelectCategory: (category: 'all' | ToolFilterGroup) => void;
  onOpenTool: (tool: BenchToolItem) => void;
  onOpenSearch: () => void;
  onOpenShortcuts: () => void;
}

/**
 * Curated most-popular picks shown inside the Smallpdf-style "Tools" mega-menu.
 * Each category column shows 2-3 headline tools + a "View all" link to the full category.
 */
const POPULAR_TOOLS_BY_GROUP: Record<ToolFilterGroup, string[]> = {
  text: ['word-counter', 'case-converter', 'text-cleaner'],
  pdf: ['pdf-merger', 'pdf-splitter', 'pdf-to-image'],
  image: ['image-compressor', 'image-resizer', 'image-format-converter'],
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
};

export const Header: React.FC<HeaderProps> = ({
  lang,
  theme,
  palette,
  view,
  tools,
  onSetLang,
  onToggleTheme,
  onSelectPalette,
  onNavigate,
  onSelectCategory,
  onOpenTool,
  onOpenSearch,
  onOpenShortcuts,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsMenuOpen, setToolsMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [activeCatId, setActiveCatId] = useState<ToolFilterGroup>('text');
  const [catSearchQuery, setCatSearchQuery] = useState('');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollId = useId();
  const t = UI_COPY[lang];

  const liveTools = useMemo(() => tools.filter((item) => item.status === 'live'), [tools]);
  const activeThemeOption = THEME_OPTIONS.find((item) => item.id === palette) ?? THEME_OPTIONS[0];
  const fmt = useMemo(() => new Intl.NumberFormat(lang === 'ur' ? 'ur-PK' : 'en-US'), [lang]);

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
        setThemeMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setToolsMenuOpen(false);
        setCategoriesOpen(false);
        setThemeMenuOpen(false);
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
    setThemeMenuOpen(false);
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
        borderColor: 'var(--tv-hairline)',
      }}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Zone 1: Brand Lockup */}
        <a
          href={`/${lang}/`}
          onClick={(e) => {
            e.preventDefault();
            closeAllMenus();
            onNavigate('home');
          }}
          className="inline-flex items-center gap-2 whitespace-nowrap min-w-0 shrink min-h-[44px]"
          style={{ color: 'var(--tv-ink)' }}
        >
          <span
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center font-bold text-base shrink-0"
            style={{
              backgroundColor: 'var(--tv-primary)',
              color: 'var(--tv-primary-contrast)',
              fontFamily: 'var(--tv-font-display)',
            }}
            dir="ltr"
            aria-hidden="true"
          >
            T
          </span>
          <span
            className="text-base sm:text-lg font-bold tracking-tight"
            style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-ink)' }}
            dir="ltr"
          >
            {t.brand}
          </span>
        </a>

        {/* Zone 2: Primary Navigation (Tools Mega-Menu + Categories Browser + Word Counter) */}
        <nav className="hidden md:flex items-center gap-3 lg:gap-4 text-sm font-semibold" aria-label="Primary">
          {/* Smallpdf-Style "Tools" Mega-Menu (Popular Tools Per Category) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setToolsMenuOpen((prev) => !prev);
                setCategoriesOpen(false);
                setThemeMenuOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={toolsMenuOpen}
              aria-haspopup="true"
              className="min-h-[40px] px-3 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 tv-control border transition-colors"
              style={{
                backgroundColor: toolsMenuOpen ? 'var(--tv-primary)' : 'var(--tv-surface)',
                borderColor: toolsMenuOpen ? 'var(--tv-primary)' : 'var(--tv-hairline-strong)',
                color: toolsMenuOpen ? 'var(--tv-primary-contrast)' : 'var(--tv-ink)',
              }}
            >
              <LayoutGrid
                className="w-4 h-4 shrink-0"
                style={{ color: toolsMenuOpen ? 'var(--tv-primary-contrast)' : 'var(--tv-accent-ink)' }}
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{t.navHome}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${toolsMenuOpen ? 'rotate-180' : ''}`}
                style={{ color: toolsMenuOpen ? 'var(--tv-primary-contrast)' : 'var(--tv-ink-muted)' }}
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
                    {lang === 'ur' ? 'مقبول اوزار زمرے کے لحاظ سے' : 'Popular Tools by Category'}
                  </span>
                  <span className="tv-mono text-xs" style={{ color: 'var(--tv-sage-ink)' }}>
                    {lang === 'ur' ? '0 B اپلوڈ · مکمل مفت' : '0 B Uploaded · Always Free'}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-5">
                  {popularColumns.map(({ cat, tools: popTools, totalCount }) => (
                    <div key={cat.id} className="space-y-2 min-w-0">
                      <div
                        className="text-[11px] font-bold uppercase tracking-wider pb-1 border-b truncate"
                        style={{ color: 'var(--tv-primary-ink)', borderColor: 'var(--tv-hairline)' }}
                      >
                        {cat.label[lang]}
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
                                <span className="truncate">{tool.title[lang]}</span>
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
                              {lang === 'ur' ? `تمام ${fmt.format(totalCount)} دیکھیں` : `View all`}
                            </span>
                            <ArrowRight
                              className={`w-3 h-3 shrink-0 ${lang === 'ur' ? 'rotate-180' : ''}`}
                              aria-hidden="true"
                            />
                          </a>
                        </li>
                      </ul>
                    </div>
                  ))}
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
                setThemeMenuOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
              className="min-h-[40px] px-3 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 tv-control border transition-colors"
              style={{
                backgroundColor: categoriesOpen ? 'var(--tv-primary)' : 'var(--tv-surface)',
                borderColor: categoriesOpen ? 'var(--tv-primary)' : 'var(--tv-hairline-strong)',
                color: categoriesOpen ? 'var(--tv-primary-contrast)' : 'var(--tv-ink)',
              }}
            >
              <span>{t.navTasks}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`}
                style={{ color: categoriesOpen ? 'var(--tv-primary-contrast)' : 'var(--tv-accent-ink)' }}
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
                        <span className="truncate">{cat.label[lang]}</span>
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
                        {activeCategoryMeta.label[lang]}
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
                      {lang === 'ur' ? 'مکمل زمرہ دیکھیں' : 'View category'}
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
                            ? `${activeCategoryMeta.label[lang]} میں تلاش کریں...`
                            : `Filter ${activeCategoryMeta.label[lang].toLowerCase()}...`
                        }
                        aria-label={
                          lang === 'ur'
                            ? `${activeCategoryMeta.label[lang]} میں تلاش کریں`
                            : `Filter ${activeCategoryMeta.label[lang]}`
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
                              <span className="text-xs font-semibold truncate">{tool.title[lang]}</span>
                            </span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 shrink-0 ${lang === 'ur' ? 'rotate-180' : ''}`}
                              style={{ color: 'var(--tv-accent-ink)' }}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          </a>
                        );
                      })
                    ) : (
                      <p className="text-xs py-6 text-center" style={{ color: 'var(--tv-ink-muted)' }}>
                        {lang === 'ur' ? 'اس زمرے میں کوئی آلہ نہیں ملا۔' : 'No tools matched that filter.'}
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
            className="min-h-[40px] px-1 inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors"
            style={{
              color: view === 'word-counter' ? 'var(--tv-ink)' : 'var(--tv-ink-muted)',
              borderColor: view === 'word-counter' ? 'var(--tv-accent)' : 'transparent',
            }}
          >
            {t.navCounter}
          </a>
        </nav>

        {/* Zone 3: Search | Theme Popover | Light/Dark Toggle | Languages | Mobile Menu */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => {
              closeAllMenus();
              onOpenSearch();
            }}
            aria-label={t.searchTriggerLabel}
            className="tv-control inline-flex items-center justify-center gap-1.5 min-h-[40px] w-9 sm:w-auto sm:min-w-[40px] px-0 sm:px-2.5 lg:px-3 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={1.85} aria-hidden="true" />
            <span className="hidden xl:inline">{t.searchTriggerLabel}</span>
            <kbd
              className="tv-mono hidden xl:inline-block px-1.5 py-0.5 text-[11px] rounded border"
              style={{
                backgroundColor: 'var(--tv-surface-lift)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink-muted)',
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
            aria-label={lang === 'ur' ? 'کی بورڈ شارٹ کٹس' : 'Keyboard Shortcuts'}
            title={lang === 'ur' ? 'کی بورڈ شارٹ کٹس (?)' : 'Keyboard Shortcuts (?)'}
            className="tv-control inline-flex items-center justify-center min-h-[40px] w-9 min-w-[40px] border text-xs font-bold transition-colors hover:border-[var(--tv-accent)]"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            ?
          </button>

          {/* Compact Swatch Popover Theme Switcher (preserved strictly per §0) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen((prev) => !prev);
                setToolsMenuOpen(false);
                setCategoriesOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={themeMenuOpen}
              aria-haspopup="true"
              aria-label={t.switchThemeAria}
              className="tv-control inline-flex items-center justify-center gap-2 min-h-[40px] w-9 sm:w-auto sm:min-w-[40px] px-0 sm:px-2.5 lg:px-3 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: themeMenuOpen ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
                borderColor: themeMenuOpen ? 'var(--tv-accent)' : 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <Palette className="w-4 h-4 shrink-0 sm:hidden" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={1.85} aria-hidden="true" />
              <span
                className="hidden sm:inline-flex items-center -space-x-1 shrink-0"
                aria-hidden="true"
              >
                <span
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: activeThemeOption.swatches[1], borderColor: 'var(--tv-hairline-strong)' }}
                />
                <span
                  className="w-3 h-3 rounded-full border"
                  style={{ backgroundColor: activeThemeOption.swatches[3], borderColor: 'var(--tv-hairline-strong)' }}
                />
              </span>
              <span className="hidden lg:inline">{activeThemeOption.name[lang]}</span>
              <ChevronDown
                className={`hidden sm:inline w-3.5 h-3.5 transition-transform ${themeMenuOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--tv-ink-muted)' }}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            {themeMenuOpen && (
              <div
                className="fixed inset-x-3 top-[68px] sm:inset-x-auto sm:absolute sm:end-0 sm:top-[calc(100%+10px)] sm:w-64 tv-stage p-3 z-50 border space-y-2.5"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
                role="menu"
                aria-label={t.themesLabel}
              >
                <div className="flex items-center justify-between gap-2 px-1">
                  <span className="text-xs font-bold" style={{ color: 'var(--tv-ink)' }}>
                    {lang === 'ur' ? 'تھیم اور موڈ' : 'Theme'}
                  </span>
                  <div
                    className="inline-flex items-center p-0.5 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--tv-ground)',
                      borderColor: 'var(--tv-hairline)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (theme !== 'light') onToggleTheme();
                      }}
                      aria-pressed={theme === 'light'}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors"
                      style={{
                        backgroundColor: theme === 'light' ? 'var(--tv-primary)' : 'transparent',
                        color: theme === 'light' ? 'var(--tv-primary-contrast)' : 'var(--tv-ink-muted)',
                      }}
                    >
                      <Sun className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                      <span>{t.themeLight}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (theme !== 'dark') onToggleTheme();
                      }}
                      aria-pressed={theme === 'dark'}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors"
                      style={{
                        backgroundColor: theme === 'dark' ? 'var(--tv-primary)' : 'transparent',
                        color: theme === 'dark' ? 'var(--tv-primary-contrast)' : 'var(--tv-ink-muted)',
                      }}
                    >
                      <Moon className="w-3 h-3" strokeWidth={2} aria-hidden="true" />
                      <span>{t.themeDark}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {THEME_OPTIONS.map((opt) => {
                    const selected = opt.id === palette;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          onSelectPalette(opt.id);
                          setThemeMenuOpen(false);
                        }}
                        className="tv-control w-full text-start p-2.5 border space-y-2 transition-colors hover:border-[var(--tv-accent)]"
                        style={{
                          backgroundColor: selected ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                          borderColor: selected ? 'var(--tv-accent)' : 'var(--tv-hairline)',
                          color: 'var(--tv-ink)',
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold">{opt.name[lang]}</span>
                          {selected && (
                            <Check
                              className="w-4 h-4 shrink-0"
                              style={{ color: 'var(--tv-accent-ink)' }}
                              strokeWidth={2.25}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <div className="grid grid-cols-6 gap-1 h-3 rounded overflow-hidden" aria-hidden="true">
                          {opt.swatches.map((hex, i) => (
                            <span
                              key={i}
                              className="h-full w-full rounded-[3px] border"
                              style={{
                                backgroundColor: hex,
                                borderColor: 'rgba(128, 128, 128, 0.22)',
                              }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 1-Click Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.switchPolarityAria}
            title={theme === 'light' ? t.themeDark : t.themeLight}
            className="tv-control inline-flex items-center justify-center min-h-[40px] w-9 sm:w-auto sm:min-w-[40px] px-0 sm:px-2.5 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={1.85} aria-hidden="true" />
            )}
          </button>

          {/* Languages Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setToolsMenuOpen(false);
                setCategoriesOpen(false);
                setThemeMenuOpen(false);
              }}
              aria-expanded={langMenuOpen}
              aria-haspopup="true"
              aria-label={t.switchLangAria}
              className="tv-control inline-flex items-center justify-center gap-1.5 min-h-[40px] w-9 sm:w-auto sm:min-w-[40px] px-0 sm:px-2.5 lg:px-3 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: langMenuOpen ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
                borderColor: langMenuOpen ? 'var(--tv-accent)' : 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <Globe className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={1.85} aria-hidden="true" />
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
                    {lang === 'ur' ? 'زبانیں (2 فعال · 28 جلد)' : 'Languages (2 Live · 28 Soon)'}
                  </span>
                  <span className="tv-mono text-[11px]" style={{ color: 'var(--tv-ink-muted)' }}>
                    30
                  </span>
                </div>

                {/* Live Languages (English & اردو) */}
                <div className="grid grid-cols-2 gap-2">
                  {PLANNED_LANGUAGES.filter((l) => l.status === 'live').map((item) => {
                    const active = lang === item.code;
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
                        <span className="text-xs font-bold" dir={item.dir ?? 'ltr'}>
                          {item.endonym}
                        </span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2.5} aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>

                {/* Honest 28 Planned Languages ("Soon") */}
                <div className="max-h-60 overflow-y-auto pe-1">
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
              setThemeMenuOpen(false);
              setLangMenuOpen(false);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="tv-control md:hidden inline-flex items-center justify-center min-h-[40px] w-9 border shrink-0"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Thin Scroll Progress Bar directly under header */}
      <div
        className="h-[2.5px] w-full overflow-hidden"
        style={{ backgroundColor: 'var(--tv-hairline)' }}
        aria-hidden="true"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full"
          style={{
            backgroundColor: 'var(--tv-accent)',
            transformOrigin: lang === 'ur' ? 'right center' : 'left center',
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
              {lang === 'ur' ? 'مقبول اوزار' : 'Popular Tools'}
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
                    <span className="truncate">{tool.title[lang]}</span>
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
                {lang === 'ur' ? 'زمرہ کھولیں' : 'View category'}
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
                    {cat.label[lang]} ({fmt.format(count)})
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
                      ? `${activeCategoryMeta.label[lang]} میں تلاش کریں...`
                      : `Filter ${activeCategoryMeta.label[lang].toLowerCase()}...`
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
                      <span className="truncate">{tool.title[lang]}</span>
                    </span>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 ${lang === 'ur' ? 'rotate-180' : ''}`}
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
