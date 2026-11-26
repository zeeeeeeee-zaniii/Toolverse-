# ToolVerse — Project Memory (Decision Log & Continuity Record)

**Version:** 3.0 — 24 November 2026
**Status:** Fresh-start set. Supersedes Memory v2.0 (24 Nov 2026). History from v1.0/v2.0 is carried over below (appended, not rewritten); new entries are dated 24 Nov 2026.
**Purpose:** This is the project's own memory: what was decided, when, by whom, on what evidence — and what is still open. It exists so that any future developer or AI coding agent can reconstruct *why* ToolVerse is built the way it is without re-litigating settled decisions or silently reversing them.
**Not to be confused with:** any assistant's personal memory files. This document belongs to the project and lives with the project documentation.
**Companions:** `prd.md` · `architecture.md` · `rules.md` · `phases.md` · `design.md` · and the source documents.

---

## 1. Project identity (fixed)

| | |
|---|---|
| Product | ToolVerse — global, multilingual platform of ToolVerse's own functional online tools, plus (later) a verified third-party directory |
| Promise | "Find the right tool for the task, not just another tool." |
| Model | **FREE ONLY — no paid plan, ever** (owner, 24 Nov 2026). Earning via ads after launch, outside the tool flow |
| Audience | Global; individuals, creators, freelancers, SMBs, students, developers first |
| Scale goal | **Up to 10,000 of ToolVerse's OWN tools** (owner, 24 Nov 2026) |
| Languages | 30+ languages, core requirement; English default; Urdu-first, full RTL |
| Owner | Zainab Fatima — project owner; fixed decisions below are hers |
| Current phase | Phase 1 — UI/UX redesign (OmniForge skill process). Phase 0 complete: v3.0 docs approved by the owner 24 Nov 2026. |

---

## 2. Chronology — how the project got here

