import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BackToTopRing } from './components/BackToTopRing';
import { Base64Workspace } from './components/Base64Workspace';
import { CalculatorWorkspace } from './components/CalculatorWorkspace';
import { CaseConverterWorkspace } from './components/CaseConverterWorkspace';
import { CommandSearchModal } from './components/CommandSearchModal';
import { DateCalculatorWorkspace } from './components/DateCalculatorWorkspace';
import { EngineToolShell } from './components/EngineToolShell';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomepageBench } from './components/HomepageBench';
import { ImageCompressorWorkspace } from './components/ImageCompressorWorkspace';
import { ImageFormatConverterWorkspace } from './components/ImageFormatConverterWorkspace';
import { ImageResizerWorkspace } from './components/ImageResizerWorkspace';
import { ImageToPdfWorkspace } from './components/ImageToPdfWorkspace';
import { JsonFormatterWorkspace } from './components/JsonFormatterWorkspace';
import { PdfMergerWorkspace } from './components/PdfMergerWorkspace';
import { PdfSplitterWorkspace } from './components/PdfSplitterWorkspace';
import { PdfToImageWorkspace } from './components/PdfToImageWorkspace';
import { TextCleanerWorkspace } from './components/TextCleanerWorkspace';
import { TextDiffCheckerWorkspace } from './components/TextDiffCheckerWorkspace';
import { UnitConverterWorkspace } from './components/UnitConverterWorkspace';
import { UuidGeneratorWorkspace } from './components/UuidGeneratorWorkspace';
import { WordCounterWorkspace } from './components/WordCounterWorkspace';
import { ToolBreadcrumbBar, ToolRelatedStrip } from './components/ToolFlowChrome';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { KeyboardShortcutsModal } from './components/KeyboardShortcutsModal';
import {
  BENCH_TOOLS,
  UI_COPY,
  buildBenchToolsFromManifest,
  getToolFilterGroup,
  type BenchToolItem,
  type Lang,
  type PageView,
  type Slice1PublicManifest,
  type ThemeMode,
  type ThemePalette,
  type ToolFilterGroup,
} from './data/benchData';
import { benchMotionLoop } from './lib/motionLoop';
import {
  getAllEngineTools,
  getEngineBenchItems,
  getEngineToolByRoute,
} from './tools/registry';

const STORAGE_KEYS = {
  theme: 'tv-theme',
  palette: 'tv-palette',
  lang: 'tv-lang',
  saved: 'tv-saved-tools',
  recent: 'tv-recent-tools',
  urduBannerDismissed: 'tv-urdu-banner-dismissed',
  requests: 'tv-tool-requests',
  manifest: 'tv-slice1-manifest',
} as const;

const ALL_VIEWS: PageView[] = [
  'word-counter',
  'case-converter',
  'text-cleaner',
  'text-diff-checker',
  'image-compressor',
  'image-resizer',
  'image-format-converter',
  'pdf-merger',
  'pdf-splitter',
  'pdf-to-image',
  'image-to-pdf',
  'json-formatter',
  'base64-encoder',
  'uuid-generator',
  'calculator',
  'date-calculator',
  'unit-converter',
];

export function buildLocalePath(lang: Lang, view: PageView): string {
  if (view === 'home') return `/${lang}/`;
  return `/${lang}/${view}/`;
}

