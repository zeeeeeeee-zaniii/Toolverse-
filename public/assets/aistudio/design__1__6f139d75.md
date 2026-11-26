# ToolVerse — Design (System & UX)

**Version:** 3.0 — 24 November 2026
**Status:** Fresh-start set. Supersedes Design v2.0 (24 Nov 2026).
**Owner:** Zainab Fatima. **Companions:** `prd.md` · `architecture.md` · `rules.md` · `phases.md` · `memory.md`

This document has three parts, kept strictly separate:
- **Part 1 — Binding design rules.** Requirements, not taste. Carried over from v1.0 Part 1 (they were derived from the sources and remain valid).
- **Part 2 — The old visual identity: REJECTED.** What it was, and why it must not be used.
- **Part 3 — The new visual direction: REQUIREMENTS + SKILL PROCESS.** What the new design must achieve. **No palette, typeface or colour is defined in this document** — the owner decided on 24 Nov 2026 that no colours are to be defined here ("color define na karu"); the visual direction comes from the skill process below.

---

## Design skill: use whatever skill is in the custom instructions (binding, owner 24 Nov 2026)

- **The rule:** any agent working on Toolverse UI/UX and design — in Google AI Studio or here — **MUST use whatever skill is in the custom instructions** for UI/UX and design, and follow that skill's own process. Do not substitute your own taste, do not invent a palette, and do not design from memory.
- **The skill in the custom instructions today:** Zainab Fatima's file `ai-studio.md` — **OmniForge Repo-First Protocol, pinned v1.4.0 (2026-11-24)**; repo https://github.com/sisuppreme/ai-all-in-one-company (live repo checked 24 Nov 2026: **v1.1.0**, older than the file — the file governs until she gives a published URL). Note: the file's embedded skill pack is still a v1.3.0 snapshot; the v1.4.0 changes are the framing rules — Architecture-Leak Rule (no DB/stack/table names in the UI, hard fail), Repo-Use Enforcement, and the Upgrade Protocol for already-built projects. The owner will paste the OmniForge file into Google AI Studio custom instructions. If the skill in the custom instructions changes, the new skill governs — this document always points at "whatever skill is in the custom instructions", not at one named skill.
- **What the OmniForge skill requires (summary — the skill file itself is authoritative):** repo-first (fetch the repo fresh at the start of every task, read `BOOTSTRAP.md` + `SKILLS_INDEX.md`, load only the relevant bundles); docs before code; the UI/UX skill set is **compulsory** for any UI work — pick ONE theme from its 100-theme library and apply its FULL system (concept, palette, typography, motion system, signature animated elements); design-intelligence, design-system, design-tokens, typography, layout-responsive, component-library, ui-states, motion, scroll-experiences (+ webgl-3d only when the theme calls for it).
- **Decision record before building** (theme, layout family, motion-intensity dial, colour + typography postures, one rejected alternative with reason). **Quality gate before shipping:** design-intelligence self-critique ≥64/80 with hard categories (never-invisible, reduced motion) at 10; slop sweep at 1440px and 390px.
- **Toolverse dial:** tool pages are task surfaces — restraint wins by default (dial 1–2 on tool pages); discovery/marketing pages may go higher. This preserves the lightweight + SEO requirement: motion runs on transform/opacity, one shared animation loop, `prefers-reduced-motion` honoured, content readable with JS disabled.
- **Theme choice: OPEN, and it comes from the skill's process** — the design-intelligence decision record, signed by the owner at Phase 1 sign-off. No theme, palette or typeface is chosen in this document.
- **How the skill is loaded:** the owner pastes the skill file into **Google AI Studio custom instructions**. Any agent working on Toolverse UI — in AI Studio or here — **MUST load the skill from the custom instructions first** (repo-first sequence: fetch the repo fresh, read `BOOTSTRAP.md` + `SKILLS_INDEX.md`, load the relevant UI/UX bundles, apply the gates) and follow it. No UI work starts without it. If the repo cannot be fetched, say so explicitly and work only from the pasted embedded pack — never from memory.

---

# Part 1 — Binding design rules

## 1. Product feel
- Simple, fast, accessible, mobile-friendly, globally usable — the stated product vision. The interface serves a user mid-task; discovery chrome never outweighs the answer.
- The platform reads as three things at once: a premium editorial discovery platform, a modern SaaS product, and an intelligent search engine.
- **Lightweight is a design requirement, not a preference:** tool pages need almost no images — inline SVG icons, no hero images. A design that needs heavy imagery to look good fails the performance budgets (`prd.md` NFR-1).