| Date (2026) | Event |
|---|---|
| 20 Nov | Owner commissions market & product research. Report delivered: verdict — do **not** launch at 10,000 tools / 30 languages; recommended MVP English-only, 300–500 verified tools, first-party utilities in one family, no paid ranking. No reliable market size exists for the directory niche. |
| 20 Nov | Owner sets the first fixed decisions — including 10,000+ long-term and 500 at launch (third-party) — and commissions the taxonomy/catalog architecture. Six source documents delivered (taxonomy set). |
| 20 Nov | Owner provides the ranked 30-language list; `language.md` delivered as the seventh source document. |
| 21 Nov | Owner asks whether the website can be built; chooses **prototype/design first** over starting the MVP. Prototype V1 built (design only, no backend, no live catalog). |
| 21 Nov | Owner **rejects V1's visual design** and commissions a complete redesign: "Creative Intelligence" system. Prototype V2 delivered the same day; architecture/scope preserved; **owner's final verdict on V2 pending** (old OD-15). |
| 21 Nov | Owner commissions the six master documents (PRD, Architecture, Rules, Phases, Design, Memory) from the seven sources, with instructions: invent nothing, change nothing silently, flag gaps and contradictions, do not modify the sources, do not start coding. |
| 22 Nov | Master Documentation Audit delivered: no Critical findings; 5 High (tier composition, roles/permissions, security baseline, Phase 0 gate completeness, CMS requirements), 9 Medium, 5 Low. Verdict: "Ready for correction", not yet ready for Phase 0. |
| 22 Nov | Tool distribution plan v1.1 **FINAL, owner-approved**: five approved first-party utility families and the 17 Phase 1 utilities (§5.3), plus Phase 1 operating principles (client-side, zero upload, zero server storage, free guest, no mandatory registration, no artificial daily quotas). **Superseded 24 Nov 2026:** the owner dropped the 17-tool list question entirely (O-17 closed); the 17 survive only as a labelled candidate pool in `prd.md` §5. |
| 23 Nov | A friend tells the owner not to work on Toolverse and instead to make new things with AI every day. The remark upsets her. She answers the same evening: **she wants to work on Toolverse — it is her project, and a much bigger, scaled project.** (Recorded because it explains the 24 Nov decisions, not as a judgement on the friend.) |
| 23 Nov | Owner's midterm exams arrive. First paper: **Monday, 7 December 2026**. Exams come first; Toolverse work is paced around them. |
| 24 Nov | Owner sends the **ToolVerse Master Project Blueprint v1.0**. It records: Phase 0 foundations reported implemented (28/232 taxonomy, L0 localisation, verification/lifecycle/duplicate engines, React/Vite/Express app, warm visual system); **0 of the 17 Phase 1 utilities built**; Phase 1 on hold pending explicit authorisation; sequence docs → redesign → Admin Dashboard → first-party tools → multilingual rollout → directory later. (The 17 list was dropped later the same day — see the 17-drop row below.) Implementation claims in the blueprint are summaries of progress records, **not independently re-audited**. |
| 24 Nov | Owner clarifies the direction: **first-party tools first; 30+ languages core; third-party directory later.** |
| 24 Nov | Owner decides to **start from zero**: the Google AI Studio work was thin and she does not like its design; fixing it is worse than a fresh start with full planning. The AI Studio code import is dropped; the blueprint's planning carries over, the old code and design do not. |
| 24 Nov | Owner states her locked requirements in her own words: up to **10,000 of her OWN tools**; **all documentation complete first**; **admin panel + login side, but all tools work without login**; **lightweight so SEO is easy**; **mobile-friendly**; **30+ languages so it can run worldwide**. She asks the assistant to do the research (search) for this. |
| 24 Nov | Architecture research delivered (Astro 5 static-first primary; 300,000-URL scale math; defineTool engine pattern; Postgres + custom admin/Directus; Pagefind; MTPE tiers; performance budgets). Research report: `research_notes/toolverse-architecture-research-20261124-0501/report.md`. |
| 24 Nov | Documentation set v2.0 written: PRD, architecture, rules, phases, design, memory — first-party-first, fresh start, docs before tools. |
| 24 Nov | **10,000-tool list completed and verified** (10,000 rows, IDs TV-T-0001 → TV-T-10000, unique slugs/names; `tool-list-10000.csv` + `tool-list-10000-summary.md`; generator `gen_tool_list.py`). First 17 rows were the blueprint list as generated — their status changed later the same day (see the 17-drop row below). |
| 24 Nov | **Prototype delivered** (web artifact `toolverse-prototype`): homepage search-first, all 17 candidate tools working in-browser, theme switcher (Light/Dark + Coral/Berry/Lime accents), 5-language live demo (EN/UR/AR/ES/HI, full RTL flip for UR/AR), 10,000-tool breakdown, admin-panel preview. Colours were new zinc + coral, deliberately different from the rejected palettes. The owner did **not** approve these colours as the direction (see the no-colours row below). |
| 24 Nov | **Competitor gap research delivered** (`research_notes/toolverse-competitor-gaps-20261124-0610/report.md`; page `toolverse-competitor-gaps`): biggest by traffic iLovePDF ~303M visits/mo (~30 tools); biggest by tool count ToolDeft 7,113+ (self-claimed); 13 of 30 languages supported by ZERO sites (1,549M speakers), Urdu among them, Hindi only 3 sites, full RTL only verified on iLovePDF; FBI warning Mar 2025 on converter-site malware; PDF24 Urdu OCR 69% chars wrong. Top 5 moves: Urdu-first RTL, provable "0 bytes uploaded", no caps/no download paywall, translated 10,000×30 long-tail SEO incl. Roman Urdu, batch + fixed-size PDF + local everyday tools. |
| 24 Nov | **30-language support matrix research delivered** (`research_notes/toolverse-language-support-matrix-20261124-0625/report.md`; page `language-support-gaps`): 13/30 languages zero support; Hindi 611M on only 3 sites; Swahili 1 site (iLovePDF), Persian 1 site (GroupDocs); full RTL only iLovePDF. |
| 24 Nov | **UI/UX stand-out research delivered** (`research_notes/toolverse-uiux-standout-20261124-0748/report.md`; page `toolverse-ui-ux-stand-out-research`): 14 sites checked live — only two homepage templates exist (tool-card grid vs one upload box). **Correction recorded:** "browser-only + free + no login" alone does NOT differentiate — ToolDeft already claims it, but its live header shows a "Get Pro" button and its Terms say "6,598+ free and premium tools" (claim contradicted by its own UI; the earlier "no limits, free forever" description of ToolDeft is withdrawn). Ranked stand-outs: (1) provable 0-bytes-uploaded per tool, (2) Urdu-first full RTL, (3) intent-aware search (synonyms, Roman Urdu, typo tolerance) + guest recents/favourites, (4) truly no caps, (5) theme switcher, (6) no ads in tool flow, (7) mobile-first lightweight one consistent chrome, (8) real curation/ratings, no fake 4.8★, no filler tools, (9) guided "I want to…" discovery. Good patterns to copy: ToolDeft search-first ⌘K + live previews; Sejda upfront limit disclosure; CloudConvert ad-free feel; TinyWow search + recents + dark mode (only verified dark mode in the set); VerifiedPickers formula transparency + honest per-tool labelling; Smallpdf one consistent tool UI. Caveat: mobile rendering was NOT tested (desktop only). |
| 24 Nov | Owner decides Toolverse is **FREE ONLY — no paid plan, ever** (closes O-19/20/21, OD-2). Earning via ads after launch (see ads row). |
| 24 Nov | Owner answers the ads question: **ads WILL come after going live — she wants to earn from the site.** Ads rules (from the UI/UX research): only outside the tool flow, clearly labelled slot below the tool/result, never between input and result, never styled as a tool/download button, never a popup/interstitial, never a CAPTCHA; ad weight inside the performance budgets. |
| 24 Nov | Owner answers the admin question: **admin is only her for now (single admin)**. She can edit tools, add new tools, and manage all data (tools, categories, translations, settings). Login by a passcode she sets herself (never in chat, never in docs). |
| 24 Nov | Owner **drops the 17-tool list question entirely (O-17 CLOSED)**: the project is built from zero this time, so neither the blueprint 17 list nor the distribution-plan v1.1 §5.3 list carries over. Phase 1 tools are defined fresh; Slice 1 first, then the Phase 1 set is confirmed at Slice 1 sign-off. The old blueprint 17 survive only as a labelled candidate pool in `prd.md` §5. |
| 24 Nov | Owner decides on design: **"color define na karu, bas yeh rakhu ki meri vo omni vali skill use kary"** — no colours are to be defined in these docs. `design.md` must instruct any agent to use whatever skill is in the custom instructions for UI/UX and design (currently the OmniForge skill); theme choice comes from that skill's process. She also says she wants the website **pretty and different** ("mujy apni web ko piyara or diffrent karna h"). |
| 24 Nov | Documentation set **v3.0** written (this set): all six docs revised per every decision above; the 17-list drop, free-only, ads, single admin, gap-driven plan, UI/UX stand-outs and the no-colours design instruction encoded; O-16/O-17/O-19/O-20/OD-2/OD-8/OD-15 closed. |
| 24 Nov | Owner **approved the v3.0 documentation set** and authorised **Phase 1 (UI/UX redesign)** to start. Phase 0 exit gate passed on owner approval. Repo-first fetch of the OmniForge repo was declined/blocked the same day (HTTP 403 on clone) — per design.md the work proceeds from the pasted v1.3.0 embedded pack. |
| 24 Nov | Owner sent a newer OmniForge file (`ai-studio.md`, **pinned v1.4.0, 24 Nov 2026**) and asked if it is the latest / correct — confirmed latest; new in v1.4.0: Architecture-Leak Rule, Repo-Use Enforcement, Upgrade Protocol (embedded pack still a v1.3.0 snapshot). Pin updated the same evening in `design.md` and `ai-studio-starter-pack.md` (v1.3.0 → v1.4.0, file name corrected to `ai-studio.md`). No repo re-fetch was attempted. |
| 24 Nov | Owner decided to **start the project now** — Phase 1 setup in AI Studio the same evening (starter pack delivered); first midterm paper is 7 Dec 2026. Building (Slice 1) follows the Phase 1 decision-record sign-off. |

