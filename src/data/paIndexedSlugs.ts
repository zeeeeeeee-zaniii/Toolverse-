// Punjabi (Shahmukhi) indexing tier: the priority tools whose inner long
// content is fully translated (src/data/toolContentPa.ts, prerender-only).
// The shared slug list (indexedToolSlugs.ts, aliased below) is the
// runtime-safe copy App.tsx uses for the robots meta + hreflang;
// scripts/prerender.ts asserts at build time
// that it exactly matches the translated content keys, so the two
// cannot drift. Home, hubs, categories and trust/guide pages are
// also index-open in /pa/ (hand-translated copy Shahmukhi RTL,
// indexedNonToolViews.ts); non-priority tools stay noindex.
import { PRIORITY_INDEXED_TOOL_SLUGS } from './indexedToolSlugs';
import { INDEXED_NON_TOOL_VIEWS } from './indexedNonToolViews';

export const PA_INDEXED_TOOL_SLUGS: ReadonlySet<string> =
  PRIORITY_INDEXED_TOOL_SLUGS;

/**
 * view is 'home', a hub/category/trust slug, a core slug
 * ('word-counter') or an engine path ('pdf-utilities/pdf-merger').
 * Home/hubs/categories/trust are index-open in Punjabi (Shahmukhi) now that their
 * copy is hand-translated (indexedNonToolViews.ts).
 */
export function isPaIndexableView(view: string): boolean {
  if (INDEXED_NON_TOOL_VIEWS.has(view)) return true;
  const slug = view.includes('/') ? view.split('/')[1] : view;
  return PA_INDEXED_TOOL_SLUGS.has(slug);
}
