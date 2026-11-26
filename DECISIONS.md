# ToolVerse — Architectural & Design Decisions Log

## DEC-001 — Approved Mixed Visual System (2026-11-24)
- **Approved by Owner / Admin:** Zainab Fatima
- **System:** Unified mix of **Theme #092 — Museum After Dark** (`skills/frontend/theme-library/expanded/theme-092.md`, canonical base) with soft spatial touches inspired by **Theme #124 — One Full Day** (airy 8pt gallery spacing, soft rounded corners `10px/16px/20px`, soft ambient shadows, warm ivory daylight polarity).
- **Repo Honesty Note (`FE-382`):** OmniForge `v1.4.0` includes `expanded/theme-001.md` through `theme-100.md`. `theme-092.md` was read in full; `theme-124` is referenced by name in `design-intelligence/SKILL.md:4,50` (`#124 One Full Day`), so the light polarity, spacing, and soft radii are derived strictly within `design-tokens` (`FE-042`, `FE-045`, `FE-046`, `FE-049`).
- **Exact Semantic Tokens:**
  - **Dark ("After Hours"):** `#07090C` ground, `#1C2126` surface, `#262D34` raised surface, `#F2EAD8` cream ink, `#CFC5AC` secondary ink, `#9A917C` caption ink, `#B08D4F` gold / `#D9BC7E` champagne gold, `#4A5D57` / `#7E978E` sage hint, `#B4552D` alarm.
  - **Light ("Daylight Gallery"):** `#FAF6EE` warm ivory ground, `#FFFFFF` surface, `#F1EAD9` warm recess, `#14181D` ink, `#464C53` secondary ink, `#5C6268` caption ink, `#B08D4F` / `#7C5E26` AA-safe gold, `#4A5D57` / `#354842` sage hint, `#9E3B1B` alarm.
- **Typography:** `Marcellus` display + small-caps micro-labels, `IBM Plex Sans` body/UI, `IBM Plex Mono` tabular readouts, `Noto Nastaliq Urdu` (+ `Noto Naskh Arabic`) for Urdu RTL.
- **Rejected Alternative:** Unbent **Theme #092 at Dial 4** (dark-only roaming torch overlay with `260vh` pinned scenes) and **Three.js WebGL** for the 3D cube — rejected because dark-only pinning slows task-oriented tool discovery (`FE-322`), blocks light-mode visitors, and adds heavy JS payload that harms SEO and mid-range phones (`FE-351`).

## DEC-002 — Dial & 3D Scroll Adaptation (`design-intelligence` §1.3, §3.3, §6)
- **Homepage / Discovery (`Dial 3` Alive):** Pure CSS `perspective` + `transform` + `opacity` driven by one shared `requestAnimationFrame` lerped loop (`src/lib/motionLoop.ts`):
  1. 3-layer CSS parallax hero (never overlapping inputs).
  2. Scroll-rotating 6-face CSS 3D Gold Cube integrated into the `0 B Uploaded` Trust Gauge stage (`§3.3` Merge Test).
  3. Subtle 3D tilt-and-lift entry settle on discovery cards (always visible at `opacity >= 0.92`, never stranding content).
- **Tool Workspaces (`Dial 1` Still):** Zero scroll parallax, zero 3D cube, zero card tilt so typing and results never lag.
- **Fallbacks:** Static 3/4 isometric cube and flat cards under `prefers-reduced-motion: reduce`; complete readable HTML/CSS when JavaScript is disabled.

## DEC-003 — Zero Gradients & Zero Coloured Glows (`FE-048`, `FE-049`)
- No CSS `linear-gradient`, `radial-gradient`, or `conic-gradient` fills and no coloured glow shadows. Depth uses `#092` layered matte surfaces, hairline brass borders, and soft neutral shadows.

## DEC-004 — Zero Architecture Leaks (`FE-369`–`FE-371`, `G-FE-186`)
- No DB names, table/collection names, route/page counts, API endpoints, internal module/service names, tech-stack labels, or schema field names appear in any user-facing copy, tooltips, attributes, or error states.