---

## 3. Fixed decisions (owner-settled — do not re-open without the owner)

### 3a. Owner-stated (her own words/instructions)
| # | Decision | Date |
|---|---|---|
| FD-1 | Long-term goal **up to 10,000 of ToolVerse's OWN tools** | 24 Nov 2026 (clarified; supersedes the older 10,000-third-party reading — see O-16) |
| FD-2 | **FREE ONLY — no paid plan, ever; all tools free forever, no caps, no login, no download paywall, no watermark** (supersedes the earlier "freemium direction") | 24 Nov 2026 |
| FD-3 | No fake/invented tool lists to fill numerical targets; no tool names invented; targets are met only by tools passing their gates, or they slip | 20 Nov 2026 |
| FD-4 | **Documentation complete before tools are built** | 24 Nov 2026 |
| FD-5 | **Fresh start from zero** — old AI Studio code and design dropped; full planning first | 24 Nov 2026 |
| FD-6 | **Admin panel + login side, but ALL tools work without login** (guest-first) | 24 Nov 2026 |
| FD-7 | **Lightweight so SEO is easy; mobile-friendly; 30+ languages so it runs worldwide** | 24 Nov 2026 |
| FD-8 | **First-party tools first; third-party directory later** | 24 Nov 2026 |
| FD-9 | Planning before coding: research → taxonomy → language → prototype → master documents. **No application coding has been authorised or started** as of this version | 20–21 Nov 2026; reaffirmed 24 Nov 2026 |
| FD-10 | **Ads WILL come after going live — she wants to earn from the site.** Ads only outside the tool flow, clearly labelled, never styled as a tool/download button, never a popup/interstitial, never a CAPTCHA; ad weight inside the performance budgets | 24 Nov 2026 |
| FD-11 | **Admin is only her for now (single admin).** She can edit tools, add new tools, and manage all data (tools, categories, translations, settings). Login by a passcode she sets herself (never in chat, never in docs) | 24 Nov 2026 |
| FD-12 | **No colours defined in these docs** — "color define na karu". `design.md` must instruct any agent to use whatever skill is in the custom instructions for UI/UX and design (currently the OmniForge skill); theme choice comes from that skill's process | 24 Nov 2026 |
| FD-13 | **The 17-tool list is dropped entirely** — neither the blueprint list nor the distribution-plan v1.1 §5.3 list carries over. Phase 1 tools are defined fresh from zero; Slice 1 first, Phase 1 set confirmed at Slice 1 sign-off | 24 Nov 2026 |
| FD-14 | **Gap-driven positioning:** 10,000 own tools × 30+ languages (Urdu-first, full RTL) × provable "0 bytes uploaded" × no caps. Language order: EN + UR first, then HI, AR, BN (gap-ordered). Top moves: Urdu-first + measured Urdu/Arabic OCR; provable 0-bytes; no caps/no download paywall stated before starting; translated 10,000×30 long-tail SEO incl. Roman Urdu search; batch + fixed-size PDF + local everyday tools | 24 Nov 2026 |
| FD-15 | **The site must be pretty AND different** ("mujy apni web ko piyara or diffrent karna h"). UI/UX stand-outs (14-site research, 24 Nov 2026): provable 0-bytes per tool; Urdu-first full RTL; intent-aware search + guest recents/favourites; truly no caps; theme switcher; no ads in tool flow; mobile-first lightweight one consistent chrome; real curation/ratings (no fake 4.8★, no filler); guided "I want to…" discovery | 24 Nov 2026 |
| FD-16 | **"Browser-only + free + no login" alone does NOT differentiate** — ToolDeft already claims it, but its live header shows a "Get Pro" button and its Terms say "6,598+ free and premium tools". The earlier "no limits, free forever" description of ToolDeft is withdrawn | 24 Nov 2026 |

