import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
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
  isRtlLang,
  loc,
  searchTools,
  type BenchToolItem,
  type Lang,
  type ToolFilterGroup, tr, localeForLang } from '../data/benchData';
import { benchMotionLoop } from '../lib/motionLoop';
import { analyzeText } from '../lib/wordCounter';
import { ScrollTiltCard } from './ScrollTiltCard';
import { StrongToolVisual } from './StrongToolVisuals';
import { BackgroundToolIcons } from './BackgroundToolIcons';
import { CATEGORY_CARD_THEMES, CategoryDefiningVisual, ToolIconBadge } from './ToolIconBadge';
import { TrustGauge } from './TrustGauge';


// DEC-148 (F-34/F-63/F-69): homepage DOM size. ~91 category sections x
// 8 cards were all in the initial DOM (~728 cards, thousands of tab
// stops). Sections now render when they approach the viewport
// (1200px ahead, so scrolling never sees a blank), first three and
// filtered/anchored sections render immediately. Layout, colours,
// cards and order are identical; placeholder keeps the same
// intrinsic height the content-visibility rule already reserved.
function LazyCategorySection({ eager, anchorId, children }: { eager: boolean; anchorId: string; children: React.ReactNode }) {
  const [active, setActive] = useState(eager);
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => { if (eager) setActive(true); }, [eager]);
  useEffect(() => {
    if (active) return;
    if (typeof window !== 'undefined' && window.location.hash === `#${anchorId}`) { setActive(true); return; }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') { setActive(true); return; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { setActive(true); io.disconnect(); }
    }, { rootMargin: '1200px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [active, anchorId]);
  if (active) return <>{children}</>;
  return <div ref={ref} id={anchorId} className="tv-category-section" style={{ minHeight: 720 }} aria-hidden="true" />;
}

interface HomepageBenchProps {
  lang: Lang;
  tools: BenchToolItem[];
  savedIds: string[];
  recentIds: string[];
  selectedCategory: 'all' | ToolFilterGroup;
  onResetCategory: () => void;
  showUrduBanner: boolean;
  onDismissUrduBanner: () => void;
  onToggleLang: () => void;
  onOpenTool: (tool: BenchToolItem) => void;
  onToggleSave: (toolId: string) => void;
  onClearHistory: () => void;
  onOpenSearchModal: (query?: string) => void;
  onSaveRequest: (note: string) => void;
  onOpenFormPhotoHub: () => void;
  onOpenInvoiceHub: () => void;
}

// DEC-140 (F-34/F-69): cards are real links (crawlable, open-in-new-tab)
// with one keyboard tab stop per card; plain click keeps SPA navigation.
export function toolHref(lang: Lang, tool: BenchToolItem): string {
  return tool.isEngineTool && tool.categorySlug
    ? `/${lang}/${tool.categorySlug}/${tool.slug}/`
    : `/${lang}/${tool.id}/`;
}
function openToolClick(e: React.MouseEvent, open: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  open();
}

const DEFAULT_PREVIEW: Record<Lang, string> = {
  en: 'Instant count in your browser, zero uploads.',
  ur: 'براؤزر میں فوری گنتی، صفر اپلوڈ۔',
  hi: 'आपके ब्राउज़र में तुरंत गिनती, शून्य अपलोड।',
  ar: 'عدّ فوري داخل متصفحك، دون رفع أي بيانات.',
  bn: 'আপনার ব্রাউজারেই তাৎক্ষণিক গণনা, কোনো আপলোড নেই।',
  es: 'Conteo instantáneo en tu navegador, sin subidas.',
  fr: 'Comptage instantané dans votre navigateur, sans envoi.',
  pt: 'Contagem instantânea no navegador, sem envios.',
  id: 'Hitung instan di browser, tanpa unggahan.',
  ru: 'Мгновенный подсчёт в браузере, без загрузки.',
  de: 'Sofortiges Zählen in deinem Browser, ohne Upload.',
  ja: 'ブラウザで即座にカウント、アップロードなし。',
  vi: 'Đếm ngay trong trình duyệt, không tải lên.',
  tr: 'Tarayıcında anında sayım, yükleme yok.',
  ko: '브라우저에서 즉시 세기, 업로드 없음.',
  zh: '在浏览器中立即统计，无需上传。',
  th: 'นับทันทีในเบราว์เซอร์ ไม่ต้องอัปโหลด',
  fa: 'شمارش فوری در مرورگر، بدون بارگذاری.',
  tl: 'Agad na bilang sa browser, walang upload.',
  sw: 'Hesabu mara moja kwenye kivinjari, bila kupakia.',
  pa: 'براؤزر وچ فوراً گنتی، اپلوڈ نہیں۔',
  ps: 'په براوزر کې سمدستي شمېر، بې له پورته کولو.',
  sd: 'برائوزر ۾ فوراً ڳڻپ، اپلوڊ ناهي.',
  ms: 'Kira segera dalam pelayar, tanpa muat naik.',
  it: 'Conta subito nel browser, senza caricamenti.',
  nl: 'Tel direct in je browser, zonder uploads.',
  pl: 'Licz od razu w przeglądarce, bez wysyłania.',
  uk: 'Рахуйте одразу в браузері, без завантажень.',
  ta: 'உலாவியில் உடனே எண்ணுங்கள், பதிவேற்றம் இல்லை.',
  te: 'బ్రౌజర్‌లో వెంటనే లెక్కించండి, అప్‌లోడ్ లేదు.',
};

// Mega tools first (owner direction 2026-12-12): featured showcase leads with
// tools people must visit the site for; converters stay in their sections below.
const FEATURED_STRONG_IDS = [
  'pdf-merger',
  'image-compressor',
  'word-counter',
  'json-formatter',
  'qr-code-generator',
  'calculator',
] as const;

const HERO_CARD_SUBTITLES: Record<string, { en: string; ur: string }> = {
  'pdf-merger': { en: 'Documents', ur: 'دستاویزات' },
  'image-compressor': { en: 'Photos', ur: 'تصاویر' },
  'word-counter': { en: 'Text', ur: 'متن' },
  calculator: { en: 'Everyday maths', ur: 'روزمرہ حساب' },
  'qr-code-generator': { en: 'QR code', ur: 'کیو آر کوڈ' },
};

const PROTO_SHORT_TITLES: Record<string, string> = {
  'pdf-merger': 'PDF Merger',
  'image-compressor': 'Image Compressor',
  'word-counter': 'Word Counter',
  calculator: 'Calculator',
  'qr-code-generator': 'QR Code Generator',
  'json-formatter': 'JSON Formatter',
};

const CATEGORY_BANNER_COPY: Partial<Record<ToolFilterGroup, { eyebrow: string; description: string; chips: string[] }>> = {
  pdf: { eyebrow: 'Documents, sorted', description: 'Merge, split, compress and sign PDFs right in your browser — nothing is uploaded.', chips: ['Merge', 'Split', 'Compress', 'Sign'] },
  image: { eyebrow: 'Photos, ready to share', description: 'Compress photos to an exact size, resize them, and make passport pictures that fit the form first time.', chips: ['Compress', 'Resize', 'Passport', 'Exact KB'] },
  text: { eyebrow: 'Words, made clear', description: 'Count, clean and reshape text instantly, with every word staying on this device.', chips: ['Count', 'Clean', 'Case', 'Compare'] },
  'text-utilities': { eyebrow: 'Words, made clear', description: 'Count, clean and reshape text instantly, with every word staying on this device.', chips: ['Count', 'Clean', 'Case', 'Compare'] },
  developer: { eyebrow: 'Code, checked fast', description: 'Format, validate and convert developer data without sending it to a server.', chips: ['JSON', 'Base64', 'UUID', 'Regex'] },
  'developer-utilities': { eyebrow: 'Code, checked fast', description: 'Format, validate and convert developer data without sending it to a server.', chips: ['JSON', 'Base64', 'UUID', 'Regex'] },
  everyday: { eyebrow: 'Everyday maths', description: 'Clear calculators for dates, percentages and daily numbers — fast, free and private.', chips: ['Calculator', 'Dates', 'Percent', 'Units'] },
  'calculator-math': { eyebrow: 'Everyday maths', description: 'Clear calculators for dates, percentages and daily numbers — fast, free and private.', chips: ['Calculator', 'Dates', 'Percent', 'Units'] },
};

// DEC-121: prototype hero floating animated tool tiles (owner-approved
// prototype look). Real tools, click opens the tool; presentation only.
const HERO_FLOATING_IDS = [
  'pdf-merger',
  'image-compressor',
  'word-counter',
  'calculator',
  'qr-code-generator',
] as const;

// Category sections: mega families first, converter families after.
// Same sections/cards/styles — only the order changes.
const MEGA_FIRST_CATEGORY_ORDER: ToolFilterGroup[] = [
  'pdf',
  'image',
  'text',
  'text-utilities',
  'developer',
  'developer-utilities',
  'file-utilities',
  'creator-utilities',
  'seo-marketing-utilities',
  'everyday-education-utilities',
  'audio-video-utilities',
  'generators',
  'design-utilities',
  'finance-calculators',
  'everyday-calculators',
  'geometry-calculators',
  'statistics-calculators',
  'physics-calculators',
  'engineering-calculators',
  'chemistry-calculators',
  'business-calculators',
  'electrical-calculators',
  'cooking-calculators',
  'sports-calculators',
  'construction-calculators',
  'automotive-calculators',
  'music-calculators',
  'photography-calculators',
  'ecommerce-calculators',
  'science-calculators',
  'everyday',
  'calculator-math',
];

export const HomepageBench: React.FC<HomepageBenchProps> = ({
  lang,
  tools,
  savedIds,
  recentIds,
  selectedCategory,
  onResetCategory,
  showUrduBanner,
  onDismissUrduBanner,
  onToggleLang,
  onOpenTool,
  onToggleSave,
  onClearHistory,
  onOpenSearchModal,
  onSaveRequest,
  onOpenFormPhotoHub,
  onOpenInvoiceHub,
}) => {
  const t = UI_COPY[lang];
  const rtl = isRtlLang(lang);

  const [heroQuery, setHeroQuery] = useState('');
  // DEC-132: mobile-only search hint; desktop placeholder stays exactly as before.
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobileViewport(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const [expandedCategories, setExpandedCategories] = useState<Partial<Record<ToolFilterGroup, boolean>>>({});
  const [previewText, setPreviewText] = useState(DEFAULT_PREVIEW[lang]);
  const [previewEdited, setPreviewEdited] = useState(false);
  const [requestNote, setRequestNote] = useState('');
  const [requestSaved, setRequestSaved] = useState(false);

  const liveTools = useMemo(() => tools.filter((item) => item.status === 'live'), [tools]);

  // Expand automatically when a user clicks a category from Header mega-menu or breadcrumb
  useEffect(() => {
    if (selectedCategory !== 'all') {
      setExpandedCategories((prev) => ({ ...prev, [selectedCategory]: true }));
    }
  }, [selectedCategory]);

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

  const previewMetrics = useMemo(() => analyzeText(previewText), [previewText]);
  const fmt = useMemo(
    () =>
      new Intl.NumberFormat(
        localeForLang(lang),
      ),
    [lang],
  );

  const deferredHeroQuery = useDeferredValue(heroQuery);
  const searchMatches = useMemo(() => {
    if (!deferredHeroQuery.trim()) return [];
    return searchTools(deferredHeroQuery, liveTools, lang).slice(0, 24);
  }, [deferredHeroQuery, liveTools, lang]);

  const featuredStrongTools = useMemo(() => {
    const map = new Map<string, BenchToolItem>();
    for (const item of liveTools) {
      map.set(item.id, item);
      map.set(item.slug, item);
    }
    return FEATURED_STRONG_IDS.map((id) => map.get(id)).filter((item): item is BenchToolItem => Boolean(item));
  }, [liveTools]);

  const heroFloatingTools = useMemo(() => {
    const map = new Map<string, BenchToolItem>();
    for (const item of liveTools) {
      map.set(item.id, item);
      map.set(item.slug, item);
    }
    return HERO_FLOATING_IDS.map((id) => map.get(id)).filter((item): item is BenchToolItem => Boolean(item));
  }, [liveTools]);

  const marqueeTools = useMemo(() => {
    const core = liveTools.filter((item) => !item.isEngineTool);
    const featuredEngine = liveTools.filter((item) =>
      [
        'remove-duplicate-lines',
        'bold-text-generator',
        'password-generator',
        'find-and-replace',
        'sort-lines-alphabetically',
        'slug-generator',
        'json-beautifier',
        'regex-tester',
        'sha-256-generator',
        'random-picker',
        'instagram-username-generator',
        'business-name-generator',
        'morse-code-encoder',
        'lorem-ipsum-generator',
        'word-frequency-counter',
        'dice-roller',
        'coin-flip',
        'xml-formatter',
        'sql-formatter',
        'emoji-remover',
      ].includes(item.slug),
    );
    return [...core, ...featuredEngine];
  }, [liveTools]);

  const categorySections = useMemo(() => {
    const grouped: Record<ToolFilterGroup, BenchToolItem[]> = {
      text: [],
      image: [],
      pdf: [],
      developer: [],
      everyday: [],
      length: [],
      volume: [],
      'data-transfer': [],
      colour: [],
      angle: [],
      time: [],
      pressure: [],
      'mass-weight': [],
      energy: [],
      'data-storage': [],
      speed: [],
      power: [],
      area: [],
      torque: [],
      'unit-conversion-torque': [],
      luminance: [],
      'time-zone': [],
      currency: [],
      'unit-conversion-paper-size': [],
      'electric-current': [],
      'data-format': [],
      'unit-conversion-frequency': [],
      'unit-conversion-temperature': [],
      'unit-conversion-force': [],
      'unit-conversion-density': [],
      'unit-conversion-flow-rate': [],
      'unit-conversion-screen-size': [],
      'unit-conversion-acceleration': [],
      'unit-conversion-capacitance': [],
      'unit-conversion-dynamic-viscosity': [],
      'unit-conversion-electric-charge': [],
      'unit-conversion-magnetic-flux': [],
      'unit-conversion-mass-flow-rate': [],
      'unit-conversion-electric-voltage': [],
      'unit-conversion-molar-amount': [],
      'unit-conversion-radiation-dose': [],
      'unit-conversion-typography': [],
      'unit-conversion-fuel-economy': [],
      'unit-conversion-conductance': [],
      'unit-conversion-electric-resistance': [],
      'unit-conversion-inductance': [],
      'unit-conversion-electric-field': [],
      'unit-conversion-wave-number': [],
      'unit-conversion-thermal-conductivity': [],
      'unit-conversion-surface-tension': [],
      'unit-conversion-specific-volume': [],
      'unit-conversion-moment-of-inertia': [],
      'unit-conversion-specific-heat': [],
      'unit-conversion-heat-transfer-coefficient': [],
      'unit-conversion-molar-volume': [],
      'unit-conversion-angular-momentum': [],
      'unit-conversion-impulse': [],
      'unit-conversion-magnetic-field-strength': [],
      'unit-conversion-energy-density': [],
      'unit-conversion-engine-displacement': [],
      'unit-conversion-blood-glucose': [],
      'unit-conversion-cholesterol': [],
      'unit-conversion-power-density': [],
      'unit-conversion-cooking-volume': [],
      'calculator-math': [],
      'text-utilities': [],
      'developer-utilities': [],
      'file-utilities': [],
      'creator-utilities': [],
      'seo-marketing-utilities': [],
      'everyday-education-utilities': [],
      'audio-video-utilities': [],
      'generators': [],
      'design-utilities': [],
      'finance-calculators': [],
      'everyday-calculators': [],
      'geometry-calculators': [],
      'statistics-calculators': [],
      'physics-calculators': [],
      'engineering-calculators': [],
      'chemistry-calculators': [],
      'business-calculators': [],
      'electrical-calculators': [],
      'cooking-calculators': [],
      'sports-calculators': [],
      'construction-calculators': [],
      'automotive-calculators': [],
      'music-calculators': [],
      'photography-calculators': [],
      'ecommerce-calculators': [],
      'science-calculators': [],
    };
    for (const item of liveTools) {
      grouped[getToolFilterGroup(item)].push(item);
    }
    const rank = (id: ToolFilterGroup) => {
      const idx = MEGA_FIRST_CATEGORY_ORDER.indexOf(id);
      return idx === -1 ? MEGA_FIRST_CATEGORY_ORDER.length : idx;
    };
    return [...TOOL_FILTER_CATEGORIES]
      .sort((a, b) => rank(a.id) - rank(b.id))
      .map((cat) => ({
        cat,
        tools: grouped[cat.id] ?? [],
      }));
  }, [liveTools]);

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
    const matches = searchTools(heroQuery, liveTools, lang);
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
    <div className="relative pb-16 overflow-x-clip">
      {/* Foreground Content Layer */}
      <div className="relative z-10">
        {/* SECTION 1: Prototype dark forest hero — left copy/search, right floating cards */}
        <section className="tv-proto-hero relative overflow-hidden">
          <BackgroundToolIcons variant="hero" />
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-12 lg:pt-16 pb-8 sm:pb-12 lg:pb-20">
            {showUrduBanner && (
              <div className="tv-proto-urdu-banner max-w-2xl mb-8 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-2 min-w-0">
                  <Globe className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>{t.urduBannerText}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={onToggleLang} className="tv-control min-h-[40px] px-4 text-xs font-bold tv-proto-urdu-action">
                    {t.urduBannerAction}
                  </button>
                  <button type="button" onClick={onDismissUrduBanner} aria-label={t.dismissLabel} className="tv-control min-h-[40px] min-w-[40px] inline-flex items-center justify-center">
                    <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <div className="tv-proto-hero-grid">
              <div className="min-w-0 space-y-5 sm:space-y-7">
                <div className="space-y-3 sm:space-y-5 max-w-2xl">
                  <p className="tv-proto-eyebrow"><span aria-hidden="true" />{t.heroEyebrow}</p>
                  <h1 className="tv-display tv-hero-title tv-proto-hero-title">
                    <span className="tv-proto-title-cream">{t.heroHeadlineStart}</span>
                    <span className="tv-proto-title-sage">{t.heroHeadlineItalic}</span>
                    <span className="tv-proto-title-copper">{t.heroHeadlineEnd}</span>
                  </h1>
                  <p className="tv-proto-hero-sub">{t.heroSubhead}</p>
                </div>

                <div className="max-w-2xl space-y-4">
                  <form onSubmit={handleHeroSearchSubmit} className="tv-proto-search">
                    <div className="flex items-center gap-3 px-3 flex-1 min-w-0">
                      <Search className="w-5 h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <input
                        type="search"
                        value={heroQuery}
                        onChange={(e) => setHeroQuery(e.target.value)}
                        placeholder={lang === 'en' ? (isMobileViewport ? 'Tool ka naam likhein — masalan pdf merge' : 'Try "merge pdf" or "qr code"...') : activePlaceholder}
                        aria-label={t.searchPlaceholder}
                        className="w-full min-h-[48px] bg-transparent text-base"
                      />
                    </div>
                    <button type="submit" className="tv-proto-search-button">{t.searchButton}</button>
                  </form>

                  {heroQuery.trim() && (
                    <div className="tv-card p-3.5 space-y-2 text-start" style={{ boxShadow: 'var(--tv-shadow-lift)' }}>
                      <span className="sr-only" role="status" aria-live="polite">
                        {searchMatches.length} {tr(lang, 'tools found', 'ٹولز ملے')}
                      </span>
                      {searchMatches.length > 0 ? (
                        searchMatches.slice(0, 6).map((tool) => (
                          <button key={tool.id} type="button" onClick={() => onOpenTool(tool)} className="tv-control w-full text-start p-2.5 border flex items-center justify-between gap-3 transition-colors hover:border-[var(--tv-accent)]" style={{ backgroundColor: 'var(--tv-ground)', borderColor: 'var(--tv-hairline)' }}>
                            <div className="flex items-center gap-3 min-w-0">
                              <ToolIconBadge toolId={tool.id} size="sm" />
                              <div className="min-w-0">
                                <div className="text-sm font-bold truncate" style={{ color: 'var(--tv-ink)' }}>{loc(tool.title, lang)}</div>
                                <div className="text-xs truncate" style={{ color: 'var(--tv-ink-muted)' }}>{loc(tool.category, lang)} · {loc(tool.processingLabel, lang)}</div>
                              </div>
                            </div>
                            <ArrowRight className={`w-4 h-4 shrink-0 ${rtl ? 'rotate-180' : ''}`} style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={2} aria-hidden="true" />
                          </button>
                        ))
                      ) : (
                        <div className="space-y-3 p-1.5">
                          <div className="text-sm font-bold" style={{ color: 'var(--tv-ink)' }}>{t.zeroResultsTitle}</div>
                          <p className="text-xs" style={{ color: 'var(--tv-ink-muted)' }}>{t.zeroResultsRelax}</p>
                          {primaryWordCounter && (
                            <button type="button" onClick={() => onOpenTool(primaryWordCounter)} className="tv-control min-h-[40px] px-4 text-xs font-semibold inline-flex items-center gap-2" style={{ backgroundColor: 'var(--tv-sage)', color: 'var(--tv-sage-contrast)' }}>
                              <span>{t.zeroResultsNearest}</span>
                              <ArrowRight className={`w-3.5 h-3.5 ${rtl ? 'rotate-180' : ''}`} strokeWidth={1.75} aria-hidden="true" />
                            </button>
                          )}
                          <form onSubmit={handleRequestSubmit} className="pt-2 border-t flex flex-col sm:flex-row gap-2" style={{ borderColor: 'var(--tv-hairline)' }}>
                            <input type="text" value={requestNote} onChange={(e) => setRequestNote(e.target.value)} placeholder={t.zeroResultsRequestPlaceholder} aria-label={t.zeroResultsRequestLabel} className="tv-control flex-1 min-h-[42px] px-3 border text-xs bg-transparent" style={{ borderColor: 'var(--tv-hairline-strong)', color: 'var(--tv-ink)' }} />
                            <button type="submit" className="tv-control min-h-[42px] px-3.5 border text-xs font-semibold" style={{ backgroundColor: 'var(--tv-surface-lift)', borderColor: 'var(--tv-hairline)', color: 'var(--tv-ink)' }}>{t.zeroResultsRequestSubmit}</button>
                          </form>
                          {requestSaved && <p className="text-xs font-medium" style={{ color: 'var(--tv-sage-ink)' }}>{t.zeroResultsSavedMsg}</p>}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {(lang === 'en'
                      ? [
                          { label: 'Word counter', query: 'word counter' },
                          { label: 'PDF merger', query: 'pdf merger' },
                          { label: 'Passport photo', query: 'passport photo' },
                          { label: 'QR code', query: 'qr code' },
                          { label: 'JSON formatter', query: 'json formatter' },
                        ]
                      : POPULAR_SEARCH_CHIPS[lang]
                    ).map((chip) => (
                      <button
                        key={chip.query}
                        type="button"
                        onClick={() => {
                          setHeroQuery(chip.query);
                          const direct = searchTools(chip.query, liveTools, lang);
                          if (direct.length === 1) onOpenTool(direct[0]);
                        }}
                        className="tv-proto-chip"
                      >
                        {chip.label}
                      </button>
                    ))}
                    {/* DEC-134/DEC-135: one chip per hub; no new homepage section. */}
                    <button
                      type="button"
                      onClick={onOpenFormPhotoHub}
                      className="tv-proto-chip"
                    >
                      {tr(lang, 'Form Photo Hub', 'فارم فوٹو ہب')}
                    </button>
                    <button
                      type="button"
                      onClick={onOpenInvoiceHub}
                      className="tv-proto-chip"
                    >
                      {tr(lang, 'Invoice Hub', 'انوائس ہب')}
                    </button>
                  </div>
                </div>
              </div>

              <div className="tv-proto-floating-stage" role="list" aria-label={tr(lang, "Popular tools", "نمایاں اوزار")}>
                <div className="tv-proto-orbit" aria-hidden="true" />
                {heroFloatingTools.map((tool, index) => {
                  const subtitle = HERO_CARD_SUBTITLES[tool.slug] ?? HERO_CARD_SUBTITLES[tool.id];
                  const isQr = tool.slug === 'qr-code-generator' || tool.id === 'qr-code-generator';
                  return (
                    <button
                      key={`hero-card-${tool.id}`}
                      type="button"
                      role="listitem"
                      onClick={() => onOpenTool(tool)}
                      className={`tv-proto-float-card tv-proto-float-${index + 1} ${isQr ? 'tv-proto-float-qr' : ''}`}
                      style={{ animationDelay: `${index * 0.55}s` }}
                      aria-label={loc(tool.title, lang)}
                    >
                      {isQr ? (
                        <span className="tv-proto-qr-visual"><StrongToolVisual toolId={tool.slug} /></span>
                      ) : (
                        <>
                          <span className="tv-proto-float-icon"><ToolIconBadge toolId={tool.id} size="md" /></span>
                          <span className="min-w-0 text-start">
                            <span className="block font-bold leading-tight truncate">{lang === 'en' ? (PROTO_SHORT_TITLES[tool.slug] ?? loc(tool.title, lang)) : loc(tool.title, lang)}</span>
                            <span className="block text-sm opacity-65 truncate">{subtitle ? tr(lang, subtitle.en, subtitle.ur) : loc(tool.category, lang)}</span>
                          </span>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Featured mega tools on cream, prototype large visual cards */}
        <section className="tv-proto-featured-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-16">
            <div className="space-y-6">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="tv-proto-section-eyebrow">{tr(lang, "Mega tools", "نمایاں اوزار")}</p>
                  <h2 className="tv-display text-3xl sm:text-4xl" style={{ color: 'var(--tv-heading-ink)' }}>
                    {tr(lang, "Start with the tools people need most", "سب سے زیادہ استعمال ہونے والے اوزار")}
                  </h2>
                </div>
                <span className="text-sm" style={{ color: 'var(--tv-ink-muted)' }}>
                  {tr(lang, "Ready in one click", "ایک کلک میں تیار")}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                {featuredStrongTools.map((tool) => (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => onOpenTool(tool)}
                    className="tv-proto-mega-card group"
                  >
                    <span className="tv-proto-mega-visual">
                      <span className="tv-proto-mega-badge">{tr(lang, "MEGA TOOL", "نمایاں آلہ")}</span>
                      <StrongToolVisual toolId={tool.slug} />
                    </span>
                    <span className="tv-proto-mega-body">
                      <span className="min-w-0">
                        <span className="block text-xl font-bold leading-tight" style={{ color: 'var(--tv-heading-ink)' }}>{lang === 'en' ? (PROTO_SHORT_TITLES[tool.slug] ?? loc(tool.title, lang)) : loc(tool.title, lang)}</span>
                        <span className="mt-1.5 block text-[15px] leading-snug" style={{ color: 'var(--tv-ink-muted)' }}>{loc(tool.summary, lang)}</span>
                      </span>
                      <span className="tv-proto-arrow-circle" aria-hidden="true">
                        <ArrowRight className={`w-5 h-5 ${rtl ? 'rotate-180' : ''}`} strokeWidth={2} />
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Prototype moving marquee line (DEC-121, visible gentle scroll) */}
        <section
          aria-label={t.marqueeAriaLabel}
          className="w-full max-w-full border-y py-3.5 overflow-hidden tv-marquee-viewport"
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
                className="tv-marquee-chip tv-control shrink-0 min-h-[44px] px-4 py-2 border inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold transition-colors hover:border-[var(--tv-accent)]"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
                dir={rtl ? 'rtl' : 'ltr'}
              >
                <ToolIconBadge toolId={tool.id} size="sm" />
                <span className="whitespace-nowrap">{loc(tool.title, lang)}</span>
              </button>
            ))}
            {marqueeTools.map((tool) => (
              <button
                key={`mq-2-${tool.id}`}
                type="button"
                tabIndex={-1}
                aria-hidden="true"
                onClick={() => onOpenTool(tool)}
                className="tv-marquee-duplicate tv-marquee-chip tv-control shrink-0 min-h-[44px] px-4 py-2 border inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold transition-colors hover:border-[var(--tv-accent)]"
                style={{
                  backgroundColor: 'var(--tv-ground)',
                  borderColor: 'var(--tv-hairline)',
                  color: 'var(--tv-ink)',
                }}
                dir={rtl ? 'rtl' : 'ltr'}
              >
                <ToolIconBadge toolId={tool.id} size="sm" />
                <span className="whitespace-nowrap">{loc(tool.title, lang)}</span>
              </button>
            ))}
          </div>
        </section>

        {/* SECTION 3: Category-Wise Tool Sections (No top category filter pill wall, 6-8 tools initially + View all per category) */}
        <section id="all-tools-grid" className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-16 space-y-8 sm:space-y-12 scroll-mt-20">
          {selectedCategory !== 'all' && (
            <div
              className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b text-xs sm:text-sm"
              style={{ borderColor: 'var(--tv-hairline)' }}
            >
              <span className="font-bold" style={{ color: 'var(--tv-ink)' }}>
                {loc(TOOL_FILTER_CATEGORIES.find((c) => c.id === selectedCategory)?.label, lang)}
              </span>
              <button
                type="button"
                onClick={onResetCategory}
                className="tv-control min-h-[40px] px-4 border text-xs font-semibold transition-colors hover:border-[var(--tv-accent)]"
                style={{
                  backgroundColor: 'var(--tv-surface)',
                  borderColor: 'var(--tv-hairline-strong)',
                  color: 'var(--tv-accent-ink)',
                }}
              >
                {lang === 'hi'
                  ? `सभी ${fmt.format(TOOL_FILTER_CATEGORIES.length)} श्रेणियाँ देखें`
                  : lang === 'ar'
                    ? `عرض جميع الأقسام (${fmt.format(TOOL_FILTER_CATEGORIES.length)})`
                    : lang === 'bn'
                      ? `সব ${fmt.format(TOOL_FILTER_CATEGORIES.length)}টি বিভাগ দেখুন`
                      : `${tr(lang, 'Show all', 'تمام')} ${fmt.format(TOOL_FILTER_CATEGORIES.length)} ${tr(lang, 'categories', 'زمرے دیکھیں')}`}
              </button>
            </div>
          )}

          {categorySections.map(({ cat, tools: catTools }, sectionIndex) => {
            const isExpanded = Boolean(expandedCategories[cat.id]);
            const visibleTools = isExpanded ? catTools : catTools.slice(0, 8);
            const hasMore = catTools.length > 8;
            const cardTheme = CATEGORY_CARD_THEMES[cat.id] ?? CATEGORY_CARD_THEMES.text;

            return (
              <LazyCategorySection key={cat.id} anchorId={`cat-${cat.id}`} eager={sectionIndex < 3 || selectedCategory !== 'all'}>
              <section
                id={`cat-${cat.id}`}
                className="space-y-6 scroll-mt-20 tv-category-section"
              >
                {/* Prototype category banner: copy + chips left, large visual right */}
                <div className="tv-proto-category-banner" style={{ '--tv-cat-primary': cardTheme.primary, '--tv-cat-bg': cardTheme.badgeBg, '--tv-cat-border': cardTheme.cardBorder } as React.CSSProperties}>
                  <div className="min-w-0 space-y-3 relative z-10">
                    <p className="tv-proto-category-eyebrow">{CATEGORY_BANNER_COPY[cat.id] ? tr(lang, CATEGORY_BANNER_COPY[cat.id]!.eyebrow) : loc(cat.label, lang)}</p>
                    <h2 className="tv-display tv-proto-category-title">{loc(cat.label, lang)}</h2>
                    <p className="tv-proto-category-desc">
                      {(CATEGORY_BANNER_COPY[cat.id] ? tr(lang, CATEGORY_BANNER_COPY[cat.id]!.description) : null) ?? `${fmt.format(catTools.length)} ${tr(lang, "local browser tools, with zero uploads.", "مقامی براؤزر اوزار، بغیر اپلوڈ کے۔")}`}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {(CATEGORY_BANNER_COPY[cat.id]?.chips.map((chip) => tr(lang, chip)) ?? catTools.slice(0, 4).map((tool) => loc(tool.title, lang))).map((chip) => (
                        <span key={chip} className="tv-proto-category-chip">{chip}</span>
                      ))}
                    </div>
                  </div>
                  <div className="tv-proto-category-visual" aria-hidden="true">
                    {cat.id === 'pdf' ? <StrongToolVisual toolId="pdf-merger" /> :
                     cat.id === 'image' ? <StrongToolVisual toolId="image-compressor" /> :
                     cat.id === 'text' || cat.id === 'text-utilities' ? <StrongToolVisual toolId="word-counter" /> :
                     cat.id === 'developer' || cat.id === 'developer-utilities' || cat.id === 'data-format' ? <StrongToolVisual toolId="json-formatter" /> :
                     cat.id === 'file-utilities' ? <StrongToolVisual toolId="qr-code-generator" /> :
                     cat.id === 'everyday' || cat.id === 'calculator-math' || cat.id.includes('calculators') ? <StrongToolVisual toolId="calculator" /> :
                     <CategoryDefiningVisual categoryId={cat.id} />}
                  </div>
                </div>

                {/* Uniform Cards Grid (Icon Top, Bold Name, 1-Line Description, Category Label) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {visibleTools.map((tool) => {
                    const isSaved = savedIds.includes(tool.id);
                    const titleText = loc(tool.title, lang);
                    const summaryText = loc(tool.summary, lang);
                    return (
                      <article
                        key={tool.id}
                        className="tv-tool-card tv-proto-tool-card w-full min-w-0 p-5 h-full flex flex-col justify-between gap-4 relative overflow-hidden group"
                        style={{
                          borderColor: cardTheme.cardBorder,
                        }}
                      >
                        <div className="space-y-4 min-w-0">
                          <div className="flex items-start justify-between gap-3">
                            <button
                              type="button"
                              tabIndex={-1}
                              aria-hidden="true"
                              onClick={() => onOpenTool(tool)}
                              className="inline-flex text-start"
                            >
                              <ToolIconBadge toolId={tool.id} size="md" />
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleSave(tool.id)}
                              aria-pressed={isSaved}
                              aria-label={isSaved ? `${t.savedLabel}: ${titleText}` : `${t.saveLabel}: ${titleText}`}
                              title={isSaved ? t.savedLabel : t.saveLabel}
                              className="tv-control min-h-[40px] min-w-[40px] inline-flex items-center justify-center border transition-colors shrink-0"
                              style={{
                                backgroundColor: isSaved ? cardTheme.badgeBg : 'transparent',
                                borderColor: isSaved ? cardTheme.primary : 'var(--tv-hairline)',
                                color: isSaved ? cardTheme.primary : 'var(--tv-ink-muted)',
                              }}
                            >
                              {isSaved ? (
                                <BookmarkCheck className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                              ) : (
                                <Bookmark className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                              )}
                            </button>
                          </div>

                          <a
                            href={toolHref(lang, tool)}
                            onClick={(e) => openToolClick(e, () => onOpenTool(tool))}
                            className="w-full text-start space-y-1.5 min-w-0 block"
                          >
                            <h3 className="text-base font-bold leading-snug line-clamp-2" style={{ color: 'var(--tv-heading-ink)' }}>
                              {titleText}
                            </h3>
                            <p
                              className="text-sm leading-snug line-clamp-1"
                              style={{ color: 'var(--tv-ink-muted)' }}
                              title={summaryText}
                            >
                              {summaryText}
                            </p>
                          </a>
                        </div>

                        <div
                          className="pt-3 border-t flex items-center justify-between gap-2 text-xs"
                          style={{ borderColor: cardTheme.cardBorder }}
                        >
                          <span
                            className="font-semibold px-2 py-0.5 rounded-full text-[11px] truncate"
                            style={{
                              backgroundColor: cardTheme.badgeBg,
                              color: cardTheme.badgeInk,
                            }}
                          >
                            {loc(cat.label, lang)}
                          </span>
                          <a
                            href={toolHref(lang, tool)}
                            tabIndex={-1}
                            aria-hidden="true"
                            onClick={(e) => openToolClick(e, () => onOpenTool(tool))}
                            className="inline-flex items-center gap-1 font-bold shrink-0 transition-colors"
                            style={{ color: cardTheme.primary }}
                          >
                            <span>{t.openToolCta}</span>
                            <ArrowRight
                              className={`tv-tool-arrow w-3.5 h-3.5 ${rtl ? 'rotate-180' : ''}`}
                              strokeWidth={2.2}
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {hasMore && (
                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={() => setExpandedCategories((prev) => ({ ...prev, [cat.id]: !isExpanded }))}
                      className="tv-proto-view-all"
                    >
                      {isExpanded
                        ? (tr(lang, "Show fewer", "مختصر فہرست"))
                        : `${tr(lang, 'View all', 'تمام')} ${loc(cat.label, lang)} ${tr(lang, 'tools', 'اوزار دیکھیں')}`}
                      <ArrowRight className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </section>
              </LazyCategorySection>
            );
          })}
        </section>

        {/* SECTION 4: Quick Word Counter & Running on This Device Only Trust Card */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Quick Word Counter Tryout Card (Deep Espresso Coffee Brown + Warm Cream Light Text) */}
            <div
              className="lg:col-span-7 tv-stage p-6 flex flex-col justify-between gap-4"
              style={{
                backgroundColor: 'var(--tv-espresso-card)',
                borderColor: 'var(--tv-espresso-border)',
                color: 'var(--tv-espresso-ink)',
              }}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--tv-espresso-border)' }}>
                  <div className="flex items-center gap-2.5">
                    <ToolIconBadge toolId="word-counter" size="xs" />
                    <span className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--tv-espresso-ink)' }}>
                      {t.liveBenchBadge}
                    </span>
                  </div>
                  <span className="tv-mono text-xs font-semibold whitespace-nowrap" style={{ color: 'var(--tv-espresso-muted)' }}>
                    {t.freeForever}
                  </span>
                </div>

                <label htmlFor="hero-live-preview" className="block text-xs" style={{ color: 'var(--tv-espresso-muted)' }}>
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
                  className="tv-control w-full p-3 border text-sm resize-y leading-relaxed"
                  style={{
                    backgroundColor: 'var(--tv-espresso-box)',
                    borderColor: 'var(--tv-espresso-border)',
                    color: 'var(--tv-espresso-ink)',
                  }}
                />

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div
                    className="tv-recess p-2.5 min-w-0"
                    style={{
                      backgroundColor: 'var(--tv-espresso-box)',
                      borderColor: 'var(--tv-espresso-border)',
                    }}
                  >
                    <div className="tv-mono text-base font-bold" style={{ color: 'var(--tv-espresso-ink)' }}>
                      {fmt.format(previewMetrics.words)}
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: 'var(--tv-espresso-muted)' }}>
                      {t.statWords}
                    </div>
                  </div>
                  <div
                    className="tv-recess p-2.5 min-w-0"
                    style={{
                      backgroundColor: 'var(--tv-espresso-box)',
                      borderColor: 'var(--tv-espresso-border)',
                    }}
                  >
                    <div className="tv-mono text-base font-bold" style={{ color: 'var(--tv-espresso-ink)' }}>
                      {fmt.format(previewMetrics.charactersWithSpaces)}
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: 'var(--tv-espresso-muted)' }}>
                      {t.statCharsWith}
                    </div>
                  </div>
                  <div
                    className="tv-recess p-2.5 min-w-0"
                    style={{
                      backgroundColor: 'var(--tv-espresso-box)',
                      borderColor: 'var(--tv-espresso-border)',
                    }}
                  >
                    <div className="tv-mono text-base font-bold" style={{ color: 'var(--tv-espresso-ink)' }} dir="ltr">
                      0 B
                    </div>
                    <div className="text-[11px] leading-snug" style={{ color: 'var(--tv-espresso-muted)' }}>
                      {tr(lang, "Uploaded", { ur: "اپلوڈ", hi: "अपलोड", ar: "مرفوع", bn: "আপলোড" })}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={!primaryWordCounter}
                onClick={() => primaryWordCounter && onOpenTool(primaryWordCounter)}
                className="tv-control w-full min-h-[44px] px-4 text-sm font-bold inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: 'var(--tv-espresso-ink)',
                  color: 'var(--tv-espresso-box)',
                }}
              >
                <span>{t.openFullInstrument}</span>
                <ArrowRight
                  className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`}
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Running on This Device Only Trust Card (Preserved cleanly with 0 mid-phrase wrapping) */}
            <div className="lg:col-span-5 tv-stage p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 min-w-0">
                    <ShieldCheck
                      className="w-5 h-5 shrink-0"
                      style={{ color: 'var(--tv-sage-ink)' }}
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold leading-snug" style={{ color: 'var(--tv-ink)' }}>
                      {t.trustCardBadge}
                    </span>
                  </div>
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--tv-accent-ink)' }}
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                  {t.trustCardSub}
                </p>
              </div>
              <TrustGauge lang={lang} compact />
            </div>
          </div>
        </section>

        {/* SECTION 5: Saved & Recent Quick Access + Honest Privacy Guarantees */}
        <section id="privacy-guarantees" className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 space-y-12">
          <aside className="tv-recess p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="tv-smallcaps text-[11px]" style={{ color: 'var(--tv-accent-ink)' }}>
                  {t.ledgerEyebrow}
                </p>
                <h2 className="text-lg font-bold" style={{ color: 'var(--tv-heading-ink)' }}>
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {savedAndRecent.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenTool(item)}
                    className="tv-control text-start p-3 border min-h-[48px] flex items-center justify-between gap-3 transition-colors hover:border-[var(--tv-accent)]"
                    style={{
                      backgroundColor: 'var(--tv-surface)',
                      borderColor: 'var(--tv-hairline)',
                      color: 'var(--tv-ink)',
                    }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ToolIconBadge toolId={item.id} size="xs" />
                      <span className="text-xs font-bold truncate">{loc(item.title, lang)}</span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 ${rtl ? 'rotate-180' : ''}`}
                      style={{ color: 'var(--tv-accent-ink)' }}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                {t.savedEmpty}
              </p>
            )}
          </aside>

          {/* Honest Guarantees */}
          <div className="space-y-8">
            <div className="space-y-2 max-w-2xl">
              <p className="tv-smallcaps text-xs" style={{ color: 'var(--tv-accent-ink)' }}>
                {t.privacyEyebrow}
              </p>
              <h2 className="tv-display text-2xl sm:text-3xl text-balance" style={{ color: 'var(--tv-heading-ink)' }}>
                {t.privacyHeading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {t.privacyPoints.map((point, idx) => (
                <ScrollTiltCard key={point.title} className="h-full w-full min-w-0">
                  <div className="tv-card w-full min-w-0 p-6 h-full space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="tv-mono text-xs font-bold" style={{ color: 'var(--tv-accent-ink)' }} dir="ltr">
                        0{idx + 1}
                      </span>
                      {idx === 0 ? (
                        <WifiOff className="w-4 h-4" style={{ color: 'var(--tv-sage-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                      ) : (
                        <Sparkles className="w-4 h-4" style={{ color: 'var(--tv-accent-ink)' }} strokeWidth={1.75} aria-hidden="true" />
                      )}
                    </div>
                    <h3 className="text-lg font-bold" style={{ color: 'var(--tv-heading-ink)' }}>
                      {point.title}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                      {point.body}
                    </p>
                  </div>
                </ScrollTiltCard>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
