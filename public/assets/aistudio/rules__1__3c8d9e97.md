# ToolVerse — Rules (Binding)

**Version:** 3.0 — 24 November 2026
**Status:** Fresh-start set. Supersedes Rules v2.0 (24 Nov 2026). The v1.0 rulebook was written for a third-party directory; v2.0 re-centred on first-party tools first, added the admin/roles and security rules the 22 Nov 2026 audit found missing (AUD-H2, AUD-H3, AUD-H5), and kept every v1.0 rule that still applies. v3.0 adds the owner's 24 Nov 2026 decisions: free-only, ads after launch, single admin, the 17-list drop, and the UI/UX stand-out rules.
**Owner:** Zainab Fatima. **How to use:** developers check code against §A–§J; editors work to §A, §H–§J; nobody — including the owner acting informally — overrides a rule without amending this file and the affected source together and logging the change in `memory.md` (see §J).

---

## A. Taxonomy rules (carried over, unchanged)

- **A1.** A tool's primary category is **the job the user is trying to get done** — never the technology, the audience, or the file type it touches first.
- **A2.** Exactly **1 primary master + ≤2 secondary masters; 1 primary subcategory + ≤2 secondary subcategories** per tool (directory phase; first-party tool categories map onto the same taxonomy — see `architecture.md` §4.6).
- **A3.** Borderline classification is decided by the four tests, in order: **Output test → Replacement test → Buyer test → Format-family test**; a close call requires a stored `classification_note`.
- **A4.** **AI rule:** category 01 holds AI-native products only. AI-applied tools sit in their job category with the intelligence axis set. `/ai-tools` is a cross-catalog collection, not a silo.
- **A5.** The format family wins over the generic converter category (image→03, video→04, audio→05, PDF/document→19; a genuine 3+-family converter takes 20 primary).
- **A6.** Pricing, licence, platform, audience, and new/trending/popular are **never categories**. There is no public "Other/Misc" category; an unclassifiable tool triggers a taxonomy review, not a misc listing.
- **A7.** A task or tag is never promoted to a subcategory for being popular this month; a subcategory is never created for a single tool. Promotion gates: tag ≥10 plausible tools; task needs demand evidence or ≥5 tools; subcategory ≥15 mis-filed tools + definition + in/out notes + migration list, quarterly board; master at most annually, ≥100 tools across ≥3 masters + EN/ES/AR/UR translation test of the name.
- **A8.** Category names must be definable in one sentence a non-expert understands, and translatable cleanly; IDs (`cat-03`) never change when labels change; retired IDs are never reused. The taxonomy is **28 masters / 232 subcategories** — locked. ("~230" in the old master-categories document was an approximation; 232 is authoritative.)

## B. First-party tools & counting rules (new centre of gravity)

- **B1.** A first-party tool is a **definition** (metadata + input/output/options schemas + pure execute function) rendered by one shared shell. A tool that cannot be expressed as a definition is not a Phase 1 tool.
- **B2.** A tool counts toward the 10,000 goal only when it is a **distinct user job** with a distinct input/output contract. Superficial feature variants do not count.
- **B3.** First-party and third-party tools are **counted separately, always** — in documents, in the admin, and in public copy. First-party utilities are never counted in any third-party target, and third-party listings are never counted in the 10,000 own-tools goal.
- **B4.** Public counts state only the **verified live count** from the database. Targets (10,000, 50–150 launch) are internal planning numbers and never appear as public claims.
- **B5.** Quotas are editorial-capacity targets, not promises: a target is met only by tools passing their gates; **if a category cannot reach its target with passing tools, the target slips — the bar does not.**
- **B6.** No tool page is created without its definition passing validation and its per-locale SEO copy existing (title/description/H1/FAQ). A definition without SEO copy is a draft, not a page.
- **B7.** **No filler tools.** A tool counts only as a distinct user job (B2) — near-duplicate auto-generated variants (the ToolDeft pattern: "17 Letter Word Generator", "18 Letter Word Generator", "Random Facts About …") are prohibited. Curation gates apply at every scale: the 10,000 count is doubted the moment the catalogue reads as filler. Real use counts and ratings only, never invented (see §D).

