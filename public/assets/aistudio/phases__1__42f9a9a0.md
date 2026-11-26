# ToolVerse — Phases (Gated Build & Growth Plan)

**Version:** 3.0 — 24 November 2026
**Status:** Fresh-start set. Supersedes Phases v2.0 (24 Nov 2026). The v1.0 plan launched with 500 verified third-party tools and treated first-party utilities as a side item; v2.0 followed the owner's 24 Nov 2026 sequence: docs → redesign → Admin Dashboard → first-party tools → multilingual rollout → expansion → third-party directory later. v3.0 encodes the owner's 24 Nov 2026 decisions: free-only, ads after launch, single admin, the 17-list drop, gap-ordered language waves, and design via the OmniForge skill process with no colours defined in docs.
**Owner:** Zainab Fatima. **Companions:** `prd.md` · `architecture.md` · `rules.md` · `design.md` · `memory.md`

---

## 1. The governing principle

> **No phase begins until the previous phase's exit gate passes. Phases advance on gates, not on a calendar. The catalog — and the tool set — may never outgrow the capacity to keep it honest.**

Growth that breaches a gate is not "ahead of schedule" — it is a rules violation (rules.md B5, H8).

**What "documentation complete" means (owner requirement):** the six documents in this set are approved by the owner, with every open item triaged (closed, or explicitly carried as open with an owner) — **and** Slice 1 is built and verified against them. Only then does bulk tool creation begin. A PRD nobody finishes reading protects no one; if a doc section does not change what gets built, cut it.

---

## 2. Phase map (new sequence)

| Phase | Name | Outcome |
|---|---|---|
| **Phase 0** | Documentation (this set) | All six docs approved; open items triaged |
| **Phase 1** | UI/UX redesign | New visual direction, owner-signed |
| **Phase 2** | Admin Dashboard | Roles, RLS, publish workflow working on test data |
| **Phase 3** | First-party tools — Slice 1, then the Phase 1 set (defined fresh) | Phase 1 tools working, browser-only, mobile-passed |
| **Phase 4** | Multilingual rollout | Languages ship by Level-A gates, wave by wave |
| **Phase 5** | Expansion toward 10,000 | Families grow data-first, by demand and QA capacity |
| **Phase 6** | Third-party directory (later) | Old 500 → 10,000 directory plan, verification machinery live |

---

## 3. Phase 0 — Documentation (current phase)

**Purpose:** lock what is being built, how, and by what rules — before any tool is built.