function parseLocaleRouteFromLocation(): { lang: Lang; view: PageView; needsNormalize: boolean } {
  try {
    const pathname = window.location.pathname || '/';
    const clean = pathname.replace(/\/+$/, '') || '/';
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    const qTool = params.get('tool');

    if (clean === '/en') return { lang: 'en', view: 'home', needsNormalize: !pathname.endsWith('/') };
    if (clean === '/ur') return { lang: 'ur', view: 'home', needsNormalize: !pathname.endsWith('/') };

    // Match locale-prefixed engine routes: /<locale>/<category>/<tool-slug>/
    const engineMatch = /^\/(en|ur)\/([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(clean);
    if (engineMatch) {
      const matchedTool = getEngineToolByRoute(engineMatch[2], engineMatch[3]);
      if (matchedTool) {
        return {
          lang: engineMatch[1] as Lang,
          view: `${matchedTool.categorySlug}/${matchedTool.slug}` as PageView,
          needsNormalize: !pathname.endsWith('/'),
        };
      }
    }

    for (const viewName of ALL_VIEWS) {
      if (clean === `/en/${viewName}`) return { lang: 'en', view: viewName, needsNormalize: !pathname.endsWith('/') };
      if (clean === `/ur/${viewName}`) return { lang: 'ur', view: viewName, needsNormalize: !pathname.endsWith('/') };
    }

    const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    const resolvedLang: Lang =
      qLang === 'ur' || qLang === 'en' ? qLang : saved === 'ur' ? 'ur' : 'en';

    let resolvedView: PageView = 'home';
    const bareEngineMatch = /^\/([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(clean);
    if (bareEngineMatch) {
      const matchedBareTool = getEngineToolByRoute(bareEngineMatch[1], bareEngineMatch[2]);
      if (matchedBareTool) {
        resolvedView = `${matchedBareTool.categorySlug}/${matchedBareTool.slug}` as PageView;
      }
    }
    if (resolvedView === 'home' && qTool && ALL_VIEWS.includes(qTool as PageView)) {
      resolvedView = qTool as PageView;
    } else if (resolvedView === 'home') {
      for (const viewName of ALL_VIEWS) {
        if (clean.endsWith(`/${viewName}`)) {
          resolvedView = viewName;
          break;
        }
      }
    }

    return {
      lang: resolvedLang,
      view: resolvedView,
      needsNormalize: true,
    };
  } catch {
    return { lang: 'en', view: 'home', needsNormalize: false };
  }
}

function readInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.theme);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.document.documentElement.classList.contains('dark')) return 'dark';
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage restriction
  }
  return 'light';
}

const VALID_PALETTES: ThemePalette[] = ['slate-blue', 'forest-emerald'];

function readInitialPalette(): ThemePalette {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.palette) as ThemePalette | null;
    if (saved && VALID_PALETTES.includes(saved)) return saved;
    const attr = window.document.documentElement.getAttribute('data-tv-palette') as ThemePalette | null;
    if (attr && VALID_PALETTES.includes(attr)) return attr;
  } catch {
    // Ignore storage restriction
  }
  return 'slate-blue';
}

function readCachedManifest(): Slice1PublicManifest | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.manifest);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Slice1PublicManifest;
    if (parsed && Array.isArray(parsed.publishedTools) && parsed.publishedTools.length > 17) {
      return parsed;
    }
  } catch {
    // Ignore storage restriction
  }
  return null;
}

function readStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((item): item is string => typeof item === 'string');
    }
  } catch {
    // Ignore parse/storage error
  }
  return [];
}

function readBannerDismissed(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.urduBannerDismissed) === '1';
  } catch {
    return false;
  }
}

function syncLocaleUrl(nextLang: Lang, nextView: PageView, replace = false) {
  try {
    const targetPath = buildLocalePath(nextLang, nextView);
    const hash = window.location.hash || '';
    const nextUrl = `${targetPath}${hash}`;
    if (replace) {
      window.history.replaceState({}, '', nextUrl);
    } else if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', nextUrl);
    }
  } catch {
    // Ignore history error
  }
}

function upsertHeadMeta(selector: string, createEl: () => HTMLElement, apply: (el: HTMLElement) => void) {
  const head = window.document.head;
  if (!head) return;
  let el = head.querySelector(selector) as HTMLElement | null;
  if (!el) {
    el = createEl();
    head.appendChild(el);
  }
  apply(el);
}

