import React, { useMemo } from 'react';
import { ArrowLeft, ArrowRight, ChevronRight, Home } from 'lucide-react';
import {
  TOOL_FILTER_CATEGORIES,
  getToolFilterGroup,
  isRtlLang,
  loc,
  type BenchToolItem,
  type Lang,
  type ToolFilterGroup, tr } from '../data/benchData';
import { ToolIconBadge } from './ToolIconBadge';

interface ToolBreadcrumbBarProps {
  lang: Lang;
  tool: BenchToolItem;
  onBackHome: () => void;
  onSelectCategory: (category: ToolFilterGroup) => void;
}

export const ToolBreadcrumbBar: React.FC<ToolBreadcrumbBarProps> = ({
  lang,
  tool,
  onBackHome,
  onSelectCategory,
}) => {
  const rtl = isRtlLang(lang);
  const categoryId = getToolFilterGroup(tool);
  const categoryMeta =
    TOOL_FILTER_CATEGORIES.find((cat) => cat.id === categoryId) ?? TOOL_FILTER_CATEGORIES[0];

  return (
    <div
      className="border-b"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--tv-surface) 88%, transparent)',
        borderColor: 'var(--tv-hairline)',
      }}
    >
      <nav
        aria-label={
          tr(lang, "Breadcrumb", { ur: "بریڈکرمب نیویگیشن", hi: "ब्रेडक्रंब नेविगेशन", ar: "مسار التنقل", bn: "ব্রেডক্রাম্ব নেভিগেশন" })
        }
        className="max-w-7xl mx-auto px-4 sm:px-6 min-h-[44px] py-2 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-medium"
      >
        <a
          href={`/${lang}/`}
          onClick={(e) => {
            e.preventDefault();
            onBackHome();
          }}
          className="inline-flex items-center gap-1.5 py-1 px-1.5 rounded hover:underline whitespace-nowrap"
          style={{ color: 'var(--tv-ink-muted)' }}
        >
          <Home className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
          <span>
            {tr(lang, "Home", { ur: "ہوم", hi: "होम", ar: "الرئيسية", bn: "হোম" })}
          </span>
        </a>

        <ChevronRight
          className={`w-3.5 h-3.5 shrink-0 ${rtl ? 'rotate-180' : ''}`}
          style={{ color: 'var(--tv-ink-faint)' }}
          aria-hidden="true"
        />

        <a
          href={`/${lang}/#cat-${categoryId}`}
          onClick={(e) => {
            e.preventDefault();
            onSelectCategory(categoryId);
          }}
          className="py-1 px-1.5 rounded hover:underline whitespace-nowrap"
          style={{ color: 'var(--tv-accent-ink)' }}
        >
          {loc(categoryMeta.label, lang)}
        </a>

        <ChevronRight
          className={`w-3.5 h-3.5 shrink-0 ${rtl ? 'rotate-180' : ''}`}
          style={{ color: 'var(--tv-ink-faint)' }}
          aria-hidden="true"
        />

        <span
          className="py-1 px-1.5 font-semibold truncate max-w-[220px] sm:max-w-md"
          style={{ color: 'var(--tv-ink)' }}
          aria-current="page"
        >
          {loc(tool.title, lang)}
        </span>
      </nav>
    </div>
  );
};

interface MobileToolStepsProps {
  lang: Lang;
}

/**
 * DEC-132: mobile-only Step 1/2/3 guide shown under the breadcrumb on every
 * tool page, so a first-time mobile user immediately sees what to do.
 * Hidden from md up, so the desktop tool page is unchanged.
 */