### 3b. Source-established, owner-approved (from the seven sources and the blueprint)
| # | Decision | Source |
|---|---|---|
| FS-1 | **Payment never affects ranking**, tier, or verification | verification §7.1 |
| FS-2 | UI localisation, a tool's own language support, and AI multilingual I/O are three different things, never conflated | language.md §0 |
| FS-3 | English is the default language; a language is "supported" only when it actually passes the Level-A gates | language.md §0, §3 |
| FS-4 | Phase 1 utilities: 100% browser-side, zero uploads, zero server storage, free guest, no mandatory registration, no artificial daily quotas | Owner's brief 22 Nov 2026; distribution plan v1.1 §5.4 |
| FS-5 | The 17 Phase 1 utilities — **DROPPED 24 Nov 2026** (owner). The blueprint list survives only as a labelled **candidate pool** in `prd.md` §5, never as an approved list. The distribution-plan v1.1 FINAL §5.3 list likewise carries over | Blueprint v1.0 (24 Nov 2026); distribution plan v1.1 FINAL §5.3 — both superseded on this point 24 Nov 2026 |
| FS-6 | Taxonomy locked: **28 masters / 232 subcategories**; category = the user's job; AI rule (01 = AI-native only) | master-categories; subcategory-taxonomy |

*(Split into 3a/3b closes audit AUD-L3, which noted the v1.0 register overstated provenance for FD-4/FD-6.)*