## 2. Information design — what every surface must show

### 2.1 Tool card (first-party tool)
Every card surfaces: name, one-sentence description (≤160 chars), primary category, **processing label** (client-side / "Runs in your browser" — always surfaced, it is a privacy positive users filter by), **free label**, **supported languages** (the tool's own UI languages, honestly), and a save/favourite control. ⚠️ Audit AUD-M6 (carried): the save control presupposes a mechanism — guest saves use local browser storage (decided, `prd.md` FR-GUEST-3); account-based saves arrive only with public accounts (deferred).
- A stale field group is shown as stale **on the surface where it appears** ("Price last checked Mar 2026 — may have changed"), never hidden in a detail page.

### 2.2 Tool page / tool workspace (structure)
Required blocks: tool title + one-line job statement · input area (dropzone / text / form) · options · run action · result + copy/download · honest technical limits (max file size, browser memory) · privacy statement ("Your files never leave your device" — only for browser-side tools) · how-to + FAQ (per-locale SEO copy) · related tools (curated, max 6) · report-an-error control. The workspace is a **focused working area**, visually separated from discovery chrome.
- (Directory phase, later) Tool detail pages for third-party listings keep the v1.0 structure: overview · pricing with structured free-plan limitations · signup/card requirement · platforms · the tool's own language support (labelled as the tool's property, never implied by the page language) · processing location + file-retention statement · last verified date + tier · official website link with affiliate disclosure adjacent · alternatives (reason-labelled) · similar tools (visually and verbally distinct) · report-an-error control.

### 2.3 Alternatives presentation (directory phase)
- Each alternative carries its **reason in words** ("Free option", "No signup", "Open source", "Better free tier"…) — the reason is the design's job, not a tooltip afterthought.
- "Alternatives" and "Similar tools" are separate, labelled modules; merging them visually is a rules violation.
- Tombstone pages invert the hierarchy: shutdown notice first, alternatives as the main content, original description collapsed under "What it was", no affiliate styling anywhere.

### 2.4 Discovery surfaces
- Category pages **lead with tasks** ("What do you want to do with images?") before listings.
- Homepage/mobile navigation uses the **5 presentation clusters** (Create · Build · Work & Grow · Learn & Live · Utilities); clusters never appear as data or filters.
- Facet order is fixed: price/free-tier → signup/card → platform → processing location → tool language support → AI → licence → API. Facets combine with tasks and categories.
- Zero results render the designed 4-step state (relax-and-say-which → nearest task → utility offer → request capture), fully localised. A bare "no results" page is a defect.
- Recommendations are labelled for what they are (contextual/editorial); nothing is labelled "for you" that is a popularity list.
- Sponsored slots are visually separated and labelled "Sponsored" in every language at equal prominence.

### 2.5 Trust labelling (design must never soften these)
- Tier C = visibly "Unverified". Machine-translated content = visibly "Machine-translated — report an error" with a one-tap report. Untranslated content on a locale page = localised "not yet translated — showing English" notice above the English text. Vendor numbers = "vendor-claimed". Stale = named and dated.
- Public catalog counts show the verified live count only.

## 3. Language & RTL design (binding)

- **Selector:** header (desktop), menu + footer (mobile); globe icon **plus the current language's own name**; languages listed by endonym in their own script; **flags prohibited**; Level D/S languages absent; Level C labelled honestly. Switching re-renders the same page, preserves query and (where feasible) scroll/form state.
- **Direction:** `lang` + `dir` set per page; **CSS logical properties only** in components; direction-implying icons mirror, physical icons/logos/numbers/URLs/code do not; mixed-direction strings bidi-isolated; user content `dir="auto"`; email/URL/password/code fields stay LTR internally.
- **Typography per script:** Urdu = Nastaliq with increased line-height (layouts tested only in Arabic **will** break in Urdu); Arabic/Persian = Naskh; per-script minimum sizes and line-heights are design tokens, not global values; fonts load per locale only. Layouts must survive +40% string expansion (German) without truncating critical actions.
- **No text in images** — badges ("Verified", "Sponsored") are real, translatable, screen-readable text.
- **Formatting is rendering, not content:** numbers/dates/prices arrive pre-formatted by ICU/`Intl` per locale (locale digits where customary, lakh grouping, zero-decimal currencies, locale plurals) — components never assemble them.
- **Detection:** a dismissible suggestion banner ("View ToolVerse in Urdu?"); never an auto-redirect.
- The **RTL acceptance checklist** (language.md §5.6) is a design sign-off gate for any Level A/B language: 20 top journeys click-through, Urdu *and* Arabic both tested, mixed-direction names/prices/dates, charts/tables/pagination, screen-reader `lang` pass.