export const MobileToolSteps: React.FC<MobileToolStepsProps> = ({ lang }) => {
  const steps = [
    tr(lang, 'Step 1: Choose file / write', 'مرحلہ 1: فائل منتخب کریں / لکھیں'),
    tr(lang, 'Step 2: Setting', 'مرحلہ 2: سیٹنگ'),
    tr(lang, 'Step 3: Download', 'مرحلہ 3: ڈاؤن لوڈ'),
  ];
  return (
    <div className="md:hidden border-b" style={{ borderColor: 'var(--tv-hairline)', backgroundColor: 'var(--tv-surface)' }}>
      <ol
        aria-label={tr(lang, 'How to use this tool', 'یہ آلہ کیسے استعمال کریں')}
        className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-1.5 list-none m-0"
      >
        {steps.map((label, index) => (
          <li key={label} className="flex items-center gap-1.5 min-w-0">
            <span
              className="inline-flex items-center min-h-[36px] px-2.5 rounded-full border text-[12px] font-bold whitespace-nowrap"
              style={{
                borderColor: index === 0 ? 'var(--tv-accent)' : 'var(--tv-hairline-strong)',
                backgroundColor: index === 0 ? 'var(--tv-surface-lift)' : 'var(--tv-ground)',
                color: 'var(--tv-ink)',
              }}
            >
              {label}
            </span>
            {index < steps.length - 1 && (
              <ArrowRight className={`w-3.5 h-3.5 shrink-0 ${isRtlLang(lang) ? 'rotate-180' : ''}`} style={{ color: 'var(--tv-accent-ink)' }} aria-hidden="true" />
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

interface ToolRelatedStripProps {
  lang: Lang;
  currentTool: BenchToolItem;
  tools: BenchToolItem[];
  onOpenTool: (tool: BenchToolItem) => void;
  onSelectCategory: (category: ToolFilterGroup) => void;
  onBackHome: () => void;
}

export const ToolRelatedStrip: React.FC<ToolRelatedStripProps> = ({
  lang,
  currentTool,
  tools,
  onOpenTool,
  onSelectCategory,
  onBackHome,
}) => {
  const rtl = isRtlLang(lang);
  const categoryId = getToolFilterGroup(currentTool);
  const categoryMeta =
    TOOL_FILTER_CATEGORIES.find((cat) => cat.id === categoryId) ?? TOOL_FILTER_CATEGORIES[0];
  const categoryLabel = loc(categoryMeta.label, lang);

  const relatedTools = useMemo(() => {
    const live = tools.filter((item) => item.status === 'live' && item.id !== currentTool.id);
    const sameCat = live.filter((item) => getToolFilterGroup(item) === categoryId);
    if (sameCat.length >= 4) return sameCat.slice(0, 6);
    const fallback = live.filter((item) => !item.isEngineTool && getToolFilterGroup(item) !== categoryId);
    return [...sameCat, ...fallback].slice(0, 6);
  }, [categoryId, currentTool.id, tools]);

  return (
    <section
      aria-label={
        tr(lang, "Related tools", { ur: "متعلقہ اوزار", hi: "संबंधित टूल", ar: "أدوات ذات صلة", bn: "সম্পর্কিত টুল" })
      }
      className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-4 space-y-6"
    >
      <div
        className="pt-8 border-t flex flex-wrap items-center justify-between gap-4"
        style={{ borderColor: 'var(--tv-hairline)' }}
      >
        <div className="space-y-1">
          <h2 className="tv-display text-xl sm:text-2xl m-0" style={{ color: 'var(--tv-ink)' }}>
            {lang === 'ur'
              ? `${categoryLabel} میں متعلقہ اوزار`
              : lang === 'hi'
                ? `${categoryLabel} में संबंधित टूल`
                : lang === 'ar'
                  ? `أدوات ذات صلة في ${categoryLabel}`
                  : lang === 'bn'
                    ? `${categoryLabel}-এ সম্পর্কিত টুল`
                    : `Related in ${categoryLabel}`}
          </h2>
          <p className="text-xs sm:text-sm m-0" style={{ color: 'var(--tv-ink-muted)' }}>
            {tr(lang, "Jump straight to another local utility or return to this category.", { ur: "فوری طور پر کسی دوسرے براؤزر آلے پر جائیں یا واپس جائیں۔", hi: "तुरंत किसी अन्य स्थानीय टूल पर जाएँ या इस श्रेणी पर लौटें।", ar: "انتقل مباشرة إلى أداة محلية أخرى أو عُد إلى هذا القسم.", bn: "সরাসরি অন্য কোনো স্থানীয় টুলে যান অথবা এই বিভাগে ফিরুন।" })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCategory(categoryId)}
            className="tv-control min-h-[40px] px-4 border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors hover:border-[var(--tv-accent)]"
            style={{
              backgroundColor: 'var(--tv-surface)',
              borderColor: 'var(--tv-hairline-strong)',
              color: 'var(--tv-ink)',
            }}
          >
            <ArrowLeft className={`w-3.5 h-3.5 ${rtl ? 'rotate-180' : ''}`} aria-hidden="true" />
            <span>
              {lang === 'ur'
                ? `تمام ${categoryLabel}`
                : lang === 'hi'
                  ? `सभी ${categoryLabel}`
                  : lang === 'ar'
                    ? `كل ${categoryLabel}`
                    : lang === 'bn'
                      ? `সব ${categoryLabel}`
                      : `All ${categoryLabel}`}
            </span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="tv-control min-h-[40px] px-4 border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors hover:border-[var(--tv-accent)]"
            style={{
              backgroundColor: 'var(--tv-primary)',
              borderColor: 'var(--tv-primary)',
              color: 'var(--tv-primary-contrast)',
            }}
          >
            <span>
              {lang === 'ur'
                ? `تمام ${tools.filter((item) => item.status === 'live').length.toLocaleString('ur-PK')} اوزار`
                : lang === 'hi'
                  ? 'होमपेज'
                  : lang === 'ar'
                    ? 'الصفحة الرئيسية'
                    : lang === 'bn'
                      ? 'হোমপেজ'
                      : 'Homepage'}
            </span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {relatedTools.map((rel) => {
          const href = rel.categorySlug
            ? `/${lang}/${rel.categorySlug}/${rel.slug}/`
            : `/${lang}/${rel.slug}/`;
          return (
            <a
              key={rel.id}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onOpenTool(rel);
              }}
              className="tv-tool-card p-5 flex items-center justify-between gap-3 h-full"
            >
              <div className="flex items-center gap-3 min-w-0">
                <ToolIconBadge toolId={rel.id} size="md" />
                <div className="min-w-0 space-y-0.5">
                  <div className="text-sm font-bold truncate" style={{ color: 'var(--tv-ink)' }}>
                    {loc(rel.title, lang)}
                  </div>
                  <div className="text-xs truncate" style={{ color: 'var(--tv-ink-muted)' }}>
                    {loc(rel.summary, lang)}
                  </div>
                </div>
              </div>
              <ArrowRight
                className={`tv-tool-arrow w-4 h-4 shrink-0 ${rtl ? 'rotate-180' : ''}`}
                style={{ color: 'var(--tv-accent-ink)' }}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </div>
    </section>
  );
};
