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

## DEC-016 — Engine Step 7: 132 Pressure Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Pressure Table (`12` units, `base = pascal`):**
  - `Pascal (1)`, `Kilopascal (1000)`, `Megapascal (1000000)`, `Bar (100000)`, `Millibar (100)`, `hPa (100)`, `Atmosphere (101325)`, `PSI (6894.757293168)`, `Torr (133.32236842105263)`, `mmHg (133.32236842105263)`, `inHg (3386.388666666667)`, `kg per sq cm (98066.5)`.
  - Conversion formula `value × factor(from) ÷ factor(to)` with exact factors only.
  - Equal conversion factors are intentionally preserved by scientific definition (`Torr` & `mmHg` both `101325 / 760 = 133.32236842105263 Pa`; `Millibar` & `hPa` both `100 Pa`).
- **Full Matrix Batch Generation:** Generates all `12 × 11 = 132` ordered pairs under `src/tools/pressure/index.ts` routed at `/<locale>/pressure/<from>-to-<to>-converter/` (`bar-to-psi-converter`, `atmosphere-to-pascal-converter`, `mmhg-to-torr-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"bar to psi"`, `"pressure badlo"`, `"hawa ka dabao"`).
- **Scale & Admin Tracking:** Brings total live tools to `981 + 132 = 1,113` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Hand-coding separate pressure gauges or altering equal standard factors (`Torr` vs `mmHg`, `Millibar` vs `hPa`) — rejected because standard SI/barometric equivalence is scientifically exact and derives cleanly from `PRESSURE_UNIT_TABLE`.

## DEC-017 — Engine Step 8: 132 Mass & Weight Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Mass & Weight Table (`12` units, `base = kilogram`):**
  - `Kilogram (1)`, `Gram (0.001)`, `Milligram (0.000001)`, `Tonne (1000)`, `UK Ton (1016.0469088)`, `US Ton (907.18474)`, `Pound (0.45359237)`, `Ounce (0.028349523125)`, `Troy Ounce (0.0311034768)`, `Stone (6.35029318)`, `Carat (0.0002)`, `Atomic Mass Unit (1.66053906660e-27)`.
  - Conversion formula `value × factor(from) ÷ factor(to)` with exact international avoirdupois, troy, metric, and SI/CODATA factors only (`1 lb = 0.45359237 kg`, `1 oz = 1/16 lb`, `1 st = 14 lb`, `1 US ton = 2000 lb`, `1 UK ton = 2240 lb`, `1 oz t = 31.1034768 g`, `1 ct = 0.2 g`, `1 u = 1.66053906660e-27 kg`).
- **Full Matrix Batch Generation:** Generates all `12 × 11 = 132` ordered pairs under `src/tools/mass-weight/index.ts` routed at `/<locale>/mass-weight/<from>-to-<to>-converter/` (`kilogram-to-pound-converter`, `pound-to-kilogram-converter`, `stone-to-pound-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"kg to pound"`, `"wazan badlo"`, `"pound to kg"`).
- **Scale & Admin Tracking:** Brings total live tools to `1,113 + 132 = 1,245` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Rounding avoirdupois or atomic mass constants (e.g., `0.454` for Pound or `28.35` for Ounce) or duplicating converter shell code — rejected because exact legal/SI factors derive cleanly from `MASS_WEIGHT_UNIT_TABLE`.

## DEC-018 — Engine Step 9: 132 Energy Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Energy Table (`12` units, `base = joule`):**
  - `Joule (1)`, `Kilojoule (1000)`, `Calorie (4.184)`, `Kilocalorie (4184)`, `BTU (1055.05585262)`, `Foot Pound (1.3558179483314004)`, `Erg (0.0000001)`, `Electronvolt (1.602176634e-19)`, `Watt Hour (3600)`, `Kilowatt Hour (3600000)`, `Therm (105505585.262)`, `Ton TNT (4184000000)`.
  - Fixed scientific conventions enforced without modification: thermochemical calorie (`4.184 J`), International Table BTU (`1055.05585262 J`), US Therm (`100,000 BTU = 105,505,585.262 J`), Ton TNT (`4.184 GJ`), exact SI Electronvolt (`1.602176634e-19 J`).
