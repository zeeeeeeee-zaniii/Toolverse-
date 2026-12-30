import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { BackToTopRing } from './components/BackToTopRing';
import { BackgroundToolIcons } from './components/BackgroundToolIcons';
import { Footer } from './components/Footer';
import { TrustPage } from './components/TrustPage';
import { TRUST_PAGE_SLUGS, getTrustPage, type TrustPageSlug } from './data/trustPages';
import {
  fillMetaTemplate,
  getMetaCopy,
  isTrustI18nLang,
  loadMetaCopy,
} from './data/metaI18n';
import { INDEXED_CATEGORY_SLUGS } from './data/indexedNonToolViews';
import { UR_TOOL_TITLES } from './data/urToolTitles';
import { isEsIndexableView } from './data/esIndexedSlugs';
import { isHiIndexableView } from './data/hiIndexedSlugs';
import { isBnIndexableView } from './data/bnIndexedSlugs';
import { isArIndexableView } from './data/arIndexedSlugs';
import { isFrIndexableView } from './data/frIndexedSlugs';
import { isPtIndexableView } from './data/ptIndexedSlugs';
import { isIdIndexableView } from './data/idIndexedSlugs';
import { isRuIndexableView } from './data/ruIndexedSlugs';
import { isDeIndexableView } from './data/deIndexedSlugs';
import { isJaIndexableView } from './data/jaIndexedSlugs';
import { isViIndexableView } from './data/viIndexedSlugs';
import { isTrIndexableView } from './data/trIndexedSlugs';
import { isKoIndexableView } from './data/koIndexedSlugs';
import { isZhIndexableView } from './data/zhIndexedSlugs';
import { isThIndexableView } from './data/thIndexedSlugs';
import { isFaIndexableView } from './data/faIndexedSlugs';
import { isTlIndexableView } from './data/tlIndexedSlugs';
import { isSwIndexableView } from './data/swIndexedSlugs';
import { isPaIndexableView } from './data/paIndexedSlugs';
import { isPsIndexableView } from './data/psIndexedSlugs';
import { isSdIndexableView } from './data/sdIndexedSlugs';
import { isMsIndexableView } from './data/msIndexedSlugs';
import { isItIndexableView } from './data/itIndexedSlugs';
import { isNlIndexableView } from './data/nlIndexedSlugs';
import { isPlIndexableView } from './data/plIndexedSlugs';
import { isUkIndexableView } from './data/ukIndexedSlugs';
import { isTaIndexableView } from './data/taIndexedSlugs';
import { isTeIndexableView } from './data/teIndexedSlugs';
import { Header } from './components/Header';
import { HomepageBench } from './components/HomepageBench';
import { MobileToolSteps, ToolBreadcrumbBar, ToolRelatedStrip } from './components/ToolFlowChrome';
import { ToolErrorBoundary } from './components/ToolErrorBoundary';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import {
  BENCH_TOOLS,
  UI_COPY,
  buildBenchToolsFromManifest,
  getToolFilterGroup,
  isRtlLang,
  loc,
  type BenchToolItem,
  SUPPORTED_LANGS,
  type Lang,
  type PageView,
  type Slice1PublicManifest,
  type ToolFilterGroup,
} from './data/benchData';
import {
  FORM_PHOTO_HUB_SEO_EN_UR,
  FORM_PHOTO_HUB_VIEW,
  INVOICE_HUB_SEO_EN_UR,
  INVOICE_HUB_VIEW,
} from './data/hubTypes';
import { benchMotionLoop } from './lib/motionLoop';
import type { EngineToolDefinition } from './engine/types';
// DEC-140 (F-31): the engine registry (every tool's compute code) is
// lazy-loaded only on engine-tool routes; homepage/search use the
// metadata-only /catalog.json generated at build time.


// DEC-113 launch speed: tool workspaces load on demand, homepage stays light.
// DEC-116: a transient chunk-load failure (fresh deploy, stale service
// worker, brief network drop) must not surface as a crashed tool page.
// Retry the import twice; if it still fails, reload once per session so
// the browser fetches the current build, then let the error boundary show.
function lazyWithRetry<T extends React.ComponentType<any>>(
  load: () => Promise<{ default: T }>,
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    let lastError: unknown;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        return await load();
      } catch (err) {
        lastError = err;
        await new Promise((resolve) => window.setTimeout(resolve, 400 * (attempt + 1)));
      }
    }
    try {
      const key = 'tkh-chunk-reload';
      if (!window.sessionStorage.getItem(key)) {
        window.sessionStorage.setItem(key, '1');
        window.location.reload();
        await new Promise(() => undefined);
      }
    } catch {
      // Storage unavailable; fall through to the error boundary.
    }
    throw lastError;
  });
}

