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

## DEC-029 — Engine Step 14: 90 Torque Converters on Existing Template & Shell (Asymmetric Batch) (2026-11-27)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes, and zero per-tool UI components — reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Torque Table (`13` named entries, `base = newton meter`):**
  - `Newton Meter (1)`, `Kilonewton Meter (1000)`, `Millinewton Meter (0.001)`, `Dyne Centimeter (0.0000001)`, `Kilogram Force Meter (9.80665)`, `Kilogram Meter (9.80665)`, `Gram Centimeter (0.0000980665)`, `Kilogram Centimeter (0.0980665)`, `Foot Pound (1.3558179483314004)`, `Pound Foot (1.3558179483314004)`, `Inch Pound (0.1129848290276167)`, `Pound Inch (0.1129848290276167)`, `Ounce Inch (0.007061551814226044)`.
- **Asymmetric Batch Generation (`90` converters):**
  - **Full units (5):** Millinewton Meter, Kilogram Meter, Kilogram Centimeter, Inch Pound, Gram Centimeter (convert to all 11 others = 55 pairs).
  - **Partial units (7):** Pound Inch, Pound Foot, Ounce Inch, Newton Meter, Kilonewton Meter, Foot Pound, Dyne Centimeter (convert ONLY to the 5 full units above = 35 pairs).
  - 55 + 35 = 90 pairs exactly. Partial↔partial pairs are omitted per specifications.
- **Scale & Admin Tracking:** Brings total live tools to `1,779 + 90 = 1,869` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Full matrix `13 × 12 = 156` pairs or copying 90 converter UI files — rejected because generating precisely the required asymmetric 90 pairs maintains strict specification compliance and zero duplication.

## DEC-030 — Engine Step 15: 56 Unit Conversion — Torque Converters on Existing Template & Shell (2026-11-30)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Unit Conversion — Torque Table (`8` units, `base = newton meter`):**
  - `Newton Meter (1)`, `Kilonewton Meter (1000)`, `Kilogram Force Meter (9.80665)`, `Foot Pound (1.3558179483314004)`, `Pound Foot (1.3558179483314004)`, `Pound Inch (0.1129848290276167)`, `Ounce Inch (0.007061551814226044)`, `Dyne Centimeter (0.0000001)`.
  - Naming variants preserve exact shared factors (`Foot Pound = Pound Foot = 1.3558179483314004`; `Pound Inch = Inch Pound = 0.1129848290276167`; `Kilogram Force Meter = 9.80665`, matching Step 14's `Kilogram Meter`; `Ounce Inch = 1/192 ft·lbf`). Exact unit names are used in slugs.
- **Full Matrix Batch Generation (`56` converters, zero overlap with Step 14's 90):**
  - Generates all `8 × 7 = 56` ordered pairs under `src/tools/unit-conversion-torque/index.ts` routed at `/<locale>/unit-conversion-torque/<from>-to-<to>-converter/` (`newton-meter-to-foot-pound-converter`, `foot-pound-to-newton-meter-converter`, `kilogram-force-meter-to-ounce-inch-converter`, etc.).
  - Zero slug collision with Step 14 (`Torque`, 90 asymmetric pairs): Step 14's 5 full units (`Millinewton Meter`, `Kilogram Meter`, `Kilogram Centimeter`, `Inch Pound`, `Gram Centimeter`) are completely disjoint from Step 15's 8 units (`Newton Meter`, `Kilonewton Meter`, `Kilogram Force Meter`, `Foot Pound`, `Pound Foot`, `Pound Inch`, `Ounce Inch`, `Dyne Centimeter`), so all 56 slugs are 100% unique.
- **Scale & Admin Tracking:** Brings total live tools to `1,869 + 56 = 1,925` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Merging these 56 pairs into Step 14's `cat-torque` (which would alter Step 14's verified `90/90` tracker target) or copying 56 UI files — rejected so Step 14 stays `90/90` and Step 15 tracks cleanly at `Unit Conversion — Torque 56/56` on the exact shared template.

## DEC-031 — Engine Step 16: 78 Luminance Converters on Existing Template & Shell (2026-11-30)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **Luminance Table (`10` units, `base = candela per sq m`):**
  - `Candela per sq m (1)`, `Nit (1)`, `Candela per sq cm (10000)`, `Candela per sq ft (10.763910416709722)`, `Stilb (10000)`, `Lambert (3183.098861837907)`, `Foot-lambert (3.4262590996353905)`, `Apostilb (0.3183098861837907)`, `Millilambert (3.183098861837907)`, `Microlambert (0.003183098861837907)`.
  - Naming variants and π-derived constants match exact specifications (`Nit = Candela per sq m = 1`, `Stilb = Candela per sq cm = 10000`, `Lambert = 10000/π`, `Foot-lambert = (1/0.09290304)/π`, `Apostilb = 1/π`, `Millilambert = 10/π`, `Microlambert = 0.01/π`). Exact unit names are preserved in slugs.
- **Strict 78-Pair Batch Generation (CSV Subset — NOT a 90-Pair Full Matrix):**
  - Generates ONLY the exact 78 pairs under `src/tools/luminance/index.ts` routed at `/<locale>/luminance/<from>-to-<to>-converter/` (`candela-per-sq-m-to-nit-converter`, `stilb-to-candela-per-sq-m-converter`, `lambert-to-candela-per-sq-m-converter`, etc.).
  - Explicitly EXCLUDES the 12 pairs among `{Apostilb, Lambert, Nit, Stilb}`: `Apostilb <-> Lambert`, `Apostilb <-> Nit`, `Apostilb <-> Stilb`, `Lambert <-> Nit`, `Lambert <-> Stilb`, and `Nit <-> Stilb` (`90 - 12 = 78` pairs).
- **Scale & Admin Tracking:** Brings total live tools to `1,925 + 78 = 2,003` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Generating all `10 × 9 = 90` pairs by inventing the 12 excluded `{Apostilb, Lambert, Nit, Stilb}` cross-pairs or copying 78 converter UI files — rejected so only the exact 78 specified pairs exist in routes, manifest, sitemap, and search.

## DEC-032 — Engine Step 17: 76 Time Zone Converters on Existing Template & Shell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **20-City IANA Time Zone Table (`Intl.DateTimeFormat` DST-Aware — NEVER Fixed Offsets):**
  - **Hubs (`4`):** `New York (America/New_York)`, `London (Europe/London)`, `Dubai (Asia/Dubai)`, `Karachi (Asia/Karachi)`.
  - **Spokes (`16`):** `Paris (Europe/Paris)`, `Berlin (Europe/Berlin)`, `Lahore (Asia/Karachi)`, `Mumbai (Asia/Kolkata)`, `Delhi (Asia/Kolkata)`, `Dhaka (Asia/Dhaka)`, `Tokyo (Asia/Tokyo)`, `Sydney (Australia/Sydney)`, `Singapore (Asia/Singapore)`, `Toronto (America/Toronto)`, `Los Angeles (America/Los_Angeles)`, `Chicago (America/Chicago)`, `Moscow (Europe/Moscow)`, `Istanbul (Europe/Istanbul)`, `Cairo (Africa/Cairo)`, `Jakarta (Asia/Jakarta)`.
  - Every conversion resolves wall-clock `(date, time)` in the source city's IANA `timeZone` via two-pass `Intl.DateTimeFormat.formatToParts()` to compute the exact UTC instant and target local date/time, dynamic UTC offset (`UTC±HH:MM`), zone abbreviation (`EST`/`EDT`, `GMT`/`BST`, `PKT`, `GST`, `IST`, `AEST`/`AEDT`, etc.), time difference, and day delta (`same day`, `+1 day`, `-1 day`) for the selected date.
- **Strict 76-Pair Hub-and-Spoke Batch (NOT a Full 20 × 19 Matrix):**
  - Spoke → Hub (`16 × 4 = 64` tools): every spoke city converts to each of the 4 hubs.
  - Hub → Hub (`4 × 3 = 12` tools): each hub converts to the other 3 hubs.
  - Total = `64 + 12 = 76` tools generated under `src/tools/time-zone/index.ts` routed at `/<locale>/time-zone/<from>-to-<to>-time-converter/`.
  - Strictly excludes spoke→spoke (`paris-to-berlin`, `tokyo-to-sydney`, `mumbai-to-delhi`) and hub→spoke (`new-york-to-tokyo`) pairs.
- **Scale & Admin Tracking:** Brings total live tools to `2,003 + 76 = 2,079` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Using static UTC offset arithmetic (which breaks whenever DST shifts in New York, London, Paris, Berlin, Sydney, Toronto, Los Angeles, Chicago, or Cairo) or generating a full `20 × 19 = 380` matrix — rejected so DST conversions are calendar-exact year-round via `Intl.DateTimeFormat` and only the exact `76` hub-and-spoke routes exist.

## DEC-033 — Engine Step 18: 74 Currency Converters on Existing Template & Shell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **20-Currency Live-Rate Model (NEVER Fixed Rates):**
  - **Hubs (`2`):** `USD` (US Dollar), `PKR` (Pakistani Rupee).
  - **Spokes (`18`):** `EUR` (Euro), `GBP` (British Pound), `INR` (Indian Rupee), `AED` (UAE Dirham), `AUD` (Australian Dollar), `BDT` (Bangladeshi Taka), `BRL` (Brazilian Real), `CAD` (Canadian Dollar), `CHF` (Swiss Franc), `CNY` (Chinese Yuan), `IDR` (Indonesian Rupiah), `JPY` (Japanese Yen), `KRW` (South Korean Won), `MXN` (Mexican Peso), `RUB` (Russian Ruble), `SAR` (Saudi Riyal), `TRY` (Turkish Lira), `ZAR` (South African Rand).
  - **Primary Live Source:** Server-side Express route calling the `@google/genai` SDK (`gemini-4-hydrogen`) with Google Search grounding (`googleSearch`) using `process.env.GEMINI_API_KEY` (zero hardcoded keys, zero UI key prompts).
  - **Fallback Live Source:** Free public no-key exchange rate feed (`https://open.er-api.com/v6/latest/USD`) whenever `GEMINI_API_KEY` is absent, unreachable, or fails rate-table validation.
  - **Daily Caching, Manual Override & Offline Stale Transparency:** Browser caches the live `USD`-base rate table in `localStorage` once per calendar day (`isStale: false` when matched to today's date online). If offline (`navigator.onLine === false`) or network fails, the browser displays the last cached rate with an explicit **Offline / Stale cached rate** notice (never presented as live). Every Currency page shows the rate used, source, date/time, and a manual rate override field. User-entered amounts never leave the device (`0 B` user amount uploaded; only public currency rate table is requested).
- **Strict 74-Pair Hub-and-Spoke Batch (NOT a 20 × 19 Matrix):**
  - `USD ↔ each of the 18 spokes` (`36` tools) + `PKR ↔ each of the 18 spokes` (`36` tools) + `USD -> PKR` (`1`) + `PKR -> USD` (`1`) = `74` tools generated under `src/tools/currency/index.ts` routed at `/<locale>/currency/<from>-to-<to>-converter/`.
  - Strictly excludes any pair between two non-hub currencies (e.g., `eur-to-gbp-converter`, `inr-to-aed-converter`, `jpy-to-eur-converter`).
- **Scale & Admin Tracking:** Brings total live tools to `2,079 + 74 = 2,153` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Hardcoding static currency rates in unit tables or generating all `380` cross-pairs — rejected because exchange rates fluctuate daily (fixed rates mislead users) and only the `74` hub-and-spoke USD/PKR pairs are specified.

## DEC-034 — Engine Step 19: 72 Unit Conversion — Paper Size Converters on Existing Template & Shell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `createUnitConverterTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **9-Size Definition-Area Paper Table (`base = square metre`; `value × factor(from) ÷ factor(to)`):**
  - **ISO A-series (exact fractions of `1 m²`, halving each step; NOT multiplied from rounded mm):** `A0 (1)`, `A1 (0.5)`, `A2 (0.25)`, `A3 (0.125)`, `A4 (0.0625)`, `A5 (0.03125)`.
  - **North American US sizes (exact inches × `25.4 mm/in` squared):** `Letter (0.06032246)`, `Legal (0.07677404)`, `Tabloid (0.12064492)`.
  - **Dimensions shown on every page (mm & inches):** `A0 841 × 1189 mm (33.1 × 46.8 in)`, `A1 594 × 841 mm (23.4 × 33.1 in)`, `A2 420 × 594 mm (16.5 × 23.4 in)`, `A3 297 × 420 mm (11.7 × 16.5 in)`, `A4 210 × 297 mm (8.3 × 11.7 in)`, `A5 148 × 210 mm (5.8 × 8.3 in)`, `Letter 215.9 × 279.4 mm (8.5 × 11 in)`, `Legal 215.9 × 355.6 mm (8.5 × 14 in)`, `Tabloid 279.4 × 431.8 mm (11 × 17 in)`.
- **Full `9 × 8 = 72` Batch Generation:**
  - Generates all `72` ordered pair tools under `src/tools/unit-conversion-paper-size/index.ts` routed at `/<locale>/unit-conversion-paper-size/<size>-paper-size-to-<size>-paper-size-converter/` (`a0-paper-size-to-a4-paper-size-converter`, `letter-paper-size-to-tabloid-paper-size-converter`, `a4-paper-size-to-a5-paper-size-converter`, `legal-paper-size-to-letter-paper-size-converter`, etc.).
- **Scale & Admin Tracking:** Brings total live tools to `2,153 + 72 = 2,225` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Computing A-series areas by multiplying rounded whole-millimetre dimensions (which introduces ~0.008–0.1% ISO rounding drift such that `1 A0 ≠ 16 A4` exactly) — rejected so exact ISO A0 `1 m²` definition fractions apply (`1 A0 = 16 A4` exact).

## DEC-035 — Engine Step 20: 70 Electric Current Conversion Tools on Existing Template & Shell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **10-Unit Electric Current Table (`base = Ampere`; `value × factor(from) ÷ factor(to)`):**
  - `Ampere (1)`, `Milliampere (0.001)`, `Microampere (0.000001)`, `Nanoampere (0.000000001)`, `Kiloampere (1000)`, `Abampere (10)`, `Biot (10)`, `Statampere (0.00000000033356409519815205)`, `Franklin per Second (0.00000000033356409519815205)`, `Gilbert (0.795774715)`.
  - **Conventions & Disambiguation Notes:**
    - `1 A = 2,997,924,580 Statampere` exact (`1 Statampere = 3.3356409519815205e-10 A`).
    - `Biot = Abampere` (`10 A`, kept as distinct named entries without merging).
    - `Statampere = Franklin per Second` (`3.3356409519815205e-10 A`, kept as distinct named entries without merging).
    - `Gilbert (Gi)` is strictly a CGS magnetomotive-force unit listed at the conventional converter equivalence `0.795774715 A` (`10 / 4π A`), labeled explicitly in tool summaries and converter notices.
- **Strict Asymmetric 70-Pair CSV Batch (NOT a 90-Pair Matrix):**
  - **5 FULL units (convert to all 9 others = `5 × 9 = 45`):** `Statampere`, `Nanoampere`, `Gilbert`, `Franklin per Second`, `Biot`.
  - **5 PARTIAL units (convert ONLY to the 5 FULL units = `5 × 5 = 25`):** `Ampere`, `Milliampere`, `Microampere`, `Kiloampere`, `Abampere`.
  - Generated under `src/tools/electric-current/index.ts` routed at `/<locale>/electric-current/<from>-to-<to>-converter/` (`ampere-to-nanoampere-converter`, `ampere-to-statampere-converter`, `statampere-to-milliampere-converter`, `biot-to-kiloampere-converter`, `biot-to-ampere-converter`, `biot-to-abampere-converter`, etc.).
  - Strictly excludes ALL `20` pairs between two PARTIAL units (`ampere-to-milliampere-converter`, `ampere-to-kiloampere-converter`, `kiloampere-to-ampere-converter`, `microampere-to-milliampere-converter`, etc.), which belong to a separate future `Unit Conversion — Electric Current` step.
- **Scale & Admin Tracking:** Brings total live tools to `2,225 + 70 = 2,295` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size + `70` Electric Current Conversion) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Building all `90` (`10 × 9`) pairs or merging `Biot`/`Abampere` and `Statampere`/`Franklin per Second` — rejected because the partial↔partial pairs belong to a separate step and the distinct unit names are required in slugs and UI.

## DEC-036 — Engine Step 21: 90 Data Format Conversion Tools on Existing Engine + New FormatConverterShell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero new registry, and zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched) — reuses `defineTool()`, `tv`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and adds `FormatConverterShell` (`layout: 'format-converter'`) with paste-text input, local `FileReader` upload (`0 B` uploaded), converted output, copy button, and local Blob download (`<slug>.<ext>`).
- **10 Data Formats (`10 × 9 = 90` Full Matrix):**
  - `JSON (.json)`, `CSV (.csv)`, `TSV (.tsv)`, `XML (.xml)`, `YAML (.yaml)`, `TOML (.toml)`, `SQL (.sql)`, `HTML (.html)`, `MD (.md)`, `TXT (.txt)`.
- **Pinned Format Conventions:**
  - **XML:** Root element is always `<root>` (e.g. `{"name":"Zainab"}` → `<root><name>Zainab</name></root>`); array items use `<item>`.
  - **SQL:** Table is always `data` with `INSERT INTO data (col1, col2) VALUES ('v1', 'v2');` statements.
  - **CSV / TSV:** RFC-4180 compliant parsing; values remain **strings** in JSON output (never auto-cast to numbers/booleans).
  - **YAML:** 2-space indent via `js-yaml` (`{ indent: 2, lineWidth: -1, noRefs: true }`).
  - **TOML:** Standards-compliant TOML 1.0 via `smol-toml` (`[[rows]]` wrapper when root value is a list).
  - **HTML:** `JSON → HTML` renders an HTML `<table>` (`<thead>` from keys, `<tbody>` rows); `HTML → ...` parses `<table>` headers & rows cleanly.
  - **TXT ↔ MD:** Direct text passthrough (same content, target file extension `.md` / `.txt`).
  - **Error Safety:** Invalid/empty input returns a clear bilingual validation error — never crashes and never silently outputs fabricated data.
- **Scale & Admin Tracking:** Brings total live tools to `2,295 + 90 = 2,385` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size + `70` Electric Current Conversion + `90` Data Format Conversion) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Hand-writing fragile regex YAML/TOML parsers or running conversions via backend routes — rejected because bundled browser-side `js-yaml` + `smol-toml` handle full spec syntax offline with `0 B` uploaded.