### Build
- This six-document set (prd, architecture, rules, phases, design, memory), consistent with each other and with the blueprint v1.0, with every contradiction flagged, not silently resolved.
- Taxonomy v1.0 loaded as data — **28 masters / 232 subcategories, locked** (carried over unchanged from the sources).
- Tool-definition schema locked (`architecture.md` §4.5); performance budgets adopted (`prd.md` NFR-1); security baseline adopted (`architecture.md` §12); role/permission model defined (`architecture.md` §8; closes audit AUD-H2/H3/H5).
- Decisions that must close in Phase 0: **OD-4** (accessibility target — adopted, owner confirms at sign-off), **OD-5** (performance budgets — adopted, owner confirms), **OD-10** (English URL convention — closed: always-prefixed `/en/`), **OD-15** (visual identity — closed: old design rejected; new direction via the OmniForge skill process, no colours defined in docs), **OD-1** (first family — closed: Slice 1 first, then the owner confirms the Phase 1 set at Slice 1 sign-off), **OD-3** (accounts — closed: admin-only accounts), **OD-6** (file retention — closed for Phase 1: zero upload/storage), **O-16** (closed 24 Nov 2026: owner's 10,000 own tools govern; blueprint split superseded), **O-17** (closed 24 Nov 2026: the 17-tool list dropped entirely), **OD-2 / O-19** (closed 24 Nov 2026: FREE ONLY — no paid plan, ever; ads after launch), **OD-8 / O-20** (closed 24 Nov 2026: gap-ordered language waves — EN + UR first, then HI, AR, BN). This closes audit AUD-H4 (the old Phase 0 list omitted OD-2, OD-15 and OD-4).

### Exit gate (all required)
- [ ] Owner has read and approved all six documents (or marked specific sections for revision).
- [ ] Every open item in `prd.md` §9 is either closed with a recorded decision or explicitly carried as open with an owner and a phase.
- [ ] The 17-tool list is dropped (O-17 closed) and the 10,000-own-tools goal is confirmed (O-16 closed); no approved 17 list exists anywhere in the set.
- [ ] The new design direction is framed as the OmniForge skill process (`design.md`): no colours defined in docs; theme choice comes from the skill's decision record at Phase 1 sign-off.

## 4. Phase 1 — UI/UX redesign

**Purpose:** replace the rejected warm/"Creative Intelligence" design with a direction the owner loves — before any tool UI is built on top of it. The site must be **pretty AND different** (owner, 24 Nov 2026).

### Build
- The new visual identity is produced **through the OmniForge skill process** (`design.md`): any agent working on Toolverse UI — in AI Studio or here — MUST use whatever skill is in the custom instructions for UI/UX and design (currently the OmniForge skill), following its own process: repo-first, pick ONE theme from its 100-theme library and apply its full system, design-intelligence decision record, quality gate ≥64/80. **No palette, typeface or colour is defined in these docs** (owner: "color define na karu") — the theme choice comes from the skill's process, and is recorded in `memory.md` when signed.
- New visual identity: palette, typography, tokens, light/dark behaviour, per-script typography (Nastaliq/Naskh), logical-CSS/RTL foundation — all as outputs of the skill's theme, not as decisions in this document set.
- Theme switcher (Light + Dark minimum, plus accent variants — `design.md` §8, binding) and lightweight animation (`design.md` §9, binding) ship with the redesign.
- Discovery surfaces (home, browse, category, search) and the **tool workspace** (dropzone → options → action → result/download) as separate concerns: discovery must not outweigh the answer; the tool workspace must be focused and fast. The homepage is **search-first** (⌘K, example queries, popular chips, live tool previews — the ToolDeft pattern, without its contradictions) with Urdu/RTL visible in the first viewport and a provable "0 bytes uploaded" indicator on every tool page.
- Mobile-first layouts; keyboard, focus, contrast and RTL behaviour tested on real layouts (not just tokens).

### Exit gate (all required)
- [ ] Owner sign-off on the skill's design-intelligence decision record (theme, layout family, motion dial, one rejected alternative with reason), recorded in `memory.md`.
- [ ] Design acceptance criteria in `design.md` §12 pass (binding rules present, pseudo-RTL/localisation suites green, no physical left/right CSS, no image badges, quality gate ≥64/80).
- [ ] The redesign preserves every Part-1 binding rule in `design.md` (trust labelling, RTL, accessibility).

## 5. Phase 2 — Admin Dashboard

**Purpose:** the internal system that makes 10,000 definitions manageable — before any tool is published through it.

### Build
- PostgreSQL (Supabase) schema for tools, translations, categories, locales, users/roles, audit log, versions (see `architecture.md` §7).
- Admin app: list/filter/search (server-side pagination), create/edit with Zod validation, draft → review → publish workflow, publish/unpublish + schedule, version history/rollback, duplicate-slug detection, bulk import with validation report, locale-completeness dashboard, signed-token draft preview (`noindex`), deploy webhook.
- Auth + RLS: roles super-admin/editor/reviewer-translator/viewer enforced in the database; explicit `TO anon`/`TO authenticated` policies; audit log on every privileged action. **Staffing (owner, 24 Nov 2026): only the super-admin is staffed — Zainab Fatima, the single admin for now.** The other roles exist in the schema but have no accounts until she adds them. Admin login is by a passcode she sets herself (never in chat, never in any document).
- Security baseline (`architecture.md` §12) implemented for the admin surface.
- The admin must let the owner **edit tools, add new tools, and manage all data** (tools, categories, translations, settings) from one place (`prd.md` FR-ADMIN-7).

### Exit gate (all required)
- [ ] A test definition traverses draft → review → publish → live page → unpublish, with audit entries at every step.
- [ ] RLS tests pass: anon reads only published tools/translations; an editor cannot publish; a reviewer cannot edit tool logic; `service_role` appears nowhere in browser code.
- [ ] The deploy webhook revalidates only affected locale×tool pages + sitemap + search index.
- [ ] Backup/restore tested for the catalog and its audit history; worker health monitoring live (closes audit AUD-M9 in part).

## 6. Phase 3 — First-party tools (Slice 1, then the Phase 1 set)

**Purpose:** prove the whole machine with one tool, then ship the owner-confirmed Phase 1 set. **There is no approved 17-tool list** (O-17 closed 24 Nov 2026 — the list was dropped entirely; see `prd.md` §5).

### Slice 1 — one tool end-to-end (the gate before bulk creation)
- One tool (owner's pick from the **candidate pool** in `prd.md` §5 — recommended: Combined Word & Character Counter, the simplest, labelled a candidate, not an approved tool) taken from definition → tool page → admin publish → on-site search → one extra locale (Urdu, to prove RTL + Nastaliq + translation pipeline in miniature).
- Verified against `prd.md` §10 items 2–8: zero-upload (Network-tab check) **plus** the visible "0 bytes uploaded" indicator and the Wi-Fi-off test, mobile/keyboard/screen-reader pass, budgets hold, admin publish works, counts honest, unreviewed locales `noindex`.
- **At Slice 1 sign-off the owner confirms the Phase 1 set** — the first tools, family by family, chosen from the candidate pool. No bulk tool creation begins before that confirmation.

### The Phase 1 set (after Slice 1 passes)
- Build the confirmed set family by family. Each tool: definition + engine chunk + per-locale SEO copy + tests (including a malformed input, an oversize file, and a mobile pass).
- Shared UX for input, validation, processing, result, copy/download, errors and reset; honest technical limits stated per tool.

### Exit gate → Phase 4 (all required)
- [ ] All Phase 1 tools (the confirmed set) work in the browser with zero uploads (verified per tool).
- [ ] All Phase 1 tools pass mobile, keyboard and screen-reader checks; LCP/INP/CLS budgets hold on the tool template.
- [ ] Search finds every tool by task, name and format pair; zero-result state works as designed.
- [ ] Launch scope is **50–150 polished tools** (the Phase 1 set plus the next best tools by demand, each meeting the same bar) — not 10,000. The 10,000 figure is a ceiling, not a launch commitment.

## 7. Phase 4 — Multilingual rollout

**Purpose:** make the tools genuinely worldwide, one language at a time, honestly labelled.

### Build
- Translation pipeline live (TMS + MTPE tiers, bot-PR flow, locale checks — see `architecture.md` §10).
- Waves (**decided 24 Nov 2026 — gap-ordered**, superseding the research's 10-language Wave 1 recommendation): **Wave 1 = EN + UR first** (Slice 1 proves EN + UR), **then HI, AR, BN** (the largest gap languages: Hindi 611M speakers with only 3 supporters; Bengali 274M and Urdu 246M with zero supporters anywhere), **then further waves by search demand**. Wave 2 = next 10 by demand; Wave 3 = remaining 10+ only after the MTPE pipeline proves it can keep up. ⚠️ This supersedes the old "waves of 3–5" rule (audit AUD-M2) when signed at Phase 0.
- Per language, translation order is fixed: **UI strings → taxonomy labels → task vocabulary → Tier-A descriptions → Tier-B descriptions**.
- The **RTL programme runs as its own workstream** when the first RTL language (Arabic or Urdu) enters a wave, with the RTL acceptance checklist as its definition of done.

### Per-language launch checklist (the definition of "shipped")
- [ ] UI 100% human-reviewed · taxonomy 100% · search test-set passing (incl. Roman-script set where applicable) · formatting test-set passing · RTL checklist if applicable · error/notification/legal surfaces verified in-language · coverage dashboard live · in-language help/FAQ + translation-error report path.
- [ ] Level-B description coverage meets the adopted threshold (≥60% recommended — audit AUD-M7: the value is adopted in this plan, owner confirms at sign-off).
- [ ] Languages enter at Level B or C per their actual coverage — never announced as "supported" below Level A (rules.md E2).

### Exit gate → Phase 5 (all required)
- [ ] Every Wave-1 language meets its claimed level's coverage gates on the dashboard.
- [ ] Hreflang/sitemap validated in Search Console per locale; no unreviewed locale is indexed.

## 8. Phase 5 — Expansion toward 10,000

**Purpose:** grow the first-party set data-first, by demand and QA capacity — never by inventing tools.

### Build
- New families by evidence: zero-result logs, search demand, usage of the first Phase 1 tools. Future families preserved as directions (not commitments): Video (cat-04), Audio (cat-05), File conversion (cat-20).
- **Gap-driven priorities (24 Nov 2026, from the gap research):** batch in-browser tools (folder → ZIP, no count cap), fixed-size PDF targets (100 KB / 200 KB / 1 MB for job/exam portals), local everyday tools (PKR, Hijri, Zakat, Roman Urdu tools), and measured, labelled Urdu/Arabic OCR (Phase 2 server track or opt-in heavy browser tool — never unlabelled, never inheriting the zero-upload claim).
- Each new tool follows the same path: definition → spec (problem, job, input/output, alternatives, feasibility, cost, maintenance, language requirements) → build → QA → publish. No tool ships without a distinct user job.
- Tool families deepen (e.g. PDF 4 → 50, Image 3 → 80) only as fast as QA and translation capacity allow; the admissions-governor principle applies to tools too — if QA/translation queues exceed capacity, new tools pause.

### Exit gate (continuous, reviewed quarterly)
- [ ] Tool quality metrics (success rate, failure rate, task completion, repeat use) are healthy per tool; weak tools are fixed or disabled, not left to rot.
- [ ] Translation pipeline keeps pace: no published locale falls below its level's coverage gate.

## 9. Phase 6 — Third-party directory (later)

**Purpose:** expand into the verified directory only after the first-party product is proven.

### Build
- The carried-over directory machinery: seven publication gates, tiers A/B/C, lifecycle + tombstones, duplicate detection (four levels), re-verification cadences + decay engine, admissions governor, alternatives graph, vendor claiming, appeals.
- Launch composition (old plan, preserved): **500 verified third-party tools** across 24 masters (24/25/26/27 empty until their conditions are met), ≥100 incumbents each with ≥3 verified alternatives. ⚠️ Audit AUD-H1 is still open: the old Phase 2 (1,500–2,500 tools, Tier B admitted only in Phase 3) implies more Tier-A tools than the ~1,000–1,500 Tier-A ceiling — the tier mix per phase must be decided by the owner before this phase is planned.
- Long-term: 4,000–6,000 (Tier B admitted), then 10,000+ (Tier C only while A+B stay within cadence). The 10,000 third-party figure is a separate count from the 10,000 own-tools goal (O-16 closed 24 Nov 2026: owner's 10,000 own tools govern; the directory count is separate and decided in this phase).

### Exit gate → launch (all required)
- [ ] All `prd.md` §6.8 directory requirements hold; one full quarterly re-verification cycle completes within cadence with the queue never breaching capacity.
- [ ] Admissions-pause behaviour tested: simulate queue overload; admissions pause; existing listings' cadences unaffected (closes audit AUD-M8).
- [ ] Ranking factor set/order reconciled (audit AUD-M1) and published on the "How ToolVerse ranks tools" page.

## 10. Cross-phase dependencies (critical path)

| Dependency | Needed by | If it slips |
|---|---|---|
| This documentation set, approved (Phase 0) | Everything | Nothing is built on an unapproved plan |
| New visual direction, owner-signed (Phase 1) | Tool UI (Phase 3) | Tools built on a rejected design are rework |
| Admin + RLS + publish workflow (Phase 2) | Any tool publication (Phase 3) | No tool can be published safely |
| Slice 1 verified (Phase 3) | Bulk tool creation | Bulk creation on an unproven engine multiplies defects |
| Translation pipeline (Phase 4) | Every language after English | Locales ship unreviewed or not at all |
| Tool-QA capacity (Phase 5) | Growth toward 10,000 | Tools pause by design, not by failure |
| Tier-mix decision (AUD-H1) | Directory phase planning (Phase 6) | Phase 6 cannot be staffed or gated |

## 11. What this plan refuses to do

- Advance a phase on a date, a marketing moment, or a competitor's claim.
- Count first-party utilities, Tier-C records, or tombstones in any public or gate-facing tool count.
- Open a language, a category, or a tier "temporarily" below its gate.
- Trade a verification cadence (or a translation gate) for a growth target — in any conflict, **the gate wins and the target slips**.
- Build tools before the documentation is complete and Slice 1 is verified.
- Launch with 10,000 tools. Launch with 50–150 polished ones.
- Add a paid tier, a "Pro" button, a paywall, a cap or a watermark — **FREE ONLY, ever** (owner, 24 Nov 2026). Earning is via ads after launch, outside the tool flow.

*Next: `design.md` — the design rules and the new visual direction.*