- **Full Matrix Batch Generation:** Generates all `12 × 11 = 132` ordered pairs under `src/tools/energy/index.ts` routed at `/<locale>/energy/<from>-to-<to>-converter/` (`kilowatt-hour-to-joule-converter`, `joule-to-calorie-converter`, `therm-to-btu-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"kwh to joule"`, `"energy badlo"`, `"joule to calorie"`).
- **Scale & Admin Tracking:** Brings total live tools to `1,245 + 132 = 1,377` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Using ISO 4.1868 J calories, ISO/EC therm definitions, or duplicating converter shell code — rejected because the fixed thermochemical/IT/US conventions and single-table generator maintain strict consistency across all 132 pairs.

## DEC-019 — Engine Step 10: 132 Data Storage Converters on Existing Template & Shell (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Data Storage Table (`12` units, `base = byte`):**
  - Base / Sub-byte: `Byte (1)`, `Bit (0.125)`.
  - Decimal SI (powers of `1000`): `Kilobyte (1000)`, `Megabyte (1000000)`, `Gigabyte (1000000000)`, `Terabyte (1000000000000)`, `Petabyte (1000000000000000)`, `Exabyte (1000000000000000000)`.
  - Binary IEC (powers of `1024`): `Kibibyte (1024)`, `Mebibyte (1048576)`, `Gibibyte (1073741824)`, `Tebibyte (1099511627776)`.
  - Fixed decimal vs binary split enforced: `Kilobyte = 1000 B` (Decimal SI) and `Kibibyte = 1024 B` (Binary IEC). Every Data Storage tool page explicitly displays the storage system (`Decimal SI` vs `Binary IEC` vs `Base unit`) for both active units once inside `EngineToolShell`.
- **Full Matrix Batch Generation:** Generates all `12 × 11 = 132` ordered pairs under `src/tools/data-storage/index.ts` routed at `/<locale>/data-storage/<from>-to-<to>-converter/` (`kilobyte-to-megabyte-converter`, `kibibyte-to-byte-converter`, `gigabyte-to-megabyte-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"kb to mb"`, `"data badlo"`, `"gb to mb"`).
- **Scale & Admin Tracking:** Brings total live tools to `1,377 + 132 = 1,509` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Treating Kilobyte as 1024 bytes (mixing IEC binary and SI decimal definitions) or duplicating converter shell code — rejected because strict SI/IEC distinction eliminates byte-size confusion cleanly in one table and one shared shell note.

## DEC-020 — UI/UX Redesign: Slate Blue & Forest Emerald Palettes, Centered Hero, Slow Marquee & Unique Tool Logos (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Theme System (`2` Palettes × Light/Dark = `4` Modes):**
  1. `slate-blue` (**Slate Blue**, default): `#101722`, `#26364C`, `#4D6680`, `#829AB0`, `#B8C6D2`, `#F0F2F3`.
  2. `forest-emerald` (**Forest Emerald**, option): `#071B18`, `#123C35`, `#286451`, `#638B72`, `#B8C8A7`, `#F4EAD8`.
  - Replaced legacy Gold/Burgundy/Black/Rose themes (`DEC-008`) with the user's two exact palettes and migrated the header theme selector to a compact visual swatch popover with an integrated Light/Dark switch.