## DEC-005 — Phase 2 Admin Workbench Layout & Motion Record (2026-11-24)
- **Approved by Owner / Admin:** Zainab Fatima
- **System:** Continuation of the Phase 1 `#092 Museum After Dark` × `#124 One Full Day` mixed visual system (identical `--tv-*` tokens, `Marcellus` display + small-caps headers, `IBM Plex Sans` UI/body, `IBM Plex Mono` tabular counters/timestamps/IDs, `Noto Nastaliq Urdu` readiness, persistent Light "Daylight Gallery" / Dark "After Hours" switcher, zero CSS gradients, soft `10px/16px/20px` radii).
- **Layout Family:** **Instrument Rail + Focused Admin Workbench** (`260px` structured left rail on desktop / compact mobile drawer at `390px` + `max-w-6xl` calm editorial workbench).
- **Motion Dial:** **Dial 1 (Still)** — tactile `180ms` hover/focus border and surface transitions only; zero scroll parallax, zero 3D tilt, zero continuous animations that slow rapid tool creation, validation, or publishing workflows.
- **Rejected Alternative:** **Generic SaaS table template or Dial 3 3D scroll cards in `/admin`** — rejected because high-density editorial publishing, schema validation, bulk imports, and audit inspection require calm horizontal focus, high contrast, and instant visual scanning (`G-FE-162`).

## DEC-006 — Public/Admin Isolation & Credential Handling (`ADR-06`, `ADR-09`, `SE-065`–`SE-068`)
- **Public Boundary:** Multi-entry Vite build (`index.html` public static entry vs `admin.html` separate admin bundle). Public JS bundle contains zero admin components, zero admin routes, and zero database write logic.
- **Noindex / No-Cache:** `/admin`, `/api/admin/*`, and `/preview/:token` send `Cache-Control: no-store, no-cache, must-revalidate` and `X-Robots-Tag: noindex, nofollow`.
- **Single-Admin Passcode:** `ADMIN_PASSCODE` environment placeholder (never hardcoded or displayed). When `ADMIN_PASSCODE` is unset in preview, a single-use `scrypt`-hashed first-run claim sets Zainab Fatima's passcode in server memory until `ADMIN_PASSCODE` is supplied. Auth uses per-IP rate limiting, generic failure errors, and memory-only Bearer HMAC sessions.

## DEC-007 — Phase 3 Slice 1: Word Counter End-to-End Pipeline & Locale Routing (2026-11-24)
- **Approved by Owner / Admin:** Zainab Fatima
- **System:** Exact continuation of the `#092 Museum After Dark` × `#124 One Full Day` mixed visual system. Discovery home stays at `Dial 3` (CSS-3D scroll parallax + `GoldCube3D` + `ScrollTiltCard`), while the `/en/word-counter/` and `/ur/word-counter/` tool pages remain strictly at **Dial 1 (Still)** so typing and results never lag.
- **Locale-Prefixed Canonical Routing (`OD-10`, `E5`):** All public tool URLs are always locale-prefixed: `/en/word-counter/` (English, `dir="ltr"`) and `/ur/word-counter/` (Urdu, `dir="rtl"`, `Noto Nastaliq Urdu`), with `/en/` and `/ur/` for the bench home. Switching language preserves the exact tool route (`/en/word-counter/` ↔ `/ur/word-counter/`).
- **Admin → Public Static Sync & Wi-Fi-Off Guarantee (`ADR-06`, `C2`, `C7`):** Publishing or unpublishing `word-counter` in `/admin` updates a read-only static catalog manifest (`/slice1-manifest.json`) while keeping the public bundle 100% static, cookie-free, and login-free. A public-only Service Worker (`/sw.js`, strictly excluding `/admin`, `/api/*`, and `/preview/*`) caches the public shell and manifest so `/en/word-counter/` and `/ur/word-counter/` plus on-site search continue working cleanly with Wi-Fi off and `0 B` uploaded.
- **Rejected Alternative:** Dynamic client-side SSR/database calls during typing or querying a search API on every keystroke — rejected because network calls on tool interaction break the `0 bytes uploaded` guarantee and fail when Wi-Fi is switched off.

