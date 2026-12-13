# ToolVerse — Phase 1 Requirements

**Owner / Admin:** Zainab Fatima  
**Date:** 2026-11-24  
**Scope:** Phase 1 Mixed-System UI/UX Redesign (`#092 Museum After Dark` + `#124 One Full Day` soft touches) & Word Counter Proof Workspace

## 1. Product Goal & Promise
ToolVerse helps visitors find the right browser utility for their task quickly, without login, without paywalls, and with provable `0 bytes uploaded`.

## 2. Target Audience
- Everyday desktop and mobile visitors in **Urdu (`ur`, full RTL with Noto Nastaliq Urdu)** and **English (`en`, LTR)** first.
- People arriving mid-task who need instant execution and clear honesty over bloated directories.

## 3. Phase 1 Key Features
1. **Unified Mixed System (`#092` Base + `#124` Soft Touches):**
   - **Dark Mode ("After Hours"):** `#07090C` soft-black ground, `#1C2126`/`#262D34` surfaces, `#F2EAD8` cream text, `#B08D4F`/`#D9BC7E` champagne gold accents, `#4A5D57`/`#7E978E` sage hint.
   - **Light Mode ("Daylight Gallery"):** `#FAF6EE` warm ivory/cream ground, `#FFFFFF`/`#F1EAD9` surfaces, `#14181D` ink, `#B08D4F`/`#7C5E26` gold accents, soft layered shadows, calm `#124` spacing and rounded corners (`10px`/`16px`/`20px`).
   - **Typography:** `Marcellus` serif display + small-caps labels, `IBM Plex Sans` body/UI, `IBM Plex Mono` tabular data, `Noto Nastaliq Urdu` for Urdu RTL.
2. **Switchers & Pre-Paint Stability:**
   - Persistent **Light/Dark** toggle following `prefers-color-scheme` with zero flash before first paint.
   - Persistent **English / اردو** switcher flipping `<html lang dir>`, typography, and full bilingual copy across every section.
3. **Homepage Discovery (`Dial 3` CSS 3D Scroll):**
   - Search-first hero (`⌘K` / `/`), Urdu toggle in first viewport, `"I want to…"` guided tasks, live `"0 bytes uploaded"` Trust Gauge, honest live Word Counter card + honest `"Coming soon"` cards (no fake counts or ratings), and local browser saved/recents.
   - CSS perspective-only 3D scroll motion on homepage/discovery via one shared `rAF` loop: 3-layer hero parallax, scroll-rotating 3D gold cube, and card tilt/lift on scroll entry.
4. **Word Counter Proof Tool (`Dial 1` Still):**
   - Live in-browser counting (words across English/Urdu/Arabic, characters with & without spaces, sentences including Urdu `۔`/`؟`, paragraphs, lines, UTF-8 byte size, reading/speaking time, top words).
   - Provable `"0 bytes uploaded"` Trust Gauge resting at `0 B`, local `.txt`/`.md` `FileReader`, EN/UR sample loaders, copy summary, `.txt` report download, localized FAQ, and inline error note.
5. **Locked Rules:**
   - Free forever (no paid tier, no Pro button, no paywall), no login for tools, admin is Zainab Fatima only, zero ads inside tool flows, lightweight for SEO, mobile-first (`>= 44px` touch targets), `prefers-reduced-motion` static variant, readable with JS disabled, zero architecture leaks.

---

## 4. Phase 2 — Admin Dashboard Requirements (`FR-ADMIN-1`..`8`)
1. **Separate Admin Surface (`/admin`):**
   - Separate bundle and entry point (`/admin`), never prerendered or cached (`Cache-Control: no-store`), `noindex, nofollow`.
   - Public site remains completely static, cookie-free, and login-free with zero admin code or write client in the public build.
2. **Single-Admin Login (Zainab Fatima Only):**
   - Authenticated by a passcode Zainab Fatima sets via environment config (`ADMIN_PASSCODE` placeholder) or an inline first-run claim form when unset (never hardcoded, invented, or displayed).
   - Rate-limited auth checks, `scrypt`-hashed storage, memory-only Bearer session tokens, and generic error messages.
3. **Tool Definition Management & Workflow:**
   - Server-side paginated listing, search, and filters (status, category, locale).
   - Create/edit with strict client + server schema validation and real-time duplicate-slug detection.
   - Editorial workflow: `draft` → `review` → `published` / `disabled`, with immediate or scheduled publish/unpublish (`scheduled_at`).
   - Immutable version snapshots with one-click rollback.
   - Bulk CSV/JSON import producing a row-by-row validation report (`accepted`, `skipped`, `errors`).
   - Categories & site settings management in the same workspace.
4. **Locale Completeness & Signed Draft Preview:**
   - Per-locale `% translated` and `% reviewed` progress meters computed from tool translations.
   - Short-lived HMAC-signed draft preview links (`/preview/:token`, `noindex, nofollow`, `no-store`).
5. **Publish Flow & Deploy Hook:**
   - Publish/unpublish triggers a deploy hook (`DEPLOY_WEBHOOK_URL` placeholder or local dry-run target) that computes and refreshes only affected `locale × tool` paths, sitemap entries, and per-locale search index entries.
6. **Audit Log & Dormant Roles Schema:**
   - Append-only audit log capturing `(id, tool_id, actor, action, before, after, at)` on every privileged change.
   - Complete SQL schema & RLS migration defining `super-admin` (Zainab Fatima), `editor`, `reviewer`, and `viewer` roles; other roles stay dormant (`0` accounts) until added by Zainab Fatima.
7. **Isolated Test Workspace:**
   - Operates strictly on representative TEST tool definitions; nothing is deployed or pushed to the public homepage.

---

## 5. Phase 3 — Slice 1 Requirements (`Combined Word & Character Counter` Only)
1. **Single-Tool End-to-End Scope:**
   - Only **Combined Word & Character Counter** (`slug: word-counter`) is wired end-to-end across Admin definition → Signed Draft Preview → Review → Admin Publish → Public Tool Page → On-Site Search → Urdu RTL locale. No other tool is built; no bulk tool creation begins yet.
2. **Always Locale-Prefixed URLs:**
   - Canonical public URLs: `/en/word-counter/` (English, LTR) and `/ur/word-counter/` (Urdu, RTL), plus `/en/` and `/ur/` for the bench home.
   - Language switcher preserves the active tool path (`/en/word-counter/` ↔ `/ur/word-counter/`).
   - Reciprocal `canonical` and `hreflang` links (`en`, `ur`, `x-default`); unreviewed or private draft previews remain strictly `noindex`.
3. **Zero-Upload & Wi-Fi-Off Operation:**
   - Visible `"0 bytes uploaded"` indicator on the tool workspace.
   - Zero network requests triggered by text input, `.txt`/`.md` local file reading, report downloads, or search queries.
   - Public-only Service Worker (`/sw.js`, excluding `/admin`, `/api/*`, `/preview/*`) keeps `/en/word-counter/`, `/ur/word-counter/`, and client search functional with Wi-Fi off.
4. **Task, Name & Format Search:**
   - On-site search finds `Combined Word & Character Counter` by task (`"count words"`, `"alfaz ginti"`), EN/UR name, and file/text formats (`".txt"`, `".md"`, `"markdown"`, `"plain text"`, `"utf-8"`).

---

## 6. Engine Step 1 — `defineTool()` Abstraction, Unit Converter Template & 132 Length Converters
1. **Pure Tool Engine:**
   - Every engine tool is defined via `defineTool()` with metadata, Zod-style input/output schemas, and a pure `execute()` function (zero DOM, zero network, zero side effects).
   - Execution wrapper validates input schemas, rejects oversize inputs cleanly, enforces a `5s` timeout, and returns `Success | Failure` with execution time and byte metadata (`0 B` uploaded).
2. **Zero Manual Import Lists & Single Shared Shell:**
   - Auto-discovery registry collects all tool modules from `src/tools/` automatically.
   - One schema-driven shell (`EngineToolShell`) renders every engine tool (`Standard input -> output` / `Unit Converter`) with EN + اردو RTL support, swap button, copy button, and `0 B` Trust Gauge.
3. **Data-Driven Unit Converter Template & 132 Length Tools:**
   - Exact Length data table (`12` units relative to `metre`, exact factors only) generates all `132` ordered pairs (`/<locale>/length/<from>-to-<to>-converter/`).
   - Search indexes both English and Roman Urdu aliases (`"meter to feet"`, `"inch centimeter"`).
4. **Admin Integration & Progress Tracker:**
   - `/admin` displays live definitions (`draft -> review -> published`), live per-category counts, and an **Admin Progress** view showing `17 + 132 = 149` tools with `Length 132 / 132`.

---

## 7. Engine Step 2 — 182 Volume Converters on Existing Template
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery, and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 14-Unit Volume Table (`base = liter`):**
   - Milliliter `0.001`, Liter `1`, Cubic Centimeter `0.001`, Cubic Meter `1000`, Cubic Inch `0.016387064`, Cubic Foot `28.316846592`, US Gallon `3.785411784`, UK Gallon `4.54609`, US Fluid Ounce `0.0295735295625`, Cup `0.2365882365`, Pint `0.473176473`, Quart `0.946352946`, Tablespoon `0.01478676478125`, Teaspoon `0.00492892159375` (Cup, Pint, Quart, Tablespoon, Teaspoon, US Fluid Ounce are US customary).
3. **182 Ordered Pairs + Bilingual Search:**
   - Generates `14 × 13 = 182` converters at `/<locale>/volume/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"liter to gallon"`, `"cup tablespoon"`).
4. **Admin Tracker Update:**
   - Admin Progress shows `149 + 182 = 331` live tools (`Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 8. Engine Step 3 — 182 Data Transfer Rate Converters on Existing Template
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery, and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 14-Unit Data Transfer Table (`base = bit per second`):**
   - `bit per Second` `1`, `Kbit per Second` `1000`, `Mbit per Second` `1000000`, `Gbit per Second` `1000000000`, `Tbit per Second` `1000000000000`, `Pbit per Second` `1000000000000000`, `Byte per Second` `8`, `KB per Second` `8000`, `MB per Second` `8000000`, `GB per Second` `8000000000`, `TB per Second` `8000000000000`, `PB per Second` `8000000000000000`, `Kibibit per Second` `1024`, `Mebibit per Second` `1048576`.
3. **182 Ordered Pairs + Bilingual Search:**
   - Generates `14 × 13 = 182` converters at `/<locale>/data-transfer/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"mbps to kbps"`, `"megabyte per second"`).
4. **Admin Tracker Update:**
   - Admin Progress shows `331 + 182 = 513` live tools (`Data Transfer Rate 182 / 182`, `Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 9. Engine Step 4 — 182 Colour Converters on Existing Engine & Shared Shell
1. **Zero New Engine / Per-Tool UI Duplication:**
   - Reuses `defineTool()`, auto-discovery, and `EngineToolShell` cleanly; adds live colour swatch preview and approximate-match badge once inside the shared shell.
2. **14 Colour Formats (`182` Ordered Pairs):**
   - Exact math (`HEX`, `RGB`, `RGBA`, `HSL`, `HSV`, `HSB`, `CMYK`, `XYZ`, `YUV`, `LAB`, `LCH` using sRGB D65 for XYZ/LAB/LCH) with strict per-format validation (`#RGB`/`#RRGGBB`, RGB `0–255`, HSL/HSV `0–360`).
   - Approximate nearest-match (`NCS`, `Pantone`, `RAL`) always clearly labeled **`Approximate — closest match`** (`تخمینہ — قریب ترین رنگ`).
3. **Bilingual Search & Routing:**
   - Generates `14 × 13 = 182` converters at `/<locale>/colour/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"hex to rgb"`, `"rang badlo"`).
---

## 10. Engine Step 5 — 154 Angle Converters on Existing Template & Shell
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateAnglePairTools()`, auto-discovery, and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 15-Unit Angle Table (`base = radian`, exact $\pi$ factors):**
   - Radian `1`, Degree $\pi/180$, Gradian $\pi/200$, Turn $2\pi$, Revolution $2\pi$, Cycle $2\pi$, Milliradian `0.001`, Microradian `0.000001`, Arcminute $\pi/10800$, Arcsecond $\pi/648000$, Quadrant $\pi/2$, Sextant $\pi/3$, Octant $\pi/4$, Sign $\pi/6$, Mil $\pi/3200$.
3. **Strict 154-Pair Batch Generation (98 Full + 56 Partial):**
   - Full units convert to all 14 others (98 pairs: Cycle, Microradian, Mil, Milliradian, Octant, Revolution, Sign).
   - Partial units convert only to the 7 full units (56 pairs: Arcminute, Arcsecond, Degree, Gradian, Quadrant, Radian, Sextant, Turn).
   - Total 154 ordered pairs at `/<locale>/angle/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"degree to radian"`, `"zawiya badlo"`).
## 11. Engine Step 6 — 132 Time Converters on Existing Template & Shell
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateTimePairTools()`, auto-discovery, and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 12-Unit Time Table (`base = second`):**
   - Nanosecond `0.000000001`, Microsecond `0.000001`, Millisecond `0.001`, Second `1`, Minute `60`, Hour `3600`, Day `86400`, Week `604800` (7 days), Month `2629800`, Year `31557600`, Decade `315576000`, Century `3155760000`.
3. **Month / Year Convention Honest Notation:**
   - Julian year standard (365.25 days = 31,557,600 s) and average month (30.4375 days = 2,629,800 s) explicitly noted on every month/year page: *"Average month = 30.4375 days"*.
4. **Admin Tracker Update:**
   - Admin Progress shows `849 + 132 = 981` live tools (`Time 132 / 132`, `Angle 154 / 154`, `Colour 182 / 182`, `Data Transfer Rate 182 / 182`, `Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 12. Homepage Fix — Stats Row Clean-Up & Single-Script Urdu Quick Chip
1. **Stats Row Clean-Up:**
   - Removed stale live counters ("tools built" and "languages planned") from the hero stats row beneath popular chips.
   - Preserved the prominent `0 B` privacy proof (`0 B uploaded ever` / `0 B اپلوڈ کبھی نہیں`).
- **Single-Script Quick Chip:**
  - Third quick chip displays exclusively in Urdu script: `الفاظ گنتی` (not `"Urdu alfaz ginti"` or mixed scripts).
  - Other chips (`Word counter`, `Reading time`, `PDF 200 KB`) remain unchanged. Search retains full indexing for `"alfaz ginti"` and `"word counter"`.

---

## 13. Engine Step 7 — 132 Pressure Converters on Existing Template & Shell
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 12-Unit Pressure Table (`base = pascal`):**
   - `Pascal (1)`, `Kilopascal (1000)`, `Megapascal (1000000)`, `Bar (100000)`, `Millibar (100)`, `hPa (100)`, `Atmosphere (101325)`, `PSI (6894.757293168)`, `Torr (133.32236842105263)`, `mmHg (133.32236842105263)`, `inHg (3386.388666666667)`, `kg per sq cm (98066.5)`.
   - Equal scientific factors (`Torr`/`mmHg` and `Millibar`/`hPa`) remain strictly identical.
3. **132 Ordered Pairs + Bilingual & Roman Urdu Search:**
   - Generates `12 × 11 = 132` converters at `/<locale>/pressure/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"bar to psi"`, `"pressure badlo"`, `"hawa ka dabao"`).
   - Exact spot checks: `1 bar = 100,000 Pa`, `1 atm = 101,325 Pa`, `1 PSI = 6,894.757293168 Pa`, `760 Torr = 1 atm`.
4. **Admin Tracker Update:**
   - Admin Progress shows `981 + 132 = 1,113` live tools (`Pressure 132 / 132`, `Time 132 / 132`, `Angle 154 / 154`, `Colour 182 / 182`, `Data Transfer Rate 182 / 182`, `Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 14. Engine Step 8 — 132 Mass & Weight Converters on Existing Template & Shell
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 12-Unit Mass & Weight Table (`base = kilogram`):**
   - `Kilogram (1)`, `Gram (0.001)`, `Milligram (0.000001)`, `Tonne (1000)`, `UK Ton (1016.0469088)`, `US Ton (907.18474)`, `Pound (0.45359237)`, `Ounce (0.028349523125)`, `Troy Ounce (0.0311034768)`, `Stone (6.35029318)`, `Carat (0.0002)`, `Atomic Mass Unit (1.66053906660e-27)`.
   - Exact legal/SI definitions preserved unrounded.
3. **132 Ordered Pairs + Bilingual & Roman Urdu Search:**
   - Generates `12 × 11 = 132` converters at `/<locale>/mass-weight/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"kg to pound"`, `"wazan badlo"`, `"pound to kg"`).
   - Exact spot checks: `1 kg = 1000 g`, `1 pound = 0.45359237 kg`, `1 ounce = 28.349523125 g`, `1 stone = 14 pounds`.