- **Typography & Hero Composition:** Replaced `Bricolage Grotesque` + italic `Newsreader` with friendly geometric sans pairing (`Outfit` display + `Plus Jakarta Sans` UI/body + `IBM Plex Mono` tabular numerals + `Noto Nastaliq Urdu` RTL). Replaced background photo hero with a soft palette-matched gradient (`--tv-hero-gradient`), centered heading, centered search bar, and centered language-matched quick chips (`Word counter`, `Reading time`, `Hex to RGB`, `PDF merger` in English; `الفاظ گنتی`, `مطالعہ کا وقت`, `حروف اور جملے`, `پی ڈی ایف` strictly in Urdu while retaining Roman Urdu search indexing).
- **Layout Flow, Marquee, Card Motion & Per-Tool Logos:**
  - Moved Tool Categories & Cards Grid immediately below the slowed marquee (`145s` cycle) and placed the Quick Word Counter + `0 B` Device Privacy card in a balanced section below categories.
  - Upgraded `ToolIconBadge` so every core tool and every unit-pair converter renders its own distinct logo mark (`FROM / TO` emblem + curated studio mineral/slate/emerald swatch).
  - Replaced heavy 3D card tilt with calm upward entrance settle (`ScrollTiltCard`) and subtle CSS hover transitions (`tv-tool-card`, `tv-tool-logo`, `tv-tool-arrow`), honoring `prefers-reduced-motion`.
- **Rejected Alternative:** Keeping the legacy cream/gold/burgundy palettes or retaining `"الفاظ گنتی"` in English UI chips — rejected per owner feedback for a calmer modern utility aesthetic and clean per-language UI labeling.

## DEC-021 — Top Header Two-Pane Categories Menu & Card-First Grid (`2026-11-26`)
- **Approved by Owner / Admin:** Zainab Fatima
- **Header Navigation & Categories Browser (`Header.tsx`):**
  - Made desktop primary nav (`Tools`, **Categories**, `Word Counter`) visible starting at `md` (`>= 768px`) so it remains accessible in medium/preview viewports alongside full desktop.
  - Upgraded the mega-dropdown into a clean **Two-Pane Categories Browser**: left pane lists all `15` categories with live tool counts; clicking any category displays its complete scrollable list of tools on the right (with unique `<ToolIconBadge />`, inline filter for large categories, one-click tool open, and an optional `"Show in grid"` action). Updated the `< md` mobile drawer to use the same clean category-to-tool list pattern.
- **Card-First Homepage Grid (`HomepageBench.tsx`, `App.tsx`):**
  - Removed the wrapped 16-button category list, `"BROWSE BY CATEGORY / All browser tools"` heading block, and inline list filter from above the homepage cards so the catalog section starts straight with the 4-column tool cards grid (keeping only a minimal 1-line reset bar when a category is explicitly filtered via `"Show in grid"`).
- **Rejected Alternative:** Keeping a 16-pill multi-row bar pinned above the homepage cards — rejected per owner visual feedback so the cards breathe right after the slow marquee.

## DEC-022 — UI Polish Pass: Featured Strong Tools, Blurred Backdrop, ToolDeft Icons, Smallpdf Mega-Menu, Half-Speed Marquee & Clean Flow (2026-11-26)
- **Approved by Owner / Admin:** Zainab Fatima
- **Theme Lock Preserved (§0):** Strictly zero edits to `src/styles/tokens.css`, palette hex values (`Slate Blue` / `Forest Emerald`), Light/Dark toggle, or header swatch popover.
- **Hero & Blurred Video-Like Backdrop (`HomepageBench.tsx`, `StrongToolVisuals.tsx`, `index.css`):**
  - Preserved centered hero heading/subtext/search, top `"FREE FOREVER · NO LOGIN · 0 B UPLOADED"` kicker, 4 uniform search shortcut chips, and `"Running on this device only — 0 B"` Trust Gauge card; removed the extra `"0 B · uploaded ever"` line below search chips.
  - Added a slow, blurred theme-tinted animated backdrop (`tv-backdrop-video` + `.tv-backdrop-drift-a` / `.tv-backdrop-drift-b` + `.tv-backdrop-veil`) behind homepage content using existing `--tv-*` CSS variables only, plus a 6-card **Featured Strong Tools** showcase (`Browser PDF Merger`, `Image Compressor`, `JSON Formatter & Validator`, `Unit Converter`, `Hex to RGB Converter`, `Calculator`) with custom theme-adaptive visuals.