## DEC-008 — UI/UX Upgrade: 4-Theme Family, Banner Hero, Mega-Menu & Marquee System (2026-11-25)
- **Approved by Owner / Admin:** Zainab Fatima
- **Upgrade Scope:** Visual redesign of Homepage (`Dial 3` expressive motion), Header/Footer, and unification of all 17 live tool pages (`Dial 1` calm) under a switchable 4-theme × Light/Dark system (`8` total appearances), preserving 100% of existing tool engines, routes, search, Admin Workbench, and `0 B` offline operation.
- **4 Switchable Themes × Light/Dark:**
  1. `gold-light` (**Gold Light**, default): warm ivory/cream ground, gold accents, deep burgundy highlights.
  2. `burgundy` (**Burgundy**): deep burgundy accents on warm light/velvet-dark surfaces with gold highlights.
  3. `black` (**Black**): crisp editorial light / soft-black (`#0A0B0E`) dark ground with gold accents.
  4. `rose-light` (**Rose Light**): distinct soft blush-rose light canvas (`#FDF1F4`) / deep plum-rose dark surface with burgundy + warm gold accents.
- **Typography Upgrade:** `Bricolage Grotesque` (tight large display headings up to `~4.9rem`), `Newsreader` italic serif (hero emphasis `"bold, fast"`), `Plus Jakarta Sans` (body/UI), `IBM Plex Mono` (tabular numerals), and `Noto Nastaliq Urdu` (Urdu RTL at `line-height: 2.05`).
- **Signature Hero & Discovery Additions:**
  - Full-bleed `/hero_banner.jpg` adapting per theme (full smoky dark + text scrim vs ~55% veil fading solid at bottom in light modes).
  - Rotating search placeholders (`~3.5s`), count-up stats (`17` tools built, `0 B` uploaded ever, `30` languages planned), `"Running on this device only — 0 B"` Trust Gauge card, 17-tool infinite marquee strip, **ALL TOOLS mega-dropdown**, 30-language menu (`English`, `اردو` live + 28 honest `"Soon"` languages), 5-category card filtering, thin header scroll progress bar, and SVG-ring back-to-top button.
- **Rejected Alternative:** Merging `Rose Light` tokens close to `Gold Light` ivory or faking machine-translated pages for the 28 upcoming languages — rejected because `Rose Light` needs unmistakable blush-rose identity and every planned language must stay honestly labeled `"Soon"`.

## DEC-009 — Engine Step 1: `defineTool()`, Pure Validator, Auto-Discovery Registry & 132 Length Tools (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Engine Architecture:**
  - Every generated tool uses a single `defineTool()` abstraction (`src/engine/defineTool.ts`) combining bilingual metadata, Zod-style input/output schemas (`src/engine/types.ts`), and a pure `execute(input)` function with zero DOM, zero network, and zero side effects.
  - A shared runner (`runEngineTool()`) enforces schema validation, input byte caps (rejecting oversize payloads cleanly), and a strict `5000ms` (`5s`) execution timeout, returning structured `Success | Failure` plus timing (`durationMs`) and byte metadata (`inputBytes`, `outputBytes`, `networkBytes: 0`).
  - Tool definitions in `src/tools/` are auto-discovered via Vite `import.meta.glob('./*/index.ts', { eager: true })` (`src/tools/registry.ts`) on the client and via Node directory scanning (`src/server/toolDiscovery.ts`) on the server — zero hand-maintained per-tool import files.
- **Shared Schema-Driven Shell & Routing:**
  - A single shared `EngineToolShell` (`src/components/EngineToolShell.tsx`, `Dial 1` calm workspace, `--tv-*` tokens, `0 B` Trust Gauge, full EN/UR RTL) renders all schema-defined tools without per-tool UI components.
  - Canonical locale-prefixed category routing `/<locale>/<category>/<tool-slug>/` (e.g. `/en/length/kilometer-to-mile-converter/` and `/ur/length/kilometer-to-mile-converter/`) coexists cleanly alongside all 17 existing `/<locale>/<slug>/` tool routes.