## 4. Design decisions taken in the sources (with their reasoning, so they are not re-derived wrongly)

| Decision | Why (one line) | Source |
|---|---|---|
| 28 masters / 232 subcategories | <20 masters creates dumping grounds; >~35 collapses the user's mental model | master-categories §2 |
| Category = the user's **job**, not technology/audience/platform | Mixing axes into one tree is the root of every directory overlap problem | master-categories §1 |
| AI is a master only for AI-native products; `/ai-tools` is a cross-catalog collection | Avoids the "AI X" permutation trap and duplicate thin pages | master-categories §4 |
| PDF is its own master (19), not a subcategory of file conversion | Demonstrated standalone demand; the iLovePDF/Smallpdf product class | master-categories §6 |
| SEO is its own master (13), not merged into Marketing | Distinct supply, vocabulary, and search demand | master-categories §6 |
| Tool type = **4 axes**, not one type list | A single list mixed four dimensions and would have produced broken filters | schema §1 |
| Free-tier limits are **structured data** | Vague "Free" labels are the incumbents' core dishonesty; structure is the differentiator | schema Group D |
| Pricing stored as **dated snapshots** | Prices change and get quietly worse; history makes changes visible | catalog-architecture §2 |
| Dead tools become **tombstones with alternatives** | "X shut down, what instead?" is high-intent demand incumbents waste by deleting pages | verification §5 |
| Alternatives require **same task + a reason** | Category cousins labelled as alternatives are the AlternativeTo-model failure ToolVerse corrects | verification §8 |
| Launch = 500 across **24** masters; 24/25/26/27 empty until Phase 2 (directory phase) | Depth beats spread; those four carry the highest verification risk | distribution §3; master-categories §6 |
| Own utilities **not counted** in the 500 | Counting them would be the count-inflation pattern the research criticised in competitors | distribution §3 |
| One catalog record per tool; languages as content layer | 10,000 × 30 must be a translation workload, not 300,000 listings | catalog-architecture §1 |
| Canonical English slugs across all locales | Localised slugs fragment linking/hreflang and multiply redirects ×30 | catalog-architecture §3 |
| Indexation is **earned per page and per locale** via data thresholds | The March-2024 scaled-content enforcement is the researched risk | catalog-architecture §5; language.md §12 |
| Rollout waves move languages D→C→B→A by **coverage gates** | Speaker counts never make a language "supported" — implementation does | language.md §1, §9.4 |
| Wu and Yue are Level S (spoken/AI-I/O), written via Chinese locales | No practical separate written UI standard exists; claiming one would be dishonest | language.md §2 |
| Egyptian Arabic inherits MSA strings via `ar-EG` | A spoken dialect counted separately does not automatically become a second UI translation | language.md §2 |
| **New (24 Nov 2026, research): Astro 5 static-first** for the public site | 0 KB JS by default, islands hydrate only the tool widget, fastest builds at 10k pages; Next.js ISR documented as the alternative | Architecture research 24 Nov 2026; `architecture.md` ADR-01 |
| **New (24 Nov 2026, research): one defineTool() engine + JSON definitions** | One shell renders every tool; demonstrated at 734 tools; auto-discovered registry | Research 24 Nov 2026; `architecture.md` §4 |
| **New (24 Nov 2026): Postgres (Supabase) as source of truth + thin custom admin or Directus MVP** | Code-like data needs schema validation; a generic headless CMS is the wrong shape for it | Research 24 Nov 2026; `architecture.md` ADR-02/06 |