const Base64Workspace = lazyWithRetry(() => import('./components/Base64Workspace').then((m) => ({ default: m.Base64Workspace })));
const CalculatorWorkspace = lazyWithRetry(() => import('./components/CalculatorWorkspace').then((m) => ({ default: m.CalculatorWorkspace })));
const CaseConverterWorkspace = lazyWithRetry(() => import('./components/CaseConverterWorkspace').then((m) => ({ default: m.CaseConverterWorkspace })));
const CommandSearchModal = lazyWithRetry(() => import('./components/CommandSearchModal').then((m) => ({ default: m.CommandSearchModal })));
const DateCalculatorWorkspace = lazyWithRetry(() => import('./components/DateCalculatorWorkspace').then((m) => ({ default: m.DateCalculatorWorkspace })));
const EngineToolShell = lazyWithRetry(() => import('./components/EngineToolShell').then((m) => ({ default: m.EngineToolShell })));
const FormPhotoHub = lazyWithRetry(() => import('./components/FormPhotoHub').then((m) => ({ default: m.FormPhotoHub })));
const InvoiceHub = lazyWithRetry(() => import('./components/InvoiceHub').then((m) => ({ default: m.InvoiceHub })));
const FormatConverterShell = lazyWithRetry(() => import('./components/FormatConverterShell').then((m) => ({ default: m.FormatConverterShell })));
const BatchImageWorkspace = lazyWithRetry(() => import('./components/BatchImageWorkspace').then((m) => ({ default: m.BatchImageWorkspace })));
const ImageCompressorWorkspace = lazyWithRetry(() => import('./components/ImageCompressorWorkspace').then((m) => ({ default: m.ImageCompressorWorkspace })));
const ImageFormatConverterWorkspace = lazyWithRetry(() => import('./components/ImageFormatConverterWorkspace').then((m) => ({ default: m.ImageFormatConverterWorkspace })));
const ImageResizerWorkspace = lazyWithRetry(() => import('./components/ImageResizerWorkspace').then((m) => ({ default: m.ImageResizerWorkspace })));
const ImageToPdfWorkspace = lazyWithRetry(() => import('./components/ImageToPdfWorkspace').then((m) => ({ default: m.ImageToPdfWorkspace })));
const JsonFormatterWorkspace = lazyWithRetry(() => import('./components/JsonFormatterWorkspace').then((m) => ({ default: m.JsonFormatterWorkspace })));
const PdfMergerWorkspace = lazyWithRetry(() => import('./components/PdfMergerWorkspace').then((m) => ({ default: m.PdfMergerWorkspace })));
const PdfSplitterWorkspace = lazyWithRetry(() => import('./components/PdfSplitterWorkspace').then((m) => ({ default: m.PdfSplitterWorkspace })));
const PdfToImageWorkspace = lazyWithRetry(() => import('./components/PdfToImageWorkspace').then((m) => ({ default: m.PdfToImageWorkspace })));
const TextCleanerWorkspace = lazyWithRetry(() => import('./components/TextCleanerWorkspace').then((m) => ({ default: m.TextCleanerWorkspace })));
const TextDiffCheckerWorkspace = lazyWithRetry(() => import('./components/TextDiffCheckerWorkspace').then((m) => ({ default: m.TextDiffCheckerWorkspace })));
const UnitConverterWorkspace = lazyWithRetry(() => import('./components/UnitConverterWorkspace').then((m) => ({ default: m.UnitConverterWorkspace })));
const UuidGeneratorWorkspace = lazyWithRetry(() => import('./components/UuidGeneratorWorkspace').then((m) => ({ default: m.UuidGeneratorWorkspace })));
const WordCounterWorkspace = lazyWithRetry(() => import('./components/WordCounterWorkspace').then((m) => ({ default: m.WordCounterWorkspace })));

const STORAGE_KEYS = {
  lang: 'tv-lang',
  saved: 'tv-saved-tools',
  recent: 'tv-recent-tools',
  urduBannerDismissed: 'tv-urdu-banner-dismissed',
  requests: 'tv-tool-requests',
  manifest: 'tv-slice1-manifest',
} as const;

