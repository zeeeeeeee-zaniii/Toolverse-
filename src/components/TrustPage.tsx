import React, { useEffect, useState } from 'react';
import type { Lang } from '../data/benchData';
import {
  TRUST_PAGES,
  TRUST_PAGES_UPDATED,
  getTrustPage,
  type TrustPageSlug,
  type TrustSection,
} from '../data/trustPages';
import { getMetaCopy, isTrustI18nLang, loadMetaCopy } from '../data/metaI18n';

// DEC-140: real Privacy/About/Terms/Contact/DMCA pages (report F-83).
// Same visual identity/tokens as the rest of the site; content comes
// from src/data/trustPages.ts, shared with the static prerender.
// Twenty-eight-language body sections are hand-translated in
// trustSections*.ts and lazy-loaded per language so the
// entry bundle stays lean; the prerendered HTML already carries the
// translated body for crawlers and no-JS visitors.
const SECTION_LOADERS: Record<
  string,
  () => Promise<Record<TrustPageSlug, TrustSection[]>>
> = {
  es: () => import('../data/trustSectionsEs').then((m) => m.TRUST_SECTIONS_ES),
  hi: () => import('../data/trustSectionsHi').then((m) => m.TRUST_SECTIONS_HI),
  bn: () => import('../data/trustSectionsBn').then((m) => m.TRUST_SECTIONS_BN),
  ar: () => import('../data/trustSectionsAr').then((m) => m.TRUST_SECTIONS_AR),
  fr: () => import('../data/trustSectionsFr').then((m) => m.TRUST_SECTIONS_FR),
  pt: () => import('../data/trustSectionsPt').then((m) => m.TRUST_SECTIONS_PT),
  id: () => import('../data/trustSectionsId').then((m) => m.TRUST_SECTIONS_ID),
  ru: () => import('../data/trustSectionsRu').then((m) => m.TRUST_SECTIONS_RU),
  de: () => import('../data/trustSectionsDe').then((m) => m.TRUST_SECTIONS_DE),
  ja: () => import('../data/trustSectionsJa').then((m) => m.TRUST_SECTIONS_JA),
  vi: () => import('../data/trustSectionsVi').then((m) => m.TRUST_SECTIONS_VI),
  tr: () => import('../data/trustSectionsTr').then((m) => m.TRUST_SECTIONS_TR),
  ko: () => import('../data/trustSectionsKo').then((m) => m.TRUST_SECTIONS_KO),
  zh: () => import('../data/trustSectionsZh').then((m) => m.TRUST_SECTIONS_ZH),
  th: () => import('../data/trustSectionsTh').then((m) => m.TRUST_SECTIONS_TH),
  fa: () => import('../data/trustSectionsFa').then((m) => m.TRUST_SECTIONS_FA),
  tl: () => import('../data/trustSectionsTl').then((m) => m.TRUST_SECTIONS_TL),
  sw: () => import('../data/trustSectionsSw').then((m) => m.TRUST_SECTIONS_SW),
  pa: () => import('../data/trustSectionsPa').then((m) => m.TRUST_SECTIONS_PA),
  ps: () => import('../data/trustSectionsPs').then((m) => m.TRUST_SECTIONS_PS),
  sd: () => import('../data/trustSectionsSd').then((m) => m.TRUST_SECTIONS_SD),
  ms: () => import('../data/trustSectionsMs').then((m) => m.TRUST_SECTIONS_MS),
  it: () => import('../data/trustSectionsIt').then((m) => m.TRUST_SECTIONS_IT),
  nl: () => import('../data/trustSectionsNl').then((m) => m.TRUST_SECTIONS_NL),
  pl: () => import('../data/trustSectionsPl').then((m) => m.TRUST_SECTIONS_PL),
  uk: () => import('../data/trustSectionsUk').then((m) => m.TRUST_SECTIONS_UK),
  ta: () => import('../data/trustSectionsTa').then((m) => m.TRUST_SECTIONS_TA),
  te: () => import('../data/trustSectionsTe').then((m) => m.TRUST_SECTIONS_TE),
};