## 5. Evidence base (what the decisions rest on — and its limits)

- Competitor facts were **checked live on 20 Nov 2026** and are dated observations, not permanent truths: Futurepedia marketed "5,000+ AI Tools" while its discover page showed 2,483; Toolify claimed 31,442 AIs / 459 categories; AlternativeTo claimed 163,451 apps; TinyWow runs 5 utility families.
- **No reliable TAM/market size exists for the tool-directory niche** — any future document quoting one must source it fresh or omit it.
- The 2,500-hour figure (one 15-minute QA pass × 10,000 listings) is arithmetic from the research, used to justify the admissions-pause rule — it is an illustration of scale, not a staffing plan.
- Speaker figures in `language.md` §2 are **owner-provided approximations for prioritisation**, never verified statistics (rules.md J5).
- The 24 Nov 2026 architecture research distinguishes *established* (official docs / consistent independent sources), *demonstrated* (one real site did it), *opinion/recommendation* (the report's judgement) and *unverified* (single secondary source — do not plan on it alone). Competitor internals are closed-source; build-time benchmarks disagree with each other (ordering Hugo > Astro > Next is consistent; exact numbers are not). Measure on the project's own repo; do not quote blog numbers as guarantees.
- Blueprint v1.0 implementation claims are summaries of progress records, **not independently re-audited**. The fresh-start decision (24 Nov 2026) means the old Phase 0 implementation is not carried over regardless.

## 6. Open decisions register (live — update this table when one closes)

| ID | Decision | Status at v2.0 | Decided (date / by / outcome) |
|---|---|---|---|
| OD-1 | First utility family + exact 10–20 launch utilities | **CLOSED 24 Nov 2026** — the 17-tool list was dropped the same day; Slice 1 proves one tool first, then the owner confirms the Phase 1 set at Slice 1 sign-off | 24 Nov 2026 / owner |
| OD-2 | Utility freemium limits/prices; affiliate enrolments; sponsored-slot switch-on | **CLOSED 24 Nov 2026 — FREE ONLY, no paid plan ever; ads after launch** (see FD-2, FD-10) | 24 Nov 2026 / owner |
| OD-3 | User accounts scope at launch | **CLOSED 24 Nov 2026** — no public accounts in Phase 1; accounts only for internal admin login | 24 Nov 2026 / owner |
| OD-4 | Accessibility target (WCAG 2.2 AA provisionally adopted from research) | Adopted in v2.0 (`prd.md` NFR-2); owner confirms at docs sign-off | — |
| OD-5 | Numeric performance budgets | Adopted in v2.0 (`prd.md` NFR-1, from 24 Nov 2026 research); owner confirms at sign-off | — |
| OD-6 | Own-utility file-retention/deletion policy | **CLOSED for Phase 1** — zero upload/storage means no retention question; server tools later need a policy | 24 Nov 2026 / owner |
| OD-7 | Semantic search build/buy + provider | Open — Phase 2 decision by design | — |
| OD-8 | Wave 1 language selection | **CLOSED 24 Nov 2026 — gap-ordered waves:** EN + UR first, then HI, AR, BN, then further waves by demand | 24 Nov 2026 / owner |
| OD-9 | Tagalog locale `tl` vs `fil` | Open — before Tagalog's wave | — |
| OD-10 | English URL convention `/en/…` vs bare path | **CLOSED 24 Nov 2026** — always locale-prefixed, `/en/…` (`architecture.md` ADR-04); permanent | 24 Nov 2026 / owner |
| OD-11 | Catalog API / data licensing | Open — no verified demand; revisit in directory phase | — |
| OD-12 | Per-subcategory quotas for the 232 subcategories | Deferred to directory phase; set by editors at phase gates from demand data | — |
| OD-13 | Success metrics / KPI targets | Open — baselines first, targets at first gate review (`prd.md` §8) | — |
| OD-14 | Editorial resourcing & verification throughput | Reframed: first-party track needs tool-QA capacity; directory-phase staffing still open | — |
| OD-15 | Visual identity final approval (prototype V2 "Creative Intelligence") | **CLOSED 24 Nov 2026** — old warm design REJECTED; new direction via the OmniForge skill process; **no colours defined in these docs** (owner: "color define na karu") | 24 Nov 2026 / owner |
| O-16 | Reconciliation: blueprint's older 5,000 first-party / 10,000 third-party split vs owner's 10,000 OWN tools | **CLOSED 24 Nov 2026** — owner's 10,000 OWN tools govern; blueprint split superseded; third-party count separate, decided in Phase 6 | 24 Nov 2026 / owner |
| O-17 | Reconciliation: the 17-tool list — blueprint list vs distribution-plan v1.1 FINAL §5.3 list | **CLOSED 24 Nov 2026 — DROPPED.** Owner dropped the question entirely; neither list carries over; Phase 1 set defined fresh, confirmed at Slice 1 sign-off | 24 Nov 2026 / owner |
| O-18 | Hosting choice (file-count limits, ISR/adapter support at 300k pages) | Open — decide after Slice 1 measures a real build | — |
| O-19 | Freemium/paid tier: timing, limits, price points | **CLOSED 24 Nov 2026 — FREE ONLY, no paid plan ever** | 24 Nov 2026 / owner |
| O-20 | Wave 1 language confirmation (research recommends 10 languages) | **CLOSED 24 Nov 2026 — gap-ordered waves** (see OD-8) | 24 Nov 2026 / owner |
| O-21 | Astro vs Next.js final pick | Adopted: Astro 5 primary, Next.js ISR documented alternative (`architecture.md` ADR-01); owner confirms at sign-off; changeable before Slice 1 if evidence changes | — |

## 7. Contradictions & tensions (carried, with status)

- **C1** "~230" vs **232** subcategories → 232 is authoritative (enumerated list). **Resolved.**
- **C2** Three phase schemes (catalog / scaling / language) → unified in v1.0 `Phases.md` with a mapping table; v2.0 replaces the phase model outright (first-party-first). **Resolved by the new sequence.**
- **C3** Phase-2 language *count* (4–6) decided; *selection* is OD-8 — language.md's named order is indicative only. **Still open (OD-8/O-20).**
- **C4** Research MVP (300–500 in 5–6 families) vs distribution plan (500 across 24 masters) → the distribution plan governed (owner-approved). **Superseded by the new sequence:** launch is 50–150 first-party tools; the 500 directory plan is Phase 6.
- **C5** Language gates and catalog gates both stand; they run as parallel tracks with joint gate reviews. **Carried.**
- **C6** Schema's `localised_slug` field vs the no-localised-slugs rule → read as a system value equal to the canonical slug; flagged for a future source cleanup — **not** silently edited. **Carried.**
- **AUD-H1** Phase 2 tier composition (1,500–2,500 tools cannot all be Tier A against a ~1,000–1,500 Tier-A ceiling). **Still open — directory-phase item; owner decision required before Phase 6 planning.**
- **AUD-M1** Ranking factor set/order differs between sources. **Still open — owner/source decision; the public ranking page must describe the implemented set.**
- **AUD-M2** Language wave size 3–5 vs a 9-language Wave 2 list. **Superseded in this set** by waves of up to 10 by owner confirmation (`phases.md` §7), pending owner sign-off.
- **AUD-M3** Notifications have no PRD requirement. **Deferred with public accounts.**
- **AUD-M7** Level-B ≥60% description-coverage threshold was a recommendation used as a gate. **Adopted in this set as the working gate value; owner confirms at sign-off.**
- **AUD-M8** Admissions-pause rule had no acceptance test. **Closed in this set:** the test is in `phases.md` §9 exit gate.
- **O-16 / O-17** New reconciliations from the fresh start (see §6). **CLOSED 24 Nov 2026** (O-16: owner's 10,000 own tools govern; O-17: the 17-tool list dropped entirely).
- **C7** ToolDeft "no limits, free forever" description — **withdrawn 24 Nov 2026**. The UI/UX research found ToolDeft's live header shows a "Get Pro" button and its Terms describe "6,598+ free and premium tools". Never describe ToolDeft as "no limits, free forever" again; the contradiction is recorded in `prd.md` §1, `architecture.md` ADR-07 and `rules.md` F9.
- **C8** The 10,000-tool list's first 17 rows are the blueprint list **as generated**; their "approved" status was withdrawn 24 Nov 2026. The CSV is a candidate inventory; the first 17 rows are a candidate pool only.

## 8. Change protocol (how this documentation set evolves)

1. **Sources first.** A decision change is made in the relevant source document (or a new source), with its version bumped and the change dated.
2. **Masters follow.** `prd.md` / `architecture.md` / `rules.md` / `phases.md` / `design.md` are updated in the same pass to match; silent divergence between documents is a defect (rules.md J6).
3. **This log records it.** §2 gains a chronology row; §6's register records the decision outcome; §3 gains or amends entries. Nothing is deleted from the chronology — corrections are appended, so the project's reasoning history survives.
4. **Taxonomy changes** additionally follow the governance gates and versioning in the catalog architecture (taxonomy v1.0 → v1.1…), separate from document versions.
5. **Phase advances** are recorded here with the gate evidence (which checklist passed, when), never as bare dates.
6. **ADRs** (`architecture.md` §2) are numbered monotonically and never deleted — a changed decision is superseded by a new ADR.

## 9. Current status snapshot (24 Nov 2026)

- **Done:** market research report (20 Nov); seven source documents; prototype V1 (rejected on design) and V2 (design rejected 24 Nov); master documents v1.0; documentation audit (22 Nov); distribution plan v1.1 FINAL (22 Nov); blueprint v1.0 (24 Nov); architecture research (24 Nov); documentation set v2.0 (24 Nov); **10,000-tool list verified (24 Nov)**; Toolverse prototype delivered (24 Nov); competitor gap research + language matrix research + UI/UX stand-out research (24 Nov); **documentation set v3.0 (this set, 24 Nov)**.
- **Decided 24 Nov:** fresh start from zero; first-party-first; 10,000 own tools; docs-first; admin + login but tools without login; lightweight / mobile-friendly / 30+ languages; old design rejected; **FREE ONLY (no paid plan, ever); ads after launch; single admin (Zainab Fatima only); 17-tool list dropped; no colours defined — design via the skill in the custom instructions; gap-driven positioning (Urdu-first RTL, provable 0-bytes, no caps); language order EN + UR, then HI, AR, BN; site must be pretty AND different**.
- **Not started:** application coding (not authorised — FD-9); new design direction (skill process; decision record at Phase 1 sign-off); production database/CMS (not provisioned); domain/hosting decisions (not covered by any source — O-18, decided after Slice 1); stack final pick (O-21, Astro recommended, owner confirms at sign-off); Phase 1 set confirmation (at Slice 1 sign-off).
- **Next step, when the owner calls it:** approve this documentation set (or mark revisions) → close/triage the open items in §6 → Phase 1 redesign decision record via the skill process.
- **Owner context:** midterm exams — first paper **Monday, 7 December 2026**. Toolverse work is paced around exam preparation; no deadline in this set is a calendar commitment.

*End of Memory.md v3.0. Append, don't rewrite history.*