4. **Admin Tracker Update:**
   - Admin Progress shows `1,113 + 132 = 1,245` live tools (`Mass & Weight 132 / 132`, `Pressure 132 / 132`, `Time 132 / 132`, `Angle 154 / 154`, `Colour 182 / 182`, `Data Transfer Rate 182 / 182`, `Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 15. Engine Step 9 — 132 Energy Converters on Existing Template & Shell
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` cleanly with zero per-tool UI code.
2. **Exact 12-Unit Energy Table (`base = joule`):**
   - `Joule (1)`, `Kilojoule (1000)`, `Calorie (4.184)`, `Kilocalorie (4184)`, `BTU (1055.05585262)`, `Foot Pound (1.3558179483314004)`, `Erg (0.0000001)`, `Electronvolt (1.602176634e-19)`, `Watt Hour (3600)`, `Kilowatt Hour (3600000)`, `Therm (105505585.262)`, `Ton TNT (4184000000)`.
   - Fixed conventions preserved: thermochemical calorie (`4.184 J`), IT BTU (`1055.05585262 J`), US Therm (`100,000 BTU`), Ton TNT (`4.184 GJ`), exact SI eV (`1.602176634e-19 J`).
3. **132 Ordered Pairs + Bilingual & Roman Urdu Search:**
   - Generates `12 × 11 = 132` converters at `/<locale>/energy/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"kwh to joule"`, `"energy badlo"`, `"joule to calorie"`).
   - Exact spot checks: `1 kWh = 3,600,000 J`, `1 Wh = 3600 J`, `1 calorie = 4.184 J`, `1 therm = 100,000 BTU`.
4. **Admin Tracker Update:**
   - Admin Progress shows `1,245 + 132 = 1,377` live tools (`Energy 132 / 132`, `Mass & Weight 132 / 132`, `Pressure 132 / 132`, `Time 132 / 132`, `Angle 154 / 154`, `Colour 182 / 182`, `Data Transfer Rate 182 / 182`, `Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 16. Engine Step 10 — 132 Data Storage Converters on Existing Template & Shell
1. **Zero New Engine / UI Duplication:**
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` cleanly with zero per-tool UI code; renders the Decimal (SI) vs. Binary (IEC) system indicator once inside `EngineToolShell`.
2. **Exact 12-Unit Data Storage Table (`base = byte`):**
   - Base: `Byte (1)`, `Bit (0.125)`.
   - Decimal SI (`1000ⁿ`): `Kilobyte (1000)`, `Megabyte (1000000)`, `Gigabyte (1000000000)`, `Terabyte (1000000000000)`, `Petabyte (1000000000000000)`, `Exabyte (1000000000000000000)`.
   - Binary IEC (`1024ⁿ`): `Kibibyte (1024)`, `Mebibyte (1048576)`, `Gibibyte (1073741824)`, `Tebibyte (1099511627776)`.
   - Decimal vs Binary system clearly indicated on every tool page (`1 KB = 1,000 B`, `1 KiB = 1,024 B`).
3. **132 Ordered Pairs + Bilingual & Roman Urdu Search:**
   - Generates `12 × 11 = 132` converters at `/<locale>/data-storage/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"kb to mb"`, `"data badlo"`, `"gb to mb"`).
   - Exact spot checks: `1 KB = 1000 B`, `1 KiB = 1024 B`, `1 MB = 1,000,000 B`, `1 GB = 1000 MB`.
4. **Admin Tracker Update:**
   - Admin Progress shows `1,377 + 132 = 1,509` live tools (`Data Storage 132 / 132`, `Energy 132 / 132`, `Mass & Weight 132 / 132`, `Pressure 132 / 132`, `Time 132 / 132`, `Angle 154 / 154`, `Colour 182 / 182`, `Data Transfer Rate 182 / 182`, `Volume 182 / 182`, `Length 132 / 132`, `Core 17`).

---

## 17. Background Blurred Tool Icons Layer with Gentle Animation
1. **Page-Wide Fixed Layer:**
   - Fixed backdrop behind all content across the application (`BackgroundToolIcons variant="page"`).
   - Made of 10 real tool icons matching Toolverse tools: PDF (`FilePlus2`), calculator (`Calculator`), colour palette (`Palette`), JSON braces (`Braces`), image (`Image`), converter arrows (`ArrowRightLeft`), clock (`Clock`), text (`FileText`), code (`Code`), hash (`Hash`).
   - Small sizes (roughly 24–56 px, 26px to 50px), faint (low opacity 0.055 light / 0.085 dark), softly blurred (`1.5px`–`2px` blur), spread sparsely across the whole page.
2. **Hero Backdrop Drifting Icons:**
   - Drifting small blurred icons layer in the hero backdrop behind the headline and search (`BackgroundToolIcons variant="hero"`).
   - Strictly preserves existing hero banner art (`tv-hero-gradient-layer`).
3. **Gentle Animation & Reduced Motion:**
   - Very slow drift (durations 28s–46s, subtle `translate3d` and rotate), transform + opacity only.
   - Tied into `benchMotionLoop.registerScroll()` for gentle lerped vertical parallax scroll shift.
   - `@media (prefers-reduced-motion: reduce)` disables all animations and transforms completely.
4. **Readability First & Non-Interference:**
   - Sits strictly behind all content (`z-index: 0`, pointer-events: none). Never intercepts clicks.
   - Never reduces text readability across all themes and light/dark modes.
5. **Strict Scope Protection:**
   - No theme change, no colour change, no layout change, no card change, no tool added or removed (total tools stay 1,509). Owner name is "Zainab Fatima".

---

## 18. Engine Step 11 — 90 Speed & Pace Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout, `1,509` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` with only a small reciprocal `paceNumerator` extension on the Unit Converter template.
2. **Exact 10-Unit Speed & Pace Table (`base = meters per second`):**
   - **Linear (`8`):** `Meters per Second (1)`, `Kilometers per Hour (0.2777777777777778)`, `Miles per Hour (0.44704)`, `Feet per Second (0.3048)`, `Knots (0.5144444444444445)`, `Mach (343)`, `Speed of Light (299792458)`, `Centimeters per Second (0.01)`.
   - **Reciprocal Pace (`2`):** `Minutes per Kilometer` (`v = 1000/60 ÷ pace ≈ 16.6666667 ÷ pace`; `5 min/km = 12 km/h`), `Minutes per Mile` (`v = 26.8224 ÷ pace`; `8 min/mile = 3.3528 m/s`). Pace↔pace routes via base speed `v`.
3. **Mandatory Convention Callouts:**
   - Every Mach page states the fixed sea-level `20°C` convention: `1 Mach = 343 m/s`.
   - Every Pace page states in both EN and اردو that it is a **pace (time per distance), not a speed**.
4. **90 Ordered Pairs + Bilingual Search + Admin Tracker:**
   - Generates `10 × 9 = 90` converters at `/<locale>/speed/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"kmh to mph"`, `"speed badlo"`, `"mph to kmh"`).
   - Admin Progress updates to `1,509 + 90 = 1,599` live tools (`Speed 90 / 90`, preserving all prior step totals).

---

## 19. Engine Step 12 — 90 Power Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout, `1,599` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 10-Unit Power Table (`base = watt`):**
   - `Watt (1)`, `Kilowatt (1000)`, `Megawatt (1000000)`, `Horsepower (745.699872)`, `Metric Horsepower (735.49875)`, `BTU per Hour (0.2930710701722222)`, `Calorie per Second (4.184)`, `Erg per Second (0.0000001)`, `Foot Pound per Second (1.3558179483314004)`, `Ton of Refrigeration (3516.8528420666664)`.
3. **Mandatory Horsepower & Physics Conventions:**
   - Every horsepower page states clearly in EN + اردو whether it uses Imperial/Mechanical Horsepower (`745.699872 W`) or Metric Horsepower (`PS` = `735.49875 W`, `75 kgf·m/s`), noting that the two standards differ.
   - IT BTU per hour (`1055.05585262 J / 3600 s`), thermochemical `cal/s` (`4.184 W`), exact `ft·lb/s` (`1.3558179483314004 W`), and `12,000 BTU/h` Ton of Refrigeration (`3516.8528420666664 W`) are preserved unrounded.
4. **90 Ordered Pairs + Bilingual Search + Admin Tracker:**
   - Generates `10 × 9 = 90` converters at `/<locale>/power/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"watt to kilowatt"`, `"power badlo"`, `"hp to watt"`).
   - Admin Progress updates to `1,599 + 90 = 1,689` live tools (`Power 90 / 90`, preserving all prior step totals).

---

## 20. Engine Step 13 — 90 Area Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout, `1,689` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 10-Unit Area Table (`base = square meter`):**
   - `Square Meter (1)`, `Square Kilometer (1000000)`, `Square Centimeter (0.0001)`, `Square Millimeter (0.000001)`, `Square Mile (2589988.110336)`, `Square Yard (0.83612736)`, `Square Foot (0.09290304)`, `Square Inch (0.00064516)`, `Acre (4046.8564224)`, `Hectare (10000)`.
   - All imperial factors are exact squares of Length factors (`1609.344²`, `0.9144²`, `0.3048²`, `0.0254²`, `43,560 × 0.09290304`), never rounded.
3. **90 Ordered Pairs + Bilingual Search + Admin Tracker:**
   - Generates `10 × 9 = 90` converters at `/<locale>/area/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"square meter to square foot"`, `"area badlo"`, `"acre to hectare"`).
   - Exact spot-checks: `1 ha = 10,000 m²`, `1 acre = 4046.8564224 m²`, `1 sq mile = 2,589,988.110336 m²`, `1 sq ft = 0.09290304 m²`.
   - Admin Progress updates to `1,689 + 90 = 1,779` live tools (`Area 90 / 90`, preserving all prior step totals).

---

## 21. Engine Step 14 — 90 Torque Converters on Existing Template & Shell (Asymmetric Batch)
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout, `1,779` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact Torque Table (`13` named entries, `base = newton meter`):**
   - `Newton Meter (1)`, `Kilonewton Meter (1000)`, `Millinewton Meter (0.001)`, `Dyne Centimeter (0.0000001)`, `Kilogram Force Meter (9.80665)`, `Kilogram Meter (9.80665)`, `Gram Centimeter (0.0000980665)`, `Kilogram Centimeter (0.0980665)`, `Foot Pound (1.3558179483314004)`, `Pound Foot (1.3558179483314004)`, `Inch Pound (0.1129848290276167)`, `Pound Inch (0.1129848290276167)`, `Ounce Inch (0.007061551814226044)`.
3. **Asymmetric Batch Generation (`90` converters) + Admin Tracker:**
   - **Full units (5):** Millinewton Meter, Kilogram Meter, Kilogram Centimeter, Inch Pound, Gram Centimeter (5 × 11 = 55 pairs).
   - **Partial units (7):** Pound Inch, Pound Foot, Ounce Inch, Newton Meter, Kilonewton Meter, Foot Pound, Dyne Centimeter (7 × 5 = 35 pairs).
   - Total = 55 + 35 = 90 converters at `/<locale>/torque/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"newton meter to foot pound"`, `"torque badlo"`, `"foot pound to newton meter"`).
   - Spot-checks: `1 kN·m = 1000 N·m`, `1 ft·lbf = 1.3558179483314004 N·m`, `1 kgf·m = 9.80665 N·m`, `1 in·lbf = 0.1129848290276167 N·m`.
   - Admin Progress updates to `1,779 + 90 = 1,869` live tools (`Torque 90 / 90`, preserving all prior step totals).

---

## 22. Engine Step 15 — 56 Unit Conversion — Torque Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `1,869` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 8-Unit Torque Table (`base = newton meter`):**
   - `Newton Meter (1)`, `Kilonewton Meter (1000)`, `Kilogram Force Meter (9.80665)`, `Foot Pound (1.3558179483314004)`, `Pound Foot (1.3558179483314004)`, `Pound Inch (0.1129848290276167)`, `Ounce Inch (0.007061551814226044)`, `Dyne Centimeter (0.0000001)`.
3. **Full Matrix Batch Generation (`56` converters) + Admin Tracker:**
   - Generates all `8 × 7 = 56` ordered pairs at `/<locale>/unit-conversion-torque/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"newton meter to foot pound"`, `"torque badlo"`, `"foot pound to newton meter"`).
   - Exact spot-checks: `1 kN·m = 1000 N·m`, `1 ft·lbf = 1.3558179483314004 N·m`, `1 kgf·m = 9.80665 N·m`, `1 oz·in = 0.007061551814226044 N·m`.
   - Admin Progress updates to `1,869 + 56 = 1,925` live tools (`Unit Conversion — Torque 56 / 56`, `Torque 90 / 90`, preserving all prior step totals).

---

## 23. Engine Step 16 — 78 Luminance Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `1,925` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 10-Unit Luminance Table (`base = candela per sq m`):**
   - `Candela per sq m (1)`, `Nit (1)`, `Candela per sq cm (10000)`, `Candela per sq ft (10.763910416709722)`, `Stilb (10000)`, `Lambert (3183.098861837907)`, `Foot-lambert (3.4262590996353905)`, `Apostilb (0.3183098861837907)`, `Millilambert (3.183098861837907)`, `Microlambert (0.003183098861837907)`.
3. **Exact 78-Pair Batch (12 Pairs Excluded) + Admin Tracker:**
   - Generates `78` ordered pairs at `/<locale>/luminance/<from>-to-<to>-converter/` with EN + اردو labels and Roman Urdu search (`"candela per sq m to nit"`, `"luminance badlo"`, `"lambert to candela per sq m"`).
   - Strictly omits the 12 excluded pairs (`Apostilb <-> Lambert`, `Apostilb <-> Nit`, `Apostilb <-> Stilb`, `Lambert <-> Nit`, `Lambert <-> Stilb`, `Nit <-> Stilb`).
   - Exact spot-checks: `1 stilb = 10000 candela per sq m`, `1 lambert = 3183.098861837907 candela per sq m`, `1 foot-lambert = 3.4262590996353905 candela per sq m`, `1 candela per sq cm = 10000 candela per sq m`.
   - Admin Progress updates to `1,925 + 78 = 2,003` live tools (`Luminance Conversion 78 / 78`, preserving all prior step totals).

---

## 24. Engine Step 17 — 76 Time Zone Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,003` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 20-City IANA Time Zone Table (`Intl.DateTimeFormat`, NEVER fixed offsets):**
   - **4 Hubs:** `New York (America/New_York)`, `London (Europe/London)`, `Dubai (Asia/Dubai)`, `Karachi (Asia/Karachi)`.
   - **16 Spokes:** `Paris (Europe/Paris)`, `Berlin (Europe/Berlin)`, `Lahore (Asia/Karachi)`, `Mumbai (Asia/Kolkata)`, `Delhi (Asia/Kolkata)`, `Dhaka (Asia/Dhaka)`, `Tokyo (Asia/Tokyo)`, `Sydney (Australia/Sydney)`, `Singapore (Asia/Singapore)`, `Toronto (America/Toronto)`, `Los Angeles (America/Los_Angeles)`, `Chicago (America/Chicago)`, `Moscow (Europe/Moscow)`, `Istanbul (Europe/Istanbul)`, `Cairo (Africa/Cairo)`, `Jakarta (Asia/Jakarta)`.
   - Accepts a calendar date + time in the source city and renders converted target date + time plus DST-accurate UTC offsets for the chosen date using the browser's `Intl.DateTimeFormat`.
3. **Exact 76-Pair Hub-and-Spoke Batch + Spot-Checks + Admin Tracker:**
   - Strictly `16 × 4 = 64` spoke→hub + `4 × 3 = 12` hub→hub = `76` converters at `/<locale>/time-zone/<from>-to-<to>-time-converter/` with EN + اردو labels and English + Roman Urdu search (`"new york to london time"`, `"karachi to london time"`, `"lahore to dubai time"`, `"time badlo"`).
   - Strictly omits hub→spoke and spoke→spoke pairs (e.g. `paris-to-berlin`, `tokyo-to-sydney`, `mumbai-to-delhi`, `new-york-to-tokyo`).
   - Exact winter & summer DST spot-checks: `15 Jan 2026 12:00 Karachi → New York = 02:00` same day; `15 Jul 2026 12:00 Karachi → New York = 03:00` same day; `15 Jan 2026 12:00 Dubai → London = 08:00` same day; `15 Jul 2026 12:00 Dubai → London = 09:00` same day.
   - Admin Progress updates to `2,003 + 76 = 2,079` live tools (`Time Zone Conversion 76 / 76`, preserving all prior step totals).