## C. Guest-first & privacy rules (binding)

- **C1.** **Every public tool works without login.** No account, no signup wall, no login/session/auth JavaScript on the public site. (Owner decision, 24 Nov 2026.)
- **C2.** **Phase 1 tools are 100% browser-side.** No user file or text bytes leave the device. No `fetch`/`FormData` carrying user content in Phase 1 code. Any tool that cannot meet this is not a Phase 1 tool and must not inherit the zero-upload claim.
- **C3.** No file bytes are ever persisted to localStorage/IndexedDB. Guest saves use local browser storage for metadata only.
- **C4.** Analytics capture page views only — no file names, file hashes or file contents unless explicitly consented, with purpose and retention stated.
- **C5.** Zero-result request capture stores the request in its original language, with a stated purpose, retention and consent basis (see `prd.md` NFR-4). There is no silent collection of user intent data.
- **C6.** Tool pages state processing location and limitations accurately. A server-processed tool (Phase 2+) must state that it uploads, how long files are kept, and when they are deleted — before the user uploads anything.
- **C7.** **"0 bytes uploaded" is proved in the product, not just claimed.** Every browser-side tool page shows a visible "0 bytes uploaded" indicator and keeps working with the network off (Wi-Fi-off test in QA). A tool that calls a server must be labelled exactly — what leaves the device, to where, and that nothing is stored — before the user starts. One hidden upload destroys the trust claim.

## D. Honesty rules (no invented anything)

- **D1.** No invented tools, vendors, prices, ratings, traffic numbers, language support or verification. A claim that cannot be evidenced is not published.
- **D2.** Public descriptions of first-party tools are editor-written, factual and free of banned claims. Vendor copy (directory phase) is never published verbatim; vendors have no editable public fields.
- **D3.** Pricing is structured data with a per-field verification date (directory phase). A guessed price is never published; undeterminable pricing publishes only as visibly "unverified".
- **D4.** Pricing is **history** (PriceSnapshot), never a silently overwritten value; changes become dated, visible notes. The same applies to verification: per-field-group dates, never a single undated "verified".
- **D5.** There is **no** stored popularity-rank field, **no** imported ratings/reviews, **no** free-text category field. Rankings are computed at query time from published inputs only.

## E. Language & localisation rules (carried over, still binding)

- **E1.** **English is the default** and the source of truth for every string and canonical content object.
- **E2.** "Supported" is claimed only at **Level A** (all six criteria: UI 100% human-reviewed; taxonomy 100%; search works; locale formatting; RTL checklist if applicable; Tier-A descriptions human-reviewed with untranslated content visibly marked). Levels B/C/D/S are labelled with their real level everywhere. Speaker counts never make a language "supported".
- **E3.** UI localisation ≠ a tool's own language support ≠ AI multilingual input/output. A page in Urdu may say "This page is in Urdu"; it may never imply "this tool works in Urdu" unless that tool's verified `languages_supported_by_tool[]` includes Urdu.
- **E4.** Flags are prohibited as language symbols. Languages are listed by endonym (own script and name); Level D/S languages do not appear in the selector; Level C, if shown, is labelled "Search in [language] — interface in English".
- **E5.** Switching language re-renders the **same page** in the new locale (same tool/category/filters, query preserved); it never dumps the user on the homepage and never force-redirects by IP. Detection *suggests*; the user decides.
- **E6.** RTL is built once, in the design system, before the first RTL language ships: `lang` + `dir` per page, CSS logical properties only (physical left/right banned in component CSS except genuinely physical elements), direction-implying icons mirror, physical icons/logos/numbers/URLs do not, mixed-direction text is bidi-isolated, email/URL/password/code fields stay LTR internally. Urdu uses a Nastaliq font with increased line-height; Arabic/Persian use Naskh; fonts load per locale. The RTL acceptance checklist must pass for Level A/B.
- **E7.** Fallback chain per string/field: exact locale → language → defined regional sibling (`ar-EG → ar`) → English. **UI strings have no fallback at Levels A/B** (a gap blocks the level). Catalog content falls back **visibly**, under a localised "not yet translated — showing English" notice. Taxonomy labels never fall back silently on a published locale page.
- **E8.** Machine translation is a draft tool only. It may publish solely for Tier-B/C listings, labelled "Machine-translated — report an error". It is **never** used for legal, consent, or disclosure text at any tier. Community translations enter the same human-review queue. (First-party tool SEO copy follows the MTPE tiers in `architecture.md` §10: Tier 1 human-only, Tier 2 MT + human post-editing, Tier 3 MT-only and `noindex` until reviewed.)
- **E9.** Tool names are never translated or invented per language; a `localised_name` is used only where the vendor itself markets the product under that name.
- **E10.** All formatting is ICU/`Intl` from raw values (dates UTC; money = amount + ISO 4217; counts as numbers) at render time only. Hand-built date/number/price formatting and string-concatenated plurals are prohibited in every language including English. **A vendor's price is never silently converted into the user's currency**; any approximate conversion is labelled approximate, dated, and secondary.
- **E11.** Search is per-language configured: task-layer matching across locales, language detection as a ranking hint (never a restriction), first-class transliteration (Roman Urdu, Hinglish, Arabizi, Roman Punjabi, Pinyin), diacritic-insensitive matching, and per-language tokenisation (no whitespace assumption for zh/ja/th; Korean analyser for ko). One generic analyser for all languages is prohibited.
- **E12.** A locale page is indexable only when its main content is genuinely in that language (human-reviewed for Tier A); hreflang sets include only genuinely published locales, reciprocal and self-referencing, `x-default` → root; canonicals are per-locale self-canonical; sitemaps are per-locale.
- **E13.** Adding a language is a content + translation + QA operation. If it requires a code change, that is an architecture defect to fix, not a precedent.

