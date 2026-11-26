import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Globe,
  Search,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from 'lucide-react';
import {
  POPULAR_SEARCH_CHIPS,
  ROTATING_SEARCH_PLACEHOLDERS,
  TOOL_FILTER_CATEGORIES,
  UI_COPY,
  getToolFilterGroup,
  searchTools,
  type BenchToolItem,
  type Lang,
  type ToolFilterGroup,
} from '../data/benchData';
import { benchMotionLoop } from '../lib/motionLoop';
import { analyzeText } from '../lib/wordCounter';
import { ScrollTiltCard } from './ScrollTiltCard';
import { ToolIconBadge } from './ToolIconBadge';
import { TrustGauge } from './TrustGauge';

interface HomepageBenchProps {
  lang: Lang;
  tools: BenchToolItem[];
  savedIds: string[];
  recentIds: string[];
  showUrduBanner: boolean;
  onDismissUrduBanner: () => void;
  onToggleLang: () => void;
  onOpenTool: (tool: BenchToolItem) => void;
  onToggleSave: (toolId: string) => void;
  onClearHistory: () => void;
  onOpenSearchModal: (query?: string) => void;
  onSaveRequest: (note: string) => void;
}

const DEFAULT_PREVIEW: Record<Lang, string> = {
  en: 'Instant count in your browser, zero uploads.',
  ur: 'براؤزر میں فوری گنتی، صفر اپلوڈ۔',
};