---

## 25. Engine Step 18 — 74 Currency Converters on Existing Template & Shell
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,079` existing tools, EN/UR RTL, `0 B` user amount privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **20 Currencies & Live Exchange Rates (NEVER Fixed):**
   - **2 Hubs:** `USD` (US Dollar), `PKR` (Pakistani Rupee).
   - **18 Spokes:** `EUR`, `GBP`, `INR`, `AED`, `AUD`, `BDT`, `BRL`, `CAD`, `CHF`, `CNY`, `IDR`, `JPY`, `KRW`, `MXN`, `RUB`, `SAR`, `TRY`, `ZAR`.
   - Fetches live rates server-side: primary via Gemini Search grounding (`process.env.GEMINI_API_KEY`, placeholder only in `.env.example`), fallback via `https://open.er-api.com/v6/latest/USD` (no key needed). Zero hardcoded rates anywhere in source code.
   - Browser caches daily rate table once per day in `localStorage`; shows explicit **STALE / Offline cached** badge whenever offline or unrefreshed; provides **manual rate override** field; displays rate, source, and date/time; user-entered amounts never leave the browser.
3. **Exact 74-Pair Hub-and-Spoke Batch + 5 Spot-Checks + Admin Tracker:**
   - Strictly `USD ↔ each of 19 others` + `PKR ↔ each of 19 others` (`USD ↔ PKR` counted once) = `74` converters at `/<locale>/currency/<from>-to-<to>-converter/` with EN + اردو labels and English + Roman Urdu search (`"usd to pkr"`, `"dollar to rupee"`, `"pkr to usd"`, `"currency badlo"`).
   - Strictly omits non-hub pairs (`eur-to-gbp-converter`, `inr-to-aed-converter`, etc.).
   - Spot-checks: `USD -> PKR = amount × shown live rate`, `PKR -> USD = amount ÷ same live rate`, today's date displayed, manual override `280` yields exact `1 USD = 280 PKR`, offline/disconnected mode displays cached rate labeled **STALE**.
   - Admin Progress updates to `2,079 + 74 = 2,153` live tools (`Currency Conversion 74 / 74`, preserving all prior step totals).

---

## 26. Engine Step 19 — 72 Unit Conversion — Paper Size Converters
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,153` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 9-Size Definition-Area Table (`base = square metre`):**
   - `A0 (1)`, `A1 (0.5)`, `A2 (0.25)`, `A3 (0.125)`, `A4 (0.0625)`, `A5 (0.03125)`, `Letter (0.06032246)`, `Legal (0.07677404)`, `Tabloid (0.12064492)`.
   - Every tool page displays source & target dimensions in mm and inches (`A0 841 × 1189 mm / 33.1 × 46.8 in`, ..., `Tabloid 279.4 × 431.8 mm / 11 × 17 in`), noting that A-series factors use exact fractions of `1 m²` (never multiplied from rounded mm) and US sizes use exact inches (`1 in = 25.4 mm`).
3. **Exact `9 × 8 = 72` Batch + 4 Spot-Checks + Admin Tracker:**
   - Full matrix of all `72` ordered pairs at `/<locale>/unit-conversion-paper-size/<size>-paper-size-to-<size>-paper-size-converter/` with EN + اردو labels and English + Roman Urdu search (`"a4 to letter"`, `"a0 to a4"`, `"paper size badlo"`, `"legal to a4"`).
   - Spot-checks: `1 A0 = 16 A4`; `1 Tabloid = 2 Letter`; `1 A4 = 2 A5`; `1 Legal = 1.2727272727272727 Letter`.
   - Admin Progress updates to `2,153 + 72 = 2,225` live tools (`Unit Conversion — Paper Size 72 / 72`, preserving all 18 prior step totals).

---

## 27. Engine Step 20 — 70 Electric Current Conversion Tools
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,225` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 10-Unit Table (`base = Ampere`):**
   - `Ampere (1)`, `Milliampere (0.001)`, `Microampere (0.000001)`, `Nanoampere (0.000000001)`, `Kiloampere (1000)`, `Abampere (10)`, `Biot (10)`, `Statampere (0.00000000033356409519815205)`, `Franklin per Second (0.00000000033356409519815205)`, `Gilbert (0.795774715)`.
   - `Biot = Abampere` and `Statampere = Franklin per Second` remain distinct unmerged unit entries; `Gilbert` pages explicitly label that Gilbert is strictly a magnetomotive-force unit listed at the conventional converter value `0.795774715 A`.
3. **Strict Asymmetric 70-Pair Batch + 5 Spot-Checks + Admin Tracker:**
   - `5` FULL units (`Statampere`, `Nanoampere`, `Gilbert`, `Franklin per Second`, `Biot`) × `9` = `45` pairs + `5` PARTIAL units (`Ampere`, `Milliampere`, `Microampere`, `Kiloampere`, `Abampere`) × `5` FULL units = `25` pairs = `70` pairs total (`0` pairs between two PARTIAL units).
   - EN + اردو labels and English + Roman Urdu search (`"ampere to milliampere"`, `"biot to ampere"`, `"current badlo"`, `"kiloampere to ampere"`).
   - Spot-checks: `1 Ampere = 1000 Milliampere`; `1 Ampere = 1000000000 Nanoampere`; `1 Kiloampere = 1000 Ampere`; `1 Biot = 1 Abampere = 10 Ampere`; `1 Ampere = 2997924580 Statampere`.
   - Admin Progress updates to `2,225 + 70 = 2,295` live tools (`Electric Current Conversion 70 / 70`, preserving all 19 prior step totals).

---

## 28. Engine Step 21 — 90 Data Format Conversion Tools (`FormatConverterShell`)
1. **Zero Theme Change & Existing Engine Reuse:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,295` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `tv`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and adds `FormatConverterShell` (`text/file input → parse → serialize → output + download`) via `layout: 'format-converter'`.
2. **10 Formats (`10 × 9 = 90` Full Matrix) & Pinned Conventions:**
   - `JSON`, `CSV`, `TSV`, `XML`, `YAML`, `TOML`, `SQL`, `HTML`, `MD`, `TXT`.
   - XML root element `<root>`; SQL table `data` with `INSERT INTO data (col1, col2) VALUES ('v1', 'v2');`; CSV values stay strings in JSON output; YAML 2-space indent; JSON → HTML renders `<table>` (`<thead>` keys, `<tbody>` rows); TXT ↔ MD is text passthrough.
   - Paste input + local `FileReader` upload + copy + Blob download (`0 B` uploaded); invalid input shows clear error without crashing.
3. **5 Spot-Checks, Search & Admin Tracker:**
   - Spot-checks: (1) `JSON → CSV`: `[{"name":"Zainab","city":"Karachi"}]` → `name,city\nZainab,Karachi`; (2) `CSV → JSON`: `name,city\nZainab,Karachi` → `[{"name":"Zainab","city":"Karachi"}]`; (3) `JSON → YAML`: `{"name":"Zainab","city":"Karachi"}` → `name: Zainab\ncity: Karachi`; (4) `JSON → SQL`: `[{"name":"Zainab","city":"Karachi"}]` → `INSERT INTO data (name, city) VALUES ('Zainab', 'Karachi');`; (5) `JSON → XML`: `{"name":"Zainab"}` → `<root><name>Zainab</name></root>`.
   - EN + اردو labels and English + Roman Urdu search (`"json to csv"`, `"csv badlo"`, `"json se yaml"`, `"format badlo"`, `"xml to json"`).
   - Admin Progress updates to `2,295 + 90 = 2,385` live tools (`Data Format Conversion 90 / 90`, preserving all 20 prior step totals).

---

## 29. Engine Step 22 — 56 Unit Conversion — Frequency Tools
1. **Zero Theme Change & Zero UI Duplication:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,385` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without creating a new engine or copying UI code.
2. **Exact 8-Unit Table (`base = Hertz`):**
   - `Hertz (1)`, `Kilohertz (1000)`, `Megahertz (1000000)`, `Gigahertz (1000000000)`, `Terahertz (1000000000000)`, `RPM (0.016666666666666666)`, `Radians per Second (0.15915494309189535)`, `Degrees per Second (0.0027777777777777778)`.
   - Explicitly labels `RPM` (`1/60 Hz`), `Radians per Second` (`1/(2π) Hz`, `1 Hz = 6.283185307179586 rad/s`), and `Degrees per Second` (`1/360 Hz`) as angular-frequency units on their pages (EN + اردو).
3. **Full `8 × 7 = 56` Batch + 6 Spot-Checks + Admin Tracker:**
   - Full matrix of all `56` ordered pairs under `/<locale>/unit-conversion-frequency/<from>-to-<to>-converter/` with EN + اردو labels and English + Roman Urdu search (`"hertz to kilohertz"`, `"rpm to hertz"`, `"frequency badlo"`, `"megahertz to gigahertz"`).
   - Spot-checks: `1 Kilohertz = 1000 Hertz`; `60 RPM = 1 Hertz`; `1 Hertz = 6.283185307179586 Radians per Second`; `360 Degrees per Second = 1 Hertz`; `1 Megahertz = 1000000 Hertz`; `1 Terahertz = 1000 Gigahertz`.
   - Admin Progress updates to `2,385 + 56 = 2,441` live tools (`Unit Conversion — Frequency 56 / 56`, preserving all 21 prior step totals).

---

## 30. Engine Step 23 — 56 Unit Conversion — Temperature Tools (Formula Mode)
1. **Zero Theme Change & Existing Engine Reuse:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,441` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`, extending `UnitTableEntry` / `convertUnitValue()` with formula mode (`toCelsius()` and `fromCelsius()` functions).
2. **Exact 8-Unit Temperature Table (`base = Celsius`):**
   - `Celsius`, `Fahrenheit`, `Kelvin`, `Rankine`, `Reaumur`, `Delisle` (reversed scale: `100°C = 0°De`, `0°C = 150°De`), `Newton`, `Romer`.
   - Every page renders its formula (never pure-factor shortcuts). Kelvin and Rankine pages explicitly state absolute zero (`−273.15°C = 0 K = 0°R`). Delisle pages explain the reversed scale direction.
3. **Full `8 × 7 = 56` Batch + 6 Spot-Checks + Admin Tracker:**
   - Full matrix of all `56` ordered pairs under `/<locale>/unit-conversion-temperature/<from>-to-<to>-converter/` with EN + اردو labels and English + Roman Urdu search (`"celsius to fahrenheit"`, `"temperature badlo"`, `"kelvin to celsius"`, `"fahrenheit to celsius"`).
   - Spot-checks: `0°C = 32°F`; `100°C = 212°F`; `0°C = 273.15 K`; `-40°C = -40°F`; `100°C = 80°Ré`; `100°C = 0°De`.
   - Admin Progress updates to `2,441 + 56 = 2,497` live tools (`Unit Conversion — Temperature 56 / 56`, preserving all 22 prior step totals).

---

## 31. Engine Step 24 — 56 Unit Conversion — Force Tools
1. **Zero Theme Change & Existing Engine Reuse:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,497` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without rebuilding or copying code per tool.
2. **Exact 8-Unit Force Table (`base = Newton`):**
   - `Newton (1)`, `Kilonewton (1000)`, `Dyne (0.00001)`, `Pound Force (4.4482216152605)`, `Ounce Force (0.2780138509537812)`, `Poundal (0.138254954376)`, `Kilogram Force (9.80665)`, `Ton Force (9806.65)`.
   - `Ton Force` is pinned to **metric tonne-force (1,000 kgf = 9,806.65 N)** and every Ton Force page explicitly says `"metric tonne-force (1,000 kgf)"`.
   - Exact constants enforced (`Pound Force = 4.4482216152605`, `Ounce Force = Pound Force / 16`, `Poundal = 0.138254954376`, `1 N = 100,000 dyn`).
3. **Full `8 × 7 = 56` Batch + 6 Spot-Checks + Admin Tracker:**
   - Full matrix of all `56` ordered pairs under `/<locale>/unit-conversion-force/<from>-to-<to>-converter/` with EN + اردو labels and English + Roman Urdu search (`"newton to kilonewton"`, `"force badlo"`, `"pound force to newton"`, `"kilogram force to newton"`).
   - Spot-checks: `1 Kilogram Force = 9.80665 Newton`; `1 Pound Force = 4.4482216152605 Newton`; `1 Newton = 100000 Dyne`; `1 Ton Force = 9806.65 Newton`; `1 Poundal = 0.138254954376 Newton`; `1 Kilonewton = 1000 Newton`.
   - Admin Progress updates to `2,497 + 56 = 2,553` live tools (`Unit Conversion — Force 56 / 56`, preserving all 23 prior step totals).

---

## 32. Engine Step 25 — 56 Unit Conversion — Density Tools
1. **Zero Theme Change & Existing Engine Reuse:**
   - Strictly preserves all existing themes/colors/layout (OmniForge Cyber-Obsidian theme unchanged), `2,553` existing tools, EN/UR RTL, `0 B` privacy, and `"Zainab Fatima"` ownership.
   - Reuses `defineTool()`, `createUnitConverterTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell` without rebuilding or copying code per tool.
2. **Exact 8-Unit Density Table (`base = kg per Cubic Meter`):**
   - `kg per Cubic Meter (1)`, `g per Cubic Centimeter (1000)`, `g per Liter (1)`, `kg per Liter (1000)`, `lb per Cubic Foot (16.01846337396014)`, `lb per Gallon (119.82642731689663)`, `oz per Cubic Inch (1729.9940443876953)`, `slug per Cubic Foot (515.3788183929714)`.
   - `lb per Gallon` is pinned to the **US gallon (3.785411784 L)** and every `lb per Gallon` page explicitly says `"US gallon"`.
   - `g per Liter` and `kg per Cubic Meter` remain distinct separate tools (`1 g/L = 1 kg/m³`).
   - `slug per Cubic Foot` is labeled as the **imperial** mass-density unit (`1 slug = 14.5939029372 kg`).
3. **Full `8 × 7 = 56` Batch + 6 Spot-Checks + Admin Tracker:**
   - Full matrix of all `56` ordered pairs under `/<locale>/unit-conversion-density/<from>-to-<to>-converter/` with EN + اردو labels and English + Roman Urdu search (`"kg per cubic meter to g per cubic centimeter"`, `"density badlo"`, `"lb per gallon to kg per cubic meter"`, `"g per liter to kg per cubic meter"`).
   - Spot-checks: `1 g per Cubic Centimeter = 1000 kg per Cubic Meter`; `1 kg per Liter = 1000 kg per Cubic Meter`; `1 g per Liter = 1 kg per Cubic Meter`; `1 lb per Cubic Foot = 16.01846337396014 kg per Cubic Meter`; `1 lb per Gallon = 119.82642731689663 kg per Cubic Meter`; `1 oz per Cubic Inch = 1729.9940443876953 kg per Cubic Meter`.
   - Admin Progress updates to `2,553 + 56 = 2,609` live tools (`Unit Conversion — Density 56 / 56`, preserving all 24 prior step totals).

---

## 33. Engine Step 26 — 56 Unit Conversion — Flow Rate Tools
1. **Exact 8-Unit Flow Rate Table (`base = Cubic Meters per Second`):**
   - `Cubic Meters per Second (1)`, `Liters per Second (0.001)`, `Liters per Minute (0.000016666666666666667)`, `Milliliters per Second (0.000001)`, `Cubic Feet per Second (0.028316846592)`, `Cubic Feet per Minute (0.0004719474432)`, `Gallons per Minute (0.0000630901964, US gallon 3.785411784 L)`, `Barrels per Day (0.0000018401307283333331, oil barrel = 42 US gallons = 158.987294928 L)`.
2. **Full `8 × 7 = 56` Batch:**
   - Generates all `56` ordered pairs under `/<locale>/unit-conversion-flow-rate/<from>-to-<to>-converter/` with EN + اردو labels, bringing total live tools to `2,609 + 56 = 2,665`.

---

## 34. Language Step 1 — Hindi (`hi`, LTR) Draft Locale Scaffold, Homepage & Word Counter
1. **Locale Scaffold (`hi`, `dir="ltr"`):** `/hi/` routes alongside `/en/` and `/ur/`, Devanagari font (`Noto Sans Devanagari`), ICU numbers via `Intl.NumberFormat('hi-IN')`, route/query-preserving switching, zero IP redirect.
2. **Translated Scope:** Homepage UI, 31 category taxonomy labels, Hinglish + Devanagari search vocabulary, and `/hi/word-counter/`; untranslated pages display `"not yet translated — showing English"`, `Draft` machine-translation notice + report action, and `noindex, nofollow` (excluded from `hreflang` and `/sitemap.xml`).

---

## 35. Language Step 2 — Arabic (`ar`, Full RTL) Draft Locale Scaffold, Hindi Draft Parity & Word Counter
1. **Locale Scaffold (`ar`, `dir="rtl"` + `hi` Selectable Draft):**
   - `/ar/` routes alongside `/en/`, `/ur/`, and `/hi/`. `العربية` (`ar`) uses `lang="ar"`, `dir="rtl"`, CSS logical properties, mirrored directional icons via `isRtlLang(lang)`, bidi-isolated LTR inputs/numbers, `Noto Naskh Arabic` typography, and `Intl.NumberFormat('ar')`.
   - Both `हिन्दी` (`hi`) and `العربية` (`ar`) are actively selectable with a Draft badge (`2 Live · 2 Draft · 26 Soon` summary).
2. **Translated Scope & Honest Labelling:**
   - Homepage UI, all 31 category taxonomy labels, Arabic + Arabizi + diacritic-insensitive search vocabulary (`"عد الكلمات"`, `"عدّ الكلمات"`, `"عداد الكلمات"`, `"adad al-kalimat"`, `"word counter arabic"`), and `/ar/word-counter/` (`10` words / `58` chars / `49` no-spaces / `1` sentence / `106 B` Arabic sample verified).
   - Untranslated tools show `"not yet translated — showing English"`, retain original tool names (`§E9`), show localized `"Machine-translated — report an error"`, carry `<meta name="robots" content="noindex, nofollow" />`, and never appear in `hreflang` or `/sitemap.xml`.

---

## 36. Language Step 3 — Bengali (`bn`, LTR) Draft Locale Scaffold, Homepage & Word Counter
1. **Locale Scaffold (`bn`, `dir="ltr"`):**
   - `/bn/` routes alongside `/en/`, `/ur/`, `/hi/`, `/ar/`. `বাংলা` (`bn`) uses `lang="bn"`, `dir="ltr"` (no RTL flip), `Noto Sans Bengali` typography, ICU formatting via `Intl.NumberFormat('bn-BD')`, and zero flag icons.
   - `বাংলা` is selectable in the header/footer language menu with a **Draft** badge (never `Soon`); switching opens the same active page/tool/category/query under `/bn/` with zero IP redirects. Menu & footer summary reads **`2 Live · 3 Draft · 25 Soon`**.
2. **Translated Scope & Search (`§E7/E9/E11`):**
   - Translates ONLY homepage UI, all 31 category taxonomy labels, search vocabulary, and `/bn/word-counter/` (`"প্রতিদিনের টুল, দ্রুত এবং সবসময় ফ্রি।"` = `6` words / `38` chars w/ spaces / `33` w/o spaces / `1` sentence / `102` UTF-8 bytes).
   - Remaining `2,664` tools show visible localized `"not yet translated — showing English"` notice while keeping original tool names untouched.
   - Search queries `"শব্দ গণনা"`, `"শব্দ কাউন্টার"`, `"shobdo gonona"`, `"word counter bengali"` rank Word Counter `#1`; existing `"alfaz ginti"`, `"shabd ginna"`, `"adad al-kalimat"`, `"hex to rgb"` stay `#1`.