- **ToolDeft-Style Cards & Category Sections (`ToolIconBadge.tsx`, `HomepageBench.tsx`):**
  - Upgraded `ToolIconBadge` to 17 theme-paired pastel rounded-square icon tiles (`min 6.09:1` Light, `6.13:1` Dark contrast) with domain-specific Lucide icons and dual-unit emblems.
  - Organized homepage catalog into 15 category sections (`<CategoryDefiningVisual />` header + `6–8` initial cards + inline `"View all N"` toggle), with zero category pill bar above the cards and uniform Light (`#FFFFFF`) / Dark card styling, single hairline border, single soft shadow, and `transform`-only hover lift.
- **Smallpdf-Style Header Tools Mega-Menu & Clean Tool Flow (`Header.tsx`, `ToolFlowChrome.tsx`, `EngineToolShell.tsx`, `App.tsx`):**
  - Kept the existing two-pane **Categories** dropdown and added a Smallpdf-style **Tools** mega-menu (`LayoutGrid` + `"Tools"`) showing only popular picks + `"View all"` per category, aligned on a single header baseline across `360px` to `1440px+`.
  - Halved marquee speed (`300s` → `600s`) while preserving all other timings/easings and `prefers-reduced-motion` support.
  - Added interactive `Home / Category / Tool` breadcrumbs (`ToolBreadcrumbBar`) and sibling `ToolRelatedStrip` / category return actions across all `1,509` live tools (`17` core + `1,492` engine).
- **Rejected Alternative:** Rendering all `1,509` cards uncollapsed in the initial homepage DOM or adding a multi-row filter pill wall above cards — rejected to keep initial paint fast, calm, and scannable while preserving instant `"View all"` expansion and `"Tools"` / `"Categories"` navigation.