## F. Trust, ranking & money rules (carried over)

- **F1.** **Payment never affects organic ranking, tier, or verification outcome** — not listing fees, not affiliate rate, not sponsorship.
- **F2.** Ranking inputs are published on a public "How ToolVerse ranks tools" page: task fit, verification tier & freshness, listing completeness, structured free-tier fit, ToolVerse's own fraud-filtered user signals. ⚠️ The factor *set and order* differ between the old sources (audit AUD-M1, still open) — the public page must describe the implemented set, and the reconciliation is an owner decision, not an editorial one.
- **F3.** Sponsored placement exists only in clearly labelled slots, visually separated from ranked results; a sponsored tool must still pass every publication gate.
- **F4.** Banned claims in any ToolVerse copy unless independently sourced and dated: "best", "#1", "most popular", "trusted by millions", and any third-party tool's user/traffic numbers from its own marketing (if shown at all: labelled "vendor-claimed").
- **F5.** Affiliate disclosure appears **on the listing, next to outbound links** — not only in a footer policy — and in every language at equal prominence to English.
- **F6.** Vendor claiming proves domain ownership only. It unlocks: suggesting edits, adding screenshots, responding to reviews. It never unlocks: editing published fields, changing tier, suppressing reviews, ranking influence.
- **F7.** Reviews (when public accounts exist, later phase): ToolVerse accounts only, one per user per tool, fraud-moderated; **incentivised reviews are prohibited entirely**.
- **F8.** ToolVerse's own utilities are ranked by the same fit rules as third-party tools; when one is shown above a third-party tool, the reason (task fit, free, no-signup, client-side) must be true and visible. Our utility never silently suppresses a better-fitting third-party result.
- **F9. FREE ONLY (binding, owner 24 Nov 2026).** There is no paid plan, no paywall, no download paywall, no cap and no watermark — ever. No "Pro" button, no account wall, no feature lock may be added later without a new owner decision recorded in `memory.md`. The anti-pattern is ToolDeft: it claims "no limits, free forever" while its live header shows a "Get Pro" button and its Terms describe "6,598+ free and premium tools".
- **F10. Ads (binding, owner 24 Nov 2026).** Ads are the only earning mechanism and start only after launch. Ads live only **outside the tool flow**, in a clearly labelled slot below the tool/result — never between input and result, never styled as a tool or download button, never a popup/interstitial, never a CAPTCHA. Ad weight is inside the performance budgets (`prd.md` NFR-1). Ads never affect ranking, tier, or verification outcomes.