## DEC-037 — Engine Step 22: 56 Unit Conversion — Frequency Tools on Existing Template & Shell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched), and zero per-tool UI components — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **8-Unit Frequency Table (`base = Hertz`; `value × factor(from) ÷ factor(to)`):**
  - `Hertz (1)`, `Kilohertz (1000)`, `Megahertz (1000000)`, `Gigahertz (1000000000)`, `Terahertz (1000000000000)`, `RPM (0.016666666666666666)`, `Radians per Second (0.15915494309189535)`, `Degrees per Second (0.0027777777777777778)`.
- **Scientific & Angular-Frequency Conventions Stated Explicitly:**
  - `1 RPM = 1/60 Hz` exact (`60 RPM = 1 Hz`).
  - `1 Radian per Second = 1/(2π) Hz` exact (`1 Hz = 6.283185307179586 rad/s`).
  - `1 Degree per Second = 1/360 Hz` exact (`360 °/s = 1 Hz`).
  - Every converter page involving `RPM`, `Radians per Second`, or `Degrees per Second` explicitly labels them as angular-frequency units with their exact Hertz equivalences in `EngineToolShell.tsx` (interactive notice + `<noscript>` fallback) and tool metadata summaries (EN + اردو).
- **Full `8 × 7 = 56` Batch Generation:**
  - Generates all `56` ordered pair tools under `src/tools/unit-conversion-frequency/index.ts` routed at `/<locale>/unit-conversion-frequency/<from>-to-<to>-converter/` using exact CSV unit names (`hertz-to-kilohertz-converter`, `kilohertz-to-megahertz-converter`, `hertz-to-rpm-converter`, `rpm-to-hertz-converter`, `radians-per-second-to-degrees-per-second-converter`, etc.) with EN + اردو labels and English + Roman Urdu search (`"hertz to kilohertz"`, `"rpm to hertz"`, `"frequency badlo"`, `"megahertz to gigahertz"`).
- **Scale & Admin Tracking:** Brings total live tools to `2,385 + 56 = 2,441` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size + `70` Electric Current Conversion + `90` Data Format Conversion + `56` Unit Conversion — Frequency) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Creating separate angular-frequency converter UIs or rounded `RPM`/`rad/s`/`deg/s` approximations — rejected because exact IEEE-754 base factors on the shared Unit Converter template produce exact reciprocal relations across all 56 pages cleanly.

## DEC-038 — Engine Step 23: 56 Unit Conversion — Temperature Tools (Formula Mode) on Existing Template & Shell (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero new registry, and zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and the single shared `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL), adding **formula mode** (`toCelsius()` / `fromCelsius()` via `toBase` / `fromBase` in `convertUnitValue()`) cleanly inside the existing unit converter engine.
- **8-Unit Temperature Table (Formula Mode via Celsius — NEVER Pure Factors):**
  - `Celsius`: `toCelsius(C) = C`; `fromCelsius(C) = C`
  - `Fahrenheit`: `toCelsius(F) = (F − 32) × 5/9`; `fromCelsius(C) = C × 9/5 + 32`
  - `Kelvin`: `toCelsius(K) = K − 273.15`; `fromCelsius(C) = C + 273.15`
  - `Rankine`: `toCelsius(R) = (R × 5/9) − 273.15`; `fromCelsius(C) = (C + 273.15) × 9/5`
  - `Reaumur`: `toCelsius(Ré) = Ré × 5/4`; `fromCelsius(C) = C × 4/5`
  - `Delisle`: `toCelsius(De) = 100 − De × 2/3`; `fromCelsius(C) = (100 − C) × 3/2` (**reversed scale** — hotter means a smaller number: `100°C = 0°De`, `0°C = 150°De`)
  - `Newton`: `toCelsius(N) = N × 100/33`; `fromCelsius(C) = C × 33/100`
  - `Romer`: `toCelsius(Rø) = (Rø − 7.5) × 40/21`; `fromCelsius(C) = C × 21/40 + 7.5`
- **Physical & Mathematical Conventions Stated Explicitly:**
  - Every page displays its exact forward and inverse conversion formulas (`formulaText` / `inverseFormulaText`) rather than a linear multiplier.
  - Absolute zero (`−273.15°C = 0 K = 0°R`) is explicitly noted on every **Kelvin** and **Rankine** page (EN + اردو).
  - The reversed direction of the **Delisle** scale (`100°C = 0°De`, `0°C = 150°De`) is preserved as defined and explicitly documented on every Delisle page (EN + اردو).
- **Full `8 × 7 = 56` Batch Generation:**
  - Generates all `56` ordered pair tools under `src/tools/unit-conversion-temperature/index.ts` routed at `/<locale>/unit-conversion-temperature/<from>-to-<to>-converter/` (`celsius-to-fahrenheit-converter`, `fahrenheit-to-celsius-converter`, `celsius-to-kelvin-converter`, `kelvin-to-rankine-converter`, `celsius-to-delisle-converter`, etc.) with EN + اردو labels and English + Roman Urdu search (`"celsius to fahrenheit"`, `"temperature badlo"`, `"kelvin to celsius"`, `"fahrenheit to celsius"`).
- **Scale & Admin Tracking:** Brings total live tools to `2,441 + 56 = 2,497` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size + `70` Electric Current Conversion + `90` Data Format Conversion + `56` Unit Conversion — Frequency + `56` Unit Conversion — Temperature) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Multiplying temperature values by pure factors (which breaks whenever scale zeros differ, e.g. `°F ≠ °C × 1.8`) or building a separate temperature converter shell — rejected because adding `toBase`/`fromBase` formula hooks to the existing template handles all 8 affine/reversed scales uniformly with zero duplication.

## DEC-039 — Engine Step 24: 56 Unit Conversion — Force Tools on Existing Engine & Template (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero new registry, and zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **8-Unit Force Table (base = Newton `1`; `value × factor(from) ÷ factor(to)`):**
  - `Newton` (`1`)
  - `Kilonewton` (`1000`)
  - `Dyne` (`0.00001`, `1 N = 100,000 dyn` exact)
  - `Pound Force` (`4.4482216152605`, exact `0.45359237 kg × 9.80665 m/s²`)
  - `Ounce Force` (`0.2780138509537812`, exact `Pound Force ÷ 16`)
  - `Poundal` (`0.138254954376`, exact `0.45359237 kg × 0.3048 m/s²` — NOT the wrong `0.138255727795`)
  - `Kilogram Force` (`9.80665`, standard gravity `9.80665 m/s²`)
  - `Ton Force` (`9806.65`, pinned strictly to **metric tonne-force = 1,000 kgf = 9,806.65 N** — NOT US short ton-force `8,896.443230521 N` and NOT UK long ton-force `9,964.01641818352 N`)
- **Required Notices & Formatting:**
  - Every Ton Force page explicitly notes: **"metric tonne-force (1,000 kgf = 9,806.65 N)"** (in metadata summary, `EngineToolShell`, and `<noscript>` fallback), clarifying it is distinct from US short ton-force and UK long ton-force.
  - Template uses `sigDigits = 14` for `unit-conversion-force` so all 14 significant digits of `1 Pound Force = 4.4482216152605 Newton` print accurately without rounding away the trailing `05` while `1 ÷ 0.00001` cleanly formats to `100000`.
- **Full `8 × 7 = 56` Batch Generation:**
  - Generates all `56` ordered pair tools under `src/tools/unit-conversion-force/index.ts` routed at `/<locale>/unit-conversion-frequency/`-pattern `/<locale>/unit-conversion-force/<from>-to-<to>-converter/` (`newton-to-kilonewton-converter`, `kilonewton-to-newton-converter`, `newton-to-pound-force-converter`, `pound-force-to-kilogram-force-converter`, `ton-force-to-newton-converter`, `poundal-to-newton-converter`, `newton-to-dyne-converter`, etc.) with EN + اردو labels and English + Roman Urdu search (`"newton to kilonewton"`, `"force badlo"`, `"pound force to newton"`, `"kilogram force to newton"`).
- **Scale & Admin Tracking:** Brings total live tools to `2,497 + 56 = 2,553` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size + `70` Electric Current Conversion + `90` Data Format Conversion + `56` Unit Conversion — Frequency + `56` Unit Conversion — Temperature + `56` Unit Conversion — Force) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Allowing ambiguous US short or UK long ton-force conventions or the erroneous `0.138255727795` poundal constant — rejected in favor of exact SI-derived definitions (`9,806.65 N` metric tonne-force, `4.4482216152605 N` lbf, `0.138254954376 N` pdl) with explicit Ton Force page notices.

## DEC-040 — Engine Step 25: 56 Unit Conversion — Density Tools on Existing Engine & Template (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero new registry, and zero theme changes (existing OmniForge Cyber-Obsidian theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` (`Dial 1` still workspace, `--tv-*` tokens, `0 B` Trust Gauge, EN + اردو RTL).
- **8-Unit Density Table (base = kg per Cubic Meter `1`; `value × factor(from) ÷ factor(to)`):**
  - `kg per Cubic Meter` (`1`)
  - `g per Cubic Centimeter` (`1000`)
  - `g per Liter` (`1`, numerically equal to `1 kg/m³` — kept strictly separate from `kg per Cubic Meter`)
  - `kg per Liter` (`1000`)
  - `lb per Cubic Foot` (`16.01846337396014`)
  - `lb per Gallon` (`119.82642731689663`, pinned strictly to **US gallon `3.785411784 L`** — NOT imperial gallon `99.7763726631017 kg/m³`)
  - `oz per Cubic Inch` (`1729.9940443876953`)
  - `slug per Cubic Foot` (`515.3788183929714`, imperial mass-density unit `1 slug = 14.5939029372 kg`)
- **Required Notices & Precision:**
  - Every `lb per Gallon` page explicitly notes `"US gallon (3.785411784 L)"` (in metadata summary, `EngineToolShell`, and `<noscript>` fallback), clarifying it does not use the UK imperial gallon.
  - Every `slug per Cubic Foot` page explicitly labels it as the **imperial** mass-density unit (`1 slug = 14.5939029372 kg`).
  - `g per Liter` and `kg per Cubic Meter` remain distinct separate units & tools (`1 g/L = 1 kg/m³`).
  - Template uses `sigDigits = 17` for `unit-conversion-density` so IEEE-754 density factors (`119.82642731689663`, `1729.9940443876953`, `16.01846337396014`) render without rounding away trailing digits.
- **Full `8 × 7 = 56` Batch Generation:**
  - Generates all `56` ordered pair tools under `src/tools/unit-conversion-density/index.ts` routed at `/<locale>/unit-conversion-density/<from>-to-<to>-converter/` (`kg-per-cubic-meter-to-g-per-cubic-centimeter-converter`, `g-per-cubic-centimeter-to-kg-per-cubic-meter-converter`, `lb-per-gallon-to-kg-per-cubic-meter-converter`, `oz-per-cubic-inch-to-slug-per-cubic-foot-converter`, etc.) with EN + اردو labels and English + Roman Urdu search (`"kg per cubic meter to g per cubic centimeter"`, `"density badlo"`, `"lb per gallon to kg per cubic meter"`, `"g per liter to kg per cubic meter"`).
- **Scale & Admin Tracking:** Brings total live tools to `2,553 + 56 = 2,609` (`17` core + `132` Length + `182` Volume + `182` Data Transfer Rate + `182` Colour + `154` Angle + `132` Time + `132` Pressure + `132` Mass & Weight + `132` Energy + `132` Data Storage + `90` Speed + `90` Power + `90` Area + `90` Torque + `56` Unit Conversion — Torque + `78` Luminance Conversion + `76` Time Zone Conversion + `74` Currency Conversion + `72` Unit Conversion — Paper Size + `70` Electric Current Conversion + `90` Data Format Conversion + `56` Unit Conversion — Frequency + `56` Unit Conversion — Temperature + `56` Unit Conversion — Force + `56` Unit Conversion — Density) in `/admin` **Build Progress**, `/slice1-manifest.json`, and `/sitemap.xml`.
- **Rejected Alternative:** Substituting UK imperial gallon for `lb per Gallon` (`99.776...`), merging `g per Liter` into `kg per Cubic Meter`, or truncating 17-digit IEEE-754 density factors — rejected to keep exact SI/US/imperial physical conventions explicit and accurate.