## DEC-025 — Background Blurred Tool Icons Layer with Gentle Animation (2026-11-27)
- *(Renumbered from `DEC-016` to resolve collision with Engine Step 7 Pressure's `DEC-016`; note `DEC-020` is already assigned to UI/UX Redesign above, so `DEC-025` avoids any duplicate record ID.)*
- **Approved by Owner / Admin:** Zainab Fatima
- **Scope & System:**
  - Added a fixed, page-wide background layer (`BackgroundToolIcons variant="page"`) behind all content, composed of small tool icons (`PDF` FilePlus2, `calculator` Calculator, `colour palette` Palette, `JSON braces` Braces, `image` ImageIcon, `converter arrows` ArrowRightLeft, `clock` Clock, `text` FileText, `code` Code, `hash` Hash) matching real Toolverse tools.
  - Added the same small blurred icons drifting in the hero backdrop (`BackgroundToolIcons variant="hero"`) behind the headline and search while strictly preserving the existing hero banner art (`tv-hero-gradient-layer`).
- **Visual & Contrast Discipline:**
  - Icons are small (roughly `24–56 px`, sized `26px` to `50px`), faint (`opacity: 0.055` in light mode, `0.085` in dark mode), and softly blurred (`filter: blur(1.5px)` / `blur(2px)`), sitting strictly behind all content (`z-index: 0` / pointer-events: none).
  - Background layer never intercepts clicks, touch events, or focus. Text readability and contrast are 100% preserved across all themes and modes.
- **Gentle Motion & Reduced Motion Standard:**
  - Slow, subtle drifting animations (`tv-bg-icon-drift-1` through `4`, durations `28s` to `46s`, slight `translate3d` and rotate) running purely on compositor `transform` + `opacity`.
  - Tied into the shared single `benchMotionLoop.registerScroll()` loop for gentle lerped vertical parallax scroll shift (`0.035` lerp factor).
  - Complete `@media (prefers-reduced-motion: reduce)` support: disables all drift animations and halts parallax transform (`transform: none`).
- **Zero Architecture Leaks & Exact Catalog Preservation:**
  - Zero leaks (`G-FE-186` clean); zero changes to themes, colors, layouts, or existing tool engines.

## DEC-023 — Unified Clean Bright Theme, Colorful Category Cards & Moderately Visible Drifting Icons (2026-11-27)
- **Approved by Owner / Admin:** Zainab Fatima
- **Single Unified Theme (No Light/Dark Toggle):**
  - Removed manual theme/palette switchers from `Header.tsx`, `Footer.tsx`, and `App.tsx` (and locked `index.html` boot script to clean bright canvas).
  - Unified `--tv-*` tokens in `src/styles/tokens.css` around a crisp pearl bright canvas (`#F8FAFC` ground, `#FFFFFF` cards, `#F1F5F9` lift surface) with deep obsidian contrast accents (`#0F172A` ink/primary, `#334155` muted ink, `#1E293B` accent ink).
- **Colorful Category Cards (`ToolIconBadge.tsx`, `HomepageBench.tsx`):**
  - Added distinct per-category `CATEGORY_CARD_THEMES` across all 15 categories (Royal Purple, Sunset Orange, Crimson Rose, Emerald, Cobalt, Sky, Indigo, Teal, Fuchsia, Amber, Warm Rose, Electric Blue, Mint, Golden Amber, Deep Violet) with matching colored borders, top 4px accent strip, pastel pill badges, and colored icon badges on both Featured Strong Tools and category tool grids.
- **Moderately Visible Drifting Background Icons (`BackgroundToolIcons.tsx`, `index.css`):**
  - Applied each tool's vibrant category color (`item.color`) to the background drifting icons (`32px–56px` page layer, `32px–52px` hero layer) with moderate opacity (`0.15`), soft atmospheric blur (`2px` / `2.5px`), and gentle `28s–46s` compositor drift + shared `benchMotionLoop` scroll parallax while preserving `pointer-events: none`, `z-index: 0` behind all content, and `prefers-reduced-motion` support.

## DEC-024 — Crisp Background Icons, Deep Espresso Headings & Espresso Quick Word Counter Card (2026-11-27)
- **Approved by Owner / Admin:** Zainab Fatima
- **Background Icon Sharpness (`src/index.css`):**
  - Reduced `.tv-bg-icon-blur-sm` (`2px` → `0.4px`) and `.tv-bg-icon-blur-md` (`2.5px` → `0.7px`) with `0.18` opacity so drifting tool icons render nearly sharp with crisp, recognizable outlines while staying behind content (`z-index: 0`, `pointer-events: none`) and honoring `prefers-reduced-motion`.
- **Deep Espresso Coffee Brown Headings (`src/styles/tokens.css`, `HomepageBench.tsx`, `WordCounterWorkspace.tsx`, `EngineToolShell.tsx`):**
  - Added `--tv-heading-ink: #4a2c1d` (Deep Espresso, `>= 12.0:1` WCAG AAA on `#F8FAFC`/`#FFFFFF`) and `--tv-heading-accent: #6f4e37` (Warm Roasted Coffee, `6.8:1` for large hero italic/eyebrow highlights), updating `--tv-hero-ink` and display/section headings across the homepage and tool workspaces while keeping dense body copy in crisp dark slate and category cards vibrant.
- **Quick Word Counter Card & Inner Boxes (`HomepageBench.tsx`):**
  - Styled Section 4's Quick Word Counter card (`#4a2c1d`, border `#6e4733`) and its 4 inner boxes (live text input `<textarea>` + Words + Characters + `0 B Uploaded` stat boxes in `#361f14`) with warm cream light text (`#fdf6ee`) and soft latte labels (`#eadbc8`, `>= 11.2:1` WCAG AAA contrast), paired with a warm cream primary CTA button (`#fdf6ee` fill / `#361f14` text).
- **Hero Search Bar, Find Tool Button & 4 Shortcut Boxes (`HomepageBench.tsx`, `index.css`):**
  - Styled the hero search bar border (`#6e4733`), leading Search icon (`#6f4e37`), `"Find tool"` submit button (`#4a2c1d` fill / `#fdf6ee` cream text), and all 4 quick-search shortcut buttons (`Word counter`, `Reading time`, `Hex to RGB`, `PDF merger` + Urdu counterparts) in Deep Espresso (`#4a2c1d`, border `#6e4733`) with warm cream text (`#fdf6ee`, `~11.7:1` WCAG AAA contrast), soft inner-shadow embossed bevel (`inset 0 1px 1px` highlight + `inset 0 -2px 5px` shadow), and subtle hover lift & scaling (`translate3d(0, -2px, 0) scale(1.03)`, disabled cleanly under `prefers-reduced-motion`).
- **Top Header Brand Logo & Control Tiles (`Header.tsx`):**
  - Upgraded the ToolVerse emblem with a custom Deep Espresso SVG monogram tile (`#4a2c1d` embossed badge with soft frame & cream `T` mark + Deep Espresso `#4a2c1d` wordmark) and unified `Tools`, `Categories`, `Search`, `?` Shortcuts, `English/اردو` Language selector, and mobile drawer trigger as matching embossed Deep Espresso tiles (`.tv-shortcut-chip`, `#4a2c1d` / `#fdf6ee` text) with Deep Espresso scroll progress indicator.

## DEC-026 — Engine Step 11: 90 Speed & Pace Converters on Existing Template & Shell (2026-11-27)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes, and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Small Template Extension (`paceNumerator` Reciprocal Pace Support):**
  - Extended `UnitTableEntry` and `convertUnitValue()` (`src/tools/unit-converter/lengthUnits.ts`) with an optional `paceNumerator` field for inverse pace units (`base speed v = paceNumerator ÷ pace`; `pace = paceNumerator ÷ v`).
  - Pace↔pace pairs convert via speed `v (m/s)` as the intermediate step (`pace A → v → pace B`), and non-positive (`<= 0`) inputs on reciprocal pace tools fail safely without `Infinity` or division by zero.
- **Speed & Pace Table (`10` units, `base = meters per second`):**
  - **Linear Speeds (`8`):** `Meters per Second (1)`, `Kilometers per Hour (0.2777777777777778)`, `Miles per Hour (0.44704)`, `Feet per Second (0.3048)`, `Knots (0.5144444444444445)`, `Mach (343)`, `Speed of Light (299792458)`, `Centimeters per Second (0.01)`.
  - **Reciprocal Paces (`2`):** `Minutes per Kilometer` (`paceNumerator = 1000 / 60 ≈ 16.6666667`, so `5 min/km = 12 km/h`), `Minutes per Mile` (`paceNumerator = 26.8224`, so `8 min/mile = 3.3528 m/s`).
  - **Fixed Conventions Stated in Shared Shell (`EngineToolShell.tsx`):**
    1. Every Mach tool explicitly states `1 Mach = 343 m/s` (speed of sound at sea level, `20°C`), because Mach varies with temperature.
    2. Every Pace tool explicitly states in both **EN + اردو** that it measures **pace (time per distance), not a speed**.
- **Full Matrix Batch Generation:** Generates all `10 × 9 = 90` ordered pairs under `src/tools/speed/index.ts` routed at `/<locale>/speed/<from>-to-<to>-converter/` (`meters-per-second-to-kilometers-per-hour-converter`, `minutes-per-kilometer-to-kilometers-per-hour-converter`, `miles-per-hour-to-knots-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"kmh to mph"`, `"speed badlo"`, `"mph to kmh"`).
- **Scale & Admin Tracking:** Brings total live tools to `1,509 + 90 = 1,599` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Building a separate Pace Engine or copying 90 converter files — rejected because adding `paceNumerator` cleanly to `convertUnitValue()` keeps all 90 speed & pace tools generated from one data table (`SPEED_UNIT_TABLE`) on the exact existing shell.

## DEC-027 — Engine Step 12: 90 Power Converters on Existing Template & Shell (2026-11-27)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes, and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Power Table (`10` units, `base = watt`):**
  - `Watt (1)`, `Kilowatt (1000)`, `Megawatt (1000000)`, `Horsepower (745.699872)`, `Metric Horsepower (735.49875)`, `BTU per Hour (0.2930710701722222)`, `Calorie per Second (4.184)`, `Erg per Second (0.0000001)`, `Foot Pound per Second (1.3558179483314004)`, `Ton of Refrigeration (3516.8528420666664)`.
- **Scientific & Industrial Conventions Stated Explicitly:**
  - **Horsepower Split:** Imperial/Mechanical Horsepower (`hp` = `745.699872 W`) and Metric Horsepower (`PS` = `735.49875 W`, `75 kgf·m/s`) are explicitly distinct. Every tool involving either horsepower unit states which standard is active (and that the two differ) in `EngineToolShell.tsx` and metadata summaries (EN + اردو).
  - **BTU & Ton of Refrigeration:** `BTU/h` uses IT BTU (`1055.05585262 J ÷ 3600 s = 0.2930710701722222 W`), and `Ton of Refrigeration` derives as `12,000 BTU/h = 3516.8528420666664 W` (never rounded `3516.8525`).
  - **Calorie & Foot Pound:** `Calorie per Second` uses the thermochemical calorie (`4.184 W`); `Foot Pound per Second` matches Energy Step 9 (`1.3558179483314004 W`).
- **Full Matrix Batch Generation:** Generates all `10 × 9 = 90` ordered pairs under `src/tools/power/index.ts` routed at `/<locale>/power/<from>-to-<to>-converter/` (`watt-to-kilowatt-converter`, `horsepower-to-metric-horsepower-converter`, `kilowatt-to-btu-per-hour-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"watt to kilowatt"`, `"power badlo"`, `"hp to watt"`).
- **Scale & Admin Tracking:** Brings total live tools to `1,599 + 90 = 1,689` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Conflating mechanical `hp` (`745.699872 W`) with metric `PS` (`735.49875 W`), using rounded refrigeration factors (`3516.8525`), or copying converter UI files — rejected because one data table preserves exact constants and clean convention notices across all 90 pairs.

## DEC-028 — Engine Step 13: 90 Area Converters on Existing Template & Shell (2026-11-27)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes, and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Area Table (`10` units, `base = square meter`):**
  - `Square Meter (1)`, `Square Kilometer (1000000)`, `Square Centimeter (0.0001)`, `Square Millimeter (0.000001)`, `Square Mile (2589988.110336)`, `Square Yard (0.83612736)`, `Square Foot (0.09290304)`, `Square Inch (0.00064516)`, `Acre (4046.8564224)`, `Hectare (10000)`.
- **Exact Factor Discipline:**
  - All imperial factors are exact squares of the Length-step factors (`sq mile = 1609.344² = 2589988.110336`, `sq yd = 0.9144² = 0.83612736`, `sq ft = 0.3048² = 0.09290304`, `sq in = 0.0254² = 0.00064516`, `acre = 43,560 sq ft = 4046.8564224`); never rounded to `0.0929` or `4046.86`.
  - Updated `formatConvertedNumber()` (`src/tools/unit-converter/lengthUnits.ts`) and `resultValue` rounding (`src/tools/unit-converter/template.ts`) from `toPrecision(12)` to `toPrecision(13)` so `1 sq mile = 2,589,988.110336 m²` (13 significant digits) renders exact to the final digit while continuing to strip IEEE-754 floating-point noise at digits 15–17.
- **Full Matrix Batch Generation:** Generates all `10 × 9 = 90` ordered pairs under `src/tools/area/index.ts` routed at `/<locale>/area/<from>-to-<to>-converter/` (`square-meter-to-square-foot-converter`, `acre-to-hectare-converter`, `square-mile-to-square-kilometer-converter`, etc.) with EN + اردو labels and Roman Urdu search (`"square meter to square foot"`, `"area badlo"`, `"acre to hectare"`).
- **Scale & Admin Tracking:** Brings total live tools to `1,689 + 90 = 1,779` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Rounding `Square Foot` (`0.0929`), `Acre` (`4046.86`), or `Square Mile` (`2589988.11034`), or copying 90 converter UI files — rejected because exact squared factors + one data table keep all 90 pairs exact and zero-duplication.