export const HomepageBench: React.FC<HomepageBenchProps> = ({
  lang,
  tools,
  savedIds,
  recentIds,
  showUrduBanner,
  onDismissUrduBanner,
  onToggleLang,
  onOpenTool,
  onToggleSave,
  onClearHistory,
  onOpenSearchModal,
  onSaveRequest,
}) => {
  const t = UI_COPY[lang];
  const heroId = useId();
  const heroBgRef = useRef<HTMLDivElement | null>(null);

  const [heroQuery, setHeroQuery] = useState('');
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<'all' | ToolFilterGroup>('all');
  const [gridFilterQuery, setGridFilterQuery] = useState('');
  const [showAllGridTools, setShowAllGridTools] = useState(false);
  const [previewText, setPreviewText] = useState(DEFAULT_PREVIEW[lang]);
  const [previewEdited, setPreviewEdited] = useState(false);
  const [requestNote, setRequestNote] = useState('');
  const [requestSaved, setRequestSaved] = useState(false);

  const liveTools = useMemo(() => tools.filter((item) => item.status === 'live'), [tools]);

  // Rotating hero search placeholder every ~3.5 seconds
  useEffect(() => {
    const placeholders = ROTATING_SEARCH_PLACEHOLDERS[lang];
    setPlaceholderIdx(0);
    if (benchMotionLoop.isReducedMotion() || placeholders.length <= 1) return;
    const interval = window.setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % placeholders.length);
    }, 3500);
    return () => window.clearInterval(interval);
  }, [lang]);

  // Sync preview sample text unless user edited it
  useEffect(() => {
    if (!previewEdited) {
      setPreviewText(DEFAULT_PREVIEW[lang]);
    }
  }, [lang, previewEdited]);

  // Hero banner subtle scroll parallax via shared rAF loop
  useEffect(() => {
    const unregister = benchMotionLoop.registerScroll(
      `hero-banner-${heroId}`,
      ({ scrollY, reduced }) => {
        if (!heroBgRef.current) return;
        if (reduced) {
          heroBgRef.current.style.transform = 'scale(1.02)';
          return;
        }
        const capped = Math.min(scrollY, 540);
        const y = capped * 0.08;
        heroBgRef.current.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.04)`;
      },
    );
    return unregister;
  }, [heroId]);

  const previewMetrics = useMemo(() => analyzeText(previewText), [previewText]);
  const fmt = useMemo(() => new Intl.NumberFormat(lang === 'ur' ? 'ur-PK' : 'en-US'), [lang]);

  const searchMatches = useMemo(() => {
    if (!heroQuery.trim()) return [];
    return searchTools(heroQuery, liveTools);
  }, [heroQuery, liveTools]);

  const marqueeTools = useMemo(() => {
    const core = liveTools.filter((item) => !item.isEngineTool);
    const featuredEngine = liveTools.filter(
      (item) =>
        item.slug === 'kilometer-to-mile-converter' ||
        item.slug === 'meter-to-foot-converter' ||
        item.slug === 'inch-to-centimeter-converter' ||
        item.slug === 'centimeter-to-meter-converter' ||
        item.slug === 'mile-to-kilometer-converter' ||
        item.slug === 'liter-to-milliliter-converter' ||
        item.slug === 'us-gallon-to-liter-converter' ||
        item.slug === 'cup-to-tablespoon-converter' ||
        item.slug === 'cubic-meter-to-liter-converter' ||
        item.slug === 'mbit-per-second-to-kbit-per-second-converter' ||
        item.slug === 'mb-per-second-to-mbit-per-second-converter' ||
        item.slug === 'gbit-per-second-to-mbit-per-second-converter' ||
        item.slug === 'hex-to-rgb-converter' ||
        item.slug === 'rgb-to-hsl-converter' ||
        item.slug === 'rgb-to-cmyk-converter',
    );
    return [...core, ...featuredEngine];
  }, [liveTools]);

  const filteredTools = useMemo(() => {
    const byCategory =
      activeCategory === 'all'
        ? liveTools
        : liveTools.filter((item) => getToolFilterGroup(item) === activeCategory);
    if (!gridFilterQuery.trim()) return byCategory;
    return searchTools(gridFilterQuery, byCategory);
  }, [activeCategory, gridFilterQuery, liveTools]);

  const visibleGridTools = useMemo(() => {
    if (gridFilterQuery.trim() || showAllGridTools) return filteredTools;
    return filteredTools.slice(0, 20);
  }, [filteredTools, gridFilterQuery, showAllGridTools]);

  const primaryWordCounter = useMemo(
    () => liveTools.find((item) => item.id === 'word-counter') ?? liveTools[0],
    [liveTools],
  );

  const savedAndRecent = useMemo(() => {
    const orderedIds = Array.from(new Set([...savedIds, ...recentIds]));
    return orderedIds
      .map((id) => liveTools.find((tool) => tool.id === id))
      .filter((item): item is BenchToolItem => Boolean(item));
  }, [savedIds, recentIds, liveTools]);

  const activePlaceholder =
    ROTATING_SEARCH_PLACEHOLDERS[lang][placeholderIdx] ?? t.searchPlaceholder;

  const handleHeroSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matches = searchTools(heroQuery, liveTools);
    if (heroQuery.trim() && matches.length === 1) {
      onOpenTool(matches[0]);
      return;
    }
    onOpenSearchModal(heroQuery);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = requestNote.trim();
    if (!cleaned) return;
    onSaveRequest(cleaned);
    setRequestNote('');
    setRequestSaved(true);
  };

  return (
    <div className="pb-12">
      {/* SECTION 1: Full-Bleed Adaptive Banner Hero */}
      <section className="relative overflow-hidden border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
        {/* Background Banner Photo + Per-Theme Veil/Scrim */}
        <div
          ref={heroBgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-center"
          style={{ transform: 'scale(1.02)' }}
        >
          <img
            src="/hero_banner.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
            style={{ opacity: 'var(--tv-hero-img-opacity)' }}
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 tv-hero-veil-layer"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-12 sm:pb-16 space-y-8">
          {/* Compact Urdu RTL prompt strip when browsing in English */}
          {showUrduBanner && (
            <div
              className="tv-card px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
              style={{ borderColor: 'var(--tv-hairline)' }}
            >
              <div className="flex items-center gap-2 min-w-0">
                <Globe className="w-4 h-4 shrink-0" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                <span style={{ color: 'var(--tv-ink)' }}>{t.urduBannerText}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="tv-control min-h-[44px] px-4 text-xs sm:text-sm font-semibold transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--tv-burgundy)',
                    color: 'var(--tv-burgundy-contrast)',
                  }}
                >
                  {t.urduBannerAction}
                </button>
                <button
                  type="button"
                  onClick={onDismissUrduBanner}
                  aria-label={t.dismissLabel}
                  className="tv-control min-h-[44px] min-w-[44px] inline-flex items-center justify-center"
                  style={{ color: 'var(--tv-ink-muted)' }}
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Hero Left Column: Display Headline, Subtext, Rotating Search Console, Quick Chips, Count-Up Stats */}
            <div className="lg:col-span-7 min-w-0 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className="tv-smallcaps text-xs tracking-[0.12em]"
                  style={{ color: 'var(--tv-gold-ink)' }}
                >
                  {t.heroEyebrow}
                </span>
              </div>

              <div className="space-y-4">
                <h1
                  className="tv-display tv-hero-title text-[2rem] min-[390px]:text-[2.25rem] sm:text-5xl lg:text-[4.1rem] xl:text-[4.65rem] text-balance"
                  style={{ color: 'var(--tv-hero-ink)' }}
                >
                  {t.heroHeadlineStart}
                  <em
                    className="tv-hero-italic"
                    style={{ color: 'var(--tv-burgundy-ink)' }}
                  >
                    {t.heroHeadlineItalic}
                  </em>
                  {t.heroHeadlineEnd}
                </h1>

                <p
                  className="text-base sm:text-lg max-w-2xl leading-relaxed"
                  style={{ color: 'var(--tv-hero-muted)' }}
                >
                  {t.heroSubhead}
                </p>
              </div>

              {/* Search Bar with Rotating Placeholder (~3.5s) */}
              <div className="space-y-3">
                <form
                  onSubmit={handleHeroSearchSubmit}
                  className="tv-card w-full p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2"
                  style={{
                    borderColor: 'var(--tv-hairline-strong)',
                    boxShadow: 'var(--tv-shadow-lift)',
                  }}
                >
                  <div className="flex items-center gap-3 px-3 flex-1 min-w-0">
                    <Search
                      className="w-5 h-5 shrink-0"
                      style={{ color: 'var(--tv-gold-ink)' }}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={heroQuery}
                      onChange={(e) => setHeroQuery(e.target.value)}
                      placeholder={activePlaceholder}
                      aria-label={t.searchPlaceholder}
                      className="w-full min-h-[46px] bg-transparent text-base outline-none"
                      style={{ color: 'var(--tv-ink)' }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="tv-control w-full sm:w-auto min-h-[48px] px-6 text-base sm:text-sm font-bold shrink-0 transition-opacity hover:opacity-90"
                    style={{
                      backgroundColor: 'var(--tv-burgundy)',
                      color: 'var(--tv-burgundy-contrast)',
                    }}
                  >
                    {t.searchButton}
                  </button>
                </form>

                {/* Inline Live Search Suggestions */}
                {heroQuery.trim() && (
                  <div
                    className="tv-card p-3.5 space-y-2"
                    style={{ boxShadow: 'var(--tv-shadow-lift)' }}
                  >
                    {searchMatches.length > 0 ? (
                      searchMatches.slice(0, 6).map((tool) => (
                        <button
                          key={tool.id}
                          type="button"
                          onClick={() => onOpenTool(tool)}
                          className="tv-control w-full text-start p-2.5 border flex items-center justify-between gap-3 transition-colors hover:border-[var(--tv-gold)]"
                          style={{
                            backgroundColor: 'var(--tv-ground)',
                            borderColor: 'var(--tv-hairline)',
                          }}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <ToolIconBadge toolId={tool.id} size="sm" />
                            <div className="min-w-0">
                              <div className="text-sm font-bold truncate" style={{ color: 'var(--tv-ink)' }}>
                                {tool.title[lang]}
                              </div>
                              <div className="text-xs truncate" style={{ color: 'var(--tv-ink-muted)' }}>
                                {tool.category[lang]} · {tool.processingLabel[lang]}
                              </div>
                            </div>
                          </div>
                          <ArrowRight
                            className={`w-4 h-4 shrink-0 ${lang === 'ur' ? 'rotate-180' : ''}`}
                            style={{ color: 'var(--tv-gold-ink)' }}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </button>
                      ))
                    ) : (
                      <div className="space-y-3 p-1.5">
                        <div className="text-sm font-bold" style={{ color: 'var(--tv-ink)' }}>
                          {t.zeroResultsTitle}
                        </div>
                        <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                          {t.zeroResultsRelax}
                        </p>
                        {primaryWordCounter && (
                          <button
                            type="button"
                            onClick={() => onOpenTool(primaryWordCounter)}
                            className="tv-control min-h-[40px] px-4 text-xs font-semibold inline-flex items-center gap-2"
                            style={{
                              backgroundColor: 'var(--tv-sage)',
                              color: 'var(--tv-sage-contrast)',
                            }}
                          >
                            <span>{t.zeroResultsNearest}</span>
                            <ArrowRight
                              className={`w-3.5 h-3.5 ${lang === 'ur' ? 'rotate-180' : ''}`}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                          </button>
                        )}
                        <form
                          onSubmit={handleRequestSubmit}
                          className="pt-2 border-t flex flex-col sm:flex-row gap-2"
                          style={{ borderColor: 'var(--tv-hairline)' }}
                        >
                          <input
                            type="text"
                            value={requestNote}
                            onChange={(e) => setRequestNote(e.target.value)}
                            placeholder={t.zeroResultsRequestPlaceholder}
                            aria-label={t.zeroResultsRequestLabel}
                            className="tv-control flex-1 min-h-[42px] px-3 border text-xs bg-transparent"
                            style={{ borderColor: 'var(--tv-hairline-strong)', color: 'var(--tv-ink)' }}
                          />
                          <button
                            type="submit"
                            className="tv-control min-h-[42px] px-3.5 border text-xs font-semibold"
                            style={{
                              backgroundColor: 'var(--tv-surface-lift)',
                              borderColor: 'var(--tv-hairline)',
                              color: 'var(--tv-ink)',
                            }}
                          >
                            {t.zeroResultsRequestSubmit}
                          </button>
                        </form>
                        {requestSaved && (
                          <p className="text-xs font-medium" style={{ color: 'var(--tv-sage-ink)' }}>
                            {t.zeroResultsSavedMsg}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Popular Action Buttons (44px+ tap targets, clean wrap) */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {POPULAR_SEARCH_CHIPS[lang].map((chip) => (
                    <button
                      key={chip.query}
                      type="button"
                      onClick={() => {
                        setHeroQuery(chip.query);
                        const direct = searchTools(chip.query, liveTools);
                        if (direct.length === 1) {
                          onOpenTool(direct[0]);
                        }
                      }}
                      className="tv-control min-h-[44px] px-3.5 border text-sm sm:text-xs font-semibold transition-colors hover:border-[var(--tv-gold)]"
                      style={{
                        backgroundColor: 'var(--tv-surface)',
                        borderColor: 'var(--tv-hairline)',
                        color: 'var(--tv-ink)',
                      }}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hero Privacy Indicator (0 B uploaded ever — strictly offline, no stale counts) */}
              <div
                className="pt-4 border-t max-w-xl"
                style={{ borderColor: 'var(--tv-hairline-strong)' }}
              >
                <div className="inline-flex items-center gap-3">
                  <div
                    className="tv-mono text-2xl sm:text-3xl font-bold"
                    style={{ color: 'var(--tv-sage-ink)' }}
                    dir="ltr"
                  >
                    0 B
                  </div>
                  <div className="text-sm font-medium" style={{ color: 'var(--tv-hero-muted)' }}>
                    {t.statsUploadedLabel}
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Right Column: "Running on this device only — 0 B" Trust Card + Live Word Counter Bench */}
            <div className="lg:col-span-5 min-w-0 space-y-4">
              {/* Trust Card */}
              <div
                className="tv-stage w-full min-w-0 p-5 space-y-3"
                style={{
                  borderColor: 'var(--tv-gold)',
                  boxShadow: 'var(--tv-shadow-lift)',
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2">
                    <ShieldCheck
                      className="w-5 h-5 shrink-0"
                      style={{ color: 'var(--tv-sage-ink)' }}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {t.trustCardBadge}
                    </span>
                  </div>
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--tv-gold-ink)' }}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                  {t.trustCardSub}
                </p>
                <TrustGauge lang={lang} compact />
              </div>

              {/* Compact Quick Word Counter Tryout Card */}
              <div className="tv-stage p-5 space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--tv-hairline)' }}>
                  <div className="flex items-center gap-2">
                    <ToolIconBadge toolId="word-counter" size="xs" />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--tv-ink)' }}>
                      {t.liveBenchBadge}
                    </span>
                  </div>
                  <span className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-sage-ink)' }}>
                    {t.freeForever}
                  </span>
                </div>

                <label htmlFor="hero-live-preview" className="block text-xs" style={{ color: 'var(--tv-ink-muted)' }}>
                  {t.liveBenchHint}
                </label>

                <textarea
                  id="hero-live-preview"
                  rows={3}
                  dir="auto"
                  value={previewText}
                  onChange={(e) => {
                    setPreviewEdited(true);
                    setPreviewText(e.target.value);
                  }}
                  className="tv-control w-full p-3 border text-sm bg-transparent resize-y leading-relaxed"
                  style={{
                    backgroundColor: 'var(--tv-ground)',
                    borderColor: 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                />

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="tv-recess p-2 min-w-0">
                    <div className="tv-mono text-base font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {fmt.format(previewMetrics.words)}
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: 'var(--tv-ink-muted)' }}>
                      {t.statWords}
                    </div>
                  </div>
                  <div className="tv-recess p-2 min-w-0">
                    <div className="tv-mono text-base font-bold" style={{ color: 'var(--tv-ink)' }}>
                      {fmt.format(previewMetrics.charactersWithSpaces)}
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: 'var(--tv-ink-muted)' }}>
                      {t.statCharsWith}
                    </div>
                  </div>
                  <div className="tv-recess p-2 min-w-0">
                    <div className="tv-mono text-base font-bold" style={{ color: 'var(--tv-gold-ink)' }} dir="ltr">
                      0 B
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: 'var(--tv-ink-muted)' }}>
                      {lang === 'ur' ? 'اپلوڈ' : 'Uploaded'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={!primaryWordCounter}
                  onClick={() => primaryWordCounter && onOpenTool(primaryWordCounter)}
                  className="tv-control w-full min-h-[44px] px-4 text-sm font-bold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--tv-ink)',
                    color: 'var(--tv-ground)',
                  }}
                >
                  <span>{t.openFullInstrument}</span>
                  <ArrowRight
                    className={`w-4 h-4 ${lang === 'ur' ? 'rotate-180' : ''}`}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Seamless Moving Tool Marquee Ticker Directly Under Hero */}
      <section
        aria-label={t.marqueeAriaLabel}
        className="w-full max-w-full border-b py-3.5 overflow-hidden tv-marquee-viewport"
        style={{
          backgroundColor: 'var(--tv-surface)',
          borderColor: 'var(--tv-hairline)',
        }}
        dir="ltr"
      >
        <div className="tv-marquee-track items-center gap-3 px-3">
          {marqueeTools.map((tool) => (
            <button
              key={`mq-1-${tool.id}`}
              type="button"
              onClick={() => onOpenTool(tool)}
              className="tv-control shrink-0 min-h-[44px] px-3.5 py-2 border inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold transition-colors hover:border-[var(--tv-gold)]"
              style={{
                backgroundColor: 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
              dir={lang === 'ur' ? 'rtl' : 'ltr'}
            >
              <ToolIconBadge toolId={tool.id} size="xs" />
              <span className="whitespace-nowrap">{tool.title[lang]}</span>
            </button>
          ))}
          {marqueeTools.map((tool) => (
            <button
              key={`mq-2-${tool.id}`}
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => onOpenTool(tool)}
              className="tv-marquee-duplicate tv-control shrink-0 min-h-[44px] px-3.5 py-2 border inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold transition-colors hover:border-[var(--tv-gold)]"
              style={{
                backgroundColor: 'var(--tv-ground)',
                borderColor: 'var(--tv-hairline)',
                color: 'var(--tv-ink)',
              }}
              dir={lang === 'ur' ? 'rtl' : 'ltr'}
            >
              <ToolIconBadge toolId={tool.id} size="xs" />
              <span className="whitespace-nowrap">{tool.title[lang]}</span>
            </button>
          ))}
        </div>
      </section>

      {/* SECTION 3: Category Filter Pills + Clean White/Themed Tool Cards */}
      <section id="all-tools-grid" className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 sm:pt-20 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
              {t.guidedEyebrow}
            </p>
            <h2 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-ink)' }}>
              {t.guidedHeading}
            </h2>
            <p className="text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {t.guidedLead}
            </p>
          </div>
          <div className="tv-mono text-xs font-semibold" style={{ color: 'var(--tv-sage-ink)' }}>
            {lang === 'ur'
              ? `${fmt.format(filteredTools.length)} اوزار دکھائے جا رہے ہیں`
              : `Showing ${filteredTools.length} of ${liveTools.length} tools`}
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label={t.guidedEyebrow}>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              onClick={() => {
                setActiveCategory('all');
                setShowAllGridTools(false);
              }}
              className="tv-control min-h-[44px] px-4 border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
              style={{
                backgroundColor: activeCategory === 'all' ? 'var(--tv-burgundy)' : 'var(--tv-surface)',
                borderColor: activeCategory === 'all' ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                color: activeCategory === 'all' ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
              }}
            >
              <span>{t.filterAllLabel}</span>
              <span className="tv-mono text-[11px] opacity-80">{liveTools.length}</span>
            </button>

            {TOOL_FILTER_CATEGORIES.map((cat) => {
              const count = liveTools.filter((item) => getToolFilterGroup(item) === cat.id).length;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setShowAllGridTools(false);
                  }}
                  className="tv-control min-h-[44px] px-4 border text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--tv-burgundy)' : 'var(--tv-surface)',
                    borderColor: active ? 'var(--tv-burgundy)' : 'var(--tv-hairline)',
                    color: active ? 'var(--tv-burgundy-contrast)' : 'var(--tv-ink)',
                  }}
                >
                  <span>{cat.label[lang]}</span>
                  <span className="tv-mono text-[11px] opacity-80">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="relative flex items-center w-full sm:w-72 shrink-0">
            <Search
              className="w-4 h-4 absolute start-3 pointer-events-none"
              style={{ color: 'var(--tv-gold-ink)' }}
              aria-hidden="true"
            />
            <input
              type="search"
              value={gridFilterQuery}
              onChange={(e) => setGridFilterQuery(e.target.value)}
              placeholder={lang === 'ur' ? 'فہرست فلٹر کریں (مثلاً hex to rgb)...' : 'Filter list (e.g. hex to rgb, mbps to kbps)...'}
              aria-label={lang === 'ur' ? 'فہرست فلٹر کریں' : 'Filter tools list'}
              className="tv-control w-full min-h-[44px] ps-9 pe-3 border text-sm bg-transparent"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            />
          </div>
        </div>

        {/* Filtered Tool Cards Grid: 1 col mobile, 2 col tablet, 3 col laptop, 4 col desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {visibleGridTools.map((tool) => {
            const isSaved = savedIds.includes(tool.id);
            const groupId = getToolFilterGroup(tool);
            const groupMeta = TOOL_FILTER_CATEGORIES.find((c) => c.id === groupId);

            return (
              <ScrollTiltCard key={tool.id} className="h-full w-full min-w-0">
                <article className="tv-tool-card w-full min-w-0 p-5 h-full flex flex-col justify-between gap-5">
                  <div className="space-y-3.5 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <ToolIconBadge toolId={tool.id} size="md" />
                        <span
                          className="text-xs font-bold uppercase tracking-wider leading-snug break-words"
                          style={{ color: 'var(--tv-gold-ink)' }}
                        >
                          {groupMeta?.label[lang] ?? tool.category[lang]}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSave(tool.id)}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? `${t.savedLabel}: ${tool.title[lang]}` : `${t.saveLabel}: ${tool.title[lang]}`}
                        title={isSaved ? t.savedLabel : t.saveLabel}
                        className="tv-control min-h-[44px] min-w-[44px] inline-flex items-center justify-center border transition-colors shrink-0"
                        style={{
                          backgroundColor: isSaved ? 'var(--tv-surface-lift)' : 'transparent',
                          borderColor: isSaved ? 'var(--tv-gold)' : 'var(--tv-hairline)',
                          color: isSaved ? 'var(--tv-gold-ink)' : 'var(--tv-ink-muted)',
                        }}
                      >
                        {isSaved ? (
                          <BookmarkCheck className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </button>
                    </div>

                    <div className="space-y-2 min-w-0">
                      <h3 className="text-lg font-bold leading-snug break-words" style={{ color: 'var(--tv-ink)' }}>
                        {tool.title[lang]}
                      </h3>
                      <p className="text-base sm:text-[15px] leading-relaxed break-words" style={{ color: 'var(--tv-ink-muted)' }}>
                        {tool.summary[lang]}
                      </p>
                    </div>
                  </div>

                  <div
                    className="pt-3.5 border-t flex flex-wrap items-center justify-between gap-2.5"
                    style={{ borderColor: 'var(--tv-hairline)' }}
                  >
                    <span className="tv-mono text-xs font-medium" style={{ color: 'var(--tv-sage-ink)' }}>
                      {tool.processingLabel[lang]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenTool(tool)}
                      className="tv-control min-h-[44px] px-4 text-sm sm:text-xs font-bold inline-flex items-center gap-1.5 transition-opacity hover:opacity-85 shrink-0"
                      style={{
                        backgroundColor: 'var(--tv-surface-lift)',
                        color: 'var(--tv-burgundy-ink)',
                      }}
                    >
                      <span>{t.openToolCta}</span>
                      <ArrowRight
                        className={`w-3.5 h-3.5 ${lang === 'ur' ? 'rotate-180' : ''}`}
                        strokeWidth={2.25}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              </ScrollTiltCard>
            );
          })}
        </div>

        {!gridFilterQuery.trim() && filteredTools.length > 20 && (
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => setShowAllGridTools((prev) => !prev)}
              className="tv-control min-h-[44px] px-6 border text-sm font-bold transition-colors hover:border-[var(--tv-gold)]"
              style={{
                backgroundColor: 'var(--tv-surface)',
                borderColor: 'var(--tv-hairline-strong)',
                color: 'var(--tv-ink)',
              }}
            >
              {showAllGridTools
                ? lang === 'ur'
                  ? 'مختصر فہرست دکھائیں'
                  : 'Show fewer tools'
                : lang === 'ur'
                  ? `تمام ${fmt.format(filteredTools.length)} اوزار دکھائیں`
                  : `Show all ${filteredTools.length} tools`}
            </button>
          </div>
        )}
      </section>

      {/* SECTION 4: Saved & Recent Quick Access + Honest Privacy Guarantees */}
      <section id="privacy-guarantees" className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 space-y-14">
        {/* Saved & Recent Strip */}
        <aside className="tv-recess p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="tv-smallcaps text-[11px]" style={{ color: 'var(--tv-gold-ink)' }}>
                {t.ledgerEyebrow}
              </p>
              <h2 className="text-lg font-bold" style={{ color: 'var(--tv-ink)' }}>
                {t.savedHeading}
              </h2>
            </div>
            {savedAndRecent.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-xs font-semibold underline min-h-[40px] inline-flex items-center"
                style={{ color: 'var(--tv-ink-muted)' }}
              >
                {t.clearHistory}
              </button>
            )}
          </div>

          {savedAndRecent.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {savedAndRecent.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenTool(item)}
                  className="tv-control text-start p-3 border min-h-[48px] flex items-center justify-between gap-3 transition-colors hover:border-[var(--tv-gold)]"
                  style={{
                    backgroundColor: 'var(--tv-surface)',
                    borderColor: 'var(--tv-hairline)',
                    color: 'var(--tv-ink)',
                  }}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ToolIconBadge toolId={item.id} size="xs" />
                    <span className="text-xs font-bold truncate">{item.title[lang]}</span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${lang === 'ur' ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--tv-gold-ink)' }}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
          ) : (
            <p className="text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
              {t.savedEmpty}
            </p>
          )}
        </aside>

        {/* Honest Guarantees */}
        <div className="space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-gold-ink)' }}>
              {t.privacyEyebrow}
            </p>
            <h2 className="tv-display text-3xl sm:text-4xl text-balance" style={{ color: 'var(--tv-ink)' }}>
              {t.privacyHeading}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.privacyPoints.map((point, idx) => (
              <ScrollTiltCard key={point.title} className="h-full w-full min-w-0">
                <div className="tv-card w-full min-w-0 p-6 h-full space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-gold-ink)' }} dir="ltr">
                      0{idx + 1}
                    </span>
                    {idx === 0 ? (
                      <WifiOff className="w-4 h-4" style={{ color: 'var(--tv-sage-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                    ) : (
                      <Sparkles className="w-4 h-4" style={{ color: 'var(--tv-gold-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: 'var(--tv-ink)' }}>
                    {point.title}
                  </h3>
                  <p className="text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                    {point.body}
                  </p>
                </div>
              </ScrollTiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