const ALL_VIEWS: PageView[] = [
  // DEC-134/DEC-135: hub pages (gather existing tools; not core workspaces).
  FORM_PHOTO_HUB_VIEW,
  INVOICE_HUB_VIEW,
  'word-counter',
  'case-converter',
  'text-cleaner',
  'text-diff-checker',
  'image-compressor',
  'image-resizer',
  'image-format-converter',
  'batch-image-processor',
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
  ...TRUST_PAGE_SLUGS,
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

    const homeLang = SUPPORTED_LANGS.find((l) => clean === `/${l}`);
    if (homeLang) return { lang: homeLang, view: 'home', needsNormalize: !pathname.endsWith('/') };

    // Match locale-prefixed engine routes: /<locale>/<category>/<tool-slug>/
    const engineMatch = /^\/(en|ur|hi|ar|bn|es|fr|pt|id|ru|de|ja|vi|tr|ko|zh|th|fa|tl|sw|pa|ps|sd|ms|it|nl|pl|uk|ta|te)\/([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(clean);
    if (engineMatch) {
      return {
        lang: engineMatch[1] as Lang,
        view: `${engineMatch[2]}/${engineMatch[3]}` as PageView,
        needsNormalize: !pathname.endsWith('/'),
      };
    }

    for (const viewName of ALL_VIEWS) {
      const viewLang = SUPPORTED_LANGS.find((l) => clean === `/${l}/${viewName}`);
      if (viewLang) return { lang: viewLang, view: viewName, needsNormalize: !pathname.endsWith('/') };
    }

    // DEC-140 (F-20/F-07): a locale-prefixed single segment may be a
    // category hub (/en/pdf-utilities/); the app validates it against
    // categories.json and shows not-found for anything else. Deeper
    // unknown paths are a real not-found, not a silent homepage.
    const localePrefix = SUPPORTED_LANGS.find((l) => clean.startsWith(`/${l}/`));
    if (localePrefix) {
      const segment = clean.slice(localePrefix.length + 2);
      if (/^[a-z0-9-]+$/.test(segment)) {
        return { lang: localePrefix, view: segment as PageView, needsNormalize: !pathname.endsWith('/') };
      }
      return { lang: localePrefix, view: 'not-found', needsNormalize: false };
    }

    const saved = window.localStorage.getItem(STORAGE_KEYS.lang);
    const resolvedLang: Lang =
      qLang && SUPPORTED_LANGS.includes(qLang as Lang)
        ? (qLang as Lang)
        : saved && SUPPORTED_LANGS.includes(saved as Lang)
          ? (saved as Lang)
          : 'en';

    let resolvedView: PageView = 'home';
    const bareEngineMatch = /^\/([a-z0-9-]+)\/([a-z0-9-]+)$/.exec(clean);
    if (bareEngineMatch && clean.split('/').length === 3) {
      resolvedView = `${bareEngineMatch[1]}/${bareEngineMatch[2]}` as PageView;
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
    // DEC-148 (F-23): canonical URLs carry no tracking/query duplicates;
    // only the homepage search q survives normalisation.
    const incoming = new URLSearchParams(window.location.search);
    const params = new URLSearchParams();
    const q = incoming.get('q');
    if (q && nextView === 'home') params.set('q', q);
    const qs = params.toString();
    const search = qs ? `?${qs}` : '';
    const hash = window.location.hash || '';
    const nextUrl = `${targetPath}${search}${hash}`;
    if (replace) {
      window.history.replaceState({}, '', nextUrl);
    } else if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== nextUrl) {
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
  const [lang, setLang] = useState<Lang>(initialRoute.lang);
  // DEC-148: lazy-load hand-reviewed priority titles/summaries/core
  // for the active language only (main bundle stays lean, 28 languages).
  const [, setReviewedTick] = useState(0);
  useEffect(() => {
    const loaders: Record<string, () => Promise<{ default: Record<string, string> }>> = {
      hi: () => import('./i18n/reviewed/hi'),
      ar: () => import('./i18n/reviewed/ar'),
      bn: () => import('./i18n/reviewed/bn'),
      es: () => import('./i18n/reviewed/es'),
      fr: () => import('./i18n/reviewed/fr'),
      pt: () => import('./i18n/reviewed/pt'),
      id: () => import('./i18n/reviewed/id'),
      ru: () => import('./i18n/reviewed/ru'),
      de: () => import('./i18n/reviewed/de'),
      ja: () => import('./i18n/reviewed/ja'),
      vi: () => import('./i18n/reviewed/vi'),
      tr: () => import('./i18n/reviewed/tr'),
      ko: () => import('./i18n/reviewed/ko'),
      zh: () => import('./i18n/reviewed/zh'),
      th: () => import('./i18n/reviewed/th'),
      fa: () => import('./i18n/reviewed/fa'),
      tl: () => import('./i18n/reviewed/tl'),
      sw: () => import('./i18n/reviewed/sw'),
      pa: () => import('./i18n/reviewed/pa'),
      ps: () => import('./i18n/reviewed/ps'),
      sd: () => import('./i18n/reviewed/sd'),
      ms: () => import('./i18n/reviewed/ms'),
      it: () => import('./i18n/reviewed/it'),
      nl: () => import('./i18n/reviewed/nl'),
      pl: () => import('./i18n/reviewed/pl'),
      uk: () => import('./i18n/reviewed/uk'),
      ta: () => import('./i18n/reviewed/ta'),
      te: () => import('./i18n/reviewed/te'),
    };
    const load = loaders[lang];
    if (!load) return;
    let cancelled = false;
    Promise.all([import('./i18n/machineTranslate'), load()]).then(([mt, rp]) => {
      if (cancelled) return;
      mt.registerReviewed(lang, rp.default);
      setReviewedTick((t) => t + 1);
    }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [lang]);
  // DEC-165: home/hub/category/trust meta copy loads per language
  // (src/data/metaCopy/<lang>.ts) instead of shipping all twenty-eight
  // languages in the entry bundle. Until it arrives the head effect
  // keeps the prerendered title/description (never overwrites a
  // translated head with English), then re-runs on this tick.
  const [metaTick, setMetaTick] = useState(0);
  useEffect(() => {
    if (!isTrustI18nLang(lang) || getMetaCopy(lang)) return;
    let cancelled = false;
    loadMetaCopy(lang).then((copy) => {
      if (!cancelled && copy) setMetaTick((tick) => tick + 1);
    });
    return () => { cancelled = true; };
  }, [lang]);
  const [view, setView] = useState<PageView>(initialRoute.view);
  const [manifest, setManifest] = useState<Slice1PublicManifest | null>(readCachedManifest);
  const [savedIds, setSavedIds] = useState<string[]>(() => readStringArray(STORAGE_KEYS.saved));
  const [recentIds, setRecentIds] = useState<string[]>(() => readStringArray(STORAGE_KEYS.recent));
  const [bannerDismissed, setBannerDismissed] = useState<boolean>(readBannerDismissed);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchModalQuery, setSearchModalQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ToolFilterGroup>('all');

  const [engineTools, setEngineTools] = useState<EngineToolDefinition[]>([]);
  const [engineBenchItems, setEngineBenchItems] = useState<BenchToolItem[]>([]);
  const [catalogLoaded, setCatalogLoaded] = useState(false);
  const [registryLoaded, setRegistryLoaded] = useState(false);
  const [categories, setCategories] = useState<Array<{ slug: string; nameEn: string; nameUr: string; count: number }>>([]);
  useEffect(() => {
    let cancelled = false;
    fetch('/categories.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => { if (!cancelled && Array.isArray(data)) setCategories(data); })
      .catch(() => undefined);
    return () => { cancelled = true; };
  }, []);
  const activeCategory = categories.find((c) => c.slug === view);
  const metaCopy = getMetaCopy(lang);

  // Metadata catalog for homepage/search/hubs (no compute code).
  useEffect(() => {
    let cancelled = false;
    fetch('/catalog.json')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('catalog'))))
      .then((data: Array<Partial<BenchToolItem> & { slug: string }>) => {
        if (cancelled || !Array.isArray(data)) return;
        setEngineBenchItems(data.map((item) => ({
          id: item.slug,
          isEngineTool: true,
          status: 'live' as const,
          clusterId: 'utilities' as const,
          processingLabel: { en: 'Runs in your browser', ur: 'آپ کے براؤزر میں چلتا ہے' },
          languagesLabel: { en: '30 languages', ur: '30 زبانیں' },
          keywords: [],
          ...item,
        } as BenchToolItem)));
        setCatalogLoaded(true);
      })
      .catch(() => {
        // Dev / missing catalog: fall back to the full registry.
        import('./tools/registry').then((reg) => {
          if (cancelled) return;
          setEngineTools(reg.getAllEngineTools());
          setEngineBenchItems(reg.getEngineBenchItems());
          setCatalogLoaded(true);
          setRegistryLoaded(true);
        }).catch(() => undefined);
      });
    return () => { cancelled = true; };
  }, []);

  // Full tool definitions only when an engine tool route is open.
  useEffect(() => {
    if (!view.includes('/') || registryLoaded) return;
    let cancelled = false;
    import('./tools/registry').then((reg) => {
      if (cancelled) return;
      setEngineTools(reg.getAllEngineTools());
      setRegistryLoaded(true);
    }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [view, registryLoaded]);
  const catalogTools = useMemo(
    () => buildBenchToolsFromManifest(manifest, engineBenchItems),
    [manifest, engineBenchItems],
  );
  const activeEngineTool = useMemo(() => {
    if (!view.includes('/')) return undefined;
    const [catSlug, toolSlug] = view.split('/');
    return engineTools.find((t) => t.categorySlug === catSlug && t.slug === toolSlug);
  }, [view, engineTools]);
  const engineRouteMissing =
    view.includes('/') && registryLoaded && catalogLoaded && !activeEngineTool;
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
  const batchImageTool = useMemo(
    () =>
      catalogTools.find((item) => item.id === 'batch-image-processor') ??
      BENCH_TOOLS.find((b) => b.id === 'batch-image-processor')!,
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
  const isBatchImagePublished = batchImageTool.status === 'live';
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

  // DEC-140 (F-61): static homepage search form lands with ?q=...
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('q');
      if (q) {
        setSearchModalQuery(q);
        setSearchModalOpen(true);
      }
    } catch { /* ignore */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  // Forest/Cream theme with light/dark switch (DEC-120); choice persists locally.
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return window.localStorage.getItem('tv-theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.setAttribute('data-tv-palette', 'forest-cream');
    try {
      window.localStorage.setItem('tv-theme', theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);
  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  // Sync <html lang dir>, document title, description, canonical, and reciprocal hreflang links
  useEffect(() => {
    const root = window.document.documentElement;
    root.lang = lang;
    root.dir = isRtlLang(lang) ? 'rtl' : 'ltr';
    const t = UI_COPY[lang];

    upsertHeadMeta(
      'meta[name="robots"]',
      () => {
        const m = window.document.createElement('meta');
        m.setAttribute('name', 'robots');
        return m;
      },
      (el) => {
        // DEC-140 language tier (F-04/F-51/F-60): EN+UR are indexed;
        // ES/HI/BN/AR/FR/PT/ID/RU/DE/JA/VI/TR/KO/ZH/TH/FA/TL/SW/PA/PS/
        // SD/MS/IT/NL/PL/UK/TA/TE (all twenty-eight i18n languages) are
        // indexed for priority tools with fully translated inner
        // content (*IndexedSlugs) plus home/hubs/categories/trust
        // (hand-translated copy, indexedNonToolViews); other
        // locales/pages keep working as noindex until human quality.
        el.setAttribute(
          'content',
          view === 'not-found' || engineRouteMissing
            || (lang !== 'en' && lang !== 'ur'
              && !(lang === 'es' && isEsIndexableView(view))
              && !(lang === 'hi' && isHiIndexableView(view))
              && !(lang === 'bn' && isBnIndexableView(view))
              && !(lang === 'ar' && isArIndexableView(view))
              && !(lang === 'fr' && isFrIndexableView(view))
              && !(lang === 'pt' && isPtIndexableView(view))
              && !(lang === 'id' && isIdIndexableView(view))
              && !(lang === 'ru' && isRuIndexableView(view))
              && !(lang === 'de' && isDeIndexableView(view))
              && !(lang === 'ja' && isJaIndexableView(view))
              && !(lang === 'vi' && isViIndexableView(view))
              && !(lang === 'tr' && isTrIndexableView(view))
              && !(lang === 'ko' && isKoIndexableView(view))
              && !(lang === 'zh' && isZhIndexableView(view))
              && !(lang === 'th' && isThIndexableView(view))
              && !(lang === 'fa' && isFaIndexableView(view))
              && !(lang === 'tl' && isTlIndexableView(view))
              && !(lang === 'sw' && isSwIndexableView(view))
              && !(lang === 'pa' && isPaIndexableView(view))
              && !(lang === 'ps' && isPsIndexableView(view))
              && !(lang === 'sd' && isSdIndexableView(view))
              && !(lang === 'ms' && isMsIndexableView(view))
              && !(lang === 'it' && isItIndexableView(view))
              && !(lang === 'nl' && isNlIndexableView(view))
              && !(lang === 'pl' && isPlIndexableView(view))
              && !(lang === 'uk' && isUkIndexableView(view))
              && !(lang === 'ta' && isTaIndexableView(view))
              && !(lang === 'te' && isTeIndexableView(view)))
            ? 'noindex, follow'
            : 'index, follow',
        );
      }
    );

    const activeTool =
      activeEngineBenchItem ?? catalogTools.find((item) => item.id === view);
    const isFormPhotoHub = view === FORM_PHOTO_HUB_VIEW;
    const isInvoiceHub = view === INVOICE_HUB_VIEW;
    const trustPage = getTrustPage(view);
    const metaCopy = getMetaCopy(lang);
    // DEC-165: these views' title/description come from the
    // per-language meta copy; while that chunk loads, keep the
    // prerendered head instead of falling back to English.
    const metaReady = !isTrustI18nLang(lang) || Boolean(metaCopy)
      || !(view === 'home' || trustPage || isFormPhotoHub || isInvoiceHub
        || INDEXED_CATEGORY_SLUGS.includes(view));
    const pageTitle = view === 'not-found'
      ? `${lang === 'ur' ? 'صفحہ نہیں ملا' : 'Page not found'} — ${t.brand}`
      : trustPage
        ? (() => { const n = lang === 'ur' ? trustPage.titleUr : metaCopy ? metaCopy.trust[trustPage.slug].title : trustPage.titleEn; return n.includes(t.brand) ? n : `${n} — ${t.brand}`; })()
        : isFormPhotoHub
      ? metaCopy ? metaCopy.formPhoto.seoTitle : loc(FORM_PHOTO_HUB_SEO_EN_UR.title, lang)
      : isInvoiceHub
        ? metaCopy ? metaCopy.invoice.seoTitle : loc(INVOICE_HUB_SEO_EN_UR.title, lang)
      : activeTool
        // DEC-195: Urdu search-vocabulary title (matches prerender).
        ? lang === 'ur' && UR_TOOL_TITLES[activeTool.slug]
          ? `${UR_TOOL_TITLES[activeTool.slug]} — مفت آن لائن — ${t.brand}`
        :
        // ES/HI/BN/AR/FR/PT/ID/RU/DE/JA/VI/TR/KO/ZH/TH/FA/TL/SW/PA/PS/SD/MS/IT/NL/PL/UK/TA/TE indexed tools: reviewed title/summary, not the
        // unreviewed seo strings (matches prerender).
        lang === 'es' && isEsIndexableView(view)
          ? `${loc(activeTool.title, lang)} — Gratis en línea — ${t.brand}`
          : lang === 'hi' && isHiIndexableView(view)
            ? `${loc(activeTool.title, lang)} — मुफ़्त ऑनलाइन — ${t.brand}`
            : lang === 'bn' && isBnIndexableView(view)
              ? `${loc(activeTool.title, lang)} — অনলাইনে বিনামূল্যে — ${t.brand}`
              : lang === 'ar' && isArIndexableView(view)
                ? `${loc(activeTool.title, lang)} — مجانًا عبر الإنترنت — ${t.brand}`
                : lang === 'fr' && isFrIndexableView(view)
                  ? `${loc(activeTool.title, lang)} — Gratuit en ligne — ${t.brand}`
                  : lang === 'pt' && isPtIndexableView(view)
                    ? `${loc(activeTool.title, lang)} — Grátis on-line — ${t.brand}`
                    : lang === 'id' && isIdIndexableView(view)
                      ? `${loc(activeTool.title, lang)} — Gratis online — ${t.brand}`
                      : lang === 'ru' && isRuIndexableView(view)
                        ? `${loc(activeTool.title, lang)} — Бесплатно онлайн — ${t.brand}`
                        : lang === 'de' && isDeIndexableView(view)
                          ? `${loc(activeTool.title, lang)} — Kostenlos online — ${t.brand}`
                          : lang === 'ja' && isJaIndexableView(view)
                            ? `${loc(activeTool.title, lang)} — 無料オンライン — ${t.brand}`
                            : lang === 'vi' && isViIndexableView(view)
                              ? `${loc(activeTool.title, lang)} — Miễn phí trực tuyến — ${t.brand}`
                              : lang === 'tr' && isTrIndexableView(view)
                                ? `${loc(activeTool.title, lang)} — Ücretsiz çevrimiçi — ${t.brand}`
                                : lang === 'ko' && isKoIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — 무료 온라인 — ${t.brand}`
                                : lang === 'zh' && isZhIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — 免费在线 — ${t.brand}`
                                : lang === 'th' && isThIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — ฟรีออนไลน์ — ${t.brand}`
                                : lang === 'fa' && isFaIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — رایگان و آنلاین — ${t.brand}`
                                : lang === 'tl' && isTlIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Libreng online — ${t.brand}`
                                : lang === 'sw' && isSwIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Bure mtandaoni — ${t.brand}`
                                : lang === 'pa' && isPaIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — مفت آن لائن — ${t.brand}`
                                : lang === 'ps' && isPsIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — وړیا آنلاین — ${t.brand}`
                                : lang === 'sd' && isSdIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — مفت آن لائن — ${t.brand}`
                                : lang === 'ms' && isMsIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Percuma dalam talian — ${t.brand}`
                                : lang === 'it' && isItIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Gratis online — ${t.brand}`
                                : lang === 'nl' && isNlIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Gratis online — ${t.brand}`
                                : lang === 'pl' && isPlIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Bezpłatnie online — ${t.brand}`
                                : lang === 'uk' && isUkIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — Безкоштовно онлайн — ${t.brand}`
                                : lang === 'ta' && isTaIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — இலவச ஆன்லைன் — ${t.brand}`
                                : lang === 'te' && isTeIndexableView(view)
                                  ? `${loc(activeTool.title, lang)} — ఉచితంగా ఆన్‌లైన్ — ${t.brand}`
            : loc(activeTool.seoTitle, lang) || `${loc(activeTool.title, lang)} — ${t.brand}`
        : metaCopy && metaCopy.categories[view]
          ? fillMetaTemplate(metaCopy.categorySeoTitle, metaCopy.categories[view])
          : view === 'home' && metaCopy
            ? metaCopy.home.title
            : `${t.brand} — ${t.heroHeadline}`;
    const pageDesc = view === 'not-found'
      ? (lang === 'ur' ? 'یہ صفحہ موجود نہیں۔ ٹولز کی فہرست سے اپنا ٹول چنیں۔' : 'This page does not exist. Pick your tool from the list.')
      : trustPage
        ? lang === 'ur' ? trustPage.descriptionUr : metaCopy ? metaCopy.trust[trustPage.slug].description : trustPage.descriptionEn
        : isFormPhotoHub
      ? metaCopy ? metaCopy.formPhoto.seoDescription : loc(FORM_PHOTO_HUB_SEO_EN_UR.description, lang)
      : isInvoiceHub
        ? metaCopy ? metaCopy.invoice.seoDescription : loc(INVOICE_HUB_SEO_EN_UR.description, lang)
      : activeTool
        ? (lang === 'es' && isEsIndexableView(view))
          || (lang === 'hi' && isHiIndexableView(view))
          || (lang === 'bn' && isBnIndexableView(view))
          || (lang === 'ar' && isArIndexableView(view))
          || (lang === 'fr' && isFrIndexableView(view))
          || (lang === 'pt' && isPtIndexableView(view))
          || (lang === 'id' && isIdIndexableView(view))
          || (lang === 'ru' && isRuIndexableView(view))
          || (lang === 'de' && isDeIndexableView(view))
          || (lang === 'ja' && isJaIndexableView(view))
          || (lang === 'vi' && isViIndexableView(view))
          || (lang === 'tr' && isTrIndexableView(view))
          || (lang === 'ko' && isKoIndexableView(view))
          || (lang === 'zh' && isZhIndexableView(view))
          || (lang === 'th' && isThIndexableView(view))
          || (lang === 'fa' && isFaIndexableView(view))
          || (lang === 'tl' && isTlIndexableView(view))
          || (lang === 'sw' && isSwIndexableView(view))
          || (lang === 'pa' && isPaIndexableView(view))
          || (lang === 'ps' && isPsIndexableView(view))
          || (lang === 'sd' && isSdIndexableView(view))
          || (lang === 'ms' && isMsIndexableView(view))
          || (lang === 'it' && isItIndexableView(view))
          || (lang === 'nl' && isNlIndexableView(view))
          || (lang === 'pl' && isPlIndexableView(view))
          || (lang === 'uk' && isUkIndexableView(view))
          || (lang === 'ta' && isTaIndexableView(view))
          || (lang === 'te' && isTeIndexableView(view))
          ? loc(activeTool.summary, lang)
          : loc(activeTool.seoDescription, lang) || loc(activeTool.summary, lang)
        : metaCopy && metaCopy.categories[view] && activeCategory
          ? fillMetaTemplate(
              metaCopy.categorySummary,
              metaCopy.categories[view],
              activeCategory.count,
            )
          : view === 'home' && metaCopy
            ? metaCopy.home.description
            : t.heroSubhead;

    if (metaReady) window.document.title = pageTitle;

    const origin = window.location.origin;
    // DEC-148 (F-20): a not-found page must not canonicalise to a
    // made-up /not-found/ URL; point it at the locale home (noindex
    // already set above).
    const canonicalView = view === 'not-found' || engineRouteMissing ? 'home' : view;
    const canonicalUrl = `${origin}${buildLocalePath(lang, canonicalView)}`;
    const enUrl = `${origin}${buildLocalePath('en', canonicalView)}`;

    if (metaReady) upsertHeadMeta(
      'meta[name="description"]',
      () => {
        const m = window.document.createElement('meta');
        m.setAttribute('name', 'description');
        return m;
      },
      (el) => el.setAttribute('content', pageDesc),
    );
    if (metaReady) upsertHeadMeta(
      'meta[property="og:title"]',
      () => {
        const m = window.document.createElement('meta');
        m.setAttribute('property', 'og:title');
        return m;
      },
      (el) => el.setAttribute('content', pageTitle),
    );
    if (metaReady) upsertHeadMeta(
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
    // DEC-140: hreflang only for the indexed tier (EN+UR, plus
    // ES/HI/BN/AR/FR/PT/ID/RU/DE/JA/VI/TR/KO/ZH/TH/FA/TL/SW/PA/PS/
    // SD/MS/IT/NL/PL/UK/TA/TE for translated priority tools and
    // home/hubs/categories/trust); drop any stale
    // alternates left by older prerendered HTML.
    const indexedAltLangs = [
      'en',
      'ur',
      ...(isEsIndexableView(view) ? ['es'] : []),
      ...(isHiIndexableView(view) ? ['hi'] : []),
      ...(isBnIndexableView(view) ? ['bn'] : []),
      ...(isArIndexableView(view) ? ['ar'] : []),
      ...(isFrIndexableView(view) ? ['fr'] : []),
      ...(isPtIndexableView(view) ? ['pt'] : []),
      ...(isIdIndexableView(view) ? ['id'] : []),
      ...(isRuIndexableView(view) ? ['ru'] : []),
      ...(isDeIndexableView(view) ? ['de'] : []),
      ...(isJaIndexableView(view) ? ['ja'] : []),
      ...(isViIndexableView(view) ? ['vi'] : []),
      ...(isTrIndexableView(view) ? ['tr'] : []),
      ...(isKoIndexableView(view) ? ['ko'] : []),
      ...(isZhIndexableView(view) ? ['zh'] : []),
      ...(isThIndexableView(view) ? ['th'] : []),
      ...(isFaIndexableView(view) ? ['fa'] : []),
      ...(isTlIndexableView(view) ? ['tl'] : []),
      ...(isSwIndexableView(view) ? ['sw'] : []),
      ...(isPaIndexableView(view) ? ['pa'] : []),
      ...(isPsIndexableView(view) ? ['ps'] : []),
      ...(isSdIndexableView(view) ? ['sd'] : []),
      ...(isMsIndexableView(view) ? ['ms'] : []),
      ...(isItIndexableView(view) ? ['it'] : []),
      ...(isNlIndexableView(view) ? ['nl'] : []),
      ...(isPlIndexableView(view) ? ['pl'] : []),
      ...(isUkIndexableView(view) ? ['uk'] : []),
      ...(isTaIndexableView(view) ? ['ta'] : []),
      ...(isTeIndexableView(view) ? ['te'] : []),
    ] as Lang[];
    // DEC-195: a noindex locale page emits no hreflang cluster
    // (reciprocity); indexed pages unchanged. Matches prerender.
    const selfIndexed = indexedAltLangs.includes(lang);
    for (const stale of window.document.head.querySelectorAll('link[rel="alternate"][hreflang]')) {
      const code = stale.getAttribute('hreflang');
      const keepCodes: string[] = indexedAltLangs.map((l) => (l === 'ur' ? 'ur-PK' : l));
      if (!selfIndexed || (code !== 'x-default' && !keepCodes.includes(code ?? ''))) stale.remove();
    }
    for (const altLang of selfIndexed ? indexedAltLangs : []) {
      // Match prerender/sitemap exactly: en + ur-PK (+ es/hi/bn/ar/
      // fr/pt/id/ru/de/ja/vi/tr/ko/zh/th/fa/tl/sw/pa/ps/sd/ms/it/nl/
      // pl/uk/ta/te on translated priority tools and
      // home/hubs/categories/trust) + x-default; others
      // are noindex.
      const hreflangCode = altLang === 'ur' ? 'ur-PK' : altLang;
      upsertHeadMeta(
        `link[rel="alternate"][hreflang="${hreflangCode}"]`,
        () => {
          const l = window.document.createElement('link');
          l.setAttribute('rel', 'alternate');
          l.setAttribute('hreflang', hreflangCode);
          return l;
        },
        (el) => el.setAttribute('href', `${origin}${buildLocalePath(altLang, view)}`),
      );
    }
    if (selfIndexed) upsertHeadMeta(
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
  }, [lang, view, catalogTools, activeEngineBenchItem, engineRouteMissing, activeCategory, metaTick]);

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
      // DEC-193: sensitive tools never enter recent history (shared devices).
      const sensitiveRecent = /password|signature|invoice|cnic|zakat|salary/.test(targetView);
      if (!sensitiveRecent && targetView !== 'home' && targetView !== 'not-found' && !getTrustPage(targetView) && targetView !== FORM_PHOTO_HUB_VIEW && targetView !== INVOICE_HUB_VIEW) {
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
    <div id="top" className="min-h-screen flex flex-col relative">
      {/* Fixed page-wide background layer of small blurred drifting tool icons */}
      <BackgroundToolIcons variant="page" />

      <ScrollProgressBar lang={lang} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-xl focus:text-sm focus:font-semibold tv-bg-ink tv-c-ground"
      >
        {UI_COPY[lang].skipToContent}
      </a>

      <Header
        lang={lang}
        view={view}
        tools={catalogTools}
        onSetLang={handleSetLang}
        onNavigate={handleNavigate}
        onSelectCategory={handleSelectCategory}
        onOpenTool={handleOpenTool}
        onOpenSearch={() => handleOpenSearchModal('')}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none relative z-10">
        {view !== 'home' && activeToolItem && (
          <ToolBreadcrumbBar
            lang={lang}
            tool={activeToolItem}
            onBackHome={() => handleNavigate('home')}
            onSelectCategory={handleSelectCategory}
          />
        )}
        {view !== 'home' && activeToolItem && <MobileToolSteps lang={lang} />}
        <ToolErrorBoundary key={`${view}-${lang}`} onBackHome={() => handleNavigate('home')}>
        <Suspense fallback={null}>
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
        ) : view === 'batch-image-processor' ? (
          <BatchImageWorkspace
            lang={lang}
            tool={batchImageTool}
            isPublished={isBatchImagePublished}
            isSaved={savedIds.includes('batch-image-processor')}
            onBackHome={() => handleNavigate('home')}
            onToggleSave={() => handleToggleSave('batch-image-processor')}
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
        ) : view === FORM_PHOTO_HUB_VIEW ? (
          <FormPhotoHub lang={lang} tools={catalogTools} onOpenTool={handleOpenTool} />
        ) : view === INVOICE_HUB_VIEW ? (
          <InvoiceHub lang={lang} tools={catalogTools} onOpenTool={handleOpenTool} />
        ) : activeEngineTool && activeEngineBenchItem ? (
          activeEngineTool.layout === 'format-converter' ? (
            <FormatConverterShell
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
          )
        ) : engineRouteMissing ? (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight tv-ff-font-display tv-c-ink">
              {lang === 'ur' ? 'ٹول نہیں ملا' : 'Tool not found'}
            </h1>
            <p className="mt-4 text-base leading-relaxed tv-c-ink-muted">
              {lang === 'ur' ? 'یہ ٹول موجود نہیں۔ ہوم پیج سے تلاش کریں۔' : 'This tool does not exist. Search from the homepage.'}
            </p>
            <a href={`/${lang}/`} onClick={(e) => { e.preventDefault(); handleNavigate('home'); }} className="mt-6 inline-flex min-h-[44px] items-center px-5 rounded-xl font-semibold hover:underline tv-bg-primary tv-c-primary-contrast">
              {lang === 'ur' ? 'ہوم پیج پر جائیں' : 'Go to homepage'}
            </a>
          </section>
        ) : view.includes('/') && !activeEngineTool ? (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 text-center" aria-live="polite">
            <p className="text-base tv-c-ink-muted">
              {lang === 'ur' ? 'ٹول لوڈ ہو رہا ہے…' : 'Loading tool…'}
            </p>
          </section>
        ) : activeCategory ? (
          <section className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight tv-ff-font-display tv-c-ink">
              {lang === 'ur'
                ? activeCategory.nameUr.replace(/\s*\([^)]*\)\s*$/, '')
                : metaCopy && metaCopy.categories[activeCategory.slug]
                  ? metaCopy.categories[activeCategory.slug]
                  : activeCategory.nameEn}
            </h1>
            <p className="mt-4 text-base leading-relaxed max-w-3xl tv-c-ink-muted">
              {lang === 'ur'
                ? `اس زمرے میں ${activeCategory.count} مفت ٹولز ہیں۔ سب براؤزر میں چلتے ہیں، بغیر لاگ ان، اور آپ کی فائلیں اپلوڈ نہیں ہوتیں۔`
                : metaCopy && metaCopy.categories[activeCategory.slug]
                  ? fillMetaTemplate(
                      metaCopy.categorySummary,
                      metaCopy.categories[activeCategory.slug],
                      activeCategory.count,
                    )
                  : `${activeCategory.count} free tools in this category. Every tool runs in your browser, needs no login, and your files are not uploaded.`}
            </p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {catalogTools.filter((t) => t.categorySlug === activeCategory.slug && t.status === 'live').slice(0, 60).map((tool) => (
                <li key={tool.id}>
                  <a
                    href={`/${lang}/${tool.categorySlug}/${tool.slug}/`}
                    onClick={(e) => { if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) { e.preventDefault(); handleOpenTool(tool); } }}
                    className="tv-control block border px-4 py-3 min-h-[44px] hover:underline tv-bc-hairline tv-bg-surface tv-c-ink"
                  >
                    <span className="font-semibold text-sm">{loc(tool.title, lang)}</span>
                    <span className="block text-xs mt-1 line-clamp-1 tv-c-ink-muted">{loc(tool.summary, lang)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : view !== 'home' && !view.includes('/') && !ALL_VIEWS.includes(view) && catalogLoaded && categories.length > 0 ? (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight tv-ff-font-display tv-c-ink">
              {lang === 'ur' ? 'صفحہ نہیں ملا' : 'Page not found'}
            </h1>
            <p className="mt-4 text-base tv-c-ink-muted">
              {lang === 'ur' ? 'یہ صفحہ موجود نہیں۔ ہوم پیج سے اپنا ٹول تلاش کریں۔' : 'This page does not exist. Find your tool from the homepage.'}
            </p>
            <a href={`/${lang}/`} onClick={(e) => { e.preventDefault(); handleNavigate('home'); }} className="mt-6 inline-flex min-h-[44px] items-center px-5 rounded-xl font-semibold hover:underline tv-bg-primary tv-c-primary-contrast">
              {lang === 'ur' ? 'ہوم پیج پر جائیں' : 'Go to homepage'}
            </a>
          </section>
        ) : getTrustPage(view) ? (
          <TrustPage lang={lang} slug={view as TrustPageSlug} onNavigate={handleNavigate} />
        ) : view === 'not-found' ? (
          <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 text-center">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight tv-ff-font-display tv-c-ink">
              {lang === 'ur' ? 'صفحہ نہیں ملا' : 'Page not found'}
            </h1>
            <p className="mt-4 text-base leading-relaxed tv-c-ink-muted">
              {lang === 'ur'
                ? 'یہ لنک غلط ہے یا صفحہ ہٹا دیا گیا ہے۔ ہوم پیج سے اپنا ٹول تلاش کریں۔'
                : 'This link is wrong or the page was removed. Find your tool from the homepage.'}
            </p>
            <a
              href={`/${lang}/`}
              onClick={(e) => { e.preventDefault(); handleNavigate('home'); }}
              className="mt-6 inline-flex min-h-[44px] items-center px-5 rounded-xl font-semibold hover:underline tv-bg-primary tv-c-primary-contrast"
            >
              {lang === 'ur' ? 'ہوم پیج پر جائیں' : 'Go to homepage'}
            </a>
          </section>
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
            onOpenFormPhotoHub={() => handleNavigate(FORM_PHOTO_HUB_VIEW)}
            onOpenInvoiceHub={() => handleNavigate(INVOICE_HUB_VIEW)}
          />
        )}
        </Suspense>
        </ToolErrorBoundary>
        {view !== 'home' && activeToolItem && activeToolItem.status === 'live' && (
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
        onToggleLang={handleToggleLang}
        onSetLang={handleSetLang}
        onNavigate={handleNavigate}
      />

      <BackToTopRing lang={lang} />

      <ToolErrorBoundary silent>
      <Suspense fallback={null}>
      <CommandSearchModal
        open={searchModalOpen}
        lang={lang}
        tools={catalogTools.filter((t) => t.status === 'live')}
        initialQuery={searchModalQuery}
        onClose={() => setSearchModalOpen(false)}
        onSelectTool={handleOpenTool}
        onSaveRequest={handleSaveRequest}
      />

      </Suspense>
      </ToolErrorBoundary>
    </div>
  );
}