- **Template 1 — Data-Driven Unit Converter (`132` Length Tools):**
  - Pure data table (`src/tools/unit-converter/lengthUnits.ts`) holds all 12 exact Length units (`base = metre`): `millimetre (0.001)`, `centimetre (0.01)`, `metre (1)`, `kilometre (1000)`, `inch (0.0254)`, `foot (0.3048)`, `yard (0.9144)`, `mile (1609.344)`, `nautical mile (1852)`, `micrometre (0.000001)`, `nanometre (0.000000001)`, `light-year (9460730472580800)`.
  - One data-driven generator produces all `12 × 11 = 132` ordered pair definitions (`<from>-to-<to>-converter`) with exact conversion formula `value × factor(from) ÷ factor(to)` (and optional `offset` support), EN + اردو labels, and Roman Urdu search keywords.
- **Rejected Alternative:** Creating 132 copied TSX component files or a manually maintained import switch statement — rejected because duplicate UI files violate scalability, drift over time, and break single-shell maintainability.

## DEC-010 — Engine Step 2: 182 Volume Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero copied per-tool UI code — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Volume Data Table (`14` units, `base = liter`, US customary for Cup/Pint/Quart/Tablespoon/Teaspoon/US Fluid Ounce):**
  - `Milliliter (0.001)`, `Liter (1)`, `Cubic Centimeter (0.001)`, `Cubic Meter (1000)`, `Cubic Inch (0.016387064)`, `Cubic Foot (28.316846592)`, `US Gallon (3.785411784)`, `UK Gallon (4.54609)`, `US Fluid Ounce (0.0295735295625)`, `Cup (0.2365882365)`, `Pint (0.473176473)`, `Quart (0.946352946)`, `Tablespoon (0.01478676478125)`, `Teaspoon (0.00492892159375)`.
  - Conversion formula `value × factor(from) ÷ factor(to)` with exact factors only (zero rounded approximations).
- **Scale & Admin Tracking:** Generates all `14 × 13 = 182` ordered pair definitions under `src/tools/volume/index.ts` routed cleanly at `/<locale>/volume/<from>-to-<to>-converter/`, bringing total live tools to `149 + 182 = 331` (`17` core + `132` Length + `182` Volume) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Duplicating the `UnitConverter` template component or hardcoding Volume conversion handlers per page — rejected because all 182 pairs derive purely from the single `VOLUME_UNIT_TABLE` data definition.

## DEC-011 — Engine Step 3: 182 Data Transfer Rate Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero copied per-tool UI code — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Data Transfer Rate Table (`14` units, `base = bit per second`, decimal SI for KB/MB/GB/TB/PB and binary IEC for Kibibit/Mebibit):**
  - `bit per Second (1)`, `Kbit per Second (1000)`, `Mbit per Second (1000000)`, `Gbit per Second (1000000000)`, `Tbit per Second (1000000000000)`, `Pbit per Second (1000000000000000)`, `Byte per Second (8)`, `KB per Second (8000)`, `MB per Second (8000000)`, `GB per Second (8000000000)`, `TB per Second (8000000000000)`, `PB per Second (8000000000000000)`, `Kibibit per Second (1024)`, `Mebibit per Second (1048576)`.
  - Conversion formula `value × factor(from) ÷ factor(to)` with exact factors only (zero rounded approximations).
- **Scale & Admin Tracking:** Generates all `14 × 13 = 182` ordered pair definitions under `src/tools/data-transfer/index.ts` routed cleanly at `/<locale>/data-transfer/<from>-to-<to>-converter/`, bringing total live tools to `331 + 182 = 513` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Hand-coding separate network speed calculators or mixing IEC binary bits (`1024`) with SI decimal bytes — rejected because the explicit `DATA_TRANSFER_UNIT_TABLE` keeps exact SI decimal (`1000` / `8000`) and IEC binary (`1024` / `1048576`) factors mathematically clean in one data source.