## 4. Accessibility & responsive (binding)

- Alt text and ARIA labels are localised with the page; `lang` attributes correct per block.
- **Accessibility target: WCAG 2.2 AA** (adopted in v2.0, `prd.md` NFR-2; owner confirms at docs sign-off).
- **Performance budgets are design constraints** (`prd.md` NFR-1): initial JS ≤ 100 KB on tool pages, 0 KB on non-tool pages; fonts ≤ 100 KB subset per locale; Lighthouse ≥ 90. A component that breaks the budget is a design defect, not an engineering problem.
- Mobile is a purpose-built layout, not a squeezed desktop. Navigation collapses to the cluster model + search.

---

# Part 2 — The old visual identity: REJECTED (do not use)

## 5. What it was
The "Creative Intelligence" system (prototype V2, 21 Nov 2026): Warm Ivory `#F8F5EF`, Soft Cream `#F1EDE4`, Deep Plum `#38243F`, Burgundy `#793D50`, Forest Green `#246B55`, Lavender `#E7DDF3`, Soft Peach `#F4D9C8`, Charcoal `#24232A`; editorial serif display (Newsreader in the prototype) + clean sans for UI; plum search console; editorial homepage composition ("Your next great tool is just one search away").

The blueprint v1.0 records a related warm system (Warm Ivory `#FAF7F2`, Soft Cream `#F4EFE6`, Camel `#C6B39A`, Boho `#7B694E`, Rubine `#8D3A3C`, Tamarind `#3B1319`, Italian Roast `#280B0F`; Fraunces + Plus Jakarta Sans).