## G. Discovery & SEO rules (carried over, extended to tools)

- **G1.** No programmatic page is created without a data threshold behind it: subcategory pages ≥5 verified tools (launch) / ≥8 (scale); task pages ≥5; alternatives pages ≥3 verified alternatives; tool locale pages only when human-reviewed (E12). Below threshold, the view exists as a filter, not an SEO page.
- **G2.** `noindex` by default: Tier C listings, sub-threshold pages, filter combinations, search-result pages, unreviewed locale pages, draft tool previews, and tombstones >12 months old with no alternatives.
- **G3.** Category pages lead with tasks ("What do you want to do…?") before listings.
- **G4.** Zero results are never a bare dead end: relax the least-important filter and say which one; show nearest-task results; offer a covering first-party utility; capture the request (stored with its original language).
- **G5.** Recommendations at launch are contextual and explainable only (same-task alternatives, "users solving this task also used", editor collections). Popularity lists are never labelled as personalisation.
- **G6.** Collections are editorial objects; membership is derived from verification state — a tool that leaves verification leaves every collection automatically.
- **G7. Guided discovery (binding, 24 Nov 2026, from the UI/UX research).** Search is intent-aware: synonyms, typo tolerance, Urdu and Roman Urdu queries (see `architecture.md` §9). Discovery also offers guided "I want to…" task prompts for the top journeys and related tools on every tool page (curated, max 6). A user who does not know the tool's name must still reach it.

## H. Directory-phase rules (later phase — preserved, not Phase 1 scope)

These rules governed the v1.0 set and remain binding **when the third-party directory phase begins**. They do not gate Phase 1 tools.

- **H1.** All **seven publication gates** must pass before a directory listing is published (exists-and-is-a-tool; identity certain; classification decided; description is ours; pricing honest; links clean; no disqualifying risk).
- **H2.** Tier definitions are fixed: **A** = human-verified incl. actually reaching/using the free tier; **B** = automated checks + human spot-checks on a sample; **C** = automated only, labelled unverified, `noindex`, admitted only under Phase-4 conditions. Tier C never masquerades as verified.
- **H3.** Duplicates resolve in order: canonical domain → normalised name + vendor → content fingerprint (clone bar) → redirect resolution. Merges keep the older `tool_id`, are logged, and are reversible for 30 days. A rebrand is the same tool.
- **H4.** Safety signals act immediately: parked/expired/hijacked domain, invalid HTTPS, malware flag, deceptive downloads → **unpublish immediately**, before investigation. Dead across 3 checks/72h → flag; dead at day 14 → discontinued review; replaced by a waitlist → flagged, tombstone at 60 days.
- **H5.** Discontinued tools become **tombstones**, never silent deletions: shutdown notice + date, collapsed original description, alternatives as the main content, no affiliate links, excluded from counts/rankings/collections, indexable ≥12 months.
- **H6.** Re-verification cadence (minimums): link/status — weekly automated, quarterly human (A/B); pricing — quarterly (A), 6-monthly (B), monthly automated change-detection; features/description — 6-monthly (A), annual (B); screenshots/logo — annual; full re-review — annual (A), 18-monthly (B).
- **H7.** Overdue verification **visibly decays** a listing: staleness label naming the stale group → removal from collections and recommendation modules → tier drop at 2× overdue. It never silently stays "fresh".
- **H8.** **The catalog may never grow faster than its re-verification cadence can be staffed. If the queue exceeds capacity, new admissions pause before cadences slip.** ⚠️ Audit AUD-H1 is still open: Phase 2's 1,500–2,500 tools cannot all be Tier A against a ~1,000–1,500 Tier-A ceiling — the tier mix per phase must be decided by the owner before the directory phase is planned.
- **H9.** A vendor's word alone never updates a verified field; vendor-initiated updates pass the same checks as editorial ones.
- **H10.** User reports are triaged within 7 days; report spikes auto-flag a listing. Factual corrections verified against vendor pages are applied within 7 days and update the field's verification date.
- **H11.** Alternatives: an alternative must perform the **same main task**; every published alternative edge carries a stored, shown reason from the fixed vocabulary; alternatives link only to published, live tools; every tool in the top-100 alternatives set launches with **≥3 verified alternatives**; no vendor can pay or claim its way into — or out of — an alternatives list.
- **H12.** Risk-flagged classes (`legal_flags[]`: health-claims, legal-advice, investing, voice-cloning, downloader, scraping, file-repair/unlocker, job boards) receive their extra review before publication **and** at every re-verification; cats 24/25/27 require jurisdiction metadata before any listing publishes.
- **H13.** Masters 24 (Health), 25 (Jobs), 26 (Travel/Daily Life), 27 (Legal) are taxonomy-live but **catalog-empty at launch**; they open only in the directory phase under their stated conditions.