const NAV_LABEL: Partial<Record<Lang, string>> = {
  ur: 'اعتماد کے صفحات',
  es: 'Páginas de confianza',
  hi: 'भरोसे के पेज',
  bn: 'আস্থার পেজ',
  ar: 'صفحات الثقة',
  fr: 'Pages de confiance',
  pt: 'Páginas de confiança',
  id: 'Halaman kepercayaan',
  ru: 'Страницы доверия',
  de: 'Vertrauensseiten',
  ja: '信頼ページ',
  vi: 'Trang tin cậy',
  tr: 'Güven sayfaları',
  ko: '신뢰 페이지',
  zh: '信任页面',
  th: 'หน้าความน่าเชื่อถือ',
  fa: 'صفحه‌های اعتماد',
  tl: 'Mga pahina ng tiwala',
  sw: 'Kurasa za uaminifu',
  pa: 'بھروسے دے صفحے',
  ps: 'د باور پاڼې',
  sd: 'ڀروسي جا صفحا',
  ms: 'Halaman kepercayaan',
  it: 'Pagine di fiducia',
  nl: 'Vertrouwenspagina’s',
  pl: 'Strony zaufania',
  uk: 'Сторінки довіри',
  ta: 'நம்பிக்கை பக்கங்கள்',
  te: 'నమ్మక పేజీలు',
};

export const TrustPage: React.FC<{
  lang: Lang;
  slug: TrustPageSlug;
  onNavigate: (view: TrustPageSlug) => void;
}> = ({ lang, slug, onNavigate }) => {
  const page = getTrustPage(slug) ?? TRUST_PAGES[0];
  const [localized, setLocalized] = useState<TrustSection[] | null>(null);
  // DEC-165: translated title/nav copy loads with the per-language
  // meta chunk; English title shows only until it arrives (the
  // prerendered HTML already carries the translated title).
  const [, setMetaTick] = useState(0);
  useEffect(() => {
    if (!isTrustI18nLang(lang) || getMetaCopy(lang)) return;
    let cancelled = false;
    loadMetaCopy(lang).then((copy) => {
      if (!cancelled && copy) setMetaTick((tick) => tick + 1);
    });
    return () => { cancelled = true; };
  }, [lang]);
  const metaCopy = getMetaCopy(lang);
  const titleFor = (p: (typeof TRUST_PAGES)[number]): string =>
    lang === 'ur'
      ? p.titleUr
      : metaCopy
        ? metaCopy.trust[p.slug].title
        : p.titleEn;

  useEffect(() => {
    setLocalized(null);
    if (!isTrustI18nLang(lang)) return;
    let cancelled = false;
    SECTION_LOADERS[lang]()
      .then((all) => {
        if (!cancelled) setLocalized(all[slug] ?? null);
      })
      .catch(() => {
        // Keep the English sections rather than a blank page.
      });
    return () => {
      cancelled = true;
    };
  }, [lang, slug]);

  const title = titleFor(page);
  const sections =
    lang === 'ur'
      ? page.sectionsUr
      : isTrustI18nLang(lang) && localized
        ? localized
        : page.sectionsEn;
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <h1
        className="text-3xl sm:text-4xl font-bold tracking-tight tv-ff-font-display tv-c-ink"
      >
        {title}
      </h1>
      <p className="mt-3 text-sm tv-c-ink-muted">
        {lang === 'ur' ? 'آخری تازہ کاری' : 'Last updated'}:{' '}
        <time dateTime={TRUST_PAGES_UPDATED}>{TRUST_PAGES_UPDATED}</time>
        {' · '}Zainab Fatima
      </p>
      {sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2
            className="text-xl font-semibold tv-ff-font-display tv-c-ink"
          >
            {section.heading}
          </h2>
          {section.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="mt-3 text-base leading-relaxed tv-c-ink-muted"
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <nav
        aria-label={NAV_LABEL[lang] ?? 'Trust pages'}
        className="mt-12 pt-6 border-t flex flex-wrap gap-x-5 gap-y-2 text-sm tv-bc-hairline"
      >
        {TRUST_PAGES.filter((p) => p.slug !== slug).map((p) => (
          <a
            key={p.slug}
            href={`/${lang}/${p.slug}/`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(p.slug);
            }}
            className="min-h-[44px] inline-flex items-center hover:underline tv-c-accent-ink"
          >
            {titleFor(p)}
          </a>
        ))}
      </nav>
    </article>
  );
};