## 6. Why it is rejected
- The owner **rejected prototype V1's design** (21 Nov 2026) and commissioned V2; V2's final approval was already pending (old OD-15).
- On **24 Nov 2026 the owner decided to start from zero**, stating she does not like the design that was made and that fixing it is worse than a fresh start with full planning.
- **Consequence:** no token, palette, typeface or layout from Part 2 of v1.0 (or the blueprint's warm system) is approved for the new build. They are recorded here only so nobody reuses them by accident. If any element of the old system is ever reconsidered, that is a new owner decision, recorded in `memory.md` — not a silent reuse.

---

# Part 3 — The new visual direction: requirements + open decision

## 7. Requirements the new design must meet (binding)
1. **Lightweight:** the design must look complete with almost no imagery (inline SVG only); it must meet the performance budgets in `prd.md` NFR-1 by construction.
2. **Mobile-first:** the tool workspace must be fully usable on a phone (touch targets ≥ 44 px, camera/gallery file input, no hover-only controls).
3. **RTL-ready:** the system must be built on logical CSS from day one; Urdu (Nastaliq) and Arabic layouts must be tested before any RTL language ships.
4. **Distinctive, premium, easy to scan — pretty AND different (owner, 24 Nov 2026: "mujy apni web ko piyara or diffrent karna h"):** not a generic AI-directory template; no excessive gradients, no random decorative blobs, no overcrowding; sections visually distinct (identical card grids repeated down the page are prohibited). The 14-site UI/UX research (24 Nov 2026) found only two homepage templates in the whole market — a tool-card grid, or one upload box — and interchangeable white-background/one-accent styling everywhere; Toolverse must be recognisably different in the first viewport.
5. **Task-first:** the search/task entry is the centre of the homepage; the tool workspace is visually separated from discovery.
6. **Trust-visible:** verification tier, "Checked [date]", client-side processing, free-tier limits and affiliate disclosure are first-class visual elements, never footnotes.
7. **Accessible:** WCAG 2.2 AA (contrast, focus, keyboard, screen-reader `lang`).
8. **Stand-out surfaces (binding, from the 14-site UI/UX research, 24 Nov 2026):** (a) search-first homepage — ⌘K palette, example queries, popular chips, live tool previews that show the tool *working* before the click; (b) a visible "0 bytes uploaded" indicator on every tool page, with the tool working offline; (c) Urdu-first / full RTL visible in the first viewport, not buried in a footer selector; (d) intent-aware search — synonyms, typo tolerance, Urdu and Roman Urdu queries — plus guest recents/favourites with no account; (e) no ads inside the tool flow (ads only in a clearly labelled slot below the tool/result); (f) one consistent tool chrome across all tools ("learn the layout once"); (g) real curation — honest per-tool use counts/ratings only, never invented, never identical ratings on every tool, no filler generators; (h) guided "I want to…" discovery for users who do not know the tool's name. **"Browser-only + free + no login" alone does NOT differentiate** — ToolDeft already claims it (7,113+ tools, self-claimed) while its live header shows a "Get Pro" button and its Terms describe "6,598+ free and premium tools"; the claim contradicted by its own UI is the anti-pattern. The combination in §7.4–7.8 is the differentiator.

## 8. Theme switcher system (binding)
- Toolverse ships a **user-facing theme switcher**: Light + Dark at minimum, plus accent variants chosen by the skill's theme (see the skill section above). The switcher is a first-class control — header on all pages, and in the mobile menu.
- Implementation: **CSS custom properties only** — one token file per theme, no per-theme JS bundles, no page reload on switch. The choice persists (localStorage); the default follows `prefers-color-scheme`; no flash of the wrong theme on load (theme applied before first paint).
- Every theme must pass **WCAG 2.2 AA contrast** in both modes and the design-intelligence gate — a theme that fails contrast is not shipped. Themes are token values only, never layout, so they are RTL-safe.
- The Admin panel uses the same switcher and tokens, so the whole product feels like one system.

## 9. Lightweight animation (binding)
- Animation is **transform + opacity only**, on **one shared animation loop**; durations and easings are tokens (entry reveals ≤ 400 ms). No layout-property animation, no per-element scroll handlers, no heavy canvas/WebGL worlds on tool pages.
- Tool pages: **dial 1–2 (quiet)** — the tool is the experience; reveals fire once, counters only for real numbers. Discovery pages may go up to dial 3.
- **Reduced motion:** a complete static variant ships with every animation (`prefers-reduced-motion`); with JavaScript disabled the page is fully readable.
- Animation never delays the tool: input, run and result work instantly even if motion is off or fails.

## 10. Colours — NOT defined in this document (binding, owner 24 Nov 2026)

**No palette, typeface or colour is defined here.** The owner instructed on 24 Nov 2026 that colours are not to be defined in these documents ("color define na karu") — the visual direction, including palette and typography, comes only from the skill process (one theme from the skill's library, applied as a full system, with a design-intelligence decision record signed by the owner).

The v2.0 §10 colour suggestion is **withdrawn in full — superseded, do not use, do not reintroduce**. The owner rejected all four suggested themes on 24 Nov 2026, and then instructed that no colours be defined at all. Nothing in this section — or anywhere in this document set — specifies a palette for the build. The approved direction is recorded in `memory.md` when the skill's decision record is signed at Phase 1 sign-off.

## 11. How the new direction is chosen — the skill's process (binding)
**OD-15 (closed as "old design rejected"; new direction via the skill process):** the visual direction is produced by the skill in the custom instructions (see the skill section above): repo-first, one theme from its library applied as a full system, design-intelligence decision record (theme, layout family, motion-intensity dial, colour + typography postures, one rejected alternative with reason), quality gate ≥64/80. The owner signs the decision record at Phase 1 sign-off, and it is recorded in `memory.md`.

Until the owner signs that record, **no palette, typeface or homepage composition is locked**. Phase 1 (redesign) ends only with her explicit sign-off on the skill's decision record.

## 12. Design acceptance criteria (per phase)
1. Every Part-1 surface rule demonstrably present in the build (checklist review against §2–§3 of this document).
2. Pseudo-RTL and pseudo-localisation screenshot suites pass with the production components (Phase 0/1 exit gate, `phases.md`).
3. No component uses physical left/right CSS; no badge or label is an image; no price/date/number is string-assembled in a component.
4. Category accents, tokens, and type scale come only from the approved theme (via the skill's process) — no one-off colours or sizes in feature work, and no palette from this document (none is defined here — §10).
5. The approved new identity replaces Part 2 of this document wholesale; Part 1 is untouched — the binding rules outlive any visual direction.
6. The skill's quality gate passes: design-intelligence self-critique ≥64/80 with hard categories (never-invisible, reduced motion) at 10; slop sweep at 1440px and 390px.

*Next: `memory.md` — the project's decision log and continuity record.*
