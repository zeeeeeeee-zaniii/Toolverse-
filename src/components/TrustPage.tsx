import React from 'react';
import type { Lang } from '../data/benchData';
import { TRUST_PAGES, getTrustPage, type TrustPageSlug } from '../data/trustPages';

// DEC-140: real Privacy/About/Terms/Contact/DMCA pages (report F-83).
// Same visual identity/tokens as the rest of the site; content comes
// from src/data/trustPages.ts, shared with the static prerender.
export const TrustPage: React.FC<{
  lang: Lang;
  slug: TrustPageSlug;
  onNavigate: (view: TrustPageSlug) => void;
}> = ({ lang, slug, onNavigate }) => {
  const page = getTrustPage(slug) ?? TRUST_PAGES[0];
  const ur = lang === 'ur';
  const title = ur ? page.titleUr : page.titleEn;
  const sections = ur ? page.sectionsUr : page.sectionsEn;
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <h1
        className="text-3xl sm:text-4xl font-bold tracking-tight"
        style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-ink)' }}
      >
        {title}
      </h1>
      {sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2
            className="text-xl font-semibold"
            style={{ fontFamily: 'var(--tv-font-display)', color: 'var(--tv-ink)' }}
          >
            {section.heading}
          </h2>
          {section.body.map((paragraph) => (
            <p
              key={paragraph.slice(0, 48)}
              className="mt-3 text-base leading-relaxed"
              style={{ color: 'var(--tv-ink-muted)' }}
            >
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <nav
        aria-label={ur ? 'اعتماد کے صفحات' : 'Trust pages'}
        className="mt-12 pt-6 border-t flex flex-wrap gap-x-5 gap-y-2 text-sm"
        style={{ borderColor: 'var(--tv-hairline)' }}
      >
        {TRUST_PAGES.filter((p) => p.slug !== slug).map((p) => (
          <a
            key={p.slug}
            href={`/${lang}/${p.slug}/`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(p.slug);
            }}
            className="min-h-[44px] inline-flex items-center hover:underline"
            style={{ color: 'var(--tv-accent-ink)' }}
          >
            {ur ? p.titleUr : p.titleEn}
          </a>
        ))}
      </nav>
    </article>
  );
};
