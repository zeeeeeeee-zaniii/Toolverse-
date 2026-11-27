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




