import React, { useMemo } from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { loc, tr, type BenchToolItem, type Lang } from '../data/benchData';
import {
  FORM_PHOTO_HUB_SECTIONS,
  FORM_PHOTO_HUB_SUMMARY,
  FORM_PHOTO_HUB_TITLE,
} from '../data/formPhotoHub';
import { ToolIconBadge } from './ToolIconBadge';

// DEC-134: Form Photo / ID Photo Hub page. Same forest green + sage +
// cream + copper styling as the homepage (dark forest hero band, cream
// sections, existing tool cards). It only gathers existing working
// photo tools; every card opens the real tool.
interface FormPhotoHubProps {
  lang: Lang;
  tools: BenchToolItem[];
  onOpenTool: (tool: BenchToolItem) => void;
}

export const FormPhotoHub: React.FC<FormPhotoHubProps> = ({ lang, tools, onOpenTool }) => {
  const rtl = lang === 'ur' || lang === 'ar' || lang === 'fa' || lang === 'pa' || lang === 'ps' || lang === 'sd';
  const bySlug = useMemo(() => {
    const map = new Map<string, BenchToolItem>();
    for (const tool of tools) {
      if (tool.status === 'live' && !map.has(tool.slug)) map.set(tool.slug, tool);
    }
    return map;
  }, [tools]);

  return (
    <div>
      {/* Dark forest hero band, same look as the homepage hero. */}
      <section className="tv-proto-hero relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16 relative min-w-0">
          <p className="tv-proto-eyebrow">
            <span aria-hidden="true" />
            {tr(lang, 'Free · No login · 0 bytes uploaded', 'مفت · بغیر لاگ ان · 0 بائٹس اپلوڈ')}
          </p>
          <h1
            className="tv-display mt-5 max-w-full"
            style={{ fontSize: 'clamp(2.1rem, 6vw, 3.6rem)', lineHeight: 1.12, color: '#fdf6ee' }}
          >
            {loc(FORM_PHOTO_HUB_TITLE, lang)}
          </h1>
          <p className="tv-proto-hero-sub mt-4">{loc(FORM_PHOTO_HUB_SUMMARY, lang)}</p>
          <p
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold max-w-full"
            style={{ color: '#a8c3a0' }}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
            {tr(
              lang,
              'Your photo never leaves this device — every tool runs in your browser.',
              'آپ کی تصویر اس ڈیوائس سے باہر نہیں جاتی — ہر ٹول آپ کے براؤزر میں چلتا ہے۔',
            )}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12 min-w-0">
        {FORM_PHOTO_HUB_SECTIONS.map((section) => {
          const sectionTools = section.slugs
            .map((slug) => bySlug.get(slug))
            .filter((tool): tool is BenchToolItem => Boolean(tool));
          if (sectionTools.length === 0) return null;
          return (
            <section key={section.id} aria-label={loc(section.heading, lang)} className="space-y-5 min-w-0">
              <div className="space-y-1.5 min-w-0">
                <h2
                  className="tv-display text-2xl sm:text-3xl max-w-full"
                  style={{ color: 'var(--tv-heading-ink)' }}
                >
                  {loc(section.heading, lang)}
                </h2>
                <p className="max-w-3xl leading-relaxed" style={{ color: 'var(--tv-ink-muted)' }}>
                  {loc(section.description, lang)}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {sectionTools.map((tool) => {
                  const titleText = loc(tool.title, lang);
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => onOpenTool(tool)}
                      className="tv-tool-card tv-proto-tool-card w-full min-w-0 p-5 h-full flex flex-col gap-3 text-start group"
                      aria-label={titleText}
                    >
                      <span className="flex items-start justify-between gap-3 min-w-0">
                        <ToolIconBadge toolId={tool.id} size="md" />
                        <span className="tv-proto-arrow-circle" aria-hidden="true">
                          <ArrowRight
                            className={`w-4 h-4 ${rtl ? 'rotate-180' : ''}`}
                            strokeWidth={2}
                          />
                        </span>
                      </span>
                      <span className="block min-w-0 space-y-1.5">
                        <span
                          className="block text-base font-bold leading-snug"
                          style={{ color: 'var(--tv-heading-ink)' }}
                        >
                          {titleText}
                        </span>
                        <span
                          className="block text-sm leading-relaxed line-clamp-2"
                          style={{ color: 'var(--tv-ink-muted)' }}
                        >
                          {loc(tool.summary, lang)}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}

        <p className="text-sm" style={{ color: 'var(--tv-ink-muted)' }}>
          {tr(
            lang,
            'Browser utilities built by Zainab Fatima.',
            'یہ براؤزر ٹولز Zainab Fatima نے بنائے ہیں۔',
          )}
        </p>
      </div>
    </div>
  );
};
