# ToolVerse — System Architecture

**Version:** 3.0 — 24 November 2026
**Status:** Fresh-start set. Supersedes Architecture v2.0 (24 Nov 2026). The v1.0 document specified *information* architecture only ("architecture, not code") and sketched server-side utility job services; v2.0 decided the stack, the rendering model and the tool engine, from the architecture research of 24 Nov 2026. v3.0 adds the owner's 24 Nov 2026 decisions: free-only, ads after launch, single admin, and the Phase 1 set defined fresh from zero.
**Owner:** Zainab Fatima. **Companions:** `prd.md` (requirements) · `rules.md` (binding rules) · `phases.md` (build order) · `design.md` · `memory.md`
**Sources:** ToolVerse Master Project Blueprint v1.0 (24 Nov 2026); architecture research report, 24 Nov 2026 (`research_notes/toolverse-architecture-research-20261124-0501/report.md`); the seven source documents for the directory-phase data model.

> **How to read the decisions:** each major choice is recorded as an ADR (Architecture Decision Record, Nygard format: Context / Decision / Consequences). ADRs are numbered monotonically and never deleted — a changed decision is superseded by a new ADR.

---

## 1. Architectural principles

1. **One tool shell, many definitions.** One template + one engine renders every tool; a tool is a definition, never a codebase. 10,000 tools × 30 languages = 10,000 definitions with locale content — never 300,000 codebases.
2. **Static-first, guest-first.** Public pages are pre-rendered static HTML. No login, no session, no auth JavaScript on the public site. The tool runs in the browser; the server never sees user files.
3. **Language-agnostic identity, localised labels.** Categories, subcategories, tasks, tags, formats and tool IDs are immutable; only display labels and descriptions are translated, once, centrally.
4. **Verification and honesty are data, not badges.** Status, tier, verification dates and locale availability are stored fields that drive ranking, display, decay and indexation automatically.
5. **Nothing public is invented.** No tool, vendor, price, rating or count exists in the data unless it was created through the admin workflow or a verified source.
6. **Design for the 10,001st tool on day one.** IDs, slugs, governance and indexation thresholds are chosen so the first tools → 10,000 → 300,000 locale pages change volume, never structure.

---

## 2. Decision records (ADRs)

