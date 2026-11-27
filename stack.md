# ToolVerse — Phase 1 Technical Stack

**Owner / Admin:** Zainab Fatima  
**Date:** 2026-11-24

- **Frontend:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (`@custom-variant dark (&:where(.dark, .dark *));`).
- **Tokens & Styling:** Single semantic CSS token file (`src/styles/tokens.css`) implementing Theme `#092` Dark ("After Hours") and `#124`-inspired Light ("Daylight Gallery") tokens, soft radii, soft layered shadows, and zero CSS gradients.
- **Typography:** Google Fonts (`Marcellus`, `IBM Plex Sans`, `IBM Plex Mono`, `Noto Nastaliq Urdu`, `Noto Naskh Arabic`) with `display=swap`.
- **Motion Engine:** Single shared `requestAnimationFrame` spring + lerped scroll engine (`src/lib/motionLoop.ts`) driving compositor-only CSS `transform` and `opacity` (`perspective`, `rotate3d`, `translate3d`). Zero WebGL (`three` excluded for lightweight SEO).
- **Layout & RTL:** Pure CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `dir="auto"`) across `320px`–`1440px+`.
- **Icons & Visuals:** `lucide-react` + inline SVG Trust Gauge + CSS `preserve-3d` hairline Gold Cube. Zero raster photography.
- **Phase 2 Server & Isolation:** Express 4 (`server.ts`) mounting Vite middlewares in dev and serving split multi-page bundles (`index.html` public build vs `admin.html` isolated `/admin` bundle) plus signed draft previews (`/preview/:token`).
- **Database Schema & Secrets:** PostgreSQL / Supabase SQL migration (`supabase/migrations/001_toolverse_phase2.sql`) with strict Row Level Security (`TO anon` / `TO authenticated`), `crypto.scrypt` passcode hashing, HMAC-SHA256 Bearer & preview tokens, and environment placeholders in `.env.example` (zero hardcoded secrets; zero `service_role` in client code).
- **Phase 3 Slice 1 Routing & Offline Layer:** History API locale-prefixed routing (`/en/`, `/ur/`, `/en/word-counter/`, `/ur/word-counter/`), static read-only published catalog manifest (`/slice1-manifest.json`) regenerated on Admin publish/unpublish, and a public-only Service Worker (`/sw.js`) for Wi-Fi-off execution (strictly bypassing `/admin`, `/api/*`, and `/preview/*`).
- **Engine Step 1 (`defineTool()` + Auto-Discovery):** Pure TypeScript schema validator and `5s`-timeout runner (`src/engine/`), Vite `import.meta.glob` / Node directory auto-discovery (`src/tools/registry.ts`, `src/server/toolDiscovery.ts`), data-driven Unit Converter template (`src/tools/unit-converter/`), 132 Length converters (`src/tools/length/`), shared `EngineToolShell` (`src/components/EngineToolShell.tsx`), and `/<locale>/<category>/<tool-slug>/` routing.
- **Engine Step 2 (`182` Volume Converters):** Pure 14-unit Volume data table (`src/tools/unit-converter/volumeUnits.ts`) and `src/tools/volume/index.ts` auto-discovered without modifying engine or shell code (`331` total live tools).
- **Engine Step 3 (`182` Data Transfer Rate Converters):** Pure 14-unit Data Transfer Rate data table (`src/tools/unit-converter/dataTransferUnits.ts`) and `src/tools/data-transfer/index.ts` auto-discovered on the existing Unit Converter template (`513` total live tools).
- **Engine Step 4 (`182` Colour Converters):** Pure 14-format colour math (`src/tools/colour/colorMath.ts`, exact sRGB/D65 + CIELAB ΔE nearest-match swatches for NCS/Pantone/RAL) and `src/tools/colour/index.ts` rendered via shared `EngineToolShell` with live swatch preview (`695` total live tools).
- **Engine Step 5 (`154` Angle Converters):** Pure 15-unit angle table (`src/tools/unit-converter/angleUnits.ts`) and `src/tools/angle/index.ts` rendered via shared `EngineToolShell` (`849` total live tools).
- **Engine Step 6 (`132` Time Converters):** Pure 12-unit time table (`src/tools/unit-converter/timeUnits.ts`, Julian year + average month notice) and `src/tools/time/index.ts` rendered via shared `EngineToolShell` (`981` total live tools).
- **Engine Step 7 (`132` Pressure Converters):** Pure 12-unit pressure table relative to Pascal (`src/tools/unit-converter/pressureUnits.ts`) and `src/tools/pressure/index.ts` auto-discovered on the existing Unit Converter template and rendered via shared `EngineToolShell` (`1,113` total live tools).
- **Engine Step 8 (`132` Mass & Weight Converters):** Pure 12-unit mass & weight table relative to Kilogram (`src/tools/unit-converter/massWeightUnits.ts`) and `src/tools/mass-weight/index.ts` auto-discovered on the existing Unit Converter template and rendered via shared `EngineToolShell` (`1,245` total live tools).
- **Engine Step 9 (`132` Energy Converters):** Pure 12-unit energy table relative to Joule (`src/tools/unit-converter/energyUnits.ts`) and `src/tools/energy/index.ts` auto-discovered on the existing Unit Converter template and rendered via shared `EngineToolShell` (`1,377` total live tools).
- **Engine Step 10 (`132` Data Storage Converters):** Pure 12-unit data storage table relative to Byte (`src/tools/unit-converter/dataStorageUnits.ts`, strict Decimal SI `1000ⁿ` vs Binary IEC `1024ⁿ` split) and `src/tools/data-storage/index.ts` rendered via shared `EngineToolShell` with Decimal/Binary system badge (`1,509` total live tools).