3. **Honest Labelling & Preservation:**
   - Every `/bn/` route shows localized `"Machine-translated — report an error"` with working report form, sets `<meta name="robots" content="noindex, nofollow" />`, avoids any `"Bengali supported"` claim, and stays excluded from `hreflang` and `server.ts` `/sitemap.xml`. All `2,665` tools and existing theme remain untouched.

---

## 37. Engine Step 27 — 42 Unit Conversion — Screen Size Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,665` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 7-Unit Screen Size Table (`7 × 6 = 42` ordered pairs; `base = Inches Screen Size`):**
   - `Inches Screen Size` (`1`), `Centimeters Screen Size` (`1 / 2.54`), `Pixels Screen Size` (`1 / 96`), `Points Screen Size` (`1 / 72`), `Picas Screen Size` (`1 / 6`), `Em Screen Size` (`1 / 6`), `Rem Screen Size` (`1 / 6`).
   - Exact relation: `1 inch = 2.54 cm = 96 px = 72 pt = 6 picas = 6 em = 6 rem` under stated assumptions **96 DPI** and **16px root font size**.
   - Every Screen Size converter page must state these assumptions (**96 DPI** and **16px root font size**) and clarify that **px, em, and rem are CSS/typographic relative units, not physical screen size**.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Screen Size pairs cleanly (e.g. `"inches to pixels screen size"` `#1`) while `"alfaz ginti"` and `"hex to rgb"` remain `#1`.
   - Spot-checks: `1 inch = 2.54 cm`; `1 inch = 96 px`; `72 pt = 6 picas`; `16 px = 1 em`; `1 rem = 16 px`; `2.54 cm = 1 inch`.
   - Admin Progress updates to `2,665 + 42 = 2,707` (`Unit Conversion — Screen Size 42 / 42`, preserving every prior category count untouched).


---

## 38. Engine Step 28 — 30 Unit Conversion — Acceleration Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,707` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Acceleration Table (`6 × 5 = 30` ordered pairs; `base = Meters per Second Squared`):**
   - `Meters per Second Squared` (`1`), `Feet per Second Squared` (`0.3048` exact), `g-force` (`9.80665` exact), `Gal` (`0.01`), `Kilometers per Hour per Second` (`1000 / 3600`), `Miles per Hour per Second` (`0.44704` exact).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search ranks `"g force to meters per second squared"` `#1` while `"alfaz ginti"` and `"hex to rgb"` stay `#1`.
   - Spot-checks: `1 g = 9.80665 m/s²`; `100 Gal = 1 m/s²`; `1 ft/s² = 0.3048 m/s²`; `3.6 km/h/s = 1 m/s²`.
   - Admin Progress updates to `2,707 + 30 = 2,737` (`Unit Conversion — Acceleration 30 / 30`, preserving every prior category count untouched).

---

## 39. Engine Step 29 — 30 Unit Conversion — Capacitance Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,737` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Capacitance Table (`6 × 5 = 30` ordered pairs; `base = Farad`):**
   - `Farad` (`1`), `Millifarad` (`1e-3`), `Microfarad` (`1e-6`), `Nanofarad` (`1e-9`), `Picofarad` (`1e-12`), `Abfarad` (`1e9`).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search ranks `"farad to microfarad"` `#1` while `"alfaz ginti"` and `"hex to rgb"` stay `#1`.
   - Spot-checks: `1 F = 1000 mF = 1000000 µF`; `1 abF = 1000000000 F`.
   - Admin Progress updates to `2,737 + 30 = 2,767` (`Unit Conversion — Capacitance 30 / 30`, preserving every prior category count untouched).

---

## 40. Engine Step 30 — 30 Unit Conversion — Dynamic Viscosity Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,767` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Dynamic Viscosity Table (`6 × 5 = 30` ordered pairs; `base = Pascal Second`):**
   - `Pascal Second` (`Pa·s`, `1`), `Millipascal Second` (`mPa·s`, `1e-3`), `Centipoise` (`cP`, `1e-3`, separate tools from `mPa·s`, never merged), `Poise` (`P`, `0.1`), `Pound per Foot Second` (`lb/(ft·s)`, `0.45359237 / 0.3048 = 1.4881639435695538 Pa·s`), `Poundal Second per sq ft` (`pdl·s/ft²`, `0.138254954376 / 0.09290304 = 1.4881639435695538 Pa·s`, separate tools from `lb/(ft·s)`, never merged).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Dynamic Viscosity queries (e.g. `"centipoise to pascal second"`, `"pascal second to poise"`) while `"alfaz ginti"` and `"hex to rgb"` remain `#1`.
   - Spot-checks: `1 Pa·s = 1000 mPa·s = 1000 cP = 10 P`; `1 lb/(ft·s) = 1.48816394356955 Pa·s`; `1 pdl·s/ft² = 1.48816394356955 Pa·s` (`0.138254954376 / 0.09290304`).
   - Admin Progress updates to `2,767 + 30 = 2,797` (`Unit Conversion — Dynamic Viscosity 30 / 30`, preserving every prior category count untouched).

---

## 41. Engine Step 31 — 30 Unit Conversion — Electric Charge Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,797` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Electric Charge Table (`6 × 5 = 30` ordered pairs; `base = Coulomb`):**
   - `Coulomb` (`C`, `1`), `Millicoulomb` (`mC`, `1e-3`), `Microcoulomb` (`µC`, `1e-6`), `Ampere Hour` (`Ah`, `3600`), `Milliampere Hour` (`mAh`, `3.6`), `Franklin` (`Fr`, `1 / 2997924580` = `3.33564095198152e-10 C`, CGS-ESU statcoulomb).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Electric Charge queries (e.g. `"ampere hour to coulomb"`, `"coulomb to millicoulomb"`, `"franklin to coulomb"`) while `"alfaz ginti"` and `"hex to rgb"` remain `#1`.
   - Spot-checks: `1 Ah = 3600 C`; `1 C = 1000 mC`; `1 mAh = 3.6 C`; `1 Fr = 3.33564095198152e-10 C`.
   - Admin Progress updates to `2,797 + 30 = 2,827` (`Unit Conversion — Electric Charge 30 / 30`, preserving every prior category count untouched).

---

## 42. Engine Step 32 — 30 Unit Conversion — Magnetic Flux Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,827` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Magnetic Flux Table (`6 × 5 = 30` ordered pairs; `base = Weber`):**
   - `Weber` (`Wb`, `1`), `Milliweber` (`mWb`, `1e-3`), `Maxwell` (`Mx`, `1e-8`), `Volt Second` (`V·s`, `1`), `Tesla sq Meter` (`T·m²`, `1`), `Gauss sq cm` (`G·cm²`, `1e-8` — equal to `Maxwell` `1e-8 Wb`, kept strictly separate, never merged; `Wb`/`V·s`/`T·m²` also kept strictly separate).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Magnetic Flux queries (e.g. `"weber to maxwell"`, `"weber to milliweber"`, `"gauss sq cm to weber"`) while `"alfaz ginti"` and `"hex to rgb"` remain `#1`.
   - Spot-checks: `1 Wb = 1000 mWb = 100000000 Mx` (`1e8 Mx`); `1 Wb = 1 V·s = 1 T·m²`; `1 Mx = 1 G·cm² = 1e-8 Wb`.
   - Admin Progress updates to `2,827 + 30 = 2,857` (`Unit Conversion — Magnetic Flux 30 / 30`, preserving every prior category count untouched).

---

## 43. Engine Step 33 — 30 Unit Conversion — Mass Flow Rate Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,857` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Mass Flow Rate Table (`6 × 5 = 30` ordered pairs; `base = kg per Second`):**
   - `kg per Second` (`kg/s`, `1`), `g per Second` (`g/s`, `0.001`), `lb per Second` (`lb/s`, `0.45359237`), `Tonnes per Hour` (`t/h`, `1000 / 3600`), `kg per Hour` (`kg/h`, `1 / 3600`), `lb per Hour` (`lb/h`, `0.45359237 / 3600`).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Mass Flow Rate queries (e.g. `"kg per second to kg per hour"`, `"kg per second to tonnes per hour"`, `"lb per second to kg per second"`) while `"alfaz ginti"` and `"hex to rgb"` remain `#1`.
   - Spot-checks: `1 kg/s = 3600 kg/h = 3.6 t/h = 1000 g/s`; `1 lb/s = 0.45359237 kg/s = 3600 lb/h`.
   - Admin Progress updates to `2,857 + 30 = 2,887` (`Unit Conversion — Mass Flow Rate 30 / 30`, preserving every prior category count untouched).

---

## 44. Engine Step 34 — 30 Unit Conversion — Electric Voltage Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,887` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Electric Voltage Table (`6 × 5 = 30` ordered pairs; `base = Volt`):**
   - `Volt` (`V`, `1`), `Millivolt` (`mV`, `0.001`), `Microvolt` (`µV`, `0.000001`), `Kilovolt` (`kV`, `1000`), `Megavolt` (`MV`, `1000000`), `Abvolt` (`abV`, `0.00000001` — `1 abvolt = 10^-8 volt` exactly, CGS electromagnetic unit).
   - Plain voltage only — NOT electron-volts (Energy), NOT volt-seconds (Magnetic Flux), NOT volts per meter (Electric Field).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Electric Voltage queries (e.g. `"volt to millivolt"`, `"voltage badlo"`, `"kilovolt to volt"`) while `"alfaz ginti"` and `"hex to rgb"` remain `#1`.
   - Spot-checks: `1 Volt = 100000000 Abvolt`; `2500 Millivolt = 2.5 Volt`; `0.5 Megavolt = 500 Kilovolt`; `3 Kilovolt = 3000000 Millivolt`; `1 Abvolt = 0.01 Microvolt`; `120 Volt = 0.12 Kilovolt`.
   - Admin Progress updates to `2,887 + 30 = 2,917` (`Unit Conversion — Electric Voltage 30 / 30`, preserving every prior category count untouched).

---