### ADR-01 — Public stack: Astro 5, static-first (primary); Next.js ISR as the documented alternative
- **Context:** 10,000 pages that are mostly the same shell; guest-first; no uploads; SEO-first; mobile-first. Build speed and JavaScript weight decide the choice.
- **Decision:** **Astro 5, static-first** for the public site. Islands hydrate only the tool widget (`client:visible` / `client:idle`); 0 KB JavaScript by default; built-in i18n routing; typed Content Layer (Zod) loading definitions from Postgres export or files. i18next for message lookup (Astro's built-in i18n handles routing, not messages).
- **Alternative (documented, not chosen):** Next.js 15/16 App Router with SSG + ISR (`generateStaticParams` + on-demand `revalidatePath`/`revalidateTag`, next-intl). Defensible if the team is React-only, publishes tools daily, or wants Payload CMS in the same app — but it ships a React runtime (~75–180 KB) to every page and a full 300,000-URL pre-render is the wrong goal. One secondary source reports a `generateStaticParams` ceiling near ~150k entries — unverified, but directionally a reason not to pre-list 300k params.
- **Consequences:** admin/CMS must be a separate app (see §8); the team needs Astro familiarity; changing to Next.js later is possible before Slice 1 but costly after.

### ADR-02 — PostgreSQL (Supabase) is the single source of truth for tool definitions
- **Context:** definitions need validation, versioning, audit history, locale completeness and a publish workflow — code-like data, not editorial prose.
- **Decision:** Postgres (Supabase) holds definitions; the public build reads a versioned JSON export (per-tool files) produced on publish. The public site never queries Postgres at request time in Phase 1.
- **Consequences:** the catalogue is portable if the CMS changes; the public site stays fast, cacheable and login-free.

### ADR-03 — Phase 1 tools are 100% browser-side; zero uploads, zero server storage
- **Context:** the owner's locked requirement; also the product's trust differentiator against server-side incumbents.
- **Decision:** Phase 1 utilities process only in the browser. No `fetch`/`FormData` carrying user file/text bytes, ever. File-size caps per tool; object URLs revoked after download; no file bytes in localStorage/IndexedDB.
- **Consequences:** OCR, video transcoding, Office→PDF and HTML→PDF are excluded from Phase 1 (see §6). A server tool, if ever added, must be labelled differently and may not inherit the zero-upload claim.

### ADR-04 — Locale URLs: always-prefixed subdirectories, `/<locale>/<category>/<tool-slug>/`
- **Context:** 30 locales must be real, crawlable URLs with correct hreflang; English must not be a special case.
- **Decision:** always locale-prefixed, including English (`/en/pdf/merge-pdf/`, `/ur/pdf/merge-pdf/`). Root `/` is a language selector (never an auto-redirect; a dismissible suggestion banner may offer the detected language). Subdirectories, not subdomains or ccTLDs: one domain's authority, simplest to operate.
- **Consequences:** canonicals are per-locale self-canonicals (never canonical-to-English); hreflang clusters are generated from each definition's `availableLocales[]`.

### ADR-05 — On-site search: Pagefind per locale + Cmd+K fuzzy palette
- **Context:** 10,000 pages must be searchable with no server and no per-query billing; Urdu users must not get English results.
- **Decision:** Pagefind indexes built HTML after the build (one index per locale; a 10,000-page site is searchable with a network payload under ~300 kB), plus a lightweight client-side fuzzy index (name/keywords only) for the Cmd+K palette.
- **Consequences:** Algolia/Typesense/Meilisearch only if server search, analytics or synonyms at scale are later needed.

### ADR-06 — Admin is a separate surface from the public site
- **Context:** the public site must stay static, cookie-free and login-free; admin data must never be cached across users.
- **Decision:** admin lives on a separate surface (admin subdomain preferred, or `/admin/*` never prerendered/cached), `noindex`, with Supabase Auth + Row Level Security. Roles are enforced in the database.
- **Consequences:** two deployments to operate; the public build must not import any admin code or a Supabase client with write access.

### ADR-07 — FREE ONLY: no paid plan, ever; ads fund the product after launch
- **Context:** owner decision, 24 Nov 2026 (closes O-19/20/21, OD-2). All 10,000 browser tools are free forever — no caps, no login, no download paywall, no watermark. The owner wants to earn from the site, so ads are the only earning mechanism, starting after launch.
- **Decision:** no paid tier, no subscription, no entitlement/paywall system is ever built. No "Pro" button, account wall or feature lock may be added later without a new owner decision recorded in `memory.md`. Ads are rendered only in clearly labelled slots **below** the tool/result, never between input and result, never styled as a tool/download button, never a popup/interstitial, never a CAPTCHA — and their weight is inside the performance budgets (§11).
- **Consequences:** the codebase has no billing, no entitlements, no account system for the public site; the trust claim ("free means free") is structural, not a marketing line. The anti-pattern to avoid is ToolDeft: it claims "no limits, free forever" while its live header shows a "Get Pro" button and its Terms describe "6,598+ free and premium tools".

### ADR-08 — Phase 1 tool set is defined fresh from zero (no approved 17 list)
- **Context:** owner decision, 24 Nov 2026 (O-17 CLOSED — the 17-tool list question was dropped entirely). The project is built from zero, so neither the blueprint v1.0 list of 17 nor the distribution-plan v1.1 FINAL §5.3 list carries over.
- **Decision:** Slice 1 proves one tool end-to-end first; the Phase 1 set is then confirmed by the owner at Slice 1 sign-off, chosen from a candidate pool (the old blueprint 17, labelled candidates only — see `prd.md` §5). No tool is built before that confirmation.
- **Consequences:** the 10,000-tool inventory (`tool-list-10000.csv`) is a candidate inventory, not an approved build list; its first 17 rows are the old blueprint list as generated, with no approved status.

### ADR-09 — Admin is single-admin: Zainab Fatima only, for now
- **Context:** owner decision, 24 Nov 2026. The admin panel must let her edit tools, add new tools, and manage all data (tools, categories, translations, settings).
- **Decision:** only the super-admin role is staffed — Zainab Fatima. Editor/reviewer/viewer roles exist in the schema and RLS policies but have no accounts until she adds them. Admin login is by a passcode she sets herself (never in chat, never in any document — same pattern as the portfolio ADMIN_PASSCODE).
- **Consequences:** Phase 2 ships with one admin account; multi-user workflows (review queues, two-person appeals) are defined but dormant until she staffs them.

---

## 3. System overview

```
                    ┌────────────────────────────────────────────┐
                    │           Public site (Astro 5)            │
                    │  static HTML per locale · tool islands     │
                    │  no login · no session · no auth JS        │
                    └───────┬──────────────────┬─────────────────┘
                            │ reads versioned  │ Pagefind index
                            │ JSON export      │ (per locale)
                            ▼                  ▼
┌───────────────┐   ┌────────────────┐   ┌──────────────────────┐
│  Admin app    │──▶│  PostgreSQL    │   │  Tool engine         │
│  (separate,   │   │  (Supabase)    │   │  defineTool() shell  │
│  auth + RLS)  │   │  source of     │   │  + lazy engine chunks│
└───────┬───────┘   │  truth         │   └──────────────────────┘
        │ publish webhook            ▲
        ▼                            │
┌───────────────┐   build / on-demand render reads export
│  Build & CDN  │   (prerender top pages; long tail on demand)
│  (static +    │
│  edge cache)  │
└───────────────┘
        ▲
        │ translation pipeline (TMS → bot PR → checks)
┌───────┴────────────────────────────────────────────────────────┐
│ Background workers (later phases): link/status checks, pricing │
│ change detection, re-verification queue, decay engine, sitemap │
│ / hreflang generation, admissions governor                     │
└────────────────────────────────────────────────────────────────┘
```

**Why this shape:** the sources require editorial state separation from public content, verification/decay as continuous processes, and search as a derived index over tasks — not the database itself. The new shape adds: utilities as *definitions executed in the browser*, not job services; and a hard deployment boundary between the guest public site and the authenticated admin.

---

## 4. The tool engine (the core architectural decision)

Demonstrated at 734 tools by utils.live (Next.js + Zod + Claude Code, 2026); the pattern generalises to 10,000 **if the registry is auto-discovered and validated**.

### 4.1 One `defineTool()` abstraction
Every tool = **metadata + input schema + output schema + options schema + a pure `execute()` function**. Zod schemas give end-to-end type safety *and* generate the UI (converted to JSON Schema at build time → form fields, editor language, file settings — no per-tool UI code).

### 4.2 Executor wrapper (same for every tool)
Validate input → validate options / apply defaults → reject oversize input (> 5 MB default; per-tool caps) → execute with timeout (5 s default) → return discriminated `Success | Failure` + metadata (time, byte sizes). Tools are pure: no DOM, no network, no side effects.

### 4.3 Layout auto-detection and lazy renderers
Layouts are detected from metadata/schema: **Standard** (input → output), **Diff** (2 inputs → diff), **Generator** (form → output), **File-dropzone** (drop files → options → action → result/download). Output renderers (code, table, HTML sandboxed iframe, markdown, colour, diff, image, diagram) are **lazy-loaded** — the initial bundle contains only the renderer that tool needs. Engine chunks are one per family and shared across tools: `pdf-core` (pdf-lib), `pdf-render` (pdfjs-dist + worker), `image-core` (canvas helpers), `ocr` (only on explicit user action, with a size warning), `office`, `code` (Monaco). The engine loads **on intent** (file selected, or tool area scrolled into view) — never on page load.

### 4.4 Registry
Tools are **auto-discovered** (glob imports / a `tools/` folder / DB export, validated at build) — never a hand-maintained import file (utils.live's 1,700-line import file is the recorded mistake to avoid). Static generation maps registry → `/<locale>/<category>/<tool-slug>/`.

### 4.5 Tool-definition schema (JSON in Postgres, exported to the build; validated with Zod at write time, not at page-render time)

```json
{
  "id": "pdf/merge-pdf",
  "slug": "merge-pdf",
  "category": "pdf",
  "engine": "pdf-lib",
  "kind": "file",
  "layout": "file-dropzone",
  "input": { "type": "file", "accept": ["application/pdf"], "maxFiles": 10, "maxMB": 100 },
  "options": [
    { "key": "order", "type": "enum", "values": ["as-dropped", "alphabetical"], "default": "as-dropped" }
  ],
  "output": { "type": "file", "mime": "application/pdf" },
  "status": "published",
  "availableLocales": ["en", "ur", "ar", "es"],
  "seo": { "en": { "title": "Merge PDF Files — Free, No Upload", "description": "…150–160 chars…", "h1": "Merge PDF", "faq": [{ "q": "…", "a": "…" }] } },
  "ui": { "en": { "title": "Merge PDF", "cta": "Merge PDFs", "dropzone": "Drop PDFs here" } }
}
```

Key fields to lock before building: `id` (stable, `category/slug`, validated `^[a-z]+\/[a-z0-9-]+$`), `engine` (which lazy chunk to load), `kind`/`layout`/`input`/`output` (drive the shell), `status` (`draft`/`review`/`published`/`disabled`), `availableLocales[]` (drives hreflang + sitemap — never emit a locale URL not in this list), `seo` per locale (title/description/H1/FAQ — not auto-generated from a short description), `ui` strings per locale (keys, not hard-coded English).

### 4.6 Taxonomy for tools (starting shape)
Two levels to start — **Category** (PDF, Image, Text, Converters, Generators, Calculators, Developer, … ~12–20 max) → **Tool**. No deep nesting: deep nesting creates thin category pages and confusing URLs. Add `tags[]` / `keywords[]` for search and "related tools", and `relatedToolIds[]` (curated, max 6) for internal linking. Every category gets its own index page per locale (with real copy, not just a list) — those pages are high-value SEO landing pages. The 28-master / 232-subcategory taxonomy (locked, see `rules.md` §A) governs the later directory phase; tool categories above map onto it (PDF → cat-19, Image → cat-03, Text → cat-21, Developer → cat-07, Everyday → cat-22) and must not drift into a second taxonomy.

---

## 5. Rendering, URLs and the scale math

| Dimension | Number | Consequence |
|---|---|---|
| Tools (ceiling) | 10,000 | One template + definitions, never 10,000 codebases (§4) |
| Languages (ceiling) | 30+ | 10,000 × 30 = **300,000 tool URLs** if every tool is published in every language, plus category/home pages per locale |
| Sitemap limit (Google) | 50,000 URLs / 50 MB per sitemap | 300,000 URLs need **≥ 6 sitemaps + a sitemap index**, split by locale/category |
| Static-host file limit | Cloudflare Pages 20,000 files/deployment (cited by utils.live for ~7,800 files for 734 tools) | A naive 300,000-file static export **exceeds that limit** and is not deployable as one static export on that host. Verify the chosen host's limit before committing to full static export |
| hreflang cluster size | 30 links per page | Each page lists itself + all *existing* alternates, bidirectionally. Generate from `availableLocales[]` — a build/data problem, not copy-paste |

**Rendering plan (ADR-01 consequence):**
- **Prerender at build:** all English tools + categories + home; top ~200–500 tools × top ~10 languages.
- **Everything else:** on-demand generation on first request, then cached at the CDN/edge (Astro on-demand rendering with an adapter, or Next.js ISR in the alternative stack). Publish = definition change → webhook → on-demand revalidation / rebuild of only the affected locales.
- **Index only reviewed locales:** a locale×tool page is indexed only once its strings *and* its tool-specific SEO copy have been human-reviewed. Unreviewed = `noindex` (users can still use the tool).
- **Hosting:** static + edge CDN (Cloudflare Pages / Netlify / Vercel — choose after checking file-count and ISR/adapter support for the *actual* page count to be prerendered). Keep the public site cookie-free and login-free so CDN caching is trivial. Hosting choice is open item O-18: decide after Slice 1 measures a real build.

**Hreflang + canonical (Google, established):**
- Every language version lists **itself as well as all other language versions**; URLs are **fully-qualified**; if two pages don't both point to each other, the tags are ignored; the three methods (HTML `<link>`, HTTP header, sitemap) are equivalent — pick **one**: HTML `<link>` in `<head>`, generated from the definition (easiest to audit per page).
- `x-default` points at the language-selector/root page.
- **Canonical: self-canonical per locale.** Each `/ur/…` page canonicals to itself, *not* to English (canonical-to-English would tell Google the Urdu page is a duplicate). Google: localised versions are "only considered duplicates if the main content of the page remains untranslated" — a page whose tool UI chrome is translated but whose description/FAQ is still English is a duplicate risk. Either translate the main content or do not index that locale yet.
- Codes: ISO 639-1 first, optional region second (`en`, `ur`, `ar`, `en-GB`); `es-419` and region-only codes are not supported. Use plain language codes unless there is a genuine regional variant.
- Set `<html lang="ur" dir="rtl">` per locale (screen readers, browser translation prompts, SEO).

---

## 6. Client-side processing libraries (Phase 1 shopping list)

| Job | Library / API | What it does | Limits to plan for |
|---|---|---|---|
| PDF **write/edit** | **pdf-lib** | Create/modify PDFs in memory: merge, split, rotate, watermark, forms, metadata, embed images, save `Uint8Array`. No native deps. | Cannot render/preview; strict parser — malformed PDFs can throw; embeds full fonts (no subsetting) |
| PDF **read/render** | **pdfjs-dist (Mozilla PDF.js)** | Render pages to `<canvas>`, extract text/metadata, Web Worker parsing. Same engine as Firefox viewer. | Cannot save/edit. Worker file served from `public/`, loaded dynamically (not bundled into the main chunk) |
| PDF compress | pdf.js + pdf-lib together | Render each page to canvas at target DPI → export JPEG at quality 0.35–0.85 → pdf-lib embeds JPEGs as full-page images. Can cut size 60–90% in the cited example. | Rasterisation trades quality/size; no Ghostscript-level recompression in-browser |
| OCR | **Tesseract.js** (WASM) | OCR in-browser. | Heavy: 2 MB+ JS, language model ~15 MB per language. **Phase 1: exclude, or offer as an opt-in heavy tool with a clear download warning** |
| Multiple outputs | **JSZip** | Zip split/batch results for one download | — |
| Office files | **docx, mammoth (read .docx), ExcelJS, PptxGenJS** (client-side) | Create/read Word/Excel/PowerPoint locally | True .docx/.xlsx → PDF needs LibreOffice/server — **exclude from Phase 1 or mark Phase 2 server tool** |
| Images — core | **Browser Canvas API + `createImageBitmap()` + `OffscreenCanvas` + Web Workers** | Decode → draw at target size → `toBlob()` (JPEG/PNG/WebP). Resize/crop/compress/convert in a worker so the UI never freezes | Canvas drops EXIF/GPS (usually a privacy win — say so); `convertToBlob()` can silently return PNG if the format is unsupported — **always check the returned blob type**; canvas size limits differ by browser/device — cap dimensions, show a clear error |
| Images — exotic formats | **libheif-js (WASM)** for HEIC; Squoosh codecs (WASM) for guaranteed WebP/AVIF | Decode iPhone HEIC, encode formats the browser won't | Slower (1–3 s for a large iPhone photo); load WASM only when that format is detected |
| Video / audio | **ffmpeg.wasm** | Transcode/extract in-browser | Slow and memory-hungry for large files. **Phase 1: exclude video transcoding, or offer only tiny-file/GIF tools with limits** |
| Text / calculators / generators | **Pure TypeScript, no library** — lazy-loaded renderers (Monaco for code, Mermaid for diagrams) only when that tool needs them | Fast, tiny, testable | Keep each tool pure: no DOM, no network, no side effects |
| HTML / Webpage → PDF | **Server only (Playwright / headless Chromium)** | Browsers expose no API to print arbitrary HTML to a PDF buffer; CORS blocks fetching arbitrary pages client-side | **Exclude from Phase 1; label clearly as Phase 2 server tools if ever added** |

**Privacy / zero-upload guarantee (make it verifiable, not a slogan):** process via `FileReader`/`arrayBuffer()` → in-memory `Uint8Array`/canvas → `URL.createObjectURL(blob)` download; **no `fetch`/`FormData`/upload of file bytes, ever, in Phase 1.** State it on every tool page, and prove it in docs/QA by checking the Network tab. **Provable in the product (24 Nov 2026, from the UI/UX research):** every browser-side tool page shows a visible "0 bytes uploaded" indicator, and the tool keeps working with the network off (Wi-Fi-off test in QA). A server-backed tool (Phase 2+ only) must be labelled exactly — what leaves the device, to where, and that nothing is stored — before the user starts. Guardrails: file-size caps per tool (device RAM is the limit), revoke object URLs after download, never persist file bytes to localStorage/IndexedDB, analytics to page views only (no file names/hashes unless explicitly consented).

---

## 7. Data model (PostgreSQL)

| Table | Purpose |
|---|---|
| `tools` | Tool definition (id, slug, category, engine, kind, layout, input/output/options JSON, status, `availableLocales[]`, created/updated) |
| `tool_translations` | Per-locale `seo` + `ui` strings (tool_id, locale, payload, `translation_state`, reviewed_by/at) |
| `categories` / `locales` | Taxonomy and language records (BCP 47, endonym, script, direction, support level, coverage %, analyser config, glossary owner, last review) |
| `users` / `user_roles` | Admin accounts only (public has no accounts). Role is stored in a separate table — never a `role` column the user can update on their own row |
| `audit_log` | Every privileged action (`tool_id, actor, action, before, after, at`) |
| `tool_versions` | Version history / rollback for definitions |
| Directory-phase tables (later) | `vendors`, `price_snapshots` (append-only), `verification_events` (append-only), `alternative_edges`, `submissions`, `collections`, `taxonomy_versions` — per the carried-over directory data model; not built in Phase 1 |

Invariants enforced in the data layer: exactly 1 primary master + 1 primary subcategory per tool (directory phase); ≤2 secondaries of each; slugs unique, canonical, immutable after publication except a single rename with permanent redirect; retired IDs never reused; merges keep the older `tool_id`; no stored popularity-rank field; no imported ratings.

---

## 8. Admin panel, auth and roles (closes audit AUD-H2 and AUD-H5)

**Admin features to spec before building:** list/filter/search definitions (server-side pagination, never load all rows); bulk CSV/JSON import with validation report; duplicate-slug detection; locale-completeness dashboard (% translated / % reviewed per locale); preview a tool page *before* publish (draft URL, signed token, `noindex`); publish/unpublish + schedule; version history / rollback; deploy webhook (publish → revalidate/rebuild only affected locale×tool pages + sitemap + search index). **The admin must let the owner edit tools, add new tools, and manage all data** — tools, categories, translations, settings — from one place (owner, 24 Nov 2026; `prd.md` FR-ADMIN-7).

**Roles (enforced in the database, not only in the UI):** the table below defines the roles. **Staffing (owner, 24 Nov 2026 — ADR-09): only `super-admin` is staffed, by Zainab Fatima alone, for now.** The other roles exist in the schema and RLS but have no accounts until she adds them; multi-user workflows (review queues, two-person appeals) are dormant until then. Admin login is by a passcode she sets herself (never in chat, never in any document).

| Role | May | May not |
|---|---|---|
| `super-admin` (owner) | Everything: manage users, publish, schema changes, security settings, decide appeals alone or use two-person review | — |
| `editor` | Create/edit definitions, submit for review, update verification information | Publish without owner approval; admin settings; staff accounts; security controls |
| `reviewer` / `translator` | Edit strings for assigned locales only; review translations | Publish; edit tool logic; manage users |
| `viewer` | Read-only | Any write |

**Supabase RLS (established practice — get this wrong and the DB leaks):**
- Enable RLS on every table (default-deny once enabled). Write **explicit `TO anon` / `TO authenticated` policies per command** (a policy without `TO` defaults to `TO public`, i.e. including anon — a common leak). Revoke default grants.
- `anon` may `SELECT` only `tools WHERE status='published'` (+ published translations). All writes go through the admin app, validated server-side.
- **Never put `service_role` in browser code** — it bypasses RLS.
- **Auth guard is a redirect, not security:** client-side `getSession()` is loaded from local storage and is not re-validated; server-side, verify the JWT (`getClaims()` or equivalent).
- Owner may suspend/deactivate any editor account at any time.

**Admin surface:** separate from the public site (ADR-06). Draft preview URLs use signed tokens and are `noindex`.

---

## 9. Search architecture

- **Pagefind, one index per locale**, built from the prerendered HTML after each build (index always matches the deploy; no server; no per-query billing). Urdu users search the Urdu index, not the English one.
- **Cmd+K fuzzy palette:** lightweight client-side fuzzy index over tool names/keywords only (exact 1.0, prefix 0.9, contains 0.6, word-boundary 0.7, Levenshtein 0.5; field weights name 1.0 / keywords 0.8 / description 0.7), recents in localStorage.
- **Task-first matching:** index on task IDs in every published language, including transliterations and common misspellings; detected query language refines ranking but never restricts results. **Intent-aware (24 Nov 2026, from the UI/UX research):** the search must map synonyms ("make PDF smaller" → Compress), tolerate typos, and accept Urdu and Roman Urdu queries — nobody in the 14-site set demonstrates autocomplete, synonyms or non-English search, and that is a stand-out for Toolverse. Guest recents and favourites live in localStorage, with no account.
- **Per-language analysers:** tokeniser/segmenter per language (dictionary-based for zh/ja/th; Korean analyser for ko), diacritic folding, transliteration mappings (Roman Urdu, Hinglish, Arabizi, Roman Punjabi, Pinyin). One generic analyser for all languages is prohibited.
- **Semantic search** is a Phase 2 decision (OD-7): any semantic layer consumes task IDs + descriptions + facets and merges with the keyword/task ranking — it does not replace the published ranking inputs.

---

## 10. Localisation architecture

- **Keys, not sentences, in code.** Namespaced JSON per locale: `locales/{locale}/common.json`, `tools.json`, `seo.json` — flat keys become unmanageable past ~100 keys. Never hard-code English in a component; the missing-key CI check fails the build.
- **Server-side dictionaries only for the requested locale.** A page in Hindi does not download the English strings; a 30-language app does not bloat the client bundle. In Astro: resolve messages at build/render time; ship only the active locale's strings to the island that needs them.
- **Formatting via `Intl` API** (`Intl.NumberFormat`, `Intl.DateTimeFormat`, `Intl.RelativeTimeFormat`) — built in; handles locale grouping, calendars, RTL numerals. Never hand-roll date/number formatting.
- **RTL:** for `ar`, `he`, `fa`, `ur` — set `dir="rtl"` on `<html>` (with `lang`); **replace all physical CSS with logical properties** (`margin-left` → `margin-inline-start`, etc.) or Tailwind logical utilities (`ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`); test with a pseudo-locale / flipped layout in CI. Icons/arrows that imply direction must flip; numbers, file sizes and code stay LTR (`dir="ltr"` on those spans). Fonts: Noto Nastaliq Urdu for Urdu, Noto Naskh for Arabic/Persian — subset per locale, never ship all fonts to all users.
- **URL strategy:** subdirectories `/{locale}/…`, `localePrefix: 'always'` (including English) — see ADR-04. Never use query params (`?lang=ur`) for locale: they are not reliably indexed as separate pages.
- **Translation management:** a Translation Management System (Crowdin, Lokalise, Phrase, or Weblate). For a solo/small team starting out: **JSON files in Git + a TMS only when human translators join**; the files are plain JSON either way, so a TMS can take over later without rework.
- **Pipeline:** developers change source (English) strings only → CI extracts/validates and pushes sources to the TMS → TMS does MT pre-fill (optional) → human translation → review → TMS pulls *approved* translations back as a bot PR (never direct to main) → CI runs locale checker + pseudo-locale smoke test + build → release gate (required locales at 100% approved, or fall back per policy). Add: glossary + style guide per locale, translator context (screenshots / "where this string appears"), translation memory (repeated tool chrome is translated once).
- **Machine-translation tiers (MTPE):** Tier 1 — human translation + review, no exceptions (homepage, category pages, top ~100–500 tools' titles/descriptions/FAQs, error/success messages, legal/privacy copy, all Urdu/Arabic RTL languages at launch). Tier 2 — MT + human post-editing for the long tail of tool SEO copy, reviewed before indexing. Tier 3 — MT-only, not indexed (UI chrome for a new locale while it is being reviewed; users can use the tool, Google does not index the unreviewed page). Never publish raw, unreviewed bulk MT at 300k-page scale — that is precisely the pattern the scaled-content policy describes. There is no published safe volume or quality score; treat any claim of one as opinion.
- **Per-locale SEO:** each locale needs its *own* keyword research (people do not search in Urdu with English keywords transliterated), its own title/description (not a literal translation of the English one), and its own sitemap entries.
- **Adding a language is a content project, not a code change.** If language #31 needs a code change, the architecture has failed.

---

## 11. Performance budgets and enforcement (closes old OD-5)

| Budget | Adopted value |
|---|---|
| Lighthouse Performance (mobile, lab) | ≥ 90 on home, category and tool templates |
| Initial JS (gzipped, tool page) | ≤ 100 KB for shell + that tool's engine loader; 0 KB for non-tool pages |
| Total page weight (initial) | ≤ 1 MB (≤ 1.5 MB absolute max) |
| Requests (initial) | ≤ 30 |
| Fonts (total) | ≤ 100 KB, subset per locale, `font-display: swap` |
| Third-party scripts | ≤ 50 KB total, ≤ 5 scripts; analytics only, deferred |
| LCP / INP / CLS (field, p75) | ≤ 2.5 s / ≤ 200 ms / ≤ 0.1 (mobile and desktop separately) |

**How the budgets are met:** shell is static HTML + CSS; no framework runtime on category/home pages; engine loads on intent only; one chunk per engine family, CDN-cached with immutable filenames; heavy work off the main thread (Workers + OffscreenCanvas); tool pages need almost no images — inline SVG icons, no hero images; OG images generated at build time; `loading="lazy"` + explicit dimensions on every image; space reserved for dropzone/result areas so layout does not shift when the engine loads. **Enforce in CI:** Lighthouse CI on the 3 templates + bundle-size check (fail on regression) + RUM (CrUX / web-vitals) after launch. A budget in a wiki erodes; a budget in the build is the same rule for every tool.
**Mobile-first specifics:** touch-sized dropzone/CTA (≥ 44 px); file input works from camera/gallery; no hover-only controls; test on a Moto-G-class device profile — heavy libraries + large files are worst on low-end Android, which is where caps and workers matter most.

---

## 12. Security baseline (closes audit AUD-H3)

Adopted 24 Nov 2026 as a new decision (not inherited from the sources — recorded here explicitly, owner confirms at sign-off):
- Internal access only through authenticated admin accounts (see §8); no privileged action without a server-side check.
- **Upload safety:** any future server-side utility job (Phase 2+) requires encrypted transit, isolated workers, MIME/signature validation, malware scanning/sandboxing, pre-upload notice, zero permanent storage, abandoned-job cleanup and automatic deletion within 15 minutes after job completion. Phase 1 has no uploads, so this is a forward rule, not a Phase 1 build item.
- **User-generated content:** XSS sanitisation for reviews, submissions, search input and any rendered user text; never render raw HTML from untrusted sources.
- **Rate limits** on admin auth, public forms and any API route; secrets/credentials never in client code or the repo.
- **Vulnerability handling:** a stated process for receiving, triaging and fixing reports; dependencies kept current.
- **Audit trails** for privileged edits, publishing, role changes and decisions (see §8).

---

## 13. Hosting & deployment

- Public site: static + edge CDN. Candidates: Cloudflare Pages, Netlify, Vercel — **choose after Slice 1**, checking file-count limits and ISR/adapter support for the actual prerendered page count (open item O-18).
- Admin app: separate deployment, `noindex`, never cached.
- Database: Supabase Postgres (ADR-02). Object storage + queue workers are Phase 2+ only (server tools), with the §12 security prerequisites.
- Translation management: TMS when human translators join; JSON in Git until then (§10).
- **No production database or CMS exists yet** (blueprint v1.0, 24 Nov 2026). Provisioning is part of the Admin phase (`phases.md`).

---

## 14. Risks, dependencies & flagged issues

| # | Risk / dependency | Mitigation in this document |
|---|---|---|
| R1 | 300,000-page ambition vs hosting/crawl reality | Selective prerender + on-demand (§5); host choice after Slice 1 measures a real build (O-18) |
| R2 | Scaled-content SEO penalty if programmatic pages outrun real data | Index only human-reviewed locale pages; thresholds (§5); no page without a data threshold |
| R3 | RTL retrofit cost if deferred | RTL in the design system + pseudo-RTL CI tests from Phase 0 (§10; `design.md`) |
| R4 | Translation cost asymmetry: UI/taxonomy cheap, 10,000 descriptions × languages expensive | MTPE tiers; Tier-1-first order; coverage gates per level |
| R5 | Search quality in no-space scripts (zh/ja/th) and transliterated input | Per-language analysers + fixed query test-sets as a language launch gate (§9) |
| R6 | RLS leak (anon reading unpublished definitions) | Explicit `TO anon`/`TO authenticated` policies; service_role never in browser (§8) |
| R7 | Browser memory limits on low-end Android for large files | Per-tool caps, workers, clear errors (§6, §11) |
| R8 | Single point of failure: translation pipeline falling behind | Admissions-style governor for locales: a locale does not index until reviewed (§10) |
| R9 | Competitor internals are closed-source; benchmark build times disagree | Measure on the project's own repo with its own tool set; do not quote blog numbers as guarantees |
| R10 | "Browser-only + free + no login" alone does not differentiate — ToolDeft already claims it (7,113+ tools) | Differentiate by the combination (10,000 × Urdu-first RTL × provable 0-bytes × no caps) and by never contradicting the claim (ADR-07) |
| R11 | Filler-tool scale risk: a 10,000 count is doubted if tools are near-duplicate auto-generated generators (ToolDeft's "18 Letter Word Generator" pattern) | Curation gates: a tool counts only as a distinct user job (`rules.md` B2/B7); no filler generators; real use counts/ratings only, never invented |
| R12 | Ads vs lightweight tension: heavy ad scripts break the performance budgets and the "lightweight" claim | Ad weight is inside the budgets (§11); ads only below the tool/result, never in the tool flow (ADR-07) |
| D1 | Taxonomy v1.0 (28/232) must be loaded as data before any catalog feature | `phases.md` Phase 0 (docs) — already decided, carried over |
| D2 | Language L0 foundations (externalised strings, ICU, logical CSS) must land with the first build, not after | `phases.md` |
| D3 | Slice 1 must prove the engine, admin publish, search and one extra locale before bulk tool creation | `phases.md` — "complete" definition |

*Next: `rules.md` — every binding rule in one place.*