export default function App() {
  const initialRoute = useMemo(() => parseLocaleRouteFromLocation(), []);
  const [theme, setTheme] = useState<ThemeMode>(readInitialTheme);
  const [palette, setPalette] = useState<ThemePalette>(readInitialPalette);
  const [lang, setLang] = useState<Lang>(initialRoute.lang);
  const [view, setView] = useState<PageView>(initialRoute.view);
  const [manifest, setManifest] = useState<Slice1PublicManifest | null>(readCachedManifest);
  const [savedIds, setSavedIds] = useState<string[]>(() => readStringArray(STORAGE_KEYS.saved));
  const [recentIds, setRecentIds] = useState<string[]>(() => readStringArray(STORAGE_KEYS.recent));
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(readBannerDismissed);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchModalQuery, setSearchModalQuery] = useState('');
  const [shortcutsModalOpen, setShortcutsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolFilterGroup>('all');

  const engineTools = useMemo(() => getAllEngineTools(), []);
  const engineBenchItems = useMemo(() => getEngineBenchItems(), []);
  const catalogTools = useMemo(
    () => buildBenchToolsFromManifest(manifest, engineBenchItems),
    [manifest, engineBenchItems],
  );
  const activeEngineTool = useMemo(() => {
    if (!view.includes('/')) return undefined;
    const [catSlug, toolSlug] = view.split('/');
    return getEngineToolByRoute(catSlug, toolSlug);
  }, [view]);
  const activeEngineBenchItem = useMemo(() => {
    if (!activeEngineTool) return undefined;
    return catalogTools.find((item) => item.slug === activeEngineTool.slug);
  }, [activeEngineTool, catalogTools]);
  const activeToolItem = useMemo(() => {
    if (view === 'home') return undefined;
    if (activeEngineBenchItem) return activeEngineBenchItem;
    return catalogTools.find((item) => item.id === view);
  }, [activeEngineBenchItem, catalogTools, view]);
  const wordCounterTool = useMemo(
    () => catalogTools.find((item) => item.id === 'word-counter') ?? BENCH_TOOLS[0],
    [catalogTools],
  );
  const caseConverterTool = useMemo(
    () => catalogTools.find((item) => item.id === 'case-converter') ?? BENCH_TOOLS[1],
    [catalogTools],
  );
  const textCleanerTool = useMemo(
    () => catalogTools.find((item) => item.id === 'text-cleaner') ?? BENCH_TOOLS[2],
    [catalogTools],
  );
  const textDiffCheckerTool = useMemo(
    () => catalogTools.find((item) => item.id === 'text-diff-checker') ?? BENCH_TOOLS[3],
    [catalogTools],
  );
  const imageCompressorTool = useMemo(
    () => catalogTools.find((item) => item.id === 'image-compressor') ?? BENCH_TOOLS[4],
    [catalogTools],
  );
  const imageResizerTool = useMemo(
    () => catalogTools.find((item) => item.id === 'image-resizer') ?? BENCH_TOOLS[5],
    [catalogTools],
  );
  const imageFormatConverterTool = useMemo(
    () => catalogTools.find((item) => item.id === 'image-format-converter') ?? BENCH_TOOLS[6],
    [catalogTools],
  );

  const pdfMergerTool = useMemo(
    () => catalogTools.find((item) => item.id === 'pdf-merger') ?? BENCH_TOOLS[7],
    [catalogTools],
  );
  const pdfSplitterTool = useMemo(
    () => catalogTools.find((item) => item.id === 'pdf-splitter') ?? BENCH_TOOLS[8],
    [catalogTools],
  );
  const pdfToImageTool = useMemo(
    () => catalogTools.find((item) => item.id === 'pdf-to-image') ?? BENCH_TOOLS[9],
    [catalogTools],
  );
  const imageToPdfTool = useMemo(
    () => catalogTools.find((item) => item.id === 'image-to-pdf') ?? BENCH_TOOLS[10],
    [catalogTools],
  );

  const jsonFormatterTool = useMemo(
    () => catalogTools.find((item) => item.id === 'json-formatter') ?? BENCH_TOOLS[11],
    [catalogTools],
  );
  const base64EncoderTool = useMemo(
    () => catalogTools.find((item) => item.id === 'base64-encoder') ?? BENCH_TOOLS[12],
    [catalogTools],
  );
  const uuidGeneratorTool = useMemo(
    () => catalogTools.find((item) => item.id === 'uuid-generator') ?? BENCH_TOOLS[13],
    [catalogTools],
  );
  const calculatorTool = useMemo(
    () => catalogTools.find((item) => item.id === 'calculator') ?? BENCH_TOOLS.find((b) => b.id === 'calculator')!,
    [catalogTools],
  );
  const dateCalculatorTool = useMemo(
    () => catalogTools.find((item) => item.id === 'date-calculator') ?? BENCH_TOOLS.find((b) => b.id === 'date-calculator')!,
    [catalogTools],
  );
  const unitConverterTool = useMemo(
    () => catalogTools.find((item) => item.id === 'unit-converter') ?? BENCH_TOOLS.find((b) => b.id === 'unit-converter')!,
    [catalogTools],
  );

  const isWordCounterPublished = wordCounterTool.status === 'live';
  const isCaseConverterPublished = caseConverterTool.status === 'live';
  const isTextCleanerPublished = textCleanerTool.status === 'live';
  const isTextDiffCheckerPublished = textDiffCheckerTool.status === 'live';
  const isImageCompressorPublished = imageCompressorTool.status === 'live';
  const isImageResizerPublished = imageResizerTool.status === 'live';
  const isImageFormatConverterPublished = imageFormatConverterTool.status === 'live';
  const isPdfMergerPublished = pdfMergerTool.status === 'live';
  const isPdfSplitterPublished = pdfSplitterTool.status === 'live';
  const isPdfToImagePublished = pdfToImageTool.status === 'live';
  const isImageToPdfPublished = imageToPdfTool.status === 'live';
  const isJsonFormatterPublished = jsonFormatterTool.status === 'live';
  const isBase64EncoderPublished = base64EncoderTool.status === 'live';
  const isUuidGeneratorPublished = uuidGeneratorTool.status === 'live';
  const isCalculatorPublished = calculatorTool.status === 'live';
  const isDateCalculatorPublished = dateCalculatorTool.status === 'live';
  const isUnitConverterPublished = unitConverterTool.status === 'live';

  // Normalize non-prefixed root paths (e.g. / or ?lang=ur) to canonical locale-prefixed URL once
  useEffect(() => {
    if (initialRoute.needsNormalize) {
      syncLocaleUrl(initialRoute.lang, initialRoute.view, true);
    }
  }, [initialRoute]);

  // Single read-only manifest sync on mount (cached cleanly for offline Wi-Fi-off use; zero user data sent)
  useEffect(() => {
    let cancelled = false;
    fetch('/slice1-manifest.json', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Slice1PublicManifest | null) => {
        if (cancelled || !data || !Array.isArray(data.publishedTools)) return;
        setManifest(data);
        try {
          window.localStorage.setItem(STORAGE_KEYS.manifest, JSON.stringify(data));
        } catch {
          // Ignore storage limit
        }
      })
      .catch(() => {
        // Offline or unreachable — retain cached manifest silently
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Sync <html class="dark" data-tv-palette="..."> and saved preferences
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('data-tv-palette', palette);
    try {
      window.localStorage.setItem(STORAGE_KEYS.palette, palette);
    } catch {
      // Ignore storage error
    }
  }, [palette]);

  // Follow OS prefers-color-scheme changes if user has not manually chosen a theme
  useEffect(() => {
    if (!window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onSchemeChange = (e: MediaQueryListEvent) => {
      try {
        if (!window.localStorage.getItem(STORAGE_KEYS.theme)) {
          setTheme(e.matches ? 'dark' : 'light');
        }
      } catch {
        // Ignore storage error
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSchemeChange);
      return () => mq.removeEventListener('change', onSchemeChange);
    }
  }, []);

  // Sync <html lang dir>, document title, description, canonical, and reciprocal hreflang links
  useEffect(() => {
    const root = window.document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ur' ? 'rtl' : 'ltr';
    const t = UI_COPY[lang];

    const activeTool =
      activeEngineBenchItem ?? catalogTools.find((item) => item.id === view);
    const pageTitle = activeTool
      ? activeTool.seoTitle?.[lang] || `${activeTool.title[lang]} — ${t.brand}`
      : `${t.brand} — ${t.heroHeadline}`;
    const pageDesc = activeTool
      ? activeTool.seoDescription?.[lang] || activeTool.summary[lang]
      : t.heroSubhead;

    window.document.title = pageTitle;

    const origin = window.location.origin;
    const canonicalUrl = `${origin}${buildLocalePath(lang, view)}`;
    const enUrl = `${origin}${buildLocalePath('en', view)}`;
    const urUrl = `${origin}${buildLocalePath('ur', view)}`;

    upsertHeadMeta(
      'meta[name="description"]',
      () => {
        const m = window.document.createElement('meta');
        m.setAttribute('name', 'description');
        return m;
      },
      (el) => el.setAttribute('content', pageDesc),
    );
    upsertHeadMeta(
      'meta[property="og:title"]',
      () => {
        const m = window.document.createElement('meta');
        m.setAttribute('property', 'og:title');
        return m;
      },
      (el) => el.setAttribute('content', pageTitle),
    );
    upsertHeadMeta(
      'meta[property="og:description"]',
      () => {
        const m = window.document.createElement('meta');
        m.setAttribute('property', 'og:description');
        return m;
      },
      (el) => el.setAttribute('content', pageDesc),
    );
    upsertHeadMeta(
      'link[rel="canonical"]',
      () => {
        const l = window.document.createElement('link');
        l.setAttribute('rel', 'canonical');
        return l;
      },
      (el) => el.setAttribute('href', canonicalUrl),
    );
    upsertHeadMeta(
      'link[rel="alternate"][hreflang="en"]',
      () => {
        const l = window.document.createElement('link');
        l.setAttribute('rel', 'alternate');
        l.setAttribute('hreflang', 'en');
        return l;
      },
      (el) => el.setAttribute('href', enUrl),
    );
    upsertHeadMeta(
      'link[rel="alternate"][hreflang="ur"]',
      () => {
        const l = window.document.createElement('link');
        l.setAttribute('rel', 'alternate');
        l.setAttribute('hreflang', 'ur');
        return l;
      },
      (el) => el.setAttribute('href', urUrl),
    );
    upsertHeadMeta(
      'link[rel="alternate"][hreflang="x-default"]',
      () => {
        const l = window.document.createElement('link');
        l.setAttribute('rel', 'alternate');
        l.setAttribute('hreflang', 'x-default');
        return l;
      },
      (el) => el.setAttribute('href', enUrl),
    );

    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage error
    }
    const raf = window.requestAnimationFrame(() => benchMotionLoop.refreshScrollMetrics());
    return () => window.cancelAnimationFrame(raf);
  }, [lang, view, catalogTools, activeEngineBenchItem]);

  // Listen to browser Back/Forward
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseLocaleRouteFromLocation();
      setLang(parsed.lang);
      setView(parsed.view);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K or '/' outside text fields
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inEditable =
        !!target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalQuery('');
        setSearchModalOpen((prev) => !prev);
        return;
      }

      if (!inEditable && (e.key === '?' || (e.key === '/' && e.shiftKey)) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setShortcutsModalOpen((prev) => !prev);
        return;
      }

      if (!inEditable && e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setSearchModalQuery('');
        setSearchModalOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToPosition = useCallback((sectionId?: string) => {
    const reduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    window.setTimeout(() => {
      const el = window.document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    }, 40);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const handleSelectPalette = useCallback((nextPalette: ThemePalette) => {
    setPalette(nextPalette);
  }, []);

  const handleSetLang = useCallback(
    (nextLang: Lang) => {
      setLang(nextLang);
      syncLocaleUrl(nextLang, view);
    },
    [view],
  );

  const handleToggleLang = useCallback(() => {
    setLang((prev) => {
      const next: Lang = prev === 'en' ? 'ur' : 'en';
      syncLocaleUrl(next, view);
      return next;
    });
  }, [view]);

  const handleNavigate = useCallback(
    (targetView: PageView, sectionId?: string) => {
      setView(targetView);
      syncLocaleUrl(lang, targetView);
      if (targetView !== 'home') {
        setRecentIds((prev) => {
          const next = [targetView, ...prev.filter((id) => id !== targetView)].slice(0, 6);
          try {
            window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
          } catch {
            // Ignore storage error
          }
          return next;
        });
      }
      scrollToPosition(sectionId);
    },
    [lang, scrollToPosition],
  );

  const handleSelectCategory = useCallback(
    (category: 'all' | ToolFilterGroup) => {
      setSelectedCategory(category);
      const targetId = category === 'all' ? 'all-tools-grid' : `cat-${category}`;
      handleNavigate('home', targetId);
    },
    [handleNavigate],
  );

  const handleOpenTool = useCallback(
    (tool: BenchToolItem) => {
      if (tool.status === 'live') {
        setSearchModalOpen(false);
        if (tool.isEngineTool && tool.categorySlug) {
          handleNavigate(`${tool.categorySlug}/${tool.slug}` as PageView);
        } else if (ALL_VIEWS.includes(tool.id as PageView)) {
          handleNavigate(tool.id as PageView);
        }
      }
    },
    [handleNavigate],
  );

  const handleToggleSave = useCallback((toolId: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(toolId);
      const next = exists ? prev.filter((id) => id !== toolId) : [toolId, ...prev];
      try {
        window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const handleClearHistory = useCallback(() => {
    setSavedIds([]);
    setRecentIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.saved);
      window.localStorage.removeItem(STORAGE_KEYS.recent);
    } catch {
      // Ignore storage error
    }
  }, []);

  const handleDismissUrduBanner = useCallback(() => {
    setBannerDismissed(true);
    try {
      window.localStorage.setItem(STORAGE_KEYS.urduBannerDismissed, '1');
    } catch {
      // Ignore storage error
    }
  }, []);

  const handleOpenSearchModal = useCallback((initialQuery = '') => {
    setSearchModalQuery(initialQuery);
    setSearchModalOpen(true);
  }, []);

  const handleSaveRequest = useCallback((note: string) => {
    const cleaned = note.trim();
    if (!cleaned) return;
    try {
      const existing = readStringArray(STORAGE_KEYS.requests);
      const next = [cleaned, ...existing.filter((item) => item !== cleaned)].slice(0, 20);
      window.localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  }, []);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <ScrollProgressBar lang={lang} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:text-sm focus:font-semibold"
        style={{
          backgroundColor: 'var(--tv-ink)',
          color: 'var(--tv-ground)',
        }}
      >
        {lang === 'ur' ? 'مرکزی مواد پر جائیں' : 'Skip to main content'}
      </a>

      <Header
        lang={lang}
        theme={theme}
        palette={palette}
        view={view}
        tools={catalogTools}
        onSetLang={handleSetLang}
        onToggleTheme={handleToggleTheme}
        onSelectPalette={handleSelectPalette}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
        onOpenTool={handleOpenTool}
        onOpenSearch={() => handleOpenSearchModal('')}
        onOpenShortcuts={() => setShortcutsModalOpen(true)}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {view !== 'home' && activeToolItem && (
          <ToolBreadcrumbBar
            lang={lang}
            tool={activeToolItem}
            onBackHome={() => handleNavigate('home')}
            onSelectCategory={handleSelectCategory}
          />
        )}
        {view === 'word-counter' ? (
          <WordCounterWorkspace
            lang={lang}
            tool={wordCounterTool}
            isPublished={isWordCounterPublished}
            isSaved={savedIds.includes('word-counter')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('word-counter')}
          />
        ) : view === 'case-converter' ? (
          <CaseConverterWorkspace
            lang={lang}
            tool={caseConverterTool}
            isPublished={isCaseConverterPublished}
            isSaved={savedIds.includes('case-converter')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('case-converter')}
          />
        ) : view === 'text-cleaner' ? (
          <TextCleanerWorkspace
            lang={lang}
            tool={textCleanerTool}
            isPublished={isTextCleanerPublished}
            isSaved={savedIds.includes('text-cleaner')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('text-cleaner')}
          />
        ) : view === 'text-diff-checker' ? (
          <TextDiffCheckerWorkspace
            lang={lang}
            tool={textDiffCheckerTool}
            isPublished={isTextDiffCheckerPublished}
            isSaved={savedIds.includes('text-diff-checker')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('text-diff-checker')}
          />
        ) : view === 'image-compressor' ? (
          <ImageCompressorWorkspace
            lang={lang}
            tool={imageCompressorTool}
            isPublished={isImageCompressorPublished}
            isSaved={savedIds.includes('image-compressor')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('image-compressor')}
          />
        ) : view === 'image-resizer' ? (
          <ImageResizerWorkspace
            lang={lang}
            tool={imageResizerTool}
            isPublished={isImageResizerPublished}
            isSaved={savedIds.includes('image-resizer')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('image-resizer')}
          />
        ) : view === 'image-format-converter' ? (
          <ImageFormatConverterWorkspace
            lang={lang}
            tool={imageFormatConverterTool}
            isPublished={isImageFormatConverterPublished}
            isSaved={savedIds.includes('image-format-converter')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('image-format-converter')}
          />
        ) : view === 'pdf-merger' ? (
          <PdfMergerWorkspace
            lang={lang}
            tool={pdfMergerTool}
            isPublished={isPdfMergerPublished}
            isSaved={savedIds.includes('pdf-merger')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('pdf-merger')}
          />
        ) : view === 'pdf-splitter' ? (
          <PdfSplitterWorkspace
            lang={lang}
            tool={pdfSplitterTool}
            isPublished={isPdfSplitterPublished}
            isSaved={savedIds.includes('pdf-splitter')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('pdf-splitter')}
          />
        ) : view === 'pdf-to-image' ? (
          <PdfToImageWorkspace
            lang={lang}
            tool={pdfToImageTool}
            isPublished={isPdfToImagePublished}
            isSaved={savedIds.includes('pdf-to-image')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('pdf-to-image')}
          />
        ) : view === 'image-to-pdf' ? (
          <ImageToPdfWorkspace
            lang={lang}
            tool={imageToPdfTool}
            isPublished={isImageToPdfPublished}
            isSaved={savedIds.includes('image-to-pdf')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('image-to-pdf')}
          />
        ) : view === 'json-formatter' ? (
          <JsonFormatterWorkspace
            lang={lang}
            tool={jsonFormatterTool}
            isPublished={isJsonFormatterPublished}
            isSaved={savedIds.includes('json-formatter')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('json-formatter')}
          />
        ) : view === 'base64-encoder' ? (
          <Base64Workspace
            lang={lang}
            tool={base64EncoderTool}
            isPublished={isBase64EncoderPublished}
            isSaved={savedIds.includes('base64-encoder')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('base64-encoder')}
          />
        ) : view === 'uuid-generator' ? (
          <UuidGeneratorWorkspace
            lang={lang}
            tool={uuidGeneratorTool}
            isPublished={isUuidGeneratorPublished}
            isSaved={savedIds.includes('uuid-generator')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('uuid-generator')}
          />
        ) : view === 'calculator' ? (
          <CalculatorWorkspace
            lang={lang}
            tool={calculatorTool}
            isPublished={isCalculatorPublished}
            isSaved={savedIds.includes('calculator')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('calculator')}
          />
        ) : view === 'date-calculator' ? (
          <DateCalculatorWorkspace
            lang={lang}
            tool={dateCalculatorTool}
            isPublished={isDateCalculatorPublished}
            isSaved={savedIds.includes('date-calculator')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('date-calculator')}
          />
        ) : view === 'unit-converter' ? (
          <UnitConverterWorkspace
            lang={lang}
            tool={unitConverterTool}
            isPublished={isUnitConverterPublished}
            isSaved={savedIds.includes('unit-converter')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('unit-converter')}
          />
        ) : activeEngineTool && activeEngineBenchItem ? (
          <EngineToolShell
            lang={lang}
            toolDef={activeEngineTool}
            benchTool={activeEngineBenchItem}
            allEngineTools={engineTools}
            isPublished={activeEngineBenchItem.status === 'live'}
            isSaved={savedIds.includes(activeEngineBenchItem.id)}
            onBackHome={() => handleNavigate('home')}
            onBackCategory={() => handleSelectCategory(getToolFilterGroup(activeEngineBenchItem))}
            onToggleSave={() => handleToggleSave(activeEngineBenchItem.id)}
            onNavigateTool={(catSlug, slug) =>
              handleNavigate(`${catSlug}/${slug}` as PageView)
            }
          />
        ) : (
          <HomepageBench
            lang={lang}
            tools={catalogTools}
            savedIds={savedIds}
            recentIds={recentIds}
            selectedCategory={selectedCategory}
            onResetCategory={() => setSelectedCategory('all')}
            showUrduBanner={!bannerDismissed && lang === 'en'}
            onDismissUrduBanner={handleDismissUrduBanner}
            onToggleLang={handleToggleLang}
            onOpenTool={handleOpenTool}
            onToggleSave={handleToggleSave}
            onClearHistory={handleClearHistory}
            onOpenSearchModal={handleOpenSearchModal}
            onSaveRequest={handleSaveRequest}
          />
        )}
        {view !== 'home' && !activeEngineTool && activeToolItem && activeToolItem.status === 'live' && (
          <ToolRelatedStrip
            lang={lang}
            currentTool={activeToolItem}
            tools={catalogTools}
            onOpenTool={handleOpenTool}
            onSelectCategory={handleSelectCategory}
            onBackHome={() => handleNavigate('home')}
          />
        )}
      </main>

      <Footer
        lang={lang}
        theme={theme}
        palette={palette}
        onToggleLang={handleToggleLang}
        onToggleTheme={handleToggleTheme}
        onSelectPalette={handleSelectPalette}
        onNavigate={handleNavigate}
      />

      <BackToTopRing lang={lang} />

      <CommandSearchModal
        open={searchModalOpen}
        lang={lang}
        tools={catalogTools}
        initialQuery={searchModalQuery}
        onClose={() => setSearchModalOpen(false)}
        onSelectTool={handleOpenTool}
        onSaveRequest={handleSaveRequest}
      />

      <KeyboardShortcutsModal
        open={shortcutsModalOpen}
        lang={lang}
        onClose={() => setShortcutsModalOpen(false)}
      />
    </div>
  );
}
