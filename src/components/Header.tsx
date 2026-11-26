import React, { useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Globe,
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
  type BenchToolItem,
  type Lang,
  type PageView,
  type ThemeMode,
  type ThemePalette,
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
  onOpenTool: (tool: BenchToolItem) => void;
  onOpenSearch: () => void;
}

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
  onOpenTool,
  onOpenSearch,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const scrollId = useId();
  const t = UI_COPY[lang];

  const liveTools = tools.filter((item) => item.status === 'live');
  const activeThemeOption = THEME_OPTIONS.find((item) => item.id === palette) ?? THEME_OPTIONS[0];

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
        setMegaOpen(false);
        setThemeMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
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
    setMegaOpen(false);
    setThemeMenuOpen(false);
    setLangMenuOpen(false);
    setMobileOpen(false);
  };

  const handleLink = (targetView: PageView, sectionId?: string) => {
    closeAllMenus();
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
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 h-16 flex items-center justify-between gap-1.5 sm:gap-4">
        {/* Brand Lockup: Burgundy "T" mark + Toolverse + FREE BROWSER TOOLS */}
        <a
          href={`/${lang}/`}
          onClick={(e) => {
            e.preventDefault();
            handleLink('home');
          }}
          className="inline-flex items-center gap-1.5 min-[390px]:gap-2 sm:gap-2.5 whitespace-nowrap min-w-0 shrink min-h-[44px]"
          style={{ color: 'var(--tv-ink)' }}
        >
          <span
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg inline-flex items-center justify-center font-bold text-base sm:text-xl shrink-0 shadow-xs"
            style={{
              backgroundColor: 'var(--tv-burgundy)',
              color: 'var(--tv-burgundy-contrast)',
              fontFamily: 'var(--tv-font-display)',
            }}
            dir="ltr"
            aria-hidden="true"
          >
            T
          </span>
          <span className="flex flex-col leading-none min-w-0" dir="ltr">
            <span
              className="text-[15px] min-[390px]:text-base sm:text-xl font-bold tracking-tight"
              style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-ink)' }}
            >
              {t.brand}
            </span>
            <span
              className="text-[7.5px] min-[390px]:text-[8.5px] sm:text-[10px] font-bold tracking-[0.04em] min-[390px]:tracking-[0.08em] sm:tracking-[0.14em] uppercase mt-0.5"
              style={{ color: 'var(--tv-gold-ink)' }}
            >
              {t.brandTagline}
            </span>
          </span>
        </a>

        {/* Primary Desktop Navigation: Tools | ALL TOOLS Mega-Dropdown | Word Counter */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold" aria-label="Primary">
          <a
            href={`/${lang}/#all-tools-grid`}
            onClick={(e) => {
              e.preventDefault();
              handleLink('home', 'all-tools-grid');
            }}
            className="min-h-[44px] px-1 inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors"
            style={{
              color: view === 'home' ? 'var(--tv-ink)' : 'var(--tv-ink-muted)',
              borderColor: view === 'home' ? 'var(--tv-gold)' : 'transparent',
            }}
          >
            {t.navHome}
          </a>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setMegaOpen((prev) => !prev);
                setThemeMenuOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={megaOpen}
              aria-haspopup="true"
              className="min-h-[44px] px-2.5 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 tv-control border transition-colors"
              style={{
                backgroundColor: megaOpen ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
                borderColor: megaOpen ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <span className="text-xs font-bold tracking-wider uppercase">{t.navAllTools}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${megaOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--tv-gold-ink)' }}
                strokeWidth={2}
                aria-hidden="true"
              />
            </button>

            {/* ALL TOOLS 5-Category Mega-Dropdown */}
            {megaOpen && (
              <div
                className="absolute start-1/2 -translate-x-1/2 rtl:translate-x-1/2 top-[calc(100%+10px)] w-[min(92vw,840px)] tv-stage p-5 z-50 border"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
              >
                <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <span className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
                    {lang === 'ur'
                      ? `تمام ${liveTools.length} براؤزر اوزار`
                      : `All ${liveTools.length} Browser Tools`}
                  </span>
                  <span className="tv-mono text-xs" style={{ color: 'var(--tv-sage-ink)' }}>
                    {lang === 'ur' ? '0 B اپلوڈ · مکمل مفت' : '0 B Uploaded · Always Free'}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {TOOL_FILTER_CATEGORIES.map((cat) => {
                    const catTools = liveTools.filter(
                      (tool) => getToolFilterGroup(tool) === cat.id,
                    );
                    const isLargeEngineCat =
                      cat.id === 'length' ||
                      cat.id === 'volume' ||
                      cat.id === 'data-transfer' ||
                      cat.id === 'colour' ||
                      cat.id === 'angle' ||
                      cat.id === 'time';
                    const displayTools =
                      isLargeEngineCat ? catTools.slice(0, 4) : catTools;
                    return (
                      <div key={cat.id} className="space-y-2 min-w-0">
                        <div
                          className="text-xs font-bold uppercase tracking-wider pb-1 border-b flex items-center justify-between gap-1"
                          style={{ color: 'var(--tv-burgundy-ink)', borderColor: 'var(--tv-hairline)' }}
                        >
                          <span className="truncate">{cat.label[lang]}</span>
                          <span className="tv-mono text-[10px] opacity-80">{catTools.length}</span>
                        </div>
                        <ul className="space-y-1">
                          {displayTools.map((tool) => {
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
                                  className="tv-control flex items-center gap-2 px-2 py-1.5 min-h-[38px] text-xs font-medium transition-colors hover:bg-[var(--tv-surface-lift)]"
                                  style={{
                                    color: view === tool.id || view === `${tool.categorySlug}/${tool.slug}` ? 'var(--tv-gold-ink)' : 'var(--tv-ink)',
                                  }}
                                >
                                  <ToolIconBadge toolId={tool.id} size="xs" />
                                  <span className="truncate">{tool.title[lang]}</span>
                                </a>
                              </li>
                            );
                          })}
                          {isLargeEngineCat && catTools.length > 4 && (
                            <li>
                              <a
                                href={`/${lang}/#all-tools-grid`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleLink('home', 'all-tools-grid');
                                }}
                                className="tv-control flex items-center justify-between px-2 py-1.5 min-h-[38px] text-xs font-bold"
                                style={{ color: 'var(--tv-gold-ink)' }}
                              >
                                <span>{lang === 'ur' ? `تمام ${catTools.length} دیکھیں` : `Browse all ${catTools.length}`}</span>
                                <span aria-hidden="true">→</span>
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    );
                  })}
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
            className="min-h-[44px] px-1 inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors"
            style={{
              color: view === 'word-counter' ? 'var(--tv-ink)' : 'var(--tv-ink-muted)',
              borderColor: view === 'word-counter' ? 'var(--tv-gold)' : 'transparent',
            }}
          >
            {t.navCounter}
          </a>
        </nav>

        {/* Right Controls: Search | ONE Theme Switch Button | Light/Dark Toggle | Languages Menu */}
        <div className="flex items-center gap-1 min-[390px]:gap-1.5 sm:gap-2 shrink-0">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => {
              closeAllMenus();
              onOpenSearch();
            }}
            aria-label={t.searchTriggerLabel}
            className="tv-control inline-flex items-center justify-center gap-1.5 min-h-[44px] w-9 min-[390px]:w-10 sm:w-auto sm:min-w-[44px] px-0 sm:px-2.5 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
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

          {/* ONE Small Theme Switch Button (Palette icon + Current Theme Name on sm+) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setThemeMenuOpen((prev) => !prev);
                setMegaOpen(false);
                setLangMenuOpen(false);
              }}
              aria-expanded={themeMenuOpen}
              aria-haspopup="true"
              aria-label={t.switchThemeAria}
              className="tv-control inline-flex items-center justify-center gap-1.5 min-h-[44px] w-9 min-[390px]:w-10 sm:w-auto sm:min-w-[44px] px-0 sm:px-3 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: themeMenuOpen ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
                borderColor: themeMenuOpen ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <Palette className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-burgundy-ink)' }} strokeWidth={1.75} aria-hidden="true" />
              <span className="hidden sm:inline">{activeThemeOption.name[lang]}</span>
              <ChevronDown
                className={`hidden sm:inline w-3.5 h-3.5 transition-transform ${themeMenuOpen ? 'rotate-180' : ''}`}
                style={{ color: 'var(--tv-ink-muted)' }}
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </button>

            {themeMenuOpen && (
              <div
                className="fixed inset-x-3 top-[68px] sm:inset-x-auto sm:absolute sm:end-0 sm:top-[calc(100%+10px)] sm:w-80 tv-stage p-3.5 z-50 border space-y-2 max-h-[80vh] overflow-y-auto"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
                role="menu"
                aria-label={t.themesLabel}
              >
                <div className="px-1.5 pb-1.5 border-b flex items-center justify-between" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <span className="tv-smallcaps text-[11px]" style={{ color: 'var(--tv-gold-ink)' }}>
                    {lang === 'ur' ? 'رنگوں کا انتخاب (4 تھیمز)' : 'Choose Theme (4 Palettes)'}
                  </span>
                  <span className="tv-mono text-[11px]" style={{ color: 'var(--tv-ink-muted)' }}>
                    {theme === 'dark' ? t.themeDark : t.themeLight}
                  </span>
                </div>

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
                      className="tv-control w-full text-start p-2.5 border flex items-start justify-between gap-3 transition-colors"
                      style={{
                        backgroundColor: selected ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                        borderColor: selected ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center -space-x-1" aria-hidden="true">
                            {opt.swatches.map((hex, i) => (
                              <span
                                key={i}
                                className="w-3.5 h-3.5 rounded-full border"
                                style={{
                                  backgroundColor: hex,
                                  borderColor: 'var(--tv-hairline-strong)',
                                }}
                              />
                            ))}
                          </div>
                          <span className="text-xs font-bold">{opt.name[lang]}</span>
                        </div>
                        <p className="text-[11px] leading-snug" style={{ color: 'var(--tv-ink-muted)' }}>
                          {opt.description[lang]}
                        </p>
                      </div>
                      {selected && (
                        <Check
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: 'var(--tv-gold-ink)' }}
                          strokeWidth={2.25}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Separate Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={t.switchPolarityAria}
            title={theme === 'light' ? t.themeDark : t.themeLight}
            className="tv-control inline-flex items-center justify-center min-h-[44px] w-9 min-[390px]:w-10 sm:w-auto sm:min-w-[44px] px-0 sm:px-2.5 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
            )}
            <span className="hidden md:inline ms-1.5">
              {theme === 'light' ? t.themeDark : t.themeLight}
            </span>
          </button>

          {/* Top-Corner Languages Menu (Globe icon: EN & اردو live + 28 planned with "Soon") */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen((prev) => !prev);
                setMegaOpen(false);
                setThemeMenuOpen(false);
              }}
              aria-expanded={langMenuOpen}
              aria-haspopup="true"
              aria-label={t.switchLangAria}
              className="tv-control inline-flex items-center justify-center gap-1.5 min-h-[44px] w-9 min-[390px]:w-10 sm:w-auto sm:min-w-[44px] px-0 sm:px-3 border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              style={{
                backgroundColor: langMenuOpen ? 'var(--tv-surface-lift)' : 'var(--tv-surface)',
                borderColor: langMenuOpen ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              <Globe className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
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
                  <span className="tv-smallcaps text-[11px]" style={{ color: 'var(--tv-gold-ink)' }}>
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
                          backgroundColor: active ? 'var(--tv-burgundy)' : 'var(--tv-ground)',
                          borderColor: active ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                          color: active ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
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

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setMegaOpen(false);
              setThemeMenuOpen(false);
              setLangMenuOpen(false);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="tv-control lg:hidden inline-flex items-center justify-center min-h-[44px] w-9 min-[390px]:w-10 sm:w-auto sm:min-w-[44px] border shrink-0"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline)',
              color: 'var(--tv-ink)',
            }}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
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
            backgroundColor: 'var(--tv-gold)',
            transformOrigin: lang === 'ur' ? 'right center' : 'left center',
            transform: 'scaleX(0)',
          }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="lg:hidden border-t px-4 py-4 space-y-3 max-h-[75vh] overflow-y-auto"
          style={{
            backgroundColor: 'var(--tv-surface)',
            borderColor: 'var(--tv-hairline)',
          }}
        >
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`/${lang}/#all-tools-grid`}
              onClick={(e) => {
                e.preventDefault();
                handleLink('home', 'all-tools-grid');
              }}
              className="tv-control min-h-[44px] px-3 text-xs font-semibold border flex items-center justify-center"
              style={{
                backgroundColor: view === 'home' ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
            >
              {t.navHome}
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

          {/* Mobile Grouped Tool List */}
          <div className="space-y-3 pt-1">
            {TOOL_FILTER_CATEGORIES.map((cat) => {
              const catTools = liveTools.filter((tool) => getToolFilterGroup(tool) === cat.id);
              const displayTools =
                cat.id === 'length' ||
                cat.id === 'volume' ||
                cat.id === 'data-transfer' ||
                cat.id === 'colour' ||
                cat.id === 'angle' ||
                cat.id === 'time'
                  ? catTools.slice(0, 4)
                  : catTools;
              return (
                <div key={cat.id} className="space-y-1.5">
                  <div className="text-[11px] font-bold uppercase tracking-wider px-1 flex items-center justify-between" style={{ color: 'var(--tv-burgundy-ink)' }}>
                    <span>{cat.label[lang]}</span>
                    <span className="tv-mono opacity-80">{catTools.length}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {displayTools.map((tool) => {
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
                          className="tv-control min-h-[44px] px-2.5 py-2 border flex items-center gap-2 text-xs font-medium"
                          style={{
                            backgroundColor: 'var(--tv-ground)',
                            borderColor: 'var(--tv-hairline)',
                            color: 'var(--tv-ink)',
                          }}
                        >
                          <ToolIconBadge toolId={tool.id} size="xs" />
                          <span className="truncate">{tool.title[lang]}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