## DEC-041 — Language Step 1: Hindi (hi) Draft Locale Scaffold, Homepage & Word Counter (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Scope & Rationale:**
  1. **Locale Scaffold (`hi`, LTR):** Added Hindi (`हिन्दी`, `hi`) as a new DRAFT locale alongside English and Urdu. Hindi is LTR (`dir="ltr"`), preserving existing OmniForge Cyber-Obsidian theme (`--tv-*`) and layout without RTL mirroring. Switching language via header/footer preserves the exact same page, category, filters, and query parameters (`window.location.search` + `hash`), never force-redirecting by IP.
  2. **Fonts & Formatting:** Loaded Google Font `Noto Sans Devanagari` in `index.html`, defined `--tv-font-devanagari` in `src/styles/tokens.css`, and configured `html[lang="hi"]` typographic rules in `src/index.css`. Numbers and dates formatted via ICU / `Intl.NumberFormat('hi-IN')` from raw values (`rules.md` §E10).
  3. **What Got Translated:** Homepage UI, category taxonomy labels, task search vocabulary, and the Word Counter page at `/hi/word-counter/` (title, description, labels, buttons, FAQs, report box, result labels in Hindi using `analyzeText()` with Devanagari sentence boundary danda `।` / `॥`). All other 2,608 untranslated tools show a visible local notice `"अभी तक अनुवादित नहीं — अंग्रेज़ी में दिखाया जा रहा है (Not yet translated — showing English)"` (§E7), while tool names remain untranslated (§E9).
  4. **Search (`§E11`):** Per-language tokenizer & diacritic/nukta normalization supporting Devanagari (`"शब्द गिनें"`, `"शब्द गिनना"`) and Roman/Hinglish (`"shabd ginna"`, `"shabd gino"`, `"word counter hindi me"`) ranking the Word Counter `#1`, while English and Roman Urdu queries still rank their tools `#1`.
  5. **Honest Labelling (`§E2/E3/E8/E12`):** Every `/hi/` page displays a Draft machine-translation notice (`"मशीन से अनुवादित — त्रुटि की रिपोर्ट करें · Machine-translated — report an error"`), includes `<meta name="robots" content="noindex, nofollow" />`, excludes `/hi/` from `hreflang` sets and `/sitemap.xml`, and never claims Hindi is Level-A supported.
  6. **Scale & Integrity:** Tracker total remains exactly at `2,609` tools. Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-042 — Engine Step 26: 56 Unit Conversion — Flow Rate Tools on Existing Engine & Template (2026-12-01)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero new engine architecture, zero new UI shells, and zero theme changes (`slate-blue` / `--tv-*` preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` (`Dial 1` still workspace, `0 B` Trust Gauge, EN + اردو RTL).
- **8-Unit Flow Rate Table (base = Cubic Meters per Second `1`; `value × factor(from) ÷ factor(to)`):**
  - `Cubic Meters per Second` (`1`), `Liters per Second` (`0.001`), `Liters per Minute` (`0.000016666666666666667`), `Milliliters per Second` (`0.000001`), `Cubic Feet per Second` (`0.028316846592`), `Cubic Feet per Minute` (`0.0004719474432`), `Gallons per Minute` (`0.0000630901964`, US gallon = `3.785411784 L`), `Barrels per Day` (`0.0000018401307283333331`, oil barrel = `42` US gallons = `158.987294928 L` exact).
- **Scale:** Full `8 × 7 = 56` ordered matrix under `src/tools/unit-conversion-flow-rate/index.ts`, bringing total live tools to `2,609 + 56 = 2,665` (`17` core + `2,648` engine tools across 26 engine categories).

## DEC-043 — Language Step 2: Arabic (ar) Draft RTL Locale Scaffold, Hindi (hi) Draft Menu Parity & Word Counter (2026-12-02)
- **Approved by Owner / Admin:** Zainab Fatima
- **Scope & Rationale:**
  1. **Locale Scaffold (`ar` RTL + `hi` LTR Draft Parity):** Added Arabic (`العربية`, `ar`) as a full RTL Draft locale (`lang="ar"`, `dir="rtl"`, CSS logical properties, direction-implying `<ArrowLeft>` / chevron mirroring via `isRtlLang(lang)`, bidi-isolated numbers/URLs/code/email inputs, `Noto Naskh Arabic` font, `Intl.NumberFormat('ar')` ICU formatting) alongside `en` (`LTR`), `ur` (`RTL`), and `hi` (`LTR`). Fixed the language selector menu & footer so both `हिन्दी` (`hi`) and `العربية` (`ar`) are actively selectable with an honest **Draft** badge (not Soon/disabled), updating the language summary to **`2 Live · 2 Draft · 26 Soon`** (localized across EN/UR/HI/AR). Language switching re-renders the exact active tool/category/filter route preserving `window.location.search` and `hash`, with zero IP auto-redirects.
  2. **Translated Scope (`Homepage` + `Word Counter` Only):** Translated homepage UI (header, hero, search box, popular chips, trust gauge, keyboard shortcuts, 3D seal labels, footer), all 31 category taxonomy labels (`TOOL_FILTER_CATEGORIES`), search task/script vocabulary, and the Word Counter page at `/ar/word-counter/` (plus parity checks for `/hi/word-counter/`). All remaining `2,664` tools stay EN/UR per `§E9`, fall back cleanly via `loc(..., lang)`, and display a visible localized `"not yet translated — showing English"` banner (`rules.md §E7`) across workspaces, `EngineToolShell`, and `FormatConverterShell`.
  3. **Search (`§E11`):** Arabic diacritic/tashkeel-insensitive and orthographic normalization (`أ/إ/آ -> ا`, `ى -> ي`, `ة -> ه`) plus Devanagari nukta normalization finds `word-counter` `#1` for `"عد الكلمات"`, `"عدّ الكلمات"`, `"عداد الكلمات"`, `"adad al-kalimat"`, `"word counter arabic"`, `"शब्द गिनें"`, `"shabd ginna"`, `"word counter hindi me"`, `"alfaz ginti"`, `"گنتی"`, and `"word counter"`.
  4. **Honest Draft Labelling & SEO (`§E2/E3/E8/E12`):** Every `/ar/` and `/hi/` route displays a localized `"Machine-translated — report an error"` draft notice with a working report action, sets `<meta name="robots" content="noindex, nofollow" />`, avoids any claim of `"Arabic supported"` / `"Hindi supported"`, and omits `/ar/` and `/hi/` from `hreflang` sets and `server.ts` `/sitemap.xml`.
  5. **Scale & Integrity:** Preserves all `2,665` live tools and existing visual theme untouched. Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-044 — Language Step 3: Bengali (bn) Draft LTR Locale Scaffold, Homepage & Word Counter (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Scope & Rationale:**
  1. **Locale Scaffold (`bn`, LTR):** Added Bengali (`বাংলা`, `bn`) as a Draft LTR locale (`lang="bn"`, `dir="ltr"`, zero RTL mirroring) alongside `en` (Live LTR), `ur` (Live RTL), `ar` (Draft RTL), and `hi` (Draft LTR). Language menu and footer summary updated to **`2 Live · 3 Draft · 25 Soon`** (localized across EN/UR/AR/HI/BN) with `বাংলা` selectable and carrying an honest **Draft** badge (never `Soon`). Selecting `বাংলা` opens the exact active route under `/bn/` preserving category, filters, query string, and hash, with zero IP auto-redirects and zero flag icons.
  2. **Fonts & ICU Formatting:** Loaded Google Font `Noto Sans Bengali` in `index.html`, defined `--tv-font-bengali` in `src/styles/tokens.css`, and added `html[lang="bn"]` typographic rules in `src/index.css`. Formatted numbers, counts, and durations via ICU / `Intl.NumberFormat('bn-BD')` from raw values (`rules.md` §E10).
  3. **Translated Scope (`Homepage` + `Word Counter` Only):** Translated homepage UI (`Header`, `Footer`, `HomepageBench`, `TrustGauge`, `GoldCube3D`, `BackToTopRing`, `CommandSearchModal`, `KeyboardShortcutsModal`, `ToolFlowChrome`), all 31 category taxonomy labels (`TOOL_FILTER_CATEGORIES`), search vocabulary, and the Word Counter page at `/bn/word-counter/` (title, 1-line summary, controls, buttons, FAQs, report box, result labels). Verified Bengali Word Counter sample (`"প্রতিদিনের টুল, দ্রুত এবং সবসময় ফ্রি।"` -> `6` words / `38` chars w/ spaces / `33` w/o spaces / `1` sentence / `102` UTF-8 bytes using Bengali danda `।`). All remaining `2,664` tools stay in their existing languages with clean English fallback via `loc(..., lang)` and a visible localized `"not yet translated — showing English"` banner (`rules.md §E7`), never translating or inventing tool names (`§E9`).
  4. **Search (`§E11`):** Bengali script & Roman/Banglish transliteration (`"শব্দ গণনা"`, `"শব্দ কাউন্টার"`, `"shobdo gonona"`, `"word counter bengali"`) rank Word Counter `#1`, with Bengali nukta/ZWJ normalization (`[\u09BC\u200C\u200D]`), while existing `"alfaz ginti"`, `"shabd ginna"`, `"adad al-kalimat"`, and `"hex to rgb"` queries continue ranking `#1`.
  5. **Honest Draft Labelling & SEO (`§E2/E3/E8/E12`):** Every `/bn/` page displays `"মেশিন-অনুবাদিত — ত্রুটির রিপোর্ট করুন (Machine-translated — report an error)"` with a working error report action, carries `<meta name="robots" content="noindex, nofollow" />`, never claims Bengali is supported beyond Word Counter, and excludes `/bn/` from `hreflang` sets and `server.ts` `/sitemap.xml`.
  6. **Scale & Integrity:** Preserves all `2,665` live tools (`17` core + `2,648` engine converters) and the existing theme untouched. Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-045 — Engine Step 27: 42 Unit Conversion — Screen Size Tools on Existing Engine & Template (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,665` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **7-Unit Screen Size Table (`7 × 6 = 42` ordered pairs; base = `Inches Screen Size` `1`; stated assumptions: `96 DPI` and `16px` root font size):**
  - `Inches Screen Size` (`in`, `1`)
  - `Centimeters Screen Size` (`cm`, `1 / 2.54`) — `1 inch = 2.54 cm`
  - `Pixels Screen Size` (`px`, `1 / 96`) — `1 inch = 96 px` (`96 DPI`)
  - `Points Screen Size` (`pt`, `1 / 72`) — `1 inch = 72 pt`
  - `Picas Screen Size` (`pc`, `1 / 6`) — `1 inch = 6 picas` (`72 pt = 6 picas`)
  - `Em Screen Size` (`em`, `1 / 6`) — `1 inch = 6 em` (`1 em = 16 px` at `16px` root font size)
  - `Rem Screen Size` (`rem`, `1 / 6`) — `1 inch = 6 rem` (`1 rem = 16 px` at `16px` root font size)
- **Mandatory Page Caveats & Relative-Unit Notice:** Every Screen Size converter page (`summary` + `EngineToolShell` callout & `<noscript>` fallback) explicitly states the stated assumptions (**96 DPI** and **16px root font size**) and clarifies that **px, em, and rem are relative CSS/typographic units, not physical screen size**.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,665 + 42 = 2,707` (`17` core + `2,690` engine tools across `27` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-046 — Engine Step 28: 30 Unit Conversion — Acceleration Tools on Existing Engine & Template (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,707` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Acceleration Table (`6 × 5 = 30` ordered pairs; base = `Meters per Second Squared` `1`):**
  - `Meters per Second Squared` (`m/s²`, `1`)
  - `Feet per Second Squared` (`ft/s²`, `0.3048` exact)
  - `g-force` (`g`, `9.80665` exact standard gravity)
  - `Gal` (`Gal`, `0.01` exact — `100 Gal = 1 m/s²`)
  - `Kilometers per Hour per Second` (`km/h/s`, `1000 / 3600` = `0.2777777777777778` — `3.6 km/h/s = 1 m/s²`)
  - `Miles per Hour per Second` (`mph/s`, `0.44704` exact)
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,707 + 30 = 2,737` (`17` core + `2,720` engine tools across `28` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-047 — Engine Step 29: 30 Unit Conversion — Capacitance Tools on Existing Engine & Template (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,737` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Capacitance Table (`6 × 5 = 30` ordered pairs; base = `Farad` `1`):**
  - `Farad` (`F`, `1`)
  - `Millifarad` (`mF`, `1e-3`)
  - `Microfarad` (`µF`, `1e-6`)
  - `Nanofarad` (`nF`, `1e-9`)
  - `Picofarad` (`pF`, `1e-12`)
  - `Abfarad` (`abF`, `1e9` — `1 abF = 10⁹ F`)
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,737 + 30 = 2,767` (`17` core + `2,750` engine tools across `29` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-048 — Engine Step 30: 30 Unit Conversion — Dynamic Viscosity Tools on Existing Engine & Template (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,767` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Dynamic Viscosity Table (`6 × 5 = 30` ordered pairs; base = `Pascal Second` `1 Pa·s`):**
  - `Pascal Second` (`Pa·s`, `1`)
  - `Millipascal Second` (`mPa·s`, `1e-3` = `0.001`)
  - `Centipoise` (`cP`, `1e-3` = `0.001` — numerically equal to `mPa·s`, kept strictly separate with dedicated `millipascal-second-to-centipoise-converter` and `centipoise-to-millipascal-second-converter` pages, never merged)
  - `Poise` (`P`, `0.1`)
  - `Pound per Foot Second` (`lb/(ft·s)`, `0.45359237 / 0.3048` = `1.4881639435695538 Pa·s`, since `1 lb = 0.45359237 kg` and `1 ft = 0.3048 m`)
  - `Poundal Second per sq ft` (`pdl·s/ft²`, `0.138254954376 / 0.09290304` = `0.45359237 / 0.3048` = `1.4881639435695538 Pa·s` — verified dimensionally and numerically from `1 poundal = 0.138254954376 N` and `1 ft² = 0.09290304 m²`, identical to `1 lb/(ft·s)` because `1 pdl = 1 lb·ft/s²`, NOT `0.00148816...`; kept strictly separate from `lb/(ft·s)` with dedicated pages)
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,767 + 30 = 2,797` (`17` core + `2,780` engine tools across `30` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-049 — Engine Step 31: 30 Unit Conversion — Electric Charge Tools on Existing Engine & Template (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,797` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Electric Charge Table (`6 × 5 = 30` ordered pairs; base = `Coulomb` `1 C`):**
  - `Coulomb` (`C`, `1`)
  - `Millicoulomb` (`mC`, `1e-3` = `0.001`)
  - `Microcoulomb` (`µC`, `1e-6` = `0.000001`)
  - `Ampere Hour` (`Ah`, `3600` — `1 Ah = 3,600 C`)
  - `Milliampere Hour` (`mAh`, `3.6` — `1 Ah = 1,000 mAh`)
  - `Franklin` (`Fr`, `1 / 2997924580` = `3.33564095198152e-10 C` — CGS-ESU statcoulomb, `1 C = 2,997,924,580 Fr`, consistent with Step 20's `Franklin per Second` / `Statampere`)
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,797 + 30 = 2,827` (`17` core + `2,810` engine tools across `31` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-050 — Engine Step 32: 30 Unit Conversion — Magnetic Flux Tools on Existing Engine & Template (2026-12-10)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,827` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Magnetic Flux Table (`6 × 5 = 30` ordered pairs; base = `Weber` `1 Wb`):**
  - `Weber` (`Wb`, `1`)
  - `Milliweber` (`mWb`, `1e-3` = `0.001 Wb`)
  - `Maxwell` (`Mx`, `1e-8` Wb — CGS-EMU magnetic flux unit; kept strictly separate from `Gauss sq cm` with dedicated `maxwell-to-gauss-sq-cm-converter` and `gauss-sq-cm-to-maxwell-converter` pages, never merged)
  - `Volt Second` (`V·s`, `1` — equivalent SI definition of `1 Wb`, kept strictly separate)
  - `Tesla sq Meter` (`T·m²`, `1` — equivalent SI definition of `1 Wb`, kept strictly separate)
  - `Gauss sq cm` (`G·cm²`, `1e-8` Wb — numerically equal to `1 Mx = 10⁻⁸ Wb`, kept strictly separate, never merged)
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,827 + 30 = 2,857` (`17` core + `2,840` engine tools across `32` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-051 — Engine Step 33: 30 Unit Conversion — Mass Flow Rate Tools on Existing Engine & Template (2026-12-11)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,857` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Mass Flow Rate Table (`6 × 5 = 30` ordered pairs; base = `kg per Second` `1 kg/s`):**
  - `kg per Second` (`kg/s`, `1`)
  - `g per Second` (`g/s`, `0.001`)
  - `lb per Second` (`lb/s`, `0.45359237`)
  - `Tonnes per Hour` (`t/h`, `1000 / 3600` = `0.2777777777777778 kg/s`)
  - `kg per Hour` (`kg/h`, `1 / 3600` = `0.0002777777777777778 kg/s`)
  - `lb per Hour` (`lb/h`, `0.45359237 / 3600` = `0.00012599788055555556 kg/s`)
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,857 + 30 = 2,887` (`17` core + `2,870` engine tools across `33` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-052 — Engine Step 34: 30 Unit Conversion — Electric Voltage Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,887` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Electric Voltage Table (`6 × 5 = 30` ordered pairs; base = `Volt` `1 V`):**
  - `Volt` (`V`, `1`)
  - `Millivolt` (`mV`, `0.001`)
  - `Microvolt` (`µV`, `0.000001`)
  - `Kilovolt` (`kV`, `1000`)
  - `Megavolt` (`MV`, `1000000`)
  - `Abvolt` (`abV`, `0.00000001` — `1 abvolt = 10^-8 volt` exactly, CGS electromagnetic unit)
- **Scope Note:** Plain voltage only — NOT electron-volts (Energy), NOT volt-seconds (Magnetic Flux), NOT volts per meter (Electric Field); none of those units in this batch.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,887 + 30 = 2,917` (`17` core + `2,900` engine tools across `34` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-053 — Engine Step 35: 30 Unit Conversion — Molar Amount Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,917` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
- **6-Unit Molar Amount Table (`6 × 5 = 30` ordered pairs; base = `Mole` `1 mol`):**
  - `Mole` (`mol`, `1`)
  - `Millimole` (`mmol`, `0.001`)
  - `Micromole` (`µmol`, `0.000001`)
  - `Kilomole` (`kmol`, `1000`)
  - `Pound Mole` (`lb-mol`, `453.59237` — same number of entities as there are grams in one avoirdupois pound, exactly)
  - `Gram Mole` (`g-mol`, `1` — old name for the mole; Mole ↔ Gram Mole is identity, both pages kept because the CSV lists them separately)
- **Scope Note:** Amount of substance only — NOT molar volume, NOT concentration (mol/L); none of those units in this batch.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,917 + 30 = 2,947` (`17` core + `2,930` engine tools across `35` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-054 — Engine Step 36: 30 Unit Conversion — Radiation Dose Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,947` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list — no placeholder/filler tools.
- **6-Unit Radiation Dose Table (`6 × 5 = 30` ordered pairs; base = `Gray` `1 Gy`):**
  - `Gray` (`Gy`, `1`)
  - `Milligray` (`mGy`, `0.001`)
  - `Sievert` (`Sv`, `1`)
  - `Millisievert` (`mSv`, `0.001`)
  - `Rad` (`rad`, `0.01` — `1 Gray = 100 Rad` exactly)
  - `Rem` (`rem`, `0.01` — `1 Sievert = 100 Rem` exactly)
- **Scope Note:** Gray/Rad measure absorbed dose and Sievert/Rem measure equivalent dose — every absorbed ↔ equivalent page shows: "Assumes quality factor 1 — for other radiation types the equivalent dose differs. Not medical advice."
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,947 + 30 = 2,977` (`17` core + `2,960` engine tools across `36` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-055 — Engine Step 37: 30 Unit Conversion — Typography Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`2,977` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list — no placeholder/filler tools.
- **6-Unit Typography Table (`6 × 5 = 30` ordered pairs; base = `Pixel` `1 px`):**
  - `Point` (`pt`, `1.3333333333333333` — `1 Point = 4/3 Pixel`)
  - `Pixel` (`px`, `1`)
  - `Pica` (`pc`, `16` — `1 Pica = 12 Point`)
  - `Em` (`em`, `16`)
  - `Rem` (`rem`, `16`)
  - `Percent` (`%`, `0.16` — `100 Percent = 16 Pixel`)
- **Scope Note:** Standard CSS reference assumptions (`1 Em = 1 Rem = 16 Pixel`); every Em/Rem/Percent page shows: "Assumes a 16px base font size — if your base differs, scale the result." Bare `px`/`pixel`/`point`/`pica`/`em`/`rem` search canonicals now resolve to Typography; explicit `… screen size` queries still resolve to Screen Size.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `2,977 + 30 = 3,007` (`17` core + `2,990` engine tools across `37` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-056 — Engine Step 38: 30 Unit Conversion — Fuel Economy Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,007` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list — no placeholder/filler tools.
- **6-Unit Fuel Economy Table (`6 × 5 = 30` ordered pairs; routed via `Kilometers per Liter` — reciprocal, NEVER a plain factor table):**
  - `Miles per Gallon US` (`mpg (US)`, `× 0.425143707430272` to km/L)
  - `Miles per Gallon UK` (`mpg (UK)`, `× 0.3540061899346471` to km/L)
  - `Kilometers per Liter` (`km/L`, base)
  - `Liters per 100 km` (`L/100km`, `100 ÷ value` to km/L)
  - `Miles per Liter` (`mi/L`, `× 1.609344` to km/L)
  - `Gallons per 100 Miles` (`gal/100mi`, `42.5143707430272 ÷ value` to km/L, US gallons)
- **Scope Note:** US gallon = 3.785411784 L exactly, UK gallon = 4.54609 L exactly, mile = 1.609344 km exactly. Zero/negative input is rejected with a friendly error — never Infinity/NaN. Summaries/formulas state the reciprocal via-km/L route instead of a misleading linear "1 = …" factor.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,007 + 30 = 3,037` (`17` core + `3,020` engine tools across `38` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-057 — Engine Step 39: 20 Unit Conversion — Conductance Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,037` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6139–TV-T-6158) — no placeholder/filler tools.
- **5-Unit Conductance Table (`5 × 4 = 20` ordered pairs; base = `Siemens` `1 S`):**
  - `Siemens` (`S`, `1`)
  - `Millisiemens` (`mS`, `0.001`)
  - `Microsiemens` (`µS`, `0.000001`)
  - `Mho` (`℧`, `1` — `1 mho = 1 siemens` exactly, kept as its own unit)
  - `Kilomho` (`k℧`, `1000`)
- **Scope Note:** Bare `s` / `ms` / `us` are deliberately NOT aliases or search canonicals — they belong to Second / Millisecond / Microsecond (Time); only full unit names (`siemens`, `millisiemens`, `microsiemens`, `mho`, `kilomho`) canonicalize to Conductance.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,037 + 20 = 3,057` (`17` core + `3,040` engine tools across `39` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-058 — Engine Step 40: 20 Unit Conversion — Electric Resistance Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,057` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6367–TV-T-6386) — no placeholder/filler tools.
- **5-Unit Electric Resistance Table (`5 × 4 = 20` ordered pairs; base = `Ohm` `1 Ω`):**
  - `Ohm` (`Ω`, `1`)
  - `Kiloohm` (`kΩ`, `1000`)
  - `Megaohm` (`MΩ`, `1000000`)
  - `Milliohm` (`mΩ`, `0.001`)
  - `Abohm` (`abΩ`, `0.000000001` — `1 abohm = 10^-9 ohm` exactly, CGS electromagnetic unit)
- **Scope Note:** Only full unit names (`ohm`, `kiloohm`, `megaohm`/`megohm`, `milliohm`, `abohm`) canonicalize to Electric Resistance — no bare single-letter symbol canonicals are claimed from existing categories.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,057 + 20 = 3,077` (`17` core + `3,060` engine tools across `40` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-059 — Engine Step 41: 20 Unit Conversion — Inductance Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,077` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6189–TV-T-6208) — no placeholder/filler tools.
- **5-Unit Inductance Table (`5 × 4 = 20` ordered pairs; base = `Henry` `1 H`):**
  - `Henry` (`H`, `1`)
  - `Millihenry` (`mH`, `0.001`)
  - `Microhenry` (`µH`, `0.000001`)
  - `Nanohenry` (`nH`, `0.000000001`)
  - `Abhenry` (`abH`, `0.000000001` — `1 abhenry = 1 nanohenry` exactly, kept as its own unit)
- **Scope Note:** Only full unit names (`henry`, `millihenry`, `microhenry`, `nanohenry`, `abhenry`) canonicalize to Inductance — no bare symbol canonicals claimed.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,077 + 20 = 3,097` (`17` core + `3,080` engine tools across `41` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-060 — Engine Step 42: 20 Unit Conversion — Electric Field Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,097` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6119–TV-T-6138) — no placeholder/filler tools.
- **5-Unit Electric Field Table (`5 × 4 = 20` ordered pairs; base = `Volts per Meter` `1 V/m`):**
  - `Volts per Meter` (`V/m`, `1`)
  - `Kilovolts per Meter` (`kV/m`, `1000`)
  - `Millivolts per Meter` (`mV/m`, `0.001`)
  - `Newtons per Coulomb` (`N/C`, `1` — `1 N/C = 1 V/m` exactly, kept as its own unit)
  - `Statvolt per cm` (`statV/cm`, `29979.2458` — `1 statvolt = 299.792458 V` exactly, per centimetre)
- **Scope Note:** Only full unit phrases canonicalize to Electric Field; bare `volt`/`millivolt`/`kilovolt` remain with Electric Voltage.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,097 + 20 = 3,117` (`17` core + `3,100` engine tools across `42` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-061 — Engine Step 43: 20 Unit Conversion — Wave Number Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,117` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6209–TV-T-6228) — no placeholder/filler tools.
- **5-Unit Wave Number Table (`5 × 4 = 20` ordered pairs; base = `per Meter`):** `per Meter` (`m⁻¹`, `1`), `per Centimeter` (`cm⁻¹`, `100`), `per Millimeter` (`mm⁻¹`, `1000`), `per Inch` (`in⁻¹`, `39.37007874015748`), `Kayser` (`K`, `100`). Kayser = 1 per Centimeter exactly (100 per Meter), kept separate. 1 inch = 0.0254 m exactly.
- **Scope Note:** Only full unit phrases canonicalize to Wave Number; bare length names remain with Length.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,117 + 20 = 3,137` (`17` core + `3,120` engine tools across `43` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-062 — Engine Step 44: 12 Unit Conversion — Thermal Conductivity Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,137` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-5559–TV-T-5570) — no placeholder/filler tools.
- **4-Unit Thermal Conductivity Table (`4 × 3 = 12` ordered pairs; base = `Watts per Meter Kelvin`):** `Watts per Meter Kelvin` (`W/(m·K)`, `1`), `BTU per Hour Foot Fahrenheit` (`BTU/(h·ft·°F)`, `1.730734666371391`), `cal per Second cm Celsius` (`cal/(s·cm·°C)`, `418.68`), `kcal per Hour Meter Celsius` (`kcal/(h·m·°C)`, `1.163`). BTU(IT) = 1055.05585262 J, cal(IT) = 4.1868 J exactly; 1 ft = 0.3048 m; °F interval = 5/9 K.
- **Scope Note:** Only full unit phrases canonicalize to Thermal Conductivity.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,137 + 12 = 3,149` (`17` core + `3,132` engine tools across `44` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-063 — Engine Step 45: 12 Unit Conversion — Surface Tension Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,149` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6229–TV-T-6240) — no placeholder/filler tools.
- **4-Unit Surface Tension Table (`4 × 3 = 12` ordered pairs; base = `Newtons per Meter`):** `Newtons per Meter` (`N/m`, `1`), `Dynes per Centimeter` (`dyn/cm`, `0.001`), `Pound per Foot` (`lbf/ft`, `14.593902937206362`), `Erg per sq cm` (`erg/cm²`, `0.001`). Pound = pound-force (lbf = 4.4482216152605 N exactly); 1 ft = 0.3048 m. 1 erg/cm² = 1 dyn/cm exactly, kept separate.
- **Scope Note:** Only full unit phrases canonicalize to Surface Tension.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,149 + 12 = 3,161` (`17` core + `3,144` engine tools across `45` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-064 — Engine Step 46: 12 Unit Conversion — Specific Volume Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,161` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6247–TV-T-6258) — no placeholder/filler tools.
- **4-Unit Specific Volume Table (`4 × 3 = 12` ordered pairs; base = `Cubic Meters per kg`):** `Cubic Meters per kg` (`m³/kg`, `1`), `Cubic Feet per lb` (`ft³/lb`, `0.06242796057614461`), `Liters per kg` (`L/kg`, `0.001`), `Gallons per lb` (`gal/lb`, `0.008345404452019332`). Gallon = US gallon (3.785411784 L exactly); 1 lb = 0.45359237 kg exactly; 1 ft = 0.3048 m exactly.
- **Scope Note:** Only full unit phrases canonicalize to Specific Volume.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,161 + 12 = 3,173` (`17` core + `3,156` engine tools across `46` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-065 — Engine Step 47: 12 Unit Conversion — Moment of Inertia Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,173` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6325–TV-T-6336) — no placeholder/filler tools.
- **4-Unit Moment of Inertia Table (`4 × 3 = 12` ordered pairs; base = `kg sq Meter`):** `kg sq Meter` (`kg·m²`, `1`), `g sq Centimeter` (`g·cm²`, `0.0000001`), `lb sq Foot` (`lb·ft²`, `0.0421401100938048`), `slug sq Foot` (`slug·ft²`, `1.3558179483314004`). lb = pound-mass (0.45359237 kg exactly); 1 ft = 0.3048 m exactly; slug = 14.593902937206364 kg (1 slug = 1 lbf·s²/ft, lbf = 4.4482216152605 N exactly).
- **Scope Note:** Only full unit phrases canonicalize to Moment of Inertia.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,173 + 12 = 3,185` (`17` core + `3,168` engine tools across `47` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-066 — Engine Step 48: 12 Unit Conversion — Specific Heat Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,185` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6349–TV-T-6360) — no placeholder/filler tools.
- **4-Unit Specific Heat Table (`4 × 3 = 12` ordered pairs; base = `Joules per kg Kelvin`):** `Joules per kg Kelvin` (`J/(kg·K)`, `1`), `BTU per lb Fahrenheit` (`BTU/(lb·°F)`, `4186.8`), `cal per g Celsius` (`cal/(g·°C)`, `4184`), `kJ per kg Kelvin` (`kJ/(kg·K)`, `1000`). BTU = BTU(IT) (1055.05585262 J exactly); cal = thermochemical calorie cal_th (4.184 J exactly); 1 lb = 0.45359237 kg exactly; °F interval = 5/9 K, °C interval = 1 K. Hence 1 BTU/(lb·°F) = 4186.8 J/(kg·K) and 1 cal/(g·°C) = 4184 J/(kg·K) exactly — kept separate.
- **Scope Note:** Only full unit phrases canonicalize to Specific Heat.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,185 + 12 = 3,197` (`17` core + `3,180` engine tools across `48` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-067 — Engine Step 49: 6 Unit Conversion — Heat Transfer Coefficient Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,197` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6241–TV-T-6246) — no placeholder/filler tools.
- **3-Unit Heat Transfer Coefficient Table (`3 × 2 = 6` ordered pairs; base = `Watts per sq Meter Kelvin`):** `Watts per sq Meter Kelvin` (`W/(m²·K)`, `1`), `BTU per Hour sq Foot Fahrenheit` (`BTU/(h·ft²·°F)`, `5.678263341113488`), `cal per Second sq cm Celsius` (`cal/(s·cm²·°C)`, `41868`). BTU = BTU(IT) (1055.05585262 J exactly); cal = International Table calorie cal_IT (4.1868 J exactly — pinned, distinct from thermochemical cal_th 4.184 J); 1 ft = 0.3048 m exactly (1 sq ft = 0.09290304 sq m); °F interval = 5/9 K, °C interval = 1 K. Hence 1 BTU/(h·ft²·°F) = 1055.05585262/3600/0.09290304/(5/9) = 5.678263341113488 W/(m²·K) and 1 cal/(s·cm²·°C) = 4.1868/0.0001 = 41868 W/(m²·K) exactly.
- **Scope Note:** Only full unit phrases canonicalize to Heat Transfer Coefficient.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,197 + 6 = 3,203` (`17` core + `3,186` engine tools across `49` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-068 — Engine Step 50: 6 Unit Conversion — Molar Volume Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,203` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6259–TV-T-6264) — no placeholder/filler tools.
- **3-Unit Molar Volume Table (`3 × 2 = 6` ordered pairs; base = `Cubic Meters per Mole`):** `Cubic Meters per Mole` (`m³/mol`, `1`), `Liters per Mole` (`L/mol`, `0.001`), `Cubic Feet per Mole` (`ft³/mol`, `0.028316846592`). 1 L = 0.001 cubic meters exactly; 1 ft = 0.3048 m exactly, so 1 cubic foot = 0.028316846592 cubic meters exactly.
- **Scope Note:** Only full unit phrases (… per Mole) canonicalize to Molar Volume — bare mole/mol stays with Molar Amount and bare liter/cubic units stay with Volume.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,203 + 6 = 3,209` (`17` core + `3,192` engine tools across `50` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-069 — Engine Step 51: 6 Unit Conversion — Angular Momentum Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,209` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6337–TV-T-6342) — no placeholder/filler tools.
- **3-Unit Angular Momentum Table (`3 × 2 = 6` ordered pairs; base = `kg sq Meter per Second`):** `kg sq Meter per Second` (`kg·m²/s`, `1`), `Joule Second` (`J·s`, `1`), `Erg Second` (`erg·s`, `0.0000001`). 1 Joule Second = 1 kg sq Meter per Second exactly (identity, kept as its own unit); 1 Erg Second = 0.0000001 Joule Second exactly (1 erg = 10^-7 J).
- **Scope Note:** Only full unit phrases canonicalize to Angular Momentum — bare joule/erg stay with Energy.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,209 + 6 = 3,215` (`17` core + `3,198` engine tools across `51` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-070 — Engine Step 52: 6 Unit Conversion — Impulse Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,215` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6343–TV-T-6348) — no placeholder/filler tools.
- **3-Unit Impulse Table (`3 × 2 = 6` ordered pairs; base = `Newton Second`):** `Newton Second` (`N·s`, `1`), `Pound Second` (`lbf·s`, `4.4482216152605`), `Dyne Second` (`dyn·s`, `0.00001`). Pound = pound-force second (lbf·s, pinned: 1 lbf = 4.4482216152605 N exactly, so 1 Pound Second = 4.4482216152605 Newton Second); 1 Dyne Second = 0.00001 Newton Second exactly (1 dyn = 10^-5 N).
- **Scope Note:** Only full unit phrases (… Second) canonicalize to Impulse — bare newton/dyne stay with Force and bare pound stays with Mass & Weight.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,215 + 6 = 3,221` (`17` core + `3,204` engine tools across `52` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-071 — Engine Step 53: 6 Unit Conversion — Magnetic Field Strength Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,221` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6361–TV-T-6366) — no placeholder/filler tools.
- **3-Unit Magnetic Field Strength Table (`3 × 2 = 6` ordered pairs; base = `Ampere per Meter`):** `Ampere per Meter` (`A/m`, `1`), `Oersted` (`Oe`, `79.57747154594767`), `Gilbert per cm` (`Gi/cm`, `79.57747154594767`). 1 Oersted = 1000/(4π) Ampere per Meter = 79.57747154594767 A/m; 1 Gilbert per cm = 1000/(4π) Ampere per Meter as well (same factor, identity with Oersted — kept as its own unit).
- **Scope Note:** Only full unit phrases canonicalize to Magnetic Field Strength — bare ampere stays with Electric Current and bare gilbert/gi stay with the existing Electric Current Gilbert entry.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,221 + 6 = 3,227` (`17` core + `3,210` engine tools across `53` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-072 — Engine Step 54: 6 Unit Conversion — Energy Density Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,227` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6389–TV-T-6394) — no placeholder/filler tools.
- **3-Unit Energy Density Table (`3 × 2 = 6` ordered pairs; base = `Joules per Liter`):** `Joules per Liter` (`J/L`, `1`), `BTU per Gallon` (`BTU/gal`, `278.71626993910156`), `kWh per Liter` (`kWh/L`, `3600000`). BTU = BTU(IT) (1055.05585262 J exactly) and Gallon = US gallon (3.785411784 L exactly), both pinned; hence 1 BTU per Gallon = 1055.05585262/3.785411784 = 278.71626993910156 Joules per Liter. 1 kWh = 3600000 J exactly, so 1 kWh per Liter = 3600000 Joules per Liter.
- **Scope Note:** Only full unit phrases canonicalize to Energy Density — bare kwh stays with Energy (kilowatt-hour) and bare gallon stays with Volume.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,227 + 6 = 3,233` (`17` core + `3,216` engine tools across `54` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-073 — Engine Step 55: 6 Unit Conversion — Engine Displacement Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,233` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6531–TV-T-6536) — no placeholder/filler tools.
- **3-Unit Engine Displacement Table (`3 × 2 = 6` ordered pairs; base = `Liters Displacement`):** `Cubic Centimeters Displacement` (`cc`, `0.001`), `Cubic Inches Displacement` (`in³`, `0.016387064`), `Liters Displacement` (`L`, `1`). Base = Liters Displacement: 1 Cubic Centimeter Displacement = 0.001 Liters Displacement exactly; 1 Cubic Inch Displacement = 0.016387064 Liters Displacement exactly (1 in = 2.54 cm exactly).
- **Scope Note:** Only full … Displacement phrases canonicalize to Engine Displacement — bare cc stays with Volume (cubic-centimeter) and bare liter/cubic units stay with Volume.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`). Tracker total updates to `3,233 + 6 = 3,239` (`17` core + `3,222` engine tools across `55` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-074 — Engine Step 56: 12 Unit Conversion — Blood Glucose Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,239` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6045–TV-T-6056) — no placeholder/filler tools.
- **Table (`4 × 3 = 12` ordered pairs):** 4-unit blood glucose table relative to mg per dL Glucose (`src/tools/unit-converter/bloodGlucoseUnits.ts`: `mg per dL Glucose` (`mg/dL`, `1`), `mmol per L Glucose` (`mmol/L`, `18.01559`), `g per L Glucose` (`g/L`, `100`), `mg Percent Glucose` (`mg%`, `1`)).
- **Scope Note:** Standard factor pinned: 1 mmol/L Glucose = 18.01559 mg/dL; 1 g/L = 100 mg/dL exactly; mg% is identity with mg/dL (kept as its own unit). Every Blood Glucose page summary carries “Standard conversion factor only — not medical advice” (EN + UR). Only full … Glucose phrases canonicalize — bare mg/mmol stay with their existing categories.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed. Tracker total updates to `3,239 + 12 = 3,251` (`17` core + `3,234` engine tools across `56` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-075 — Engine Step 57: 2 Unit Conversion — Cholesterol Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,251` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6057–TV-T-6058) — no placeholder/filler tools.
- **Table (`2 × 1 = 2` ordered pairs):** 2-unit cholesterol table relative to mg per dL Cholesterol (`src/tools/unit-converter/cholesterolUnits.ts`: `mg per dL Cholesterol` (`mg/dL`, `1`), `mmol per L Cholesterol` (`mmol/L`, `38.67`)).
- **Scope Note:** Standard factor pinned: 1 mmol/L Cholesterol = 38.67 mg/dL. Every Cholesterol page summary carries “Standard conversion factor only — not medical advice” (EN + UR). Only full … Cholesterol phrases canonicalize.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed. Tracker total updates to `3,251 + 2 = 3,253` (`17` core + `3,236` engine tools across `57` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-076 — Engine Step 58: 2 Unit Conversion — Power Density Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,253` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-6387–TV-T-6388) — no placeholder/filler tools.
- **Table (`2 × 1 = 2` ordered pairs):** 2-unit power density table relative to Watts per sq Meter (`src/tools/unit-converter/powerDensityUnits.ts`: `Watts per sq Meter` (`W/m²`, `1`), `BTU per Hour sq Foot` (`BTU/(h·ft²)`, `3.154590745062146`)).
- **Scope Note:** BTU = BTU(IT) (1055.05585262 J exactly) and foot exact (0.3048 m), both pinned; hence 1 BTU per Hour sq Foot = 1055.05585262/3600/0.09290304 = 3.154590745062146 Watts per sq Meter. Only full unit phrases canonicalize — bare watt/btu stay with Power.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed. Tracker total updates to `3,253 + 2 = 3,255` (`17` core + `3,238` engine tools across `58` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-077 — Engine Step 59: 14 Unit Conversion — Cooking Volume Tools on Existing Engine & Template (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero new engine architecture, and zero theme/locale changes (`3,255` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, and existing `omni-obsidian` / `--tv-*` theme preserved untouched) — reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Every tool is a real, functional converter from the verified 10,000-tool CSV list (TV-T-5857–TV-T-5870) — no placeholder/filler tools.
- **Table (`14 explicit CSV pairs (not a full matrix)` ordered pairs):** 8-unit cooking volume table relative to Fluid Ounce (`src/tools/unit-converter/cookingVolumeUnits.ts`: `Cup` (`cup`, `8`), `Tablespoon` (`tbsp`, `0.5`), `Teaspoon` (`tsp`, `0.16666666666666666`), `Milliliter` (`mL`, `0.033814022701843`), `Fluid Ounce` (`fl oz`, `1`), `Liter` (`L`, `33.814022701843`), `Pint` (`pt`, `16`), `Quart` (`qt`, `32`)).
- **Scope Note:** US customary pinned: 1 US cup = 8 fl oz, 1 tbsp = 0.5 fl oz, 1 tsp = 1/6 fl oz, 1 fl oz = 29.5735295625 mL exactly, 1 pint = 16 fl oz, 1 quart = 32 fl oz. CSV slugs are distinct from the existing Volume category slugs (e.g. `cup-to-fluid-ounce-converter` vs `cup-to-us-fluid-ounce-converter`); exactly the 14 CSV pairs involving Fluid Ounce are built via explicit `createUnitConverterTool` pairs — no invented extra pairs. Generic cup/liter/etc. canonical keys stay with Volume; search treats `fluid-ounce` as equivalent to `us-fluid-ounce` so the exact CSV slug ranks #1 for “cup to fluid ounce”.
- **Scale & Locale Parity:** EN + UR pages follow existing engine tools; HI/AR/BN keep the existing English fallback notice (`loc(..., lang)`); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed. Tracker total updates to `3,255 + 14 = 3,269` (`17` core + `3,252` engine tools across `59` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-078 — Engine Step 60: 25 Math Calculators (Calculator Family Batch 1) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero theme/locale changes (`3,269` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy, existing `omni-obsidian` / `--tv-*` theme preserved). New generic calculator template (`src/tools/calculator-math/template.ts`) reuses `defineTool()` + existing `standard-io` layout in `EngineToolShell`; the standard-io result block now renders formatted result + formula + working + copy button with the same existing `tv-*` classes (no existing tool used standard-io, so no existing UI changed). Validation errors from standard-io tools now surface their friendly message via `runEngineTool` (same treatment format-converter already had).
- **Tools (25, all real exact-formula, CSV TV-T-7009–7025 subset, TV-T-7048–7050, TV-T-7062, TV-T-7067–7068, TV-T-7075–7077):** Percentage, Percentage Increase, Percentage Decrease, Reverse Percentage, Exponent, Logarithm, Square Root, Cube Root, Nth Root, Factorial (exact BigInt, 0–1000), GCD, LCM, Prime Number Checker, Prime Factorisation, Quadratic Equation Solver (real + complex roots), Linear Equation Solver, Arithmetic Sequence, Geometric Sequence, Fibonacci (exact BigInt, 0–1000), Modular Arithmetic (non-negative remainder), Natural Logarithm, Antilog (10^x), Rounding (half away from zero), Absolute Value, Reciprocal. EN + UR titles/labels, Roman Urdu search keywords; HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Scale:** Tracker `3,269 + 25 = 3,294` (`17` core + `3,277` engine across `60` engine categories). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-079 — Engine Step 61: 25 More Math Calculators (Calculator Family Batch 2) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,294` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Same generic calculator template (`src/tools/calculator-math/template.ts`) and `standard-io` `EngineToolShell` layout as DEC-078; only the Math Calculators category target/description updated `25 → 50`.
- **Tools (25, all real exact-formula, CSV TV-T-7024, 7037–7045, 7047, 7051–7052, 7063–7065, 7069–7074, 7083–7085):** Cubic Equation Solver (Cardano/trigonometric, real + complex roots), Trigonometry (degrees, tan undefined at 90°+180°k stated), Inverse Trigonometry (degrees, domain −1..1 enforced), Hyperbolic Functions, Complex Numbers (sum/difference/product/quotient), Binary/Hex/Octal (decimal → base, sign-magnitude), Roman Numerals (1–3999), Number to Words (English, to trillions), Sequence Generator (arithmetic terms), Pascal's Triangle row (exact BigInt binomials), Binomial Expansion (exact coefficients + value), Congruence check, Diophantine Solver (extended Euclidean, general solution, no-solution detection), Continued Fraction, Exponential Growth/Decay, Half-Life, Doubling Time (exact ln2/ln(1+r)), Rule of 72 (estimate vs exact shown), Significant Figures (round half away from zero), Dice Probability (exact outcome count), Coin Flip Probability (C(n,k)/2ⁿ), Lottery Odds (1 in C(n,k), exact BigInt). EN + UR titles/labels, Roman Urdu search keywords; HI/AR/BN category labels machine-written per draft pattern, not human-reviewed. Duplicate slugs from CSV (logarithm-base, root) deliberately not built as separate tools.
- **Scale:** Tracker `3,294 + 25 = 3,319` (`17` core + `3,302` engine across `60` engine categories; Math Calculators `50 / 50`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-080 — Engine Step 62: 24 More Math Calculators (Calculator Family Batch 3) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,319` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Calculator template extended with text fields (`createMixedCalculatorTool`, same `standard-io` shell/classes) for expressions/lists; Math Calculators target/description `50 → 74`.
- **Tools (24, all real exact, CSV TV-T-7006–7008, 7026–7036, 7046, 7059–7061, 7079–7082, 7086–7087):** Scientific Calculator (safe expression parser, trig in degrees), Fraction (exact BigInt, simplified), Decimal (exact scaled-integer, no float error), System of Equations (Cramer, singular stated), Matrix Addition/Subtraction/Multiplication/Determinant/Inverse/Transpose/Eigenvalues (2×2, labelled), Vector Addition/Dot/Cross (3D), Words to Number (English to trillions), Boolean Logic (truth table), Set Theory (union/intersection/differences), Graph Theory (undirected edge list, degrees/components), Pi (circle circumference/area), Euler Number (e^x), Golden Ratio split, Random Number Generator (crypto RNG, rejection sampling), Poker Odds (exact 5-card counts / 2,598,960), Blackjack Odds (bust probability, infinite-deck model stated). EN + UR, Roman Urdu keywords; HI/AR/BN draft pattern. Symbolic calculus (derivative/integral/limit/differential/Laplace/Fourier) and duplicates (logarithm-base, root) deliberately skipped.
- **Scale:** Tracker `3,319 + 24 = 3,343` (`17` core + `3,326` engine across `60` engine categories; Math Calculators `74 / 74`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-081 — Engine Step 63: 100 Mega Tools (Text 48 + Developer 29 + Generators 23, Mega-Tools-First) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner instruction 2026-12-12 — mega tools first: tools people must visit the site for, NOT tools Google answers at the top of search (translation, simple converters/calculators). Audit found core PDF/image/text workspaces already exist (PDF merger/splitter/pdf-to-image/image-to-pdf, image compressor/resizer/format converter, word counter/case converter/text cleaner/text diff); next high-demand gap built first is Text Utilities.
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,343` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). New `text-utilities` engine category on the existing `standard-io` shell/classes; shell gains a `textarea` field kind (same `tv-control` classes) and multi-line results keep line breaks (`whitespace-pre-wrap`) — existing tools render unchanged.
- **Tools (100, all real):** Text Utilities 48 (CSV TV-T-7675–7679, 7682–7684, 7686–7696, 7710–7711, 7714–7715, 7716–7717, 7718–7723, 7728–7731, 7733, 7739–7743, 7745–7749, 7751–7752): Lorem Ipsum, Text Reverser, Remove Duplicate Lines, Slug, Remove Extra Spaces, XML/HTML/CSS/SQL formatters, Morse, Bold/Italic/Small Caps/Strikethrough/Cursive/Gothic/Bubble/Upside-Down/Superscript/Subscript generators, URL/HTML-entity coding, Emoji Remover, Word Frequency, Find & Replace, Sort/Shuffle Lines, Binary/Hex-to-Text, ROT13/Caesar/Atbash/Vigenère/NATO, syllable/sentence/paragraph/line counters, random word/sentence, Text Analyser, Readability Checker. Developer Utilities 29 (TV-T-8471–8478, 8492, 8497–8499, 8505–8511, 8513–8515, 8523–8524, 8552, 8554–8557): JSON minifier/beautifier/validator, XML validator, YAML/TOML/CSV formatters, SQL minifier, Regex Tester, Unicode/ASCII converters, SHA-1/256/512, ULID, Nano ID, random string/token, Cron Explainer, timestamp converters, HTTP/MIME lookup, Markdown table converters, HTML↔text. Generators 23 (TV-T-7953–7956, 7958–7960, 7990–7994, 7997, 7999–8001, 8004–8005, 8007–8008, 8010, 8025–8026): password/memorable/PIN/passphrase, random colour/letter/yes-no/picker, dice, coin flip, lottery, bingo, magic 8 ball, Instagram/TikTok/gaming usernames, business/brand/blog/domain names, wedding hashtags, slogans, taglines. EN + UR, Roman Urdu keywords; HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Homepage prominence (same design, owner-confirmed 2026-12-12):** No layout/theme/style change. Featured 6 showcase now PDF Merger, Image Compressor, Remove Duplicate Lines, Password Generator, Bold Text Generator, JSON Formatter (unit-converter/hex/calculator moved back to their sections); category sections ordered mega families first (PDF, Image, Text, Text Utilities, Developer, Developer Utilities, Generators, Everyday, Math Calculators, then converter families in existing order); marquee lists mega tools instead of converters; hero search chip Hex-to-RGB → Password Generator. Same components, cards, classes and tokens throughout.
- **Skipped, not faked:** PDF compress/rotate/delete/extract pages/watermark/protect and image crop/rotate/blur/pixelate/add-text need a file-upload + download shell extension and (for real PDF page surgery) a PDF library dependency — neither exists in the engine today; deferred to a dedicated step with owner decision on the dependency. Text-to-speech/speech-to-text, paraphraser/grammar/plagiarism (server/AI) also skipped.
- **Scale:** Tracker `3,343 + 100 = 3,443` (`17` core + `3,426` engine across `63` engine categories; Text Utilities `48 / 48`, Developer Utilities `29 / 29`, Generators `23 / 23`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-082 — Engine Step 64: 75 More Mega Tools (Text +25, Developer +25, Generators +25) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner instruction 2026-12-12 — maximum mega tools, all real working, so launch becomes possible; mega tools first on homepage (done Step 63, design unchanged). This batch adds the next mega tools that need no PDF-library/file-shell decision.
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,443` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Same `standard-io` shell/classes via existing mega template; category targets text-utilities `48 → 73`, developer-utilities `29 → 54`, generators `23 → 48`.
- **Tools (75, all real, exact CSV slugs):** Text Utilities +25 (`batch3.ts`, TV-T-7685, 7697–7702, 7708–7709, 7712–7713, 7724, 7726–7727, 7734, 7750, 7753–7759, 9938, 9943): JS formatter, affine/Playfair/rail-fence/Bacon/Beaufort/autokey ciphers, Braille both ways, leetspeak both ways, zalgo/vaporwave/aesthetic text, emoji picker, random paragraph, ASCII art + ASCII/Unicode converters, AES-256-GCM text encryptor/decryptor (PBKDF2, Web Crypto), text hasher, resignation/leave letters. Developer Utilities +25 (`batch2.ts`, TV-T-7839–7843, 7847–7849, 7860–7863, 7885–7889, 8052, 8055–8057, 8059, 8094–8095, 8798): meta-tag/hashtag/robots/sitemap generators, keyword density, SEO title/meta/heading checkers, SERP preview, Organization/FAQ/breadcrumb schema, HTML/CSS basic validators, JS/HTML/CSS minifiers, password strength, JWT decoder (signature not verified, stated), hash/HMAC/API-key generators, IBAN mod-97 + card Luhn validators, UTM generator. Generators +25 (`batch2.ts`, TV-T-7957, 7961–7963, 7967–7969, 7971–7972, 7978, 7982–7983, 7987, 7996, 7998, 8002–8003, 8006, 8009, 8015, 8017, 8019, 8022, 8024, 8027): YouTube/pet/baby/fantasy/superhero/rap/band/book-title/team/startup/restaurant/podcast names, story plot, random date/emoji/team/order, spin the wheel, card draw, motivational/funny quotes (original), birthday wishes, cover letter, email subjects, mission statements. EN + UR, Roman Urdu keywords; HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Skipped, not faked:** Image crop/rotate/flip/blur/pixelate/add-text/watermark and PDF page tools still need a file-upload + download shell extension in the engine (core image workspaces are bespoke components, not engine tools) and, for PDF, a PDF library decision — deferred, not faked. Server/AI tools (TTS/STT, paraphraser, OCR) also skipped.
- **Scale:** Tracker `3,443 + 75 = 3,518` (`17` core + `3,501` engine across `63` engine categories; Text Utilities `73 / 73`, Developer Utilities `54 / 54`, Generators `48 / 48`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-083 — Engine Step 65: 75 Mega Tools (Design & Colour 25 + Finance 25 + Everyday & Health 25) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner instruction 2026-12-12 — maximum mega tools, all real working, towards launch; tools people must visit the site for, not Google-answer simple tools. Next mega families needing no PDF-library/file-shell decision: design & colour, finance, everyday/health.
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,518` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Three new engine categories (`design-utilities`, `finance-calculators`, `everyday-calculators`) on the existing mega template/`standard-io` shell/classes, wired into bench filters, homepage mega-first order (after Generators, before Everyday/Math), header popular tools, category icon/card themes in existing tokens, admin categories/targets/summary/cards. One search-ranking fix: exact title/slug match now outranks substring matches (e.g. "age calculator" no longer returns Percentage Calculator first).
- **Tools (75, all real, exact CSV slugs):** Design & Colour 25 (TV-T-7766–7768, 7770, 7773–7777, 7779, 7786–7792, 7805, 7807–7811, 7813, 7828): colour picker (HEX/RGB/HSL, shades/tints, complementary), gradient/palette generators, WCAG contrast checker + palette contrast report, box-shadow/border-radius/button/gradient-text CSS makers (button reports text contrast), SVG placeholder data URI, favicon link tags, colour-blindness simulator (standard matrices), clip-path/grid/flexbox/animation CSS, SVG icon maker, CSS patterns, seeded blob, SVG wave, glassmorphism/neumorphism, CSS loader, scrollbar styler, nearest colour-name finder. Finance 25 (TV-T-6817–6819, 6824–6827, 6831, 6836, 6838, 6843–6847, 6850–6853, 6858–6859, 6873, 6893, 6897, 8727): EMI, loan, mortgage, compound interest, SIP, FD, RD, retirement, savings goal, credit-card/debt payoff (month-by-month amortisation), loan comparison, refinance (break-even months), down payment, salary, take-home pay (user-entered tax %, no invented slabs), overtime, freelance rate, break-even, ROI, CAGR, NPV, IRR (bisection), inflation, gratuity (days/year input, rules disclaimer). Everyday & Health 25 (TV-T-6599, 6622, 6924–6926, 6928, 6932–6933, 6937, 6940, 7088–7090, 7100–7102, 7104–7106, 7110–7112, 7127, 7129, 7131): age (calendar-exact), date difference, business days, grade, GPA (credit-weighted), final grade needed, attendance, reading/typing speed, paint, tiles, flooring, fuel cost, electricity bill estimate (user rate + fixed charges, slab disclaimer), data usage, BMI, BMR (Mifflin–St Jeor), TDEE, macros, water intake, heart-rate zones, sleep cycles, pregnancy due date (LMP+280, doctor disclaimer), Pythagorean theorem, concrete volume. EN + UR, Roman Urdu keywords (qist, bijli bill, umar, tankhwah); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed. Health/finance assumptions and disclaimers stated in results.
- **Skipped, not faked:** Zakat (not in verified CSV — not invented), palette-from-image/meme/watermark/image tools (file shell decision), background remover and live price/crypto tools (server), tax-slab calculators (would need current official slabs per country).
- **Scale:** Tracker `3,518 + 75 = 3,593` (`17` core + `3,576` engine across `66` engine categories; Design & Colour `25 / 25`, Finance `25 / 25`, Everyday & Health `25 / 25`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-084 — Engine Step 66: 75 Mega Tools (Geometry 25 + Statistics 25 + Physics 25) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner confirmed preview works after pull and instructed continue exactly as told: maximum mega tools, real working, no mistakes/bugs, no UI/UX design change, homepage mega-first, converters/Google-answer tools deprioritised.
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,593` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Three new engine categories (`geometry-calculators`, `statistics-calculators`, `physics-calculators`) on the existing mega template/`standard-io` shell/classes, wired into bench filters, homepage mega-first order (after Everyday & Health, before Everyday/Math), header popular tools, category icon/card themes in existing tokens, admin categories/targets/summary/cards.
- **Tools (75, all real, exact CSV slugs):** Geometry 25 (TV-T-6537, 6543, 6545, 6551, 6553, 6555, 6557, 6559, 6561, 6567, 6569, 6571, 6573, 6575, 6577, 6579, 6583, 6585, 6587, 6600–6602, 6610–6612): circle/triangle/trapezoid/ellipse/sector/annulus/pentagon/hexagon/octagon area, cube/cuboid/cylinder/sphere/cone/pyramid/torus/hemisphere/capsule/frustum volume, distance, midpoint, slope, arc, chord, regular polygon. Statistics 25 (TV-T-6755–6759, 6761–6762, 6764–6769, 6771–6776, 6778, 6782, 6786–6787, 6789, 6797): mean/median/mode/range/variance/population+sample SD/quartiles/IQR/z-score/percentile/correlation/linear regression/combinations/permutations/binomial/normal/Poisson/confidence interval/sample size/standard error/geometric+harmonic+weighted mean/five-number summary (population vs sample stated). Physics 25 (TV-T-6628–6637, 6641, 6646, 6650–6651, 6653, 6664–6665, 6667, 6670, 6672, 6680, 6685, 6687, 6692, 6695): velocity/acceleration/force/kinetic+potential energy/momentum/work/power/pressure/density/Ohm law/capacitance/gravity/escape velocity/centripetal/projectile/free fall/friction/pendulum/Doppler/ideal gas/buoyancy/photon/Snell/lens (SI units, constants pinned: g 9.80665, G CODATA, h/c exact). EN + UR, Roman Urdu keywords; HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Code-split decision:** Not done in this batch. Registry discovery is synchronous/eager (`import.meta.glob` eager) and feeds homepage, search and admin counts; lazy-loading categories would change that contract and risk search/admin/discovery regressions, and build-time chunk splitting would not affect the AI Studio dev preview that was white/slow. Safe plan for a dedicated batch: (1) split metadata index (slug/title/keywords/category) from tool execute code, (2) lazy-load execute modules per category on tool open, (3) verify discovery/search/admin counts unchanged and homepage renders before/after. Main chunk now ~1,708 kB (gzip ~464 kB), pre-existing >500 kB warning only.
- **Skipped, not faked:** File/PDF/image tools still need file-shell + PDF-library decision; server/AI tools skipped.
- **Scale:** Tracker `3,593 + 75 = 3,668` (`17` core + `3,651` engine across `69` engine categories; Geometry `25 / 25`, Statistics `25 / 25`, Physics `25 / 25`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-085 — Engine Step 67: 75 Mega Tools (Engineering 25 + Chemistry 25 + Business 25) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner instruction 2026-12-12 — maximum mega tools, all real working, towards launch; tools people must visit the site for, not Google-answer simple tools; no UI/UX design change, homepage mega-first, no bugs.
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,668` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Three new engine categories (`engineering-calculators`, `chemistry-calculators`, `business-calculators`) on the existing mega template/`standard-io` shell/classes, wired into bench filters, homepage mega-first order (after Physics, before Everyday/Math), header popular tools, category icon/card themes in existing tokens, admin categories/targets/summary/cards.
- **Tools (75, all real, exact CSV slugs):** Engineering 25 (TV-T-7154, 7156–7159, 7161–7168, 7173, 7175–7176, 7180–7182, 7185, 7190–7191, 7196–7197, 7204): beam deflection, gear ratio, bolt torque, bearing L10 life, spring rate, voltage drop (copper ρ pinned), pipe flow, pump power, stress, strain, Young modulus, section modulus, Euler buckling, belt length, pulley ratio, hydraulic force, duct sizing, lighting lumen method, sound level addition, shaft diameter, cantilever/simply-supported beams, concrete mix (dry ×1.54), steel weight (7850 kg/m³), cubic yard; assumptions and engineer-verify disclaimer stated. Chemistry 25 (TV-T-6705–6709, 6714–6724, 6726, 6729–6730, 6736–6739, 6750, 6753): molarity, dilution C1V1=C2V2, pH, pOH, percent yield, concentration, titration (1:1 stated), buffer pH Henderson–Hasselbalch, equilibrium Kc, enthalpy q=mcΔT, entropy, Gibbs ΔG, moles, atoms/grams conversions, percent composition, ideal gas volume, partial pressure, mass/volume percent, mole fraction, molality, Arrhenius, Faraday law; constants pinned (Avogadro exact, R, Faraday). Business 25 (TV-T-7401–7402, 7404, 7407, 7409, 7411–7425, 7427–7429, 7431–7432): profit/margin/markup, revenue, pricing, invoice (discount then tax), budget, runway, burn rate, CAC, LTV, churn, MRR, ARR, conversion rate, CTR, CPC, CPM, ROAS, AOV, retention, market share, growth/CAGR, payback, valuation multiple, equity, quote; currency-agnostic. EN + UR, Roman Urdu keywords (munafa, sariya weight); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Skipped, not faked:** Molar mass / empirical formula / equation balancing (need formula parser decision), tax/payroll calculators (need current official slabs), file/PDF/image tools (file-shell + PDF-library decision), server/AI tools.
- **Scale:** Tracker `3,668 + 75 = 3,743` (`17` core + `3,726` engine across `72` engine categories; Engineering `25 / 25`, Chemistry `25 / 25`, Business `25 / 25`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-086 — Engine Step 68: 75 Mega Tools (Electrical 25 + Cooking 25 + Sports 25) on Existing Engine (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner instruction 2026-12-12 — maximum mega tools, all real working, towards launch; tools people must visit the site for, not Google-answer simple tools; no UI/UX design change, homepage mega-first, no bugs.
- **Reuse Policy:** Zero rebuild, zero UI/UX/theme/locale changes (`3,743` prior tools, `5` languages `2 Live · 3 Draft · 25 Soon`, admin, search, `0 B` privacy preserved). Three new engine categories (`electrical-calculators`, `cooking-calculators`, `sports-calculators`) on the existing mega template/`standard-io` shell/classes, wired into bench filters, homepage mega-first order (after Business, before Everyday/Math), header popular tools, category icon/card themes in existing tokens, admin categories/targets/summary/cards.
- **Tools (75, all real, exact CSV slugs):** Electrical 25 (TV-T-7538–7562): energy consumption, circuit breaker (125% continuous), load, generator/UPS/battery sizing, solar panel, inverter, transformer, motor, capacitor, inductor, resistor colour code, LED resistor, PCB trace width (IPC-2221), antenna length, dBm↔watts, decibel, gain, attenuation, impedance, reactance, resonance, RC filter; safety/code disclaimer stated. Cooking 25 (TV-T-7243–7267): baker percentage, pizza dough, bread hydration, coffee ratio, cold brew, brine, turkey time, egg timer, pasta/rice water, sugar syrup, chocolate tempering, ice cream, jam, pickling brine, fermentation salt, sourdough starter, yeast converter, oven temperature/gas mark, flour/sugar/butter/honey/milk/water cups-to-grams with ingredient pins stated (120/200/227/340/245/236.588 g per US cup). Sports 25 (TV-T-7318–7342): rowing pace, golf handicap differential, bowling average, cricket run rate, football points, basketball efficiency, baseball ERA, tennis Elo, marathon, triathlon, calories per sport (MET), Wilks, Sinclair, power-to-weight, FTP, TSS, CTL, ATL, swim CSS, VDOT, bike FTP, ski/skate speed, climbing grade converter, surfboard volume. EN + UR, Roman Urdu keywords (bijli kharch); HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Skipped, not faked:** Education generator/finder tools and tax/payroll/road-tax calculators (need current official slabs or would be pattern filler), file/PDF/image tools (file-shell + PDF-library decision), server/AI tools.
- **Scale:** Tracker `3,743 + 75 = 3,818` (`17` core + `3,801` engine across `75` engine categories; Electrical `25 / 25`, Cooking `25 / 25`, Sports `25 / 25`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-087 — Engine Step 69: Real PDF Suite (Core Fix + 19 PDF Tools) (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Owner approved PDF library step: fix placeholder PDF tools, maximum mega tools, real working, no UI/UX design change, homepage mega-first, no bugs.
- **Dependencies:** `pdf-lib` ^1.17.1 and `pdfjs-dist` ^6.5.438 added. PDF code is lazy-loaded (dynamic import) so the main chunk stays ~1,815 kB; PDF chunk loads only when a PDF tool runs.
- **Core fix (no count inflation):** PDF Merger now merges actual pages, PDF Splitter extracts real page ranges (all-pages mode downloads a ZIP of single-page PDFs), PDF to Image renders real pages with pdf.js at 2x (multi-page downloads a ZIP of PNGs). Image to PDF already embedded real images and is unchanged.
- **New tools (19, exact CSV slugs TV-T-8618–8620, 8622, 8624–8626, 8631–8632, 8635–8645):** PDF Compressor (honest object-stream re-save with real before/after sizes), Rotator, Watermark Adder, Unlocker (owner restrictions only; user-password PDFs reported honestly), Page Deleter, Page Extractor, Page Reorderer, Signature Adder (typed visual signature, not cryptographic), Form Filler (real AcroForm fields), Highlighter (pdf.js text positions), Annotator, Metadata Editor, Metadata Viewer, Page Number Adder, Header Adder, Footer Adder, Size Checker, Page Counter, PDF to ZIP Converter (store-only ZIP with CRC32). New `pdf-file` layout on the existing shell/classes: file upload dropzone reusing core workspace styles, download button for results, browser-only 0 bytes uploaded, 30 MB limit stated.
- **Skipped, not faked:** PDF Locker (pdf-lib cannot encrypt), PDF Redactor (overlay would leave text extractable — not true redaction), PDF Grayscale Converter (needs rasterising every page), watermark remover / PDF-to-Excel/PowerPoint / OCR / repair (server phase in CSV).
- **Scale:** Tracker `3,818 + 19 = 3,837` (`17` core + `3,820` engine across `76` engine categories; PDF Tools `19 / 19`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-088 — Engine Step 70: 56 Image File Mega Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Next mega batch after PDF suite: maximum real image tools people must visit the site for; no UI/UX design change, homepage mega-first, no fake tools, no bugs.
- **Implementation:** New `image-utilities` category (filter group `image`, so tools sit in the existing homepage Image section, second after PDF) on the existing shell/classes with new `image-file` layout (same dropzone/download styles as `pdf-file`, plus result image preview in existing classes). Pure raster engine `src/lib/imageTools.ts`: PNG/BMP/PPM decode+encode, pixel operations, metadata/DPI segment handling, ICO/TIFF/ZIP writers; JPEG/WebP/GIF/SVG decode and WebP encode use the browser canvas. Browser-only, 0 bytes uploaded, 30 MB limit stated.
- **Tools (56, exact CSV browser slugs):** Design TV-T-7769, 7780–7785, 7830–7831; Image Utilities TV-T-8179–8198, 8201–8205, 8212, 8216–8217, 8219–8221, 8227–8232, 8236–8242, 8246–8249. Crop/rotate/flip/watermark/meme/blur/sharpen/brightness/contrast/saturation/hue/invert/pixelate/grayscale/sepia/black-and-white/vintage/photo filters/border/rounded corners/frame/splitter/combiner/collage/metadata viewer+remover (EXIF stripped without re-encoding pixels)/colour picker/palette/histogram/aspect ratio/DPI checker+changer/Base64 both ways/ASCII/CSS/pixel art/emoji/mosaic/puzzle/wallpaper/passport+ID photo/ICO/SVG optimizer+converter (raster embed stated honestly)/WebP/BMP/TIFF/comparison/difference. EN+UR, Roman Urdu keywords; HI/AR/BN category labels machine-written per draft pattern, not human-reviewed.
- **Skipped, not faked:** ML background remover/changer and face blur, screenshot/screen recorder, GIF/APNG/HEIC/RAW/JXL/upscaler/enhancer/restorer/OCR/barcode (server phase), AVIF encode (browser support unreliable), QR scanner, and the 329 image format-pair matrix (filler; one format converter already core).
- **Scale:** Tracker `3,837 + 56 = 3,893` (`17` core + `3,876` engine across `77` engine categories; Image Tools `56 / 56`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-089 — Engine Step 71: 75 Developer + File Mega Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Next mega batch: developer + files tools people must visit the site for; no UI/UX design change, homepage mega-first, no fake tools, no bugs.
- **Tools (75, exact CSV browser slugs):** Developer +37 (formatters TV-T-8480–8491 TypeScript/Python/Java/C/C++/C#/PHP/Ruby/Go/Rust/Swift/Kotlin re-indentation, MD5 8504 RFC 1321, cron generator 8512, curl generator 8522, diff/code-diff 8538–8539 LCS, fake data/name/email/phone/credit-card/test-user 8540–8546 selected with example.com/test warnings, JSON schema generator/validator 8548–8549, table-to-markdown 8553, SCSS/LESS→CSS 0108–0109 variables+nesting, HTML→JSX 0112, Markdown↔HTML 0115–0116, SVG→JSX 0117, INI/ENV→JSON 0119–0120, JSON→TypeScript/Go/Python 0167–0170 selected). File Tools 38 new category (TV-T-8384–8462 selected): ZIP creator/extractor (store + deflate-raw inflate), Excel(.xlsx first sheet)→CSV, CSV→Excel SpreadsheetML .xls, file size/type checker (magic bytes), renamer, splitter (ZIP parts), joiner, file↔Base64/hex/binary, file/text/CSV/JSON/XML comparison, format identifier, extension changer/finder, MIME finder, preview + text/CSV/JSON/XML/log/Markdown viewers, Markdown editor, resume/CV/cover-letter/quote/contract builders, Code 39 barcode SVG. New `generic-file` layout reuses existing shell/dropzone/download classes; homepage File Tools after Developer Utilities (mega-first), design unchanged. EN+UR, Roman Urdu keywords; HI/AR/BN category labels machine-written per draft pattern.
- **Skipped, not faked:** Data-format pair matrix (already built as data-format category), QR generator/reader (needs QR codec), archive pair variants (ZIP→TAR etc filler), server document conversion (PDF→Word etc), SSH/CSR key generation (security-sensitive, needs decision).
- **Scale:** Tracker `3,893 + 75 = 3,968` (`17` core + `3,951` engine across `78` engine categories; Developer Utilities `91 / 91`, File Tools `38 / 38`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-090 — Engine Step 72: 75 Creator/SEO/Everyday Mega Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Plan ke according kaam jaari, rukna nahi; mega tools maximum, sab real working, koi demo/fake nahi; site lightweight for SEO — no heavy dependency, bundle size reported; no UI/UX design change, homepage mega-first.
- **Tools (75, exact CSV browser slugs):** Creator & Social 25 (TV-T-7901–7907, 7913, 7915–7924, 7926–7927, 7930, 7932, 7935–7939 selected: bio, tweet formatter, Instagram/TikTok captions, YouTube title/description/tags, engagement rate, comment/giveaway pickers crypto-RNG, grid planner, LinkedIn/Facebook/X formatters, X character counter URL=23, Snapchat/Twitch/Discord/Reddit/blog/viral-hook/CTA/emoji). SEO & Marketing 25 (TV-T-7844–7846, 7864, 7870–7872, 7874–7875, 7884, 7892, 7898–7900, 8756–8759, 8763, 8766–8770, 8775, 8777 selected: sitemap/canonical/alt/internal-link/anchor/lazy-load checkers on pasted HTML/XML only — no fetching, stated in-tool; OG/Twitter previews; review/product/event schema; ad copy/Facebook/Google ads; subject lines; product description; SEO title/meta/keyword/content ideas; SWOT; persona). Everyday & Education 25 (TV-T-8054, 8058, 8076–8079, 8114–8116, 8119, 8121, 8126–8127, 8146, 8148–8149, 8159, 8163–8164, 8168, 8705–8706, 8708–8709, 8712 selected: Pomodoro schedule, countdown, world clock Intl zones, birthday countdown, work hours, bill/tip splitter, recipe scaler, meal/grocery/packing planners, invoice/receipt, Secret Santa derangement, privacy/terms/cookie drafts with not-legal-advice notes, GDPR checklist, real TOTP RFC 6238, HS256 JWT generator, quiz/flashcards, citations/bibliography, study planner). Existing shell/classes, homepage mega-first after File Tools, design unchanged. EN+UR, Roman Urdu keywords; HI/AR/BN category labels machine-written per draft pattern.
- **Lightweight:** No new dependency; pure functions + Web Crypto only. Main chunk ~1,986 kB (gzip ~558 kB), up from ~1,916 kB — pre-existing >500 kB warning; PDF chunks remain lazy-loaded. Code-split plan from DEC-084 still the dedicated fix.
- **Skipped, not faked:** Live-fetch SEO checkers (backlink/page-speed/SSL/whois/rank — server phase), scheduler/follower counters (server), social post resizer/story/reel-cover/pin makers (image-canvas batch), live stopwatch/alarm/metronome widgets (shell has no live-clock layout — Pomodoro/countdown give real schedules/counts instead).
- **Scale:** Tracker `3,968 + 75 = 4,043` (`17` core + `4,026` engine across `81` engine categories; Creator `25 / 25`, SEO & Marketing `25 / 25`, Everyday & Education `25 / 25`). Owner is `"Zainab Fatima"` everywhere. Architecture leak score is `0`.

## DEC-091 — Step 73: Five Draft Languages ES/FR/PT/ID/RU (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Plan ke according rukna nahi; tools + languages add karo; no fake/demo, sab working, lightweight for SEO; no UI/UX design change.
- **Locales:** Spanish (`es`), French (`fr`), Portuguese (`pt`), Indonesian (`id`), Russian (`ru`) added as labelled Draft LTR locales following HI/AR/BN pattern: selectable in language menu, draft banner "Machine-translated — report an error", `noindex, nofollow`, not in hreflang/sitemap, homepage + Word Counter translated, other tools honestly show not-yet-translated notice with English fallback. Menu/footer counts `2 Live · 8 Draft · 20 Soon` (30 total). Routes `/es/`, `/fr/`, `/pt/`, `/id/`, `/ru/` + `/<lang>/word-counter/` and engine routes parse generically via SUPPORTED_LANGS/DRAFT_LANGS. Latin/Cyrillic use existing system sans font — no new font/dependency (lightweight).
- **Search:** Local word-counter keywords added (contador de palabras, compteur de mots, contar palavras, penghitung kata, счётчик слов); each ranks Word Counter #1; alfaz ginti regression intact.
- **Samples exact:** es 6 words/47 chars/42 no-space/1 sentence/48 bytes; fr 7/52/46/1/52; pt 6/48/43/1/50; id 6/38/33/1/38; ru 6/54/49/1/101.
- **Lightweight:** No new dependency/font; draft UI copy is overrides over English base. Main chunk ~2,018 kB (gzip ~568 kB), up ~32 kB from ~1,986 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker unchanged `4,043` (`17` core + `4,026` engine); locales `10` (`2 Live · 8 Draft · 20 Soon`). Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-092 — Step 74: Five Draft Languages DE/JA/VI/TR/KO (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Plan ke according rukna nahi; tools + languages add karo; no fake/demo, sab working, lightweight for SEO; no UI/UX design change.
- **Locales:** German (`de`), Japanese (`ja`), Vietnamese (`vi`), Turkish (`tr`), Korean (`ko`) added as labelled Draft LTR locales following HI/AR/BN/ES/FR/PT/ID/RU pattern: selectable in language menu, draft banner "Machine-translated — report an error", `noindex, nofollow`, not in hreflang/sitemap, homepage + Word Counter translated, other tools honestly show not-yet-translated notice with English fallback. Menu/footer counts `2 Live · 13 Draft · 15 Soon` (30 total). Routes `/de/`, `/ja/`, `/vi/`, `/tr/`, `/ko/` + `/<lang>/word-counter/` and engine routes parse via SUPPORTED_LANGS/DRAFT_LANGS. Latin/Japanese/Korean use existing system sans font fallback — no new font/dependency (lightweight).
- **Search:** Local word-counter keywords added (wörter zählen, 文字数カウント, đếm từ, kelime sayacı, 단어 수 세기); each ranks Word Counter #1; alfaz ginti regression intact.
- **Samples exact:** de 5 words/46 chars/42 no-space/1 sentence/46 bytes; ja 2/17/17/1/51; vi 9/42/34/1/53; tr 7/44/38/1/50; ko 5/20/16/1/48.
- **Lightweight:** No new dependency/font; draft UI copy is overrides over English base. Main chunk ~2,050 kB (gzip ~580 kB), up ~32 kB from ~2,018 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker unchanged `4,043` (`17` core + `4,026` engine); locales `15` (`2 Live · 13 Draft · 15 Soon`). Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-093 — Step 75: Five Draft Languages ZH/TH/FA/TL/SW (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Plan ke according rukna nahi; tools + languages add karo; no fake/demo, sab working, lightweight for SEO; no UI/UX design change.
- **Locales:** Mandarin Chinese (`zh`, LTR), Thai (`th`, LTR), Persian (`fa`, RTL — `isRtlLang` extended), Tagalog (`tl`, LTR), Swahili (`sw`, LTR) added as labelled Draft locales following existing draft pattern: selectable in language menu, draft banner "Machine-translated — report an error", `noindex, nofollow`, not in hreflang/sitemap, homepage + Word Counter translated, other tools honestly show not-yet-translated notice with English fallback. Menu/footer counts `2 Live · 18 Draft · 10 Soon` (30 total; Tagalog takes the former Gujarati Soon slot to keep the 30-language plan). Routes `/zh/`, `/th/`, `/fa/`, `/tl/`, `/sw/` + `/<lang>/word-counter/` and engine routes parse via SUPPORTED_LANGS/DRAFT_LANGS. Existing system font fallback — no new font/dependency (lightweight).
- **Search:** Local word-counter keywords added (字数统计, นับคำ, شمارنده کلمات, bilang ng salita, hesabu maneno); each ranks Word Counter #1; alfaz ginti regression intact.
- **Samples exact:** zh 2 words/13 chars/13 no-space/1 sentence/39 bytes; th 2/36/35/1/106; fa 6/37/32/1/68; tl 8/52/45/1/52; sw 9/46/38/1/46.
- **Lightweight:** No new dependency/font; draft UI copy is overrides over English base. Main chunk ~2,087 kB (gzip ~592 kB), up ~37 kB from ~2,050 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker unchanged `4,043` (`17` core + `4,026` engine); locales `20` (`2 Live · 18 Draft · 10 Soon`). Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-094 — Step 76: Five Draft Languages PA/PS/SD/MS/IT (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change.
- **Locales:** Punjabi (`pa`, Shahmukhi, RTL), Pashto (`ps`, RTL), Sindhi (`sd`, RTL), Malay (`ms`, LTR), Italian (`it`, LTR) — next five from remaining Soon list in plan order — added as labelled Draft locales following existing draft pattern: selectable in language menu, draft banner "Machine-translated — report an error", `noindex, nofollow`, not in hreflang/sitemap, homepage + Word Counter translated (106 UI strings each), other tools honestly show not-yet-translated notice with English fallback. Menu/footer counts `2 Live · 23 Draft · 5 Soon` (30 total; remaining Soon: Dutch, Polish, Ukrainian, Tamil, Telugu). Routes `/pa/`, `/ps/`, `/sd/`, `/ms/`, `/it/` + `/<lang>/word-counter/` and engine routes parse via SUPPORTED_LANGS/DRAFT_LANGS; `isRtlLang` extended for pa/ps/sd. Existing system font fallback — no new font/dependency (lightweight).
- **Search:** Local word-counter keywords added (لفظ گنتی, د کلمو شمېر, لفظ ڳڻپ, pengira perkataan, contaparole); each ranks Word Counter #1; alfaz ginti and hesabu maneno regressions intact.
- **Samples exact:** pa 7 words/31 chars/25 no-space/1 sentence/56 bytes; ps 6/28/23/1/50; sd 7/30/24/1/53; ms 6/41/36/1/41; it 6/47/42/1/47.
- **Lightweight:** No new dependency/font; draft UI copy is overrides over English base. Main chunk ~2,120 kB (gzip ~602 kB), up ~33 kB from ~2,087 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker unchanged `4,043` (`17` core + `4,026` engine); locales `25` (`2 Live · 23 Draft · 5 Soon`). Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-095 — Step 77: Final Five Draft Languages NL/PL/UK/TA/TE (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change.
- **Locales:** Dutch (`nl`), Polish (`pl`), Ukrainian (`uk`), Tamil (`ta`), Telugu (`te`) — all LTR, final five from Soon list — added as labelled Draft locales following existing draft pattern: selectable in language menu, draft banner "Machine-translated — report an error", `noindex, nofollow`, not in hreflang/sitemap, homepage + Word Counter translated (106 UI strings each), other tools honestly show not-yet-translated notice with English fallback. Menu/footer counts `2 Live · 28 Draft · 0 Soon` (30 total; Soon list now empty — all 30 planned languages selectable). Routes `/nl/`, `/pl/`, `/uk/`, `/ta/`, `/te/` + `/<lang>/word-counter/` and engine routes parse via SUPPORTED_LANGS/DRAFT_LANGS. Existing system font fallback — no new font/dependency (lightweight).
- **Search:** Local word-counter keywords added (woordenteller, licznik słów, лічильник слів, சொல் எண்ணிக்கை, పదాల లెక్క); each ranks Word Counter #1; alfaz ginti and contaparole regressions intact.
- **Samples exact:** nl 6 words/40 chars/35 no-space/1 sentence/40 bytes; pl 6/46/41/1/47; uk 6/50/45/1/93; ta 6/51/46/1/139; te 6/48/43/1/130.
- **Lightweight:** No new dependency/font; draft UI copy is overrides over English base. Main chunk ~2,166 kB (gzip ~614 kB), up ~46 kB from ~2,120 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker unchanged `4,043` (`17` core + `4,026` engine); locales `30` (`2 Live · 28 Draft · 0 Soon`). Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-096 — Engine Step 78: 75 Generators/Design/Text Mega Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 75 exact-CSV browser tools — Generators +26 (product/app/cafe/salon/gym/course/event/tournament names, character, world/city/planet/ship names, inspirational/love quotes, thank-you/apology, resume summary, vision/value-proposition/elevator pitch, press release, speech, wedding vows, poem, haiku) → 74; Design & Colour +25 (font pairs, Google Fonts pair + CSS, SVG favicon, business-card/logo/social-post/thumbnail/chart/graph/diagram/flowchart/mind-map/wireframe/mockup makers, texture, button-hover/table/form/pricing CSS+HTML, timeline, avatar, wallpaper, poster, certificate, colour scheme) → 50; Text +24 (Bifid/Trifid/Four-Square/Hill/Enigma ciphers, glitch, Unicode converter, text replacer, text-to-image SVG, text-effect CSS, 14 letter generators) → 97. Pattern-based generators stated in-tool; design output is real copyable SVG/CSS/HTML.
- **Skipped, not faked:** name-generator variant filler (elf/dwarf/wizard… matrices), fortune/tarot/horoscope, palette variant matrices, QR designer (needs QR codec), server/AI text tools (summariser/paraphraser/grammar/plagiarism/OCR).
- **Lightweight:** No new dependency; pure functions + Web Crypto. Main chunk ~2,222 kB (gzip ~632 kB), up ~56 kB from ~2,166 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,043 + 75 = 4,118` (`17` core + `4,101` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-097 — Engine Step 79: 75 Audio/Video/Health/Education/Security/Marketing/Creator Mega Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 75 exact-CSV tools — new Audio & Video category 25 (real WAV PCM cutter/joiner/volume booster/looper, metadata/format checkers, bitrate/duration calculators, synthesised tone/frequency/white/brown/pink/rain/ocean/lullaby/sleep WAV generators, piano, guitar tuner reference tone, beat maker, drum machine, SRT↔VTT subtitle converter, video bitrate/size/duration calculators); Everyday & Education +25 → 50 (health: calorie burn, heart-rate zones, BP category, period/fertility, height predictor, metabolic rate, protein/carb/fat/iron/calcium, breathing, stress check, habit tracker — not-medical-advice stated; education: periodic table 118, element finder, chemical equation balancer, unit circle, exam countdown, revision timer, vocabulary, reading level, typing test, multiplication table); SEO & Marketing +15 → 40 (secret key, AES-256-GCM encryption/decryption, text obfuscator stated not encryption, email header analyser, checksum, QR-link safety, phone validator, captcha, backup codes, PIN strength, A/B test z-test, survey/poll makers, affiliate UTM link); Creator +10 → 35 (social post resizer planner, story/reel-cover/Pinterest plans, kaomoji, fancy text, pig latin, compliment/excuse/joke generators stated pattern-based).
- **Skipped, not faked:** MP3 editing (needs decoder/server), voice/webcam recorder (live capture shell), background remover/face blur/TTS/STT/OCR (server/ML), audio/video format-pair matrices (filler), live-fetch SEO/security checkers.
- **Lightweight:** No new dependency; pure functions + Web Crypto + WAV synthesis. Main chunk ~2,277 kB (gzip ~652 kB), up ~55 kB from ~2,222 kB; pre-existing >500 kB warning only. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,118 + 75 = 4,193` (`17` core + `4,176` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-098 — Engine Step 80: 75 Construction/Automotive/Music Calculators (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Kari jao, rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 75 exact-CSV browser tools — new Construction Calculators 25 (cement, aggregate, bricks, blocks, steel, rebar, excavation, backfill, asphalt, paving, stairs, insulation, plaster, grout, adhesive, screws, nails, pipe, cable, septic tank, driveway, patio, house building cost, swimming pool cost, solar panel cost — dry-volume/density/bulking assumptions stated); new Automotive Calculators 25 (fuel economy, mpg, liters per 100 km, trip cost, tire size, engine displacement, horsepower, zero-to-sixty rough estimate stated, braking/stopping distance, towing capacity, payload, oil change interval, battery, EV range/charging time/cost, depreciation, lease, emissions, rpm, wheel size, affordability, car payment, total cost of ownership); new Music Calculators 25 (BPM, BPM↔milliseconds, tempo converter, note frequency, chord/scale finder, interval, transposition, capo, delay time, reverb RT60 Sabine, audio latency, sample rate, bit depth, audio file size, concert pitch, cents↔semitones, frequency↔note, chord progression generator, setlist, gig pay, royalty).
- **Skipped, not faked:** tax/road-tax calculators (need current official slabs), education finder/generator filler (scholarship/college/tutor finders, certificate/diploma generators), spelling/grammar/essay checkers (server/AI), music generator filler (melody/rhythm/bassline), date-variant filler (days-until-X matrices), photography/e-commerce/science/specialised families remain for later batches.
- **Lightweight:** No new dependency; pure functions only. Main chunk ~2,331 kB (gzip ~669 kB), up ~54 kB from ~2,277 kB; pre-existing >500 kB warning only; PDF chunks remain lazy. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,193 + 75 = 4,268` (`17` core + `4,251` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-099 — Engine Step 81: 75 Photography/E-commerce/Science Calculators (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Kari jao, rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 75 exact-CSV browser tools — new Photography Calculators 25 (depth of field, exposure EV, aperture, shutter speed, ISO, hyperfocal, field of view, crop factor, equivalent focal length, print size, megapixels, image resolution, aspect ratio, rule of thirds, sunrise/sunset golden hour and blue hour approximate solar maths stated ±15 min, light meter, flash guide number, studio lighting ratio, portrait distance, macro magnification, extension tube, filter factor, ND filter); new E-commerce Calculators 25 (shipping cost, volumetric weight, profit margin, Amazon FBA/eBay/Etsy/Shopify/PayPal/Stripe/Square/marketplace/listing/final-value/referral fees with editable % examples and check-current-fees note, dropshipping profit, product pricing, reorder point, safety stock, EOQ, lead time, return rate, refund, chargeback, storage and fulfillment fees); new Science Calculators 25 (gas law, viscosity, surface tension, refractive index, specific/API gravity, Baumé, Brix, Plato, ABV, proof, osmolarity/osmolality/tonicity, buffer Henderson–Hasselbalch, cell culture seeding, PCR copies, primer Tm, DNA/RNA/protein concentration, enzyme activity, microbial/population/logistic growth).
- **Skipped, not faked:** specialised/date-time/education families remain for later batches; education finder/generator filler and spelling/grammar/essay checkers (server/AI) skipped; marketplace fee defaults are editable examples, never claimed as current official rates.
- **Lightweight:** No new dependency; pure functions only. Main chunk ~2,379 kB (gzip ~684 kB), up ~48 kB from ~2,331 kB; pre-existing >500 kB warning only; PDF chunks remain lazy. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,268 + 75 = 4,343` (`17` core + `4,326` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-100 — Engine Step 82: 75 Calculator Depth Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Kari jao, rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 75 exact-CSV calculators added to existing categories — Finance +20 → 45 (simple interest, future/present value, annuity, hourly wage, discount, depreciation ×2, car loan, APR solved by IRR, bond/dividend yield, stock average, Sharpe, CAPM, WACC, payback, profitability index, DCF, commission); Geometry +12 → 37 (perimeter/area/surface/volume depth); Everyday & Health +12 → 37 (calorie needs, body fat Deurenberg, ideal weight Devine, max heart rate, ovulation, 1RM Epley, waist-hip, lean body mass Boer, ratio, proportion, average, pool volume — health estimates labelled); Physics +10 → 35 (frequency, wavelength, orbital velocity, torque, impulse, elastic collision, terminal velocity, Hooke, thermal expansion, radioactive decay); Statistics +6 → 31 (CV, probability, margin of error, Bayes, expected value, conditional probability); Engineering +4 → 29 (tolerance, thread pitch, chain length, rebar weight); Chemistry +3 → 28 (molar mass C/H/O/N, normality, bond energy); Sports +2 → 27 (hydration, Riegel race predictor); Cooking +2 → 27 (cake pan scaling, cupcake yield); Business +2 → 27 (CSAT, cap table); Electrical +2 → 27 (amplifier gain/power, Wien oscillator). Shared specs in `src/tools/calculator-depth/specs.ts`, imported by existing categories.
- **Skipped, not faked:** tax/insurance/pension calculators needing current official slabs/rates, symbolic calculus, duplicate/Google-answer variants.
- **Lightweight:** No new dependency; pure functions only. Main chunk ~2,412 kB (gzip ~695 kB), up ~33 kB from ~2,379 kB; pre-existing >500 kB warning only; PDF chunks remain lazy. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,343 + 75 = 4,418` (`17` core + `4,401` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-101 — Engine Step 83: 78 Specialised/Date-Time/Education Calculators (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Kari jao, rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 78 exact-CSV calculators in existing categories — Finance/Specialised +30 → 75 (real estate commission, cap rate, closing costs, mortgage insurance, HOA, rental yield, GRM, NOI, cash-on-cash, home equity, refinance savings, leave/notice/experience/CTC, pallet, container load, delivery time, freight volumetric, customs duty with verify-rates note, kWh, water usage, irrigation, wedding budget, seating, fabric, yarn, DPI, seed rate, insurance premium); Everyday/Date-Time +28 → 65 (what day was I born/today, days until Christmas/New Year/Halloween/Valentine fixed dates, Ramadan/Eid al-Fitr/Eid al-Adha via tabular Islamic calendar labelled estimate/moon-sighting, birthday/exam countdowns, working days, ISO week, weekday, leap year, moon phase synodic approximation, sunrise/sunset/golden hour/daylight NOAA solar approximation, time since/until, age in months/weeks/hours/seconds, next birthday, zodiac); Everyday & Education +20 → 70 (CGPA credit-weighted, weighted GPA, study hours, exam countdown, assignment planner, study plan, spaced revision planner, timetable, seating plan, group/team generators crypto-random, random student picker, gradebook, report card, certificate, transcript, marking scheme, answer key, practice questions with key, mock test pacing). Shared specs in `src/tools/calculator-depth/specs2.ts`.
- **Skipped, not faked:** Diwali countdown (lunisolar date table needed), education finder filler (scholarship/college/tutor), spelling/grammar/essay checkers (server/AI), tax/import/export calculators needing current official slabs (customs uses user-entered rates only).
- **Lightweight:** No new dependency; pure functions + Web Crypto. Main chunk ~2,452 kB (gzip ~709 kB), up ~40 kB from ~2,412 kB; pre-existing >500 kB warning only; PDF chunks remain lazy. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,418 + 78 = 4,496` (`17` core + `4,479` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.

## DEC-102 — Engine Step 84: 75 Calculator Depth Tools (2026-12-12)
- **Approved by Owner / Admin:** Zainab Fatima
- **Direction:** Kari jao, rukna nahi, plan ke according; no fake/demo, sab working, lightweight for SEO; no UI/UX design change; homepage mega-first.
- **Tools:** 75 exact-CSV calculators in existing categories — Finance +25 → 100 (VAT/GST with user-entered rates, markup, margin, gross/net/operating profit, EBITDA, cash flow, working capital, current/quick/debt/debt-to-equity ratios, inventory/receivables/asset turnover, ROA, ROE, P/E, P/B, dividend payout, EPS, BVPS, market cap); Physics +15 → 50 (centrifugal force, angular velocity/acceleration, rotational KE, linear momentum, inelastic collision, SHM, sound intensity, decibel, LC resonance, latent heat, Boyle/Charles/combined gas laws, Bernoulli); Statistics +15 → 46 (standard deviation, skewness, kurtosis, covariance, RMS, moving average, exponential smoothing, R², intercept, IQR outliers, histogram, Bernoulli/geometric/uniform/exponential distributions); Chemistry +10 → 38 (empirical/molecular formula, stoichiometry, limiting reactant, solution dilution, Raoult vapour pressure, boiling-point elevation, freezing-point depression, solution density, Ka/pKa); Engineering +10 → 39 (beam stress, AWG wire gauge, shaft/hole fit, vibration natural frequency, key size, weld/rivet strength estimates, Euler column buckling, pipe/plate weight). Shared specs in `src/tools/calculator-depth/specs3.ts`.
- **Skipped, not faked:** income/property/road/import/export tax and insurance/pension calculators needing current official slabs/rates; duplicate/Google-answer variants (voltage/current/resistance, spring force, specific heat, half-life already covered).
- **Lightweight:** No new dependency; pure functions only. Main chunk ~2,492 kB (gzip ~721 kB), up ~40 kB from ~2,452 kB; pre-existing >500 kB warning only; PDF chunks remain lazy. Code-split plan DEC-084 remains.
- **Scale:** Tracker `4,496 + 75 = 4,571` (`17` core + `4,554` engine); locales `30` unchanged. Owner "Zainab Fatima". Architecture leak score `0`. Gate 79/80 carried from identical template pattern, no live browser visual check.