## DEC-013 — Engine Step 5: 154 Angle Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero per-tool UI components — reuses `defineTool()`, `runEngineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Angle Table (`15` units, `base = radian`, exact `Math.PI` factors):**
  - Radian `1`, Degree $\pi/180$, Gradian $\pi/200$, Turn $2\pi$, Revolution $2\pi$, Cycle $2\pi$, Milliradian `0.001`, Microradian `0.000001`, Arcminute $\pi/10800$, Arcsecond $\pi/648000$, Quadrant $\pi/2$, Sextant $\pi/3$, Octant $\pi/4$, Sign $\pi/6$, Mil $\pi/3200$ (NATO definition: 6400 mils per full circle).
  - Conversion formula `value × factor(from) ÷ factor(to)` with exact $\pi$ factors only (zero rounded approximations).
- **Strict 154-Pair Batch Generation (Partial Matrix):**
  - Full units (convert to all 14 others = 98 pairs): Cycle, Microradian, Mil, Milliradian, Octant, Revolution, Sign.
  - Partial units (convert only to those 7 full units = 56 pairs): Arcminute, Arcsecond, Degree, Gradian, Quadrant, Radian, Sextant, Turn.
  - Total = $98 + 56 = 154$ ordered pair definitions generated under `src/tools/angle/index.ts` routed at `/<locale>/angle/<from>-to-<to>-converter/`.
- **Scale & Admin Tracking:** Brings total live tools to `695 + 154 = 849` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Generating a full $15 \times 14 = 210$ pair matrix — rejected because the explicit batch rule specifies exactly 154 ordered pairs (98 full + 56 partial).

## DEC-014 — Engine Step 6: 132 Time Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero per-tool UI components — reuses `defineTool()`, `runEngineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Time Table (`12` units, `base = second`):**
  - Nanosecond `0.000000001`, Microsecond `0.000001`, Millisecond `0.001`, Second `1`, Minute `60`, Hour `3600`, Day `86400`, Week `604800` (7 days), Month `2629800`, Year `31557600`, Decade `315576000`, Century `3155760000`.
- **Month & Year Convention:** 1 year = 365.25 days (Julian year, 31,557,600 s); 1 month = year ÷ 12 = 30.4375 days (2,629,800 s); 1 decade = 10 years; 1 century = 100 years. Explicitly noted as averages ("Average month = 30.4375 days") on every Month/Year tool page in `EngineToolShell`.
- **Full Matrix Batch Generation:** Generates all $12 \times 11 = 132$ ordered pairs under `src/tools/time/index.ts` routed at `/<locale>/time/<from>-to-<to>-converter/`.
- **Scale & Admin Tracking:** Brings total live tools to `849 + 132 = 981` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Silently using 30-day months or 365-day years — rejected because astronomical Julian year standards (`365.25` days) and explicit average month notation (`30.4375` days) ensure scientific accuracy without calendar drift.
## DEC-015 — Homepage Fix: Removal of Stale Stats Row Counts & Single-Script Urdu Quick Chip (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Scope & Rationale:**
  1. **Stats Row Clean-Up:** Removed live "tools built" and "languages planned" numbers from the homepage stats row beneath search chips. As tools scale rapidly across batch releases (now 981 tools), hardcoded or animated numbers quickly turn stale; language coverage is already accessible directly via the top header language button. The `0 B` offline privacy indicator is preserved as an immutable proof of privacy rather than a volatile metric.
  2. **Single-Script Urdu Chip:** Updated the third search chip to pure Urdu script `الفاظ گنتی` in `POPULAR_SEARCH_CHIPS`, eliminating Roman Urdu and dual-script clutter (`"Urdu alfaz ginti"`). Other chips (`Word counter`, `Reading time`, `PDF 200 KB`) remain unchanged. Search retains full indexing for `"alfaz ginti"` and `"word counter"`.
- **Rejected Alternative:** Replacing tool/language counts with other volatile counters — rejected because the single, prominent `0 B uploaded ever` proof provides focused clarity without maintenance overhead.