## 45. Engine Step 35 — 30 Unit Conversion — Molar Amount Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,917` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`.
2. **Exact 6-Unit Molar Amount Table (`6 × 5 = 30` ordered pairs; `base = Mole`):**
   - `Mole` (`mol`, `1`), `Millimole` (`mmol`, `0.001`), `Micromole` (`µmol`, `0.000001`), `Kilomole` (`kmol`, `1000`), `Pound Mole` (`lb-mol`, `453.59237`), `Gram Mole` (`g-mol`, `1` — old name for the mole, identity with Mole).
   - Amount of substance only — NOT molar volume, NOT concentration (mol/L).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Molar Amount queries (e.g. `"mole to millimole"`, `"molar amount badlo"`, `"kilomole to mole"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 Pound Mole = 453.59237 Mole`; `2 Kilomole = 2000 Mole`; `500 Millimole = 0.5 Mole`; `1 Mole = 1000000 Micromole`; `1 Pound Mole = 0.45359237 Kilomole`; `1 Gram Mole = 1000 Millimole`.
   - Admin Progress updates to `2,917 + 30 = 2,947` (`Unit Conversion — Molar Amount 30 / 30`, preserving every prior category count untouched).

---

## 46. Engine Step 36 — 30 Unit Conversion — Radiation Dose Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,947` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list — no fake/filler tools.
2. **Exact 6-Unit Radiation Dose Table (`6 × 5 = 30` ordered pairs; `base = Gray`):**
   - `Gray` (`Gy`, `1`), `Milligray` (`mGy`, `0.001`), `Sievert` (`Sv`, `1`), `Millisievert` (`mSv`, `0.001`), `Rad` (`rad`, `0.01`), `Rem` (`rem`, `0.01`).
   - Gray/Rad = absorbed dose, Sievert/Rem = equivalent dose; absorbed ↔ equivalent pages show the quality-factor-1 note and "Not medical advice."
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Radiation Dose queries (e.g. `"gray to rad"`, `"radiation dose badlo"`, `"millisievert to rem"`) while `"alfaz ginti"` and `"mole to millimole"` remain `#1`.
   - Spot-checks: `1 Gray = 1000 Milligray`; `1 Gray = 100 Rad`; `1 Sievert = 100 Rem`; `250 Millisievert = 0.25 Sievert`; `5 Rad = 0.05 Gray`; `2 Rem = 20 Millisievert`.
   - Admin Progress updates to `2,947 + 30 = 2,977` (`Unit Conversion — Radiation Dose 30 / 30`, preserving every prior category count untouched).

---

## 47. Engine Step 37 — 30 Unit Conversion — Typography Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `2,977` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list — no fake/filler tools.
2. **Exact 6-Unit Typography Table (`6 × 5 = 30` ordered pairs; `base = Pixel`):**
   - `Point` (`pt`, `4/3`), `Pixel` (`px`, `1`), `Pica` (`pc`, `16`), `Em` (`em`, `16`), `Rem` (`rem`, `16`), `Percent` (`%`, `0.16`).
   - Em/Rem/Percent pages show the 16px base-font-size assumption note.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Typography queries (e.g. `"px to rem"`, `"font size badlo"`, `"point to pixel"`) while `"alfaz ginti"`, `"gray to rad"` and explicit screen-size queries remain `#1`.
   - Spot-checks: `12 Point = 16 Pixel`; `1 Pica = 12 Point`; `1.5 Em = 24 Pixel`; `24 Pixel = 1.5 Rem`; `100 Percent = 1 Em`; `0.75 Rem = 9 Point`.
   - Admin Progress updates to `2,977 + 30 = 3,007` (`Unit Conversion — Typography 30 / 30`, preserving every prior category count untouched).

---

## 48. Engine Step 38 — 30 Unit Conversion — Fuel Economy Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,007` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list — no fake/filler tools.
2. **Exact 6-Unit Fuel Economy Table (`6 × 5 = 30` ordered pairs; reciprocal via `Kilometers per Liter`):**
   - `Miles per Gallon US`, `Miles per Gallon UK`, `Kilometers per Liter`, `Liters per 100 km`, `Miles per Liter`, `Gallons per 100 Miles` with the exact constants in DEC-056.
   - Zero/negative input rejected; never Infinity/NaN.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Fuel Economy queries (e.g. `"km per liter to mpg"`, `"fuel average badlo"`, `"liters per 100 km to km per liter"`) while `"alfaz ginti"`, `"px to rem"` and `"gray to rad"` remain `#1`.
   - Spot-checks: `30 mpg US = 7.840486111111111 L/100km`; `40 mpg UK = 14.160247597385885 km/L`; `15 km/L = 6.666666666666667 L/100km`; `8 L/100km = 29.401822916666667 mpg US`; `25 mpg US = 4 gal/100mi`; `12 km/L = 7.456454306848007 mi/L`.
   - Admin Progress updates to `3,007 + 30 = 3,037` (`Unit Conversion — Fuel Economy 30 / 30`, preserving every prior category count untouched).

---

## 49. Engine Step 39 — 20 Unit Conversion — Conductance Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,037` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6139–TV-T-6158) — no fake/filler tools.
2. **Exact 5-Unit Conductance Table (`5 × 4 = 20` ordered pairs; `base = Siemens`):**
   - `Siemens` (`S`, `1`), `Millisiemens` (`mS`, `0.001`), `Microsiemens` (`µS`, `0.000001`), `Mho` (`℧`, `1` — `1 mho = 1 siemens` exactly, kept separate), `Kilomho` (`k℧`, `1000`).
   - Bare `s` / `ms` / `us` never canonicalize to Conductance (Time keeps them).
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Conductance queries (e.g. `"siemens to millisiemens"`, `"conductance badlo"`, `"siemens to mho"`) while `"alfaz ginti"`, `"second to minute"` and `"millisecond to second"` remain `#1`.
   - Spot-checks: `1 Siemens = 1000 Millisiemens`; `1 Siemens = 1 Mho`; `1 Kilomho = 1000 Siemens`; `500 Millisiemens = 0.5 Siemens`; `1 Siemens = 1000000 Microsiemens`.
   - Admin Progress updates to `3,037 + 20 = 3,057` (`Unit Conversion — Conductance 20 / 20`, preserving every prior category count untouched).

---

## 50. Engine Step 40 — 20 Unit Conversion — Electric Resistance Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,057` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6367–TV-T-6386) — no fake/filler tools.
2. **Exact 5-Unit Electric Resistance Table (`5 × 4 = 20` ordered pairs; `base = Ohm`):**
   - `Ohm` (`Ω`, `1`), `Kiloohm` (`kΩ`, `1000`), `Megaohm` (`MΩ`, `1000000`), `Milliohm` (`mΩ`, `0.001`), `Abohm` (`abΩ`, `0.000000001`).
   - Only full unit names canonicalize to Electric Resistance; no bare symbol canonicals claimed.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Electric Resistance queries (e.g. `"ohm to kiloohm"`, `"resistance badlo"`, `"ohm badlo"`, `"kiloohm to ohm"`) while `"alfaz ginti"`, `"siemens to millisiemens"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 Kiloohm = 1000 Ohm`; `1 Megaohm = 1000 Kiloohm`; `500 Milliohm = 0.5 Ohm`; `1 Ohm = 1000000000 Abohm`; `2.2 Kiloohm = 2200 Ohm`.
   - Admin Progress updates to `3,057 + 20 = 3,077` (`Unit Conversion — Electric Resistance 20 / 20`, preserving every prior category count untouched).

---

## 51. Engine Step 41 — 20 Unit Conversion — Inductance Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,077` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6189–TV-T-6208) — no fake/filler tools.
2. **Exact 5-Unit Inductance Table (`5 × 4 = 20` ordered pairs; `base = Henry`):**
   - `Henry` (`H`, `1`), `Millihenry` (`mH`, `0.001`), `Microhenry` (`µH`, `0.000001`), `Nanohenry` (`nH`, `0.000000001`), `Abhenry` (`abH`, `0.000000001` — `1 abhenry = 1 nanohenry` exactly, kept separate).
   - Only full unit names canonicalize to Inductance; no bare symbol canonicals claimed.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Inductance queries (e.g. `"henry to millihenry"`, `"inductance badlo"`, `"millihenry to henry"`) while `"alfaz ginti"`, `"ohm to kiloohm"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 Henry = 1000 Millihenry`; `2 Henry = 2000000 Microhenry`; `500 Millihenry = 0.5 Henry`; `1 Henry = 1000000000 Nanohenry`; `7 Abhenry = 7 Nanohenry`; `1 Microhenry = 1000 Abhenry`.
   - Admin Progress updates to `3,077 + 20 = 3,097` (`Unit Conversion — Inductance 20 / 20`, preserving every prior category count untouched).

---

## 52. Engine Step 42 — 20 Unit Conversion — Electric Field Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,097` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6119–TV-T-6138) — no fake/filler tools.
2. **Exact 5-Unit Electric Field Table (`5 × 4 = 20` ordered pairs; `base = Volts per Meter`):**
   - `Volts per Meter` (`V/m`, `1`), `Kilovolts per Meter` (`kV/m`, `1000`), `Millivolts per Meter` (`mV/m`, `0.001`), `Newtons per Coulomb` (`N/C`, `1` — `1 N/C = 1 V/m` exactly, kept separate), `Statvolt per cm` (`statV/cm`, `29979.2458`).
   - Only full unit phrases canonicalize to Electric Field; bare voltage names remain with Electric Voltage.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Electric Field queries (e.g. `"volts per meter to kilovolts per meter"`, `"electric field badlo"`, `"volts per meter to newtons per coulomb"`) while `"alfaz ginti"`, `"henry to millihenry"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `2500 V/m = 2.5 kV/m`; `3 V/m = 3 N/C`; `2 kV/m = 2000 V/m`; `1 statV/cm = 29979.2458 V/m`; `29979.2458 V/m = 1 statV/cm`; `500 mV/m = 0.5 V/m`.
   - Admin Progress updates to `3,097 + 20 = 3,117` (`Unit Conversion — Electric Field 20 / 20`, preserving every prior category count untouched).

---

## 53. Engine Step 43 — 20 Unit Conversion — Wave Number Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,117` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6209–TV-T-6228) — no fake/filler tools.
2. **Exact 5-Unit Wave Number Table (`5 × 4 = 20` ordered pairs; `base = per Meter`):**
   - `per Meter` (`m⁻¹`, `1`), `per Centimeter` (`cm⁻¹`, `100`), `per Millimeter` (`mm⁻¹`, `1000`), `per Inch` (`in⁻¹`, `39.37007874015748`), `Kayser` (`K`, `100`). Kayser = 1 per Centimeter exactly (100 per Meter), kept separate. 1 inch = 0.0254 m exactly.
   - Only full unit phrases canonicalize to Wave Number; bare length names remain with Length.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Wave Number queries (e.g. `"per meter to per centimeter"`, `"wave number badlo"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `100 per Meter = 1 per Centimeter`; `1 per Centimeter = 1 Kayser`; `1000 per Meter = 1 per Millimeter`; `39.37007874015748 per Meter = 1 per Inch`; `2 Kayser = 200 per Meter`; `5 per Inch = 196.850393700787 per Meter`.
   - Admin Progress updates to `3,117 + 20 = 3,137` (`Unit Conversion — Wave Number 20 / 20`, preserving every prior category count untouched).

---

## 54. Engine Step 44 — 12 Unit Conversion — Thermal Conductivity Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,137` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-5559–TV-T-5570) — no fake/filler tools.
2. **Exact 4-Unit Thermal Conductivity Table (`4 × 3 = 12` ordered pairs; `base = Watts per Meter Kelvin`):**
   - `Watts per Meter Kelvin` (`W/(m·K)`, `1`), `BTU per Hour Foot Fahrenheit` (`BTU/(h·ft·°F)`, `1.730734666371391`), `cal per Second cm Celsius` (`cal/(s·cm·°C)`, `418.68`), `kcal per Hour Meter Celsius` (`kcal/(h·m·°C)`, `1.163`). BTU(IT) = 1055.05585262 J, cal(IT) = 4.1868 J exactly; 1 ft = 0.3048 m; °F interval = 5/9 K.
   - Only full unit phrases canonicalize to Thermal Conductivity.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Thermal Conductivity queries (e.g. `"watts per meter kelvin to btu per hour foot fahrenheit"`, `"thermal conductivity badlo"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 cal per Second cm Celsius = 418.68 Watts per Meter Kelvin`; `1 kcal per Hour Meter Celsius = 1.163 Watts per Meter Kelvin`; `1 BTU per Hour Foot Fahrenheit = 1.73073466637139 Watts per Meter Kelvin`; `418.68 Watts per Meter Kelvin = 1 cal per Second cm Celsius`; `2 Watts per Meter Kelvin = 1.71969045571797 kcal per Hour Meter Celsius`.
   - Admin Progress updates to `3,137 + 12 = 3,149` (`Unit Conversion — Thermal Conductivity 12 / 12`, preserving every prior category count untouched).

---

## 55. Engine Step 45 — 12 Unit Conversion — Surface Tension Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,149` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6229–TV-T-6240) — no fake/filler tools.
2. **Exact 4-Unit Surface Tension Table (`4 × 3 = 12` ordered pairs; `base = Newtons per Meter`):**
   - `Newtons per Meter` (`N/m`, `1`), `Dynes per Centimeter` (`dyn/cm`, `0.001`), `Pound per Foot` (`lbf/ft`, `14.593902937206362`), `Erg per sq cm` (`erg/cm²`, `0.001`). Pound = pound-force (lbf = 4.4482216152605 N exactly); 1 ft = 0.3048 m. 1 erg/cm² = 1 dyn/cm exactly, kept separate.
   - Only full unit phrases canonicalize to Surface Tension.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Surface Tension queries (e.g. `"newtons per meter to dynes per centimeter"`, `"surface tension badlo"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 Newtons per Meter = 1000 Dynes per Centimeter`; `72 Dynes per Centimeter = 0.072 Newtons per Meter`; `1 Pound per Foot = 14.5939029372064 Newtons per Meter`; `5 Erg per sq cm = 5 Dynes per Centimeter`; `1 Newtons per Meter = 1000 Erg per sq cm`.
   - Admin Progress updates to `3,149 + 12 = 3,161` (`Unit Conversion — Surface Tension 12 / 12`, preserving every prior category count untouched).

---

## 56. Engine Step 46 — 12 Unit Conversion — Specific Volume Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,161` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6247–TV-T-6258) — no fake/filler tools.
2. **Exact 4-Unit Specific Volume Table (`4 × 3 = 12` ordered pairs; `base = Cubic Meters per kg`):**
   - `Cubic Meters per kg` (`m³/kg`, `1`), `Cubic Feet per lb` (`ft³/lb`, `0.06242796057614461`), `Liters per kg` (`L/kg`, `0.001`), `Gallons per lb` (`gal/lb`, `0.008345404452019332`). Gallon = US gallon (3.785411784 L exactly); 1 lb = 0.45359237 kg exactly; 1 ft = 0.3048 m exactly.
   - Only full unit phrases canonicalize to Specific Volume.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Specific Volume queries (e.g. `"cubic meters per kg to liters per kg"`, `"specific volume badlo"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 Cubic Meters per kg = 1000 Liters per kg`; `1 Cubic Feet per lb = 0.0624279605761446 Cubic Meters per kg`; `1 Gallons per lb = 0.00834540445201933 Cubic Meters per kg`; `1000 Liters per kg = 1 Cubic Meters per kg`; `1 Cubic Meters per kg = 16.0184633739601 Cubic Feet per lb`.
   - Admin Progress updates to `3,161 + 12 = 3,173` (`Unit Conversion — Specific Volume 12 / 12`, preserving every prior category count untouched).

---

## 57. Engine Step 47 — 12 Unit Conversion — Moment of Inertia Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,173` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6325–TV-T-6336) — no fake/filler tools.
2. **Exact 4-Unit Moment of Inertia Table (`4 × 3 = 12` ordered pairs; `base = kg sq Meter`):**
   - `kg sq Meter` (`kg·m²`, `1`), `g sq Centimeter` (`g·cm²`, `0.0000001`), `lb sq Foot` (`lb·ft²`, `0.0421401100938048`), `slug sq Foot` (`slug·ft²`, `1.3558179483314004`). lb = pound-mass (0.45359237 kg exactly); 1 ft = 0.3048 m exactly; slug = 14.593902937206364 kg (1 slug = 1 lbf·s²/ft, lbf = 4.4482216152605 N exactly).
   - Only full unit phrases canonicalize to Moment of Inertia.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Moment of Inertia queries (e.g. `"kg sq meter to g sq centimeter"`, `"moment of inertia badlo"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 kg sq Meter = 10000000 g sq Centimeter`; `1 slug sq Foot = 1.3558179483314 kg sq Meter`; `1 lb sq Foot = 0.0421401100938048 kg sq Meter`; `10000000 g sq Centimeter = 1 kg sq Meter`; `1 kg sq Meter = 23.7303604042319 lb sq Foot`.
   - Admin Progress updates to `3,173 + 12 = 3,185` (`Unit Conversion — Moment of Inertia 12 / 12`, preserving every prior category count untouched).

---

## 58. Engine Step 48 — 12 Unit Conversion — Specific Heat Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,185` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6349–TV-T-6360) — no fake/filler tools.
2. **Exact 4-Unit Specific Heat Table (`4 × 3 = 12` ordered pairs; `base = Joules per kg Kelvin`):**
   - `Joules per kg Kelvin` (`J/(kg·K)`, `1`), `BTU per lb Fahrenheit` (`BTU/(lb·°F)`, `4186.8`), `cal per g Celsius` (`cal/(g·°C)`, `4184`), `kJ per kg Kelvin` (`kJ/(kg·K)`, `1000`). BTU = BTU(IT) (1055.05585262 J exactly); cal = thermochemical calorie cal_th (4.184 J exactly); 1 lb = 0.45359237 kg exactly; °F interval = 5/9 K, °C interval = 1 K. Hence 1 BTU/(lb·°F) = 4186.8 J/(kg·K) and 1 cal/(g·°C) = 4184 J/(kg·K) exactly — kept separate.
   - Only full unit phrases canonicalize to Specific Heat.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Specific Heat queries (e.g. `"joules per kg kelvin to btu per lb fahrenheit"`, `"specific heat badlo"`) while `"alfaz ginti"` and `"volt to millivolt"` remain `#1`.
   - Spot-checks: `1 BTU per lb Fahrenheit = 4186.8 Joules per kg Kelvin`; `1 cal per g Celsius = 4184 Joules per kg Kelvin`; `4186.8 Joules per kg Kelvin = 4.1868 kJ per kg Kelvin`; `1 kJ per kg Kelvin = 1000 Joules per kg Kelvin`; `1 cal per g Celsius = 0.999331231489443 BTU per lb Fahrenheit`.
   - Admin Progress updates to `3,185 + 12 = 3,197` (`Unit Conversion — Specific Heat 12 / 12`, preserving every prior category count untouched).

## 59. Engine Step 49 — 6 Unit Conversion — Heat Transfer Coefficient Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,197` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6241–TV-T-6246) — no fake/filler tools.
2. **Exact 3-Unit Heat Transfer Coefficient Table (`3 × 2 = 6` ordered pairs; `base = Watts per sq Meter Kelvin`):**
   - `Watts per sq Meter Kelvin` (`W/(m²·K)`, `1`), `BTU per Hour sq Foot Fahrenheit` (`BTU/(h·ft²·°F)`, `5.678263341113488`), `cal per Second sq cm Celsius` (`cal/(s·cm²·°C)`, `41868`). BTU = BTU(IT) (1055.05585262 J exactly); cal = International Table calorie cal_IT (4.1868 J exactly — pinned, distinct from thermochemical cal_th 4.184 J); 1 ft = 0.3048 m exactly (1 sq ft = 0.09290304 sq m); °F interval = 5/9 K, °C interval = 1 K. Hence 1 BTU/(h·ft²·°F) = 1055.05585262/3600/0.09290304/(5/9) = 5.678263341113488 W/(m²·K) and 1 cal/(s·cm²·°C) = 4.1868/0.0001 = 41868 W/(m²·K) exactly.
   - Only full unit phrases canonicalize to Heat Transfer Coefficient.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Heat Transfer Coefficient queries (`"watts per sq meter kelvin to btu per hour sq foot fahrenheit"` -> `watts-per-sq-meter-kelvin-to-btu-per-hour-sq-foot-fahrenheit-converter`; `"heat transfer coefficient badlo"` and `"heat transfer badlo"` -> same #1) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1 BTU per Hour sq Foot Fahrenheit = 5.67826334111349 Watts per sq Meter Kelvin`; `1 cal per Second sq cm Celsius = 41868 Watts per sq Meter Kelvin`; `5.678263341113488 Watts per sq Meter Kelvin = 1 BTU per Hour sq Foot Fahrenheit`.
   - Admin Progress updates to `3,197 + 6 = 3,203` (`Unit Conversion — Heat Transfer Coefficient 6 / 6`, preserving every prior category count untouched).

## 60. Engine Step 50 — 6 Unit Conversion — Molar Volume Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,203` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6259–TV-T-6264) — no fake/filler tools.
2. **Exact 3-Unit Molar Volume Table (`3 × 2 = 6` ordered pairs; `base = Cubic Meters per Mole`):**
   - `Cubic Meters per Mole` (`m³/mol`, `1`), `Liters per Mole` (`L/mol`, `0.001`), `Cubic Feet per Mole` (`ft³/mol`, `0.028316846592`). 1 L = 0.001 cubic meters exactly; 1 ft = 0.3048 m exactly, so 1 cubic foot = 0.028316846592 cubic meters exactly.
   - Only full unit phrases (… per Mole) canonicalize to Molar Volume — bare mole/mol stays with Molar Amount and bare liter/cubic units stay with Volume.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Molar Volume queries (`"cubic meters per mole to liters per mole"` -> `cubic-meters-per-mole-to-liters-per-mole-converter`; `"molar volume badlo"` -> same #1) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1 Cubic Meters per Mole = 1000 Liters per Mole`; `1 Cubic Feet per Mole = 28.316846592 Liters per Mole`; `28.316846592 Liters per Mole = 1 Cubic Feet per Mole`.
   - Admin Progress updates to `3,203 + 6 = 3,209` (`Unit Conversion — Molar Volume 6 / 6`, preserving every prior category count untouched).

## 61. Engine Step 51 — 6 Unit Conversion — Angular Momentum Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,209` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6337–TV-T-6342) — no fake/filler tools.
2. **Exact 3-Unit Angular Momentum Table (`3 × 2 = 6` ordered pairs; `base = kg sq Meter per Second`):**
   - `kg sq Meter per Second` (`kg·m²/s`, `1`), `Joule Second` (`J·s`, `1`), `Erg Second` (`erg·s`, `0.0000001`). 1 Joule Second = 1 kg sq Meter per Second exactly (identity, kept as its own unit); 1 Erg Second = 0.0000001 Joule Second exactly (1 erg = 10^-7 J).
   - Only full unit phrases canonicalize to Angular Momentum — bare joule/erg stay with Energy.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Angular Momentum queries (`"kg sq meter per second to joule second"` -> `kg-sq-meter-per-second-to-joule-second-converter`; `"angular momentum badlo"` -> same #1) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1 kg sq Meter per Second = 1 Joule Second`; `1 kg sq Meter per Second = 10000000 Erg Second`; `10000000 Erg Second = 1 Joule Second`.
   - Admin Progress updates to `3,209 + 6 = 3,215` (`Unit Conversion — Angular Momentum 6 / 6`, preserving every prior category count untouched).

## 62. Engine Step 52 — 6 Unit Conversion — Impulse Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,215` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6343–TV-T-6348) — no fake/filler tools.
2. **Exact 3-Unit Impulse Table (`3 × 2 = 6` ordered pairs; `base = Newton Second`):**
   - `Newton Second` (`N·s`, `1`), `Pound Second` (`lbf·s`, `4.4482216152605`), `Dyne Second` (`dyn·s`, `0.00001`). Pound = pound-force second (lbf·s, pinned: 1 lbf = 4.4482216152605 N exactly, so 1 Pound Second = 4.4482216152605 Newton Second); 1 Dyne Second = 0.00001 Newton Second exactly (1 dyn = 10^-5 N).
   - Only full unit phrases (… Second) canonicalize to Impulse — bare newton/dyne stay with Force and bare pound stays with Mass & Weight.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Impulse queries (`"newton second to pound second"` -> `newton-second-to-pound-second-converter`; `"impulse badlo"` -> same #1) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1 Pound Second = 4.4482216152605 Newton Second`; `1 Newton Second = 100000 Dyne Second`; `100000 Dyne Second = 0.224808943099711 Pound Second`.
   - Admin Progress updates to `3,215 + 6 = 3,221` (`Unit Conversion — Impulse 6 / 6`, preserving every prior category count untouched).

## 63. Engine Step 53 — 6 Unit Conversion — Magnetic Field Strength Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,221` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6361–TV-T-6366) — no fake/filler tools.
2. **Exact 3-Unit Magnetic Field Strength Table (`3 × 2 = 6` ordered pairs; `base = Ampere per Meter`):**
   - `Ampere per Meter` (`A/m`, `1`), `Oersted` (`Oe`, `79.57747154594767`), `Gilbert per cm` (`Gi/cm`, `79.57747154594767`). 1 Oersted = 1000/(4π) Ampere per Meter = 79.57747154594767 A/m; 1 Gilbert per cm = 1000/(4π) Ampere per Meter as well (same factor, identity with Oersted — kept as its own unit).
   - Only full unit phrases canonicalize to Magnetic Field Strength — bare ampere stays with Electric Current and bare gilbert/gi stay with the existing Electric Current Gilbert entry.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Magnetic Field Strength queries (`"ampere per meter to oersted"` -> `ampere-per-meter-to-oersted-converter`; `"magnetic field strength badlo"` and `"magnetic field badlo"` -> same #1; `"gilbert to ampere"` still -> `gilbert-to-ampere-converter`) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1 Oersted = 79.5774715459477 Ampere per Meter`; `1 Gilbert per cm = 1 Oersted`; `79.57747154594767 Ampere per Meter = 1 Oersted`.
   - Admin Progress updates to `3,221 + 6 = 3,227` (`Unit Conversion — Magnetic Field Strength 6 / 6`, preserving every prior category count untouched).

## 64. Engine Step 54 — 6 Unit Conversion — Energy Density Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,227` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6389–TV-T-6394) — no fake/filler tools.
2. **Exact 3-Unit Energy Density Table (`3 × 2 = 6` ordered pairs; `base = Joules per Liter`):**
   - `Joules per Liter` (`J/L`, `1`), `BTU per Gallon` (`BTU/gal`, `278.71626993910156`), `kWh per Liter` (`kWh/L`, `3600000`). BTU = BTU(IT) (1055.05585262 J exactly) and Gallon = US gallon (3.785411784 L exactly), both pinned; hence 1 BTU per Gallon = 1055.05585262/3.785411784 = 278.71626993910156 Joules per Liter. 1 kWh = 3600000 J exactly, so 1 kWh per Liter = 3600000 Joules per Liter.
   - Only full unit phrases canonicalize to Energy Density — bare kwh stays with Energy (kilowatt-hour) and bare gallon stays with Volume.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Energy Density queries (`"joules per liter to btu per gallon"` -> `joules-per-liter-to-btu-per-gallon-converter`; `"energy density badlo"` -> same #1; `"kwh to joule"` still -> `kilowatt-hour-to-joule-converter`, `"gallon to liter"` still -> `us-gallon-to-liter-converter`) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1 BTU per Gallon = 278.716269939102 Joules per Liter`; `1 kWh per Liter = 3600000 Joules per Liter`; `278.71626993910156 Joules per Liter = 1 BTU per Gallon`.
   - Admin Progress updates to `3,227 + 6 = 3,233` (`Unit Conversion — Energy Density 6 / 6`, preserving every prior category count untouched).

## 65. Engine Step 55 — 6 Unit Conversion — Engine Displacement Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,233` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, `generateOrderedUnitPairTools()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6531–TV-T-6536) — no fake/filler tools.
2. **Exact 3-Unit Engine Displacement Table (`3 × 2 = 6` ordered pairs; `base = Liters Displacement`):**
   - `Cubic Centimeters Displacement` (`cc`, `0.001`), `Cubic Inches Displacement` (`in³`, `0.016387064`), `Liters Displacement` (`L`, `1`). Base = Liters Displacement: 1 Cubic Centimeter Displacement = 0.001 Liters Displacement exactly; 1 Cubic Inch Displacement = 0.016387064 Liters Displacement exactly (1 in = 2.54 cm exactly).
   - Only full … Displacement phrases canonicalize to Engine Displacement — bare cc stays with Volume (cubic-centimeter) and bare liter/cubic units stay with Volume.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search finds Engine Displacement queries (`"cubic centimeters displacement to liters displacement"` -> `cubic-centimeters-displacement-to-liters-displacement-converter`; `"engine displacement badlo"` and `"engine cc badlo"` -> `cubic-centimeters-displacement-to-cubic-inches-displacement-converter` #1; `"cc to liter"` still -> `cubic-centimeter-to-liter-converter`) while `"alfaz ginti"`, `"hex to rgb"`, and `"specific heat badlo"` remain `#1` for their tools.
   - Spot-checks: `1000 Cubic Centimeters Displacement = 1 Liters Displacement`; `1 Cubic Inches Displacement = 16.387064 Cubic Centimeters Displacement`; `1 Liters Displacement = 61.0237440947323 Cubic Inches Displacement`.
   - Admin Progress updates to `3,233 + 6 = 3,239` (`Unit Conversion — Engine Displacement 6 / 6`, preserving every prior category count untouched).

## 66. Engine Step 56 — 12 Unit Conversion — Blood Glucose Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,239` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6045–TV-T-6056) — no fake/filler tools.
2. **Exact Table (`4 × 3 = 12` ordered pairs):**
   - 4-unit blood glucose table relative to mg per dL Glucose (`src/tools/unit-converter/bloodGlucoseUnits.ts`: `mg per dL Glucose` (`mg/dL`, `1`), `mmol per L Glucose` (`mmol/L`, `18.01559`), `g per L Glucose` (`g/L`, `100`), `mg Percent Glucose` (`mg%`, `1`)).
   - Standard factor pinned: 1 mmol/L Glucose = 18.01559 mg/dL; 1 g/L = 100 mg/dL exactly; mg% is identity with mg/dL (kept as its own unit). Every Blood Glucose page summary carries “Standard conversion factor only — not medical advice” (EN + UR). Only full … Glucose phrases canonicalize — bare mg/mmol stay with their existing categories.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search: "mg per dl glucose to mmol per l glucose" -> `mg-per-dl-glucose-to-mmol-per-l-glucose-converter`; "blood glucose badlo" -> same #1; `"alfaz ginti"` and `"hex to rgb"` remain `#1` for their tools.
   - Spot-checks: `180.1559 mg per dL Glucose = 10 mmol per L Glucose`; `5.5 mmol per L Glucose = 99.085745 mg per dL Glucose`; `1 g per L Glucose = 100 mg per dL Glucose`; `95 mg Percent Glucose = 95 mg per dL Glucose`.
   - Admin Progress updates to `3,239 + 12 = 3,251` (`Unit Conversion — Blood Glucose 12 / 12`, preserving every prior category count untouched).

## 67. Engine Step 57 — 2 Unit Conversion — Cholesterol Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,251` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6057–TV-T-6058) — no fake/filler tools.
2. **Exact Table (`2 × 1 = 2` ordered pairs):**
   - 2-unit cholesterol table relative to mg per dL Cholesterol (`src/tools/unit-converter/cholesterolUnits.ts`: `mg per dL Cholesterol` (`mg/dL`, `1`), `mmol per L Cholesterol` (`mmol/L`, `38.67`)).
   - Standard factor pinned: 1 mmol/L Cholesterol = 38.67 mg/dL. Every Cholesterol page summary carries “Standard conversion factor only — not medical advice” (EN + UR). Only full … Cholesterol phrases canonicalize.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search: "mg per dl cholesterol to mmol per l cholesterol" -> `mg-per-dl-cholesterol-to-mmol-per-l-cholesterol-converter`; "cholesterol badlo" -> same #1; `"alfaz ginti"` and `"hex to rgb"` remain `#1` for their tools.
   - Spot-checks: `5 mmol per L Cholesterol = 193.35 mg per dL Cholesterol`; `193.35 mg per dL Cholesterol = 5 mmol per L Cholesterol`.
   - Admin Progress updates to `3,251 + 2 = 3,253` (`Unit Conversion — Cholesterol 2 / 2`, preserving every prior category count untouched).

## 68. Engine Step 58 — 2 Unit Conversion — Power Density Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,253` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-6387–TV-T-6388) — no fake/filler tools.
2. **Exact Table (`2 × 1 = 2` ordered pairs):**
   - 2-unit power density table relative to Watts per sq Meter (`src/tools/unit-converter/powerDensityUnits.ts`: `Watts per sq Meter` (`W/m²`, `1`), `BTU per Hour sq Foot` (`BTU/(h·ft²)`, `3.154590745062146`)).
   - BTU = BTU(IT) (1055.05585262 J exactly) and foot exact (0.3048 m), both pinned; hence 1 BTU per Hour sq Foot = 1055.05585262/3600/0.09290304 = 3.154590745062146 Watts per sq Meter. Only full unit phrases canonicalize — bare watt/btu stay with Power.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search: "watts per sq meter to btu per hour sq foot" -> `watts-per-sq-meter-to-btu-per-hour-sq-foot-converter`; "power density badlo" -> same #1; `"alfaz ginti"` and `"hex to rgb"` remain `#1` for their tools.
   - Spot-checks: `1 BTU per Hour sq Foot = 3.15459074506215 Watts per sq Meter`; `3.154590745062146 Watts per sq Meter = 1 BTU per Hour sq Foot`.
   - Admin Progress updates to `3,253 + 2 = 3,255` (`Unit Conversion — Power Density 2 / 2`, preserving every prior category count untouched).

## 69. Engine Step 59 — 14 Unit Conversion — Cooking Volume Tools
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,255` tools, `5` locales (`EN`/`UR` live, `HI`/`AR`/`BN` draft selectable — `2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched.
   - Reuses `defineTool()`, Vite/Node auto-discovery (`src/tools/registry.ts` + `src/server/toolDiscovery.ts`), and `EngineToolShell`. Real functional tools only, from the verified 10,000-tool CSV list (TV-T-5857–TV-T-5870) — no fake/filler tools.
2. **Exact Table (`14 explicit CSV pairs (not a full matrix)` ordered pairs):**
   - 8-unit cooking volume table relative to Fluid Ounce (`src/tools/unit-converter/cookingVolumeUnits.ts`: `Cup` (`cup`, `8`), `Tablespoon` (`tbsp`, `0.5`), `Teaspoon` (`tsp`, `0.16666666666666666`), `Milliliter` (`mL`, `0.033814022701843`), `Fluid Ounce` (`fl oz`, `1`), `Liter` (`L`, `33.814022701843`), `Pint` (`pt`, `16`), `Quart` (`qt`, `32`)).
   - US customary pinned: 1 US cup = 8 fl oz, 1 tbsp = 0.5 fl oz, 1 tsp = 1/6 fl oz, 1 fl oz = 29.5735295625 mL exactly, 1 pint = 16 fl oz, 1 quart = 32 fl oz. CSV slugs are distinct from the existing Volume category slugs (e.g. `cup-to-fluid-ounce-converter` vs `cup-to-us-fluid-ounce-converter`); exactly the 14 CSV pairs involving Fluid Ounce are built via explicit `createUnitConverterTool` pairs — no invented extra pairs. Generic cup/liter/etc. canonical keys stay with Volume; search treats `fluid-ounce` as equivalent to `us-fluid-ounce` so the exact CSV slug ranks #1 for “cup to fluid ounce”.
3. **Search, Locales & Spot-Checks:**
   - EN + UR pages like all other engine tools; `HI`/`AR`/`BN` preserve existing fallback notice.
   - Search: "cup to fluid ounce" -> `cup-to-fluid-ounce-converter`; "tablespoon to fluid ounce" -> `tablespoon-to-fluid-ounce-converter`; "cooking volume badlo" -> `cup-to-fluid-ounce-converter`; "cc to liter" still -> `cubic-centimeter-to-liter-converter`; `"alfaz ginti"` and `"hex to rgb"` remain `#1` for their tools.
   - Spot-checks: `1 Cup = 8 Fluid Ounce`; `1 Fluid Ounce = 2 Tablespoon`; `3 Teaspoon = 0.5 Fluid Ounce`; `1 Fluid Ounce = 29.5735295625 Milliliter`; `1 Liter = 33.814022701843 Fluid Ounce`; `32 Fluid Ounce = 1 Quart`.
   - Admin Progress updates to `3,255 + 14 = 3,269` (`Unit Conversion — Cooking Volume 14 / 14`, preserving every prior category count untouched).

## 70. Engine Step 60 — 25 Math Calculators (Calculator Family Batch 1)
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,269` tools, `5` locales (`2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched. No UI/UX change to existing tools.
   - New calculator template `src/tools/calculator-math/template.ts` on `defineTool()` + `standard-io` `EngineToolShell` layout (formatted result, formula, working, copy). Real functional tools only, from the verified 10,000-tool CSV list — no fake/filler tools.
2. **Tools & Formulas (25):** Percentage `(part/whole)×100`; Percentage Increase/Decrease; Reverse Percentage `value/(pct/100)`; Exponent `base^exp`; Logarithm `ln(v)/ln(base)`; Square/Cube/Nth Root; Factorial exact BigInt 0–1000; GCD (Euclidean); LCM `|ab|/GCD`; Prime Checker; Prime Factorisation with powers; Quadratic `(-b±√(b²-4ac))/2a` incl. complex roots; Linear `x=-b/a`; Arithmetic/Geometric Sequence nth term + sum; Fibonacci exact BigInt 0–1000; Modular Arithmetic non-negative remainder; Natural Logarithm; Antilog `10^x`; Rounding half away from zero; Absolute Value; Reciprocal `1/x`. Invalid inputs (zero whole/base/modulus, negative even root, non-integer factorial, etc.) return friendly errors.
3. **Search, Locales & Spot-Checks:**
   - EN + UR titles/labels; Roman Urdu keywords (e.g. "feesad calculator", "jazar calculator"); HI/AR/BN draft pattern preserved.
   - Spot-checks exact: 45/60 = 75%; 2^10 = 1024; log10(1000) = 3; √144 = 12; 20! = 2432902008176640000; GCD(48,36) = 12; LCM(12,18) = 36; 360 = 2^3 × 3^2 × 5; x²-5x+6 roots 3, 2; F20 = 6765; -17 mod 5 = 3.
   - Admin Progress updates to `3,269 + 25 = 3,294` (`Math Calculators 25 / 25`, priors untouched).

## 71. Engine Step 61 — 25 More Math Calculators (Calculator Family Batch 2)
1. **Preservation & Existing Engine Reuse:**
   - Preserves ALL existing `3,294` tools, `5` locales (`2 Live · 3 Draft · 25 Soon`), admin, search, existing theme, `0 B` privacy, FREE/browser-only/no-login/mobile-first policy, and `"Zainab Fatima"` ownership untouched. No UI/UX change.
   - Same calculator template as §70. Real functional tools only, from the verified 10,000-tool CSV list — no fake/filler tools, no duplicate-slug re-skins.
2. **Tools & Formulas (25):** Cubic solver (depressed cubic, Cardano/trigonometric, complex pair when discriminant > 0); Trigonometry in degrees (tan undefined at 90°+180°k); Inverse Trigonometry in degrees (domain −1..1); Hyperbolic sinh/cosh/tanh; Complex add/subtract/multiply/divide; Decimal → Binary/Hex/Octal; Roman Numerals 1–3999; Number to Words to trillions; Arithmetic Sequence Generator; Pascal row exact BigInt; Binomial Expansion coefficients + value; Congruence a ≡ b (mod m); Diophantine ax+by=c with general solution / no-solution; Continued Fraction; Exponential Growth `P(1+r)^t` / Decay `P(1−r)^t`; Half-Life `P(1/2)^(t/T)`; Doubling Time `ln2/ln(1+r)`; Rule of 72 `72/rate` with exact comparison; Significant Figures rounding; Dice Probability exact count; Coin Flip `C(n,k)/2ⁿ`; Lottery Odds `1 in C(n,k)`. Invalid inputs return friendly errors.
3. **Search, Locales & Spot-Checks:**
   - EN + UR titles/labels; Roman Urdu keywords (e.g. "sin cos tan nikalo", "binary me badlo"); HI/AR/BN draft pattern preserved.
   - Spot-checks exact: x³−6x²+11x−6 roots 3, 2, 1; sin30° = 0.5; arcsin(0.5) = 30°; (3+2i)(1−4i) = 11−10i; 42 = 101010₂; 255 = FF₁₆; 2026 = MMXXVI; Pascal row 6 = 1,6,15,20,15,6,1; 355/113 = [3; 7, 16]; half-life 100 → 12.5 after 3 half-lives; dice total 7 with 2d6 = 6/36; coin 5 heads in 10 = 24.609375%; lottery 6/49 = 1 in 13,983,816.
   - Admin Progress updates to `3,294 + 25 = 3,319` (`Math Calculators 50 / 50`, priors untouched).

## 72. Engine Step 62 — 24 More Math Calculators (Calculator Family Batch 3)
1. **Preservation:** All existing `3,319` tools, `5` locales, admin, search, theme, `0 B` privacy, owner `"Zainab Fatima"` untouched. No UI/UX change; calculator template gains text fields on the same shell.
2. **Tools (100):** Text Utilities 48, Developer Utilities 29, Generators 23 (full list in DEC-081). Text batch 1: Scientific (safe parser, trig degrees), Fraction/Decimal exact arithmetic, System of Equations (Cramer), Matrix add/subtract/multiply/determinant/inverse/transpose/eigenvalues (2×2), Vector add/dot/cross (3D), Words to Number, Boolean Logic, Set Theory, Graph Theory (undirected), Pi circle, Euler e^x, Golden Ratio split, Random (crypto RNG, rejection sampling), Poker Odds exact counts, Blackjack bust odds (infinite-deck model stated). Symbolic calculus + duplicates skipped, not faked.
3. **Checks:** CSV parity 24/24; spot-checks exact; Admin `3,319 + 24 = 3,343` (`Math Calculators 74 / 74`, priors untouched).

## 73. Engine Step 63 — 100 Mega Tools (Text 48 + Developer 29 + Generators 23, Mega-Tools-First)
1. **Direction & Preservation:** Owner instruction 2026-12-12 — mega tools first: tools people must visit the site for, not tools Google answers at the top of search (translation, simple converters/calculators). All existing `3,343` tools, `5` locales (`2 Live · 3 Draft · 25 Soon`), admin, search, theme, `0 B` privacy, owner `"Zainab Fatima"` untouched. No UI/UX/design change; `standard-io` shell gains a `textarea` field kind with existing classes and multi-line result rendering. Homepage prominence with identical design: featured 6 mega tools, mega category sections before converter sections, mega marquee + hero chip (same components/cards/tokens).
2. **Tools (100):** Text Utilities 48, Developer Utilities 29, Generators 23 (full list in DEC-081). Text batch 1: Lorem Ipsum Generator (1–20 paragraphs), Text Reverser (Unicode-safe), Remove Duplicate Lines (first copy kept), Slug Generator (accents stripped, Unicode letters kept), Remove Extra Spaces, XML/HTML Formatters (indent by depth, void tags inline), CSS Formatter (one declaration per line), SQL Formatter (uppercase keywords, clause lines, quoted literals untouched), Morse Code Encoder/Decoder (ITU), Bold/Italic/Small Caps/Strikethrough generators (real Unicode), URL Encoder/Decoder, HTML Entity Encoder/Decoder (named/decimal/hex), Emoji Remover, Word Frequency Counter (top 20), Find and Replace (literal, counted), Sort Lines Alphabetically (natural numbers), Shuffle Lines (crypto RNG). Invalid input returns friendly errors.
3. **Skipped, not faked:** PDF compress/rotate/delete/extract/watermark/protect and image crop/rotate/blur/pixelate/add-text — need a file-upload/download shell extension and a PDF library dependency decision. Text-to-speech, speech-to-text, paraphraser, grammar/plagiarism checkers need server/AI.
4. **Checks:** CSV parity 100/100; spot-checks exact; Admin `3,343 + 100 = 3,443` (`Text Utilities 48 / 48`, `Developer Utilities 29 / 29`, `Generators 23 / 23`, priors untouched).

## 74. Engine Step 64 — 75 More Mega Tools (Text +25, Developer +25, Generators +25)
1. **Reuse Policy:** Existing engine/`standard-io` shell/classes and mega template only; no UI/UX/theme/locale changes; homepage mega-first from Step 63 unchanged; prior tools, languages, admin, search and `0 B` privacy preserved.
2. **Tools (75):** Text +25 (JS formatter; affine/Playfair/rail-fence/Bacon/Beaufort/autokey ciphers; Braille/leetspeak both ways; zalgo/vaporwave/aesthetic; emoji picker; random paragraph; ASCII art + ASCII/Unicode converters; AES-256-GCM encryptor/decryptor; text hasher; resignation/leave letters). Developer +25 (meta/hashtag/robots/sitemap generators; keyword density; SEO title/meta/heading checkers; SERP preview; schema generators; HTML/CSS validators; JS/HTML/CSS minifiers; password strength; JWT decoder; hash/HMAC/API-key; IBAN/Luhn validators; UTM). Generators +25 (channel/pet/baby/fantasy/superhero/rap/band/book/team/startup/restaurant/podcast names; story plot; random date/emoji/team/order; spin wheel; card draw; quotes; birthday wishes; cover letter; email subjects; mission statements). Exact CSV slugs, EN+UR, Roman Urdu search.
3. **Scale:** Tracker `3,443 + 75 = 3,518` (`17` core + `3,501` engine). Image/PDF file tools deferred pending file-shell + PDF-library decision, not faked.

## 75. Engine Step 65 — 75 Mega Tools (Design & Colour 25 + Finance 25 + Everyday & Health 25)
1. **Reuse Policy:** Existing engine/`standard-io` shell/classes and mega template only; three new categories wired into bench/homepage mega-first order/header/icons/admin with existing tokens; no UI/UX/theme/locale change; prior tools, languages, search and `0 B` privacy preserved. Exact-title search ranking fix included.
2. **Tools (75):** Design & Colour 25 (colour picker, gradient/palette, WCAG contrast + palette report, CSS shadow/radius/button/gradient-text/clip-path/grid/flexbox/animation/pattern/blob/wave/glass/neumorphism/loader/scrollbar, SVG placeholder/icon, favicon tags, colour-blindness simulator, colour-name finder). Finance 25 (EMI/loan/mortgage/compound/SIP/FD/RD/retirement/savings goal/payoff/comparison/refinance/down payment/salary/take-home/overtime/freelance/break-even/ROI/CAGR/NPV/IRR/inflation/gratuity; assumptions stated, tax % user-entered). Everyday & Health 25 (age/date/business days/grade/GPA/final grade/attendance/reading/typing/paint/tiles/flooring/fuel/electricity-bill estimate/data/BMI/BMR/TDEE/macros/water/heart zones/sleep/pregnancy due date/Pythagorean/concrete; health disclaimers). Exact CSV slugs, EN+UR, Roman Urdu search.
3. **Scale:** Tracker `3,518 + 75 = 3,593` (`17` core + `3,576` engine, 66 engine categories). Zakat not in CSV, not invented; file/server tools deferred, not faked.

## 76. Engine Step 66 — 75 Mega Tools (Geometry 25 + Statistics 25 + Physics 25)
1. **Reuse Policy:** Existing engine/`standard-io` shell/classes and mega template only; three new categories wired into bench/homepage mega-first order/header/icons/admin with existing tokens; no UI/UX/theme/locale change; prior tools, languages, search and `0 B` privacy preserved.
2. **Tools (75):** Geometry 25 (area/volume/distance/midpoint/slope/arc/chord/regular polygon, exact formulas). Statistics 25 (mean/median/mode/variance/SD/quartiles/z-score/correlation/regression/combinations/permutations/distributions/confidence/sample size; population vs sample stated). Physics 25 (mechanics/energy/Ohm/capacitance/gravity/projectile/pendulum/Doppler/ideal gas/buoyancy/photon/Snell/lens; SI units, constants pinned). Exact CSV slugs, EN+UR, Roman Urdu search.
3. **Scale:** Tracker `3,593 + 75 = 3,668` (`17` core + `3,651` engine, 69 engine categories). Code-split deferred to a dedicated verified batch (see DEC-084); file/server tools deferred, not faked.

## 77. Engine Step 67 — 75 Mega Tools (Engineering 25 + Chemistry 25 + Business 25)
1. **Reuse Policy:** Existing engine/`standard-io` shell/classes and mega template only; three new categories wired into bench/homepage mega-first order/header/icons/admin with existing tokens; no UI/UX/theme/locale change; prior tools, languages, search and `0 B` privacy preserved.
2. **Tools (75):** Engineering 25 (beams/gears/bolt torque/bearing/spring/voltage drop/pipe/pump/stress/buckling/belt/hydraulics/duct/lighting/sound/shaft/concrete/steel/cubic yard; assumptions + engineer disclaimer). Chemistry 25 (molarity/dilution/pH/pOH/yield/titration/buffer/Kc/enthalpy/entropy/Gibbs/moles/gas/Arrhenius/Faraday; constants pinned). Business 25 (profit/pricing/invoice/budget/runway/CAC/LTV/churn/MRR/ARR/CTR/CPC/CPM/ROAS/AOV/retention/valuation/equity; currency-agnostic). Exact CSV slugs, EN+UR, Roman Urdu search.
3. **Scale:** Tracker `3,668 + 75 = 3,743` (`17` core + `3,726` engine, 72 engine categories). Formula-parser, tax-slab, file/server tools deferred, not faked.

## 78. Engine Step 68 — 75 Mega Tools (Electrical 25 + Cooking 25 + Sports 25)
1. **Reuse Policy:** Existing engine/`standard-io` shell/classes and mega template only; three new categories wired into bench/homepage mega-first order/header/icons/admin with existing tokens; no UI/UX/theme/locale change; prior tools, languages, search and `0 B` privacy preserved.
2. **Tools (75):** Electrical 25 (energy/breaker/load/generator/UPS/battery/solar/inverter/transformer/motor/resistor code/LED/PCB/antenna/dBm/impedance/resonance/RC filter; safety disclaimer). Cooking 25 (baker %/pizza dough/hydration/coffee/brine/turkey/egg/pasta/rice/syrup/tempering/jam/fermentation/yeast/oven temp/cups-to-grams pins). Sports 25 (rowing/golf/cricket/football/ERA/Elo/marathon/triathlon/MET calories/Wilks/Sinclair/FTP/TSS/CTL/ATL/CSS/VDOT/climbing/surfboard). Exact CSV slugs, EN+UR, Roman Urdu search.
3. **Scale:** Tracker `3,743 + 75 = 3,818` (`17` core + `3,801` engine, 75 engine categories). Education generator/finder, tax-slab, file/server tools deferred, not faked.

## §79 — Engine Step 69: Real PDF Suite (DEC-087)
1. **Core fix:** PDF Merger/Splitter/PDF-to-Image real (actual pages, pdf.js rendering); no count inflation.
2. **Tools:** 19 exact-CSV PDF tools (compressor honest sizes, rotator, watermark, unlocker owner-restrictions only, page deleter/extractor/reorderer, signature typed-visual, form filler, highlighter, annotator, metadata editor/viewer, page numbers, header, footer, size checker, page counter, PDF to ZIP). Locker/redactor/grayscale skipped, not faked.
3. **Scale:** Tracker `3,818 + 19 = 3,837` (`17` core + `3,820` engine, 76 engine categories). Browser-only, 0 bytes uploaded, 30 MB limit.

## §80 — Engine Step 70: 56 Image File Mega Tools (DEC-088)
1. **Tools:** 56 exact-CSV image tools (crop/rotate/flip/watermark/meme/filters/border/rounded/frame/split/combine/collage/metadata viewer+remover/colour picker/palette/histogram/aspect/DPI/Base64/ASCII/CSS/pixel art/emoji/mosaic/puzzle/wallpaper/passport+ID/ICO/SVG/WebP/BMP/TIFF/comparison/difference). ML background/face tools and format-pair filler skipped, not faked.
2. **Scale:** Tracker `3,837 + 56 = 3,893` (`17` core + `3,876` engine, 77 engine categories). Browser-only, 0 bytes uploaded, 30 MB limit; JPEG/WebP/GIF/SVG via browser canvas, PNG/BMP/PPM pure.

## §81 — Engine Step 71: 75 Developer + File Mega Tools (DEC-089)
1. **Tools:** Developer +37 (12 language formatters, MD5, cron/curl generators, diff, fake test data, JSON schema, table-to-markdown, SCSS/LESS→CSS, HTML→JSX, Markdown↔HTML, SVG→JSX, INI/ENV→JSON, JSON→TypeScript/Go/Python) and File Tools 38 (ZIP creator/extractor, Excel↔CSV, size/type checker, renamer/splitter/joiner, Base64/hex/binary both ways, comparison, format/extension/MIME, viewers, Markdown editor, resume/CV/cover-letter/quote/contract, barcode). Exact CSV browser slugs; QR/archive-pair/server document tools skipped, not faked.
2. **Scale:** Tracker `3,893 + 75 = 3,968` (`17` core + `3,951` engine, 78 engine categories). Browser-only, 0 bytes uploaded, 30 MB file limit.

## §82 — Engine Step 72: 75 Creator/SEO/Everyday Mega Tools (DEC-090)
1. **Tools:** Creator & Social 25 (bio/captions/YouTube/engagement/pickers/grid/formatters/hooks), SEO & Marketing 25 (pasted-HTML/XML checkers, OG/Twitter previews, schema generators, ad copy, keyword/content ideas, SWOT, persona), Everyday & Education 25 (Pomodoro schedule, countdowns, world clock, splitters, planners, invoice/receipt, policy drafts, GDPR checklist, TOTP, JWT generator, quiz/flashcards, citations, study planner). Exact CSV browser slugs; live-fetch/server checkers and live-clock widgets skipped, not faked; limits stated in-tool.
2. **Scale:** Tracker `3,968 + 75 = 4,043` (`17` core + `4,026` engine, 81 engine categories). Browser-only, 0 bytes uploaded, no new dependency; main chunk ~1,986 kB (gzip ~558 kB).

## §83 — Step 73: Five Draft Languages ES/FR/PT/ID/RU (DEC-091)
1. **Locales:** Spanish, French, Portuguese, Indonesian, Russian as labelled Draft LTR (homepage + Word Counter, machine-translated banner, noindex/nofollow, selectable menu, English fallback + not-yet-translated notice elsewhere). Counts `2 Live · 8 Draft · 20 Soon`.
2. **Scale:** Tracker unchanged `4,043`; locales `10`. No new dependency/font (lightweight for SEO); main chunk ~2,018 kB (gzip ~568 kB).

## §84 — Step 74: Five Draft Languages DE/JA/VI/TR/KO (DEC-092)
1. **Locales:** German, Japanese, Vietnamese, Turkish, Korean as labelled Draft LTR (homepage + Word Counter, machine-translated banner, noindex/nofollow, selectable menu, English fallback + not-yet-translated notice elsewhere). Counts `2 Live · 13 Draft · 15 Soon`.
2. **Scale:** Tracker unchanged `4,043`; locales `15`. No new dependency/font (lightweight for SEO); main chunk ~2,050 kB (gzip ~580 kB).

## §85 — Step 75: Five Draft Languages ZH/TH/FA/TL/SW (DEC-093)
1. **Locales:** Mandarin Chinese, Thai, Persian (RTL), Tagalog, Swahili as labelled Draft (homepage + Word Counter, machine-translated banner, noindex/nofollow, selectable menu, English fallback + not-yet-translated notice elsewhere). Counts `2 Live · 18 Draft · 10 Soon`.
2. **Scale:** Tracker unchanged `4,043`; locales `20`. No new dependency/font (lightweight for SEO); main chunk ~2,087 kB (gzip ~592 kB).

## §86 — Step 76: Five Draft Languages PA/PS/SD/MS/IT (DEC-094)
1. **Locales:** Punjabi (Shahmukhi, RTL), Pashto (RTL), Sindhi (RTL), Malay, Italian as labelled Draft (homepage + Word Counter, machine-translated banner, noindex/nofollow, selectable menu, English fallback + not-yet-translated notice elsewhere). Counts `2 Live · 23 Draft · 5 Soon`.
2. **Scale:** Tracker unchanged `4,043`; locales `25`. No new dependency/font (lightweight for SEO); main chunk ~2,120 kB (gzip ~602 kB).

## §87 — Step 77: Final Five Draft Languages NL/PL/UK/TA/TE (DEC-095)
1. **Locales:** Dutch, Polish, Ukrainian, Tamil, Telugu as labelled Draft (homepage + Word Counter, machine-translated banner, noindex/nofollow, selectable menu, English fallback + not-yet-translated notice elsewhere). Counts `2 Live · 28 Draft · 0 Soon` — all 30 planned languages selectable.
2. **Scale:** Tracker unchanged `4,043`; locales `30`. No new dependency/font (lightweight for SEO); main chunk ~2,166 kB (gzip ~614 kB).

## §88 — Engine Step 78: 75 Generators/Design/Text Mega Tools (DEC-096)
1. **Tools:** Generators +26 → 74, Design & Colour +25 → 50, Text +24 → 97; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change.
2. **Scale:** Tracker `4,118` (`17` core + `4,101` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,222 kB (gzip ~632 kB).

## §89 — Engine Step 79: 75 Audio/Video/Health/Education/Security/Marketing/Creator Mega Tools (DEC-097)
1. **Tools:** Audio & Video new category 25, Everyday & Education +25 → 50, SEO & Marketing +15 → 40, Creator +10 → 35; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing generic-file/standard-io shells/classes, homepage mega-first, no UI/UX design change. Health tools state not-medical-advice; synthesised sounds stated not recordings; pattern generators stated.
2. **Scale:** Tracker `4,193` (`17` core + `4,176` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,277 kB (gzip ~652 kB).

## §90 — Engine Step 80: 75 Construction/Automotive/Music Calculators (DEC-098)
1. **Tools:** Construction, Automotive and Music new categories 25 each; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Assumptions (densities, dry-volume factors, friction, emission factors, A4=440) stated in-tool; zero-to-sixty labelled rough estimate.
2. **Scale:** Tracker `4,268` (`17` core + `4,251` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,331 kB (gzip ~669 kB).

## §91 — Engine Step 81: 75 Photography/E-commerce/Science Calculators (DEC-099)
1. **Tools:** Photography, E-commerce and Science new categories 25 each; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Solar times labelled approximate; marketplace fee percentages are editable examples with check-current-fees note; tonicity labelled educational, not medical advice.
2. **Scale:** Tracker `4,343` (`17` core + `4,326` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,379 kB (gzip ~684 kB).

## §92 — Engine Step 82: 75 Calculator Depth Tools (DEC-100)
1. **Tools:** Finance +20 → 45, Geometry +12 → 37, Everyday & Health +12 → 37, Physics +10 → 35, Statistics +6 → 31, Engineering +4 → 29, Chemistry +3 → 28, Sports/Cooking/Business/Electrical +2 → 27 each; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Health/finance estimates labelled with formulas and assumptions.
2. **Scale:** Tracker `4,418` (`17` core + `4,401` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,412 kB (gzip ~695 kB).

## §93 — Engine Step 83: 78 Specialised/Date-Time/Education Calculators (DEC-101)
1. **Tools:** Finance/Specialised +30 → 75, Everyday/Date-Time +28 → 65, Everyday & Education +20 → 70; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Islamic-calendar and solar/moon results labelled estimates; customs/insurance use user-entered rates with verify note.
2. **Scale:** Tracker `4,496` (`17` core + `4,479` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,452 kB (gzip ~709 kB).

## §94 — Engine Step 84: 75 Calculator Depth Tools (DEC-102)
1. **Tools:** Finance +25 → 100, Physics +15 → 50, Statistics +15 → 46, Chemistry +10 → 38, Engineering +10 → 39; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. VAT/GST rates user-entered with verify note; weld/rivet/key-size results labelled estimates.
2. **Scale:** Tracker `4,571` (`17` core + `4,554` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,492 kB (gzip ~721 kB).

## §95 — Engine Step 85: 75 Mega Tools Only (DEC-103)
1. **Tools:** Developer +23 → 114, Design +12 → 62, Creator +12 → 47, File +15 → 53, Audio/Video +6 → 31, Text +7 → 104; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing shells/classes, homepage mega-first, no UI/UX design change. Owner redirect: calculators stopped, none added. Barcode/ISBN/ISSN check digits real; DOI formatting only with registration note; sounds synthesised, stated.
2. **Scale:** Tracker `4,646` (`17` core + `4,629` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,534 kB (gzip ~737 kB).

## §96 — Engine Step 86: 75 Mega File Tools Only (DEC-104)
1. **Tools:** Developer +15 → 129, File +15 → 68, Audio/Video +10 → 41, SEO & Marketing +15 → 55, Generators +10 → 84, Everyday & Education +10 → 80; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing shells/classes, homepage mega-first, no UI/UX design change. Owner order: sirf mega file tools — zero calculators added. TAR/gzip/subtitle/RTF processing real; fake addresses labelled test data; OpenAPI check structural.
2. **Scale:** Tracker `4,721` (`17` core + `4,704` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,598 kB (gzip ~762 kB).

## §97 — Engine Step 87: 79 Mega File Tools Only (DEC-105)
1. **Tools:** Developer +30 → 159, File +17 → 85, Audio/Video +4 → 45, Image +2 → 58, Design +1 → 63, SEO & Marketing +4 → 59, Generators +6 → 90, Everyday & Education +12 → 92, Text +1 → 105, Creator +2 → 49; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing shells/classes, homepage mega-first, no UI/UX design change. Owner order: sirf mega file tools — zero calculators added. Binary JSON formats, archive conversions, PDF text extraction/generation, MP4 box parsing and SSH key generation are real.
2. **Scale:** Tracker `4,800` (`17` core + `4,783` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,672 kB (gzip ~788 kB).

## §98 — Engine Step 88: 43 Mega File Tools Only (DEC-106)
1. **Tools:** Developer +24 → 183, File +11 → 96, Everyday & Education +7 → 99, Design +1 → 64; exact CSV slugs, browser-only, EN+UR + Roman Urdu keywords, existing shells/classes, homepage mega-first, no UI/UX design change. Owner order: sirf mega file tools — zero calculators added. JSX compiler, config-language literal pairs, Cedar policy pair, Smile binary pair, PDF/RTF/YAML/TOML document conversions, header-byte file version checker and timer schedules are real; config expressions/functions are rejected honestly.
2. **Scale:** Tracker `4,843` (`17` core + `4,826` engine); locales `30`. No new dependency (lightweight for SEO); main chunk ~2,714 kB (gzip ~790 kB). Strict worth-it mega depth exhausted — remaining browser mega rows are matrices/calculators/duplicates/codec/server/filler.

## §99 — Engine Step 89: 54 Research High-Demand Browser Tools (DEC-107)
1. **Scope:** Research list browser 67 mein se 54 real browser tools; 13 skipped not faked (InPage mapping, HEIC/OCR/background-remover/upscaler/enhancer, MP4→MP3, video GIF/compressor/trimmer, MOV/MKV/WebM→MP4 — heavy codec/AI lightweight ke khilaf). Partial tools (PDF editor, PDF↔Word/Excel/PowerPoint) limits tool ke andar stated. Pakistan tools rates/formulas assumptions stated, editable, official claim nahi.
2. **Scale:** Tracker `4,897` (`17` core + `4,880` engine); locales `30`. Heavy libs qrcode/jsqr/lamejs lazy chunks; main chunk ~2,773 kB (gzip ~824 kB).

## §100 — Engine Step 90: 38 Traffic-Cluster International Tools (DEC-108)
1. **Scope:** Traffic clusters pehle, international audience dhyan mein. Audit first — Step 89 Pakistan cluster tools already existed, duplicates nahi banaye; sirf missing international variants: passport/visa photo presets (US/UK/EU/Schengen/India/UAE/China/Canada/Australia/Pakistan), compress image 20/50/100/200KB pages, QR variants (WiFi/vCard/WhatsApp/URL/email/SMS/phone/location), generic income tax/electricity bill/gold/land area, GPA/grade/SAT-ACT student tools, prayer any city, Qibla, Hijri both directions. Presets/formulas stated, official claim nahi.
2. **Scale:** Tracker `4,935` (`17` core + `4,918` engine); locales `30`. No new dependency; main chunk ~2,794 kB (gzip ~832 kB).

## §101 — Engine Step 91: Final 65 Calculators to Exactly 5,000 (DEC-109)
1. **Scope:** Finance +13 → 129, Everyday/Health +12 → 77, Geometry +7 → 44, Statistics +6 → 52, Physics +6 → 56, Chemistry +4 → 42, Engineering +3 → 42, Construction +2 → 27, Sports +3 → 30, Music +2 → 27, Photography +2 → 27, Science +2 → 27, SEO/Marketing +3 → 62. Exact CSV browser slugs 65/65, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Assumptions/estimates stated in-tool.
2. **Scale:** Tracker `5,000` exact (`17` core + `4,983` engine); locales `30`. No new dependency; main chunk ~2,837 kB (gzip ~848 kB).

## §102 — Engine Step 92: 75 Strong Frontend Tools (DEC-110)
1. **Scope:** Finance +13 → 142, Everyday/Health +14 → 91, Business +8 → 35, SEO/Marketing +7 → 69, Automotive +6 → 31, Sports +6 → 36, Science +6 → 33, Statistics +4 → 56, Chemistry +2 → 44, Physics +2 → 58, Developer +1 → 184 (CSR generator), Everyday & Education +2 → 109 (step counter, thesis generator), PDF +4 → 28 (100KB/200KB/500KB/1MB preset pages). EN+UR + Roman Urdu keywords, existing shells/classes, homepage mega-first, no UI/UX design change. Editable rates/assumptions stated in-tool.
2. **Scale:** Tracker `5,075` (`17` core + `5,058` engine); locales `30`. No new dependency; main chunk ~2,890 kB (gzip ~867 kB).

## §103 — Engine Step 93: 135 Strong Frontend Tools (DEC-111)
1. **Scope:** Finance +22 → 164, Everyday/Health +43 → 134, Construction +15 → 42, Cooking +11 → 38, Geometry +15 → 59, Statistics +6 → 62, Physics +3 → 61, Chemistry +1 → 45, Sports +4 → 40, Music +3 → 30, Photography +3 → 30, E-commerce +3 → 28, Science +6 → 39. Exact CSV browser slugs 135/135, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Editable rates/targets stated in-tool; health estimates labelled.
2. **Scale:** Tracker `5,210` (`17` core + `5,193` engine); locales `30`. No new dependency; main chunk ~2,965 kB (gzip ~892 kB).

## §104 — Engine Step 94: 120 Remaining Strong Frontend Tools (DEC-112)
1. **Scope:** Geometry +24 → 83, Physics +10 → 71, Chemistry +5 → 50, Finance/Specialised +11 → 175, Everyday/Health +18 → 152, Engineering +10 → 52, Construction +7 → 49, Cooking +7 → 45, Automotive +2 → 33, Sports +5 → 45, Music +4 → 34, Photography +1 → 31, Science +12 → 51, Security/SEO +4 → 73. Exact CSV browser slugs 120/120, EN+UR + Roman Urdu keywords, existing standard-io shell/classes, homepage mega-first, no UI/UX design change. Editable rates/assumptions stated in-tool; health/finance/engineering estimates labelled.
2. **Scale:** Tracker `5,330` (`17` core + `5,313` engine); locales `30`. No new dependency; main chunk ~3,019 kB (gzip ~911 kB).