## I. Admin, roles & security rules (new — closes audit AUD-H2, AUD-H3, AUD-H5)

- **I1.** Roles are **super-admin (owner), editor, reviewer/translator, viewer** (see `architecture.md` §8). Permissions are enforced server-side in the database (RLS), never only in the UI.
- **I2.** Only the owner (super-admin) may publish, manage users, change schema, change security settings, or decide appeals alone. Editors may create/edit and submit for review; they cannot publish, manage staff, or touch security controls. The owner may suspend/deactivate any editor account.
- **I3.** An appeal is decided by someone other than the editor who made the original decision. The owner may decide alone when operating solo or use a two-person review. The CMS must enforce this, not merely describe it.
- **I4.** Every privileged action (publish, merge, tombstone, tier change, role change, taxonomy change) is written to an append-only audit log with actor, action, before/after and timestamp.
- **I5.** Admin access is authenticated only; the admin surface is separate, `noindex`, never prerendered or cached. `service_role` keys never appear in browser code. RLS policies are explicit per command (`TO anon` / `TO authenticated`); `anon` reads only published tools and published translations.
- **I6.** Platform security baseline (see `architecture.md` §12): authenticated internal access; upload malware scanning and sandboxing for any future server-side job; XSS sanitisation for user-generated content; rate limits; secrets never in client code; a vulnerability-handling process; dependency hygiene.
- **I7.** Backup/restore covers the catalog **and** its audit history (VerificationEvent, PriceSnapshot, audit log). Worker health (link checks, decay, sitemap generation) is monitored with alerting — a stopped worker must be noticed, because the product's trust claims go stale silently otherwise.

## J. Operations & governance rules

- **J1.** Data-quality rhythm is mandatory (directory phase; first-party track adapts it): weekly link checks (100%) and report triage; monthly pricing-change detection, duplicate-candidate and zero-result reports; quarterly Tier-A pricing sweep, taxonomy board, tombstone review; annually full Tier-A re-review, taxonomy version review, per-language expansion gate review.
- **J2.** Every taxonomy change is versioned with a changelog; any listing's classification must be understandable in the taxonomy version of its time.
- **J3.** Rejected submissions always carry a reason code visible to the submitter (not-a-tool, duplicate, unverifiable-pricing, banned-claims, risk-flag, spam).
- **J4.** Appeals: one per decision, with evidence, decided by an editor who did not make the original decision (I3). Legal takedowns go to a dedicated queue on valid notice.
- **J5.** The speaker figures in the language foundation list are owner-provided approximations for prioritisation only; they are never published as ToolVerse statistics.
- **J6.** This rulebook and the sources change together: amending a rule means amending its source document, bumping versions, and logging the change in `memory.md`. Silent divergence between documents is a defect.
- **J7.** Language waves move by coverage gates, not by calendar. A wave-size rule of 3–5 languages (old language.md §13) conflicts with the old 9-language Wave 2 list (audit AUD-M2, still open at source level); the new wave plan in `phases.md` uses waves of up to 10 by owner confirmation at sign-off, which supersedes the 3–5 rule when signed.
- **J8.** The taxonomy board (quarterly subcategory changes, annual master review, residual-subcategory audit) is constituted by the owner: at this scale it is the owner plus any named editor(s); composition is recorded in `memory.md` when named. (Closes audit AUD-L4.)

*Next: `phases.md` — the gated build and growth sequence that obeys these rules.*
