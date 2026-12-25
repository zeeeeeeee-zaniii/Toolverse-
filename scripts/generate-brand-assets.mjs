// DEC-124: brand images (logo/favicon/apple/og) are stored base64 in
// brand-assets.base64.json because the GitHub connector push is UTF-8 only.
// This runs before `vite build` (see package.json) and writes the real
// files into public/ so Vite copies them to dist/ on Cloudflare.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const assets = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts', 'brand-assets.base64.json'), 'utf8'),
);
for (const [name, base64] of Object.entries(assets)) {
  fs.writeFileSync(path.join(root, 'public', name), Buffer.from(base64, 'base64'));
}
console.log(`[brand] wrote ${Object.keys(assets).length} logo/icon files to public/`);
// DEC-142 (F-12): per-category OG images, same base64 pattern.
const ogAssets = JSON.parse(
  fs.readFileSync(path.join(root, 'scripts', 'og-assets.base64.json'), 'utf8'),
);
for (const [name, base64] of Object.entries(ogAssets)) {
  fs.writeFileSync(path.join(root, 'public', name), Buffer.from(base64, 'base64'));
}
console.log(`[brand] wrote ${Object.keys(ogAssets).length} category OG images to public/`);
