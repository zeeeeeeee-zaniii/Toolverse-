import { createImageTool, outName, type ImageToolField, type ImageToolResult, type ImageToolSpec } from './template.ts';
import { imageMega3 } from '../mega-depth/specs3.ts';
import { imageResearch } from '../mega-depth/specs5.ts';
import { imageTraffic } from '../mega-depth/specs6.ts';
import { imageMega95 } from '../mega-depth/specs8.ts';
import { base64ToBytes, bytesToBase64, formatBytes } from '../../lib/pdfBytes.ts';
import {
  addBorder, blackAndWhite, boxBlur, brightness, collage, combine, contrast,
  crop, dominantColours, drawText, encodeBmp, encodeIco, encodePng, encodeTiff, encodeWithCanvas,
  flip, grayscale, histogram, hueShift, imageMetadata, invert, mapPixels, optimizeSvg, parseHexColour,
  photoFilter, pixelAt, pixelate, rasterToSvgEmbed, resizeBilinear, resizeNearest, rotateAngle,
  roundedCorners, saturation, sepia, setDpi, sharpen, stripMetadata, vintage, zipStore, type Raster,
} from '../../lib/imageTools.ts';

// Step 70 mega — image file tools, exact CSV slugs (Design 7780-7785,
// Image Utilities 8179-8249, Design colour-from-image 7769/7830/7831).
// ML background remover / face blur and format-pair filler are NOT built.
const num = (name: string, labelEn: string, def: number): ImageToolField => ({ name, labelEn, kind: 'number', defaultValue: def });
const text = (name: string, labelEn: string, def: string): ImageToolField => ({ name, labelEn, kind: 'text', defaultValue: def });
const area = (name: string, labelEn: string, def: string): ImageToolField => ({ name, labelEn, kind: 'textarea', defaultValue: def });
const png = (r: Raster, name: string, suffix: string, result: string, detail = ''): ImageToolResult => ({
  formattedResult: result, detailText: detail || `${r.width}×${r.height} PNG, processed in your browser — 0 bytes uploaded.`,
  downloadBytes: encodePng(r), downloadName: outName(name, suffix), downloadMime: 'image/png',
});
type Ctx = Parameters<ImageToolSpec['run']>[0];
const simple = (slug: string, title: string, summary: string, kw: string[], fields: ImageToolField[],
  fn: (r: Raster, v: Record<string, string | number>) => Raster | Promise<Raster>, method: string): ImageToolSpec => ({
  slug, titleEn: title, summaryEn: summary, keywords: kw, fields, methodText: method,
  run: async (ctx: Ctx) => { const r = await fn(await ctx.raster(), ctx.values); return png(r, ctx.fileName, slug.replace(/^image-/, ''), `${title} done — ${r.width}×${r.height}`); },
});

const specs: ImageToolSpec[] = [
  simple('image-cropper', 'Image Cropper', 'Crop an image to an exact rectangle, free in your browser.', ['crop image', 'tasveer crop'], [num('x', 'Left (px)', 0), num('y', 'Top (px)', 0), num('width', 'Width (px)', 200), num('height', 'Height (px)', 200)], (r, v) => crop(r, +v.x, +v.y, +v.width, +v.height), 'exact pixel rectangle crop'),
  simple('image-rotator', 'Image Rotator', 'Rotate an image by any angle, free in your browser.', ['rotate image', 'tasveer ghumao'], [num('angle', 'Angle (degrees)', 90)], (r, v) => rotateAngle(r, +v.angle), 'rotation, transparent corners for non-90° angles'),
  simple('image-flipper', 'Image Flipper', 'Flip an image horizontally or vertically, free in your browser.', ['flip image', 'mirror image'], [text('mode', 'Mode: horizontal, vertical or both', 'horizontal')], (r, v) => flip(r, String(v.mode)), 'exact mirror flip'),
  { slug: 'watermark-adder', titleEn: 'Watermark Adder', summaryEn: 'Add a text watermark to an image, free in your browser.', keywords: ['watermark image', 'tasveer par naam'], methodText: 'bitmap text watermark, chosen opacity',
    fields: [text('watermark', 'Watermark text', 'TOOLKORAHUB'), num('opacity', 'Opacity % (5-100)', 45), num('size', 'Text size (1-20)', 4)],
    run: async (ctx) => { const r = await ctx.raster(); const out = drawText(r, String(ctx.values.watermark), r.width / 2, r.height / 2, Math.max(1, Math.min(20, Math.floor(+ctx.values.size))), [255, 255, 255], Math.max(0.05, Math.min(1, +ctx.values.opacity / 100))); return png(out, ctx.fileName, 'watermarked', 'Watermark added'); } },
  { slug: 'meme-maker', titleEn: 'Meme Maker', summaryEn: 'Add top and bottom meme text to an image, free in your browser.', keywords: ['meme maker', 'meme banao'], methodText: 'bold bitmap top/bottom text with dark outline pass',
    fields: [text('top', 'Top text', 'WHEN THE CODE'), text('bottom', 'Bottom text', 'WORKS FIRST TRY'), num('size', 'Text size (1-20)', 5)],
    run: async (ctx) => { const r = await ctx.raster(); const s = Math.max(1, Math.min(20, Math.floor(+ctx.values.size)));
      let out = drawText(r, String(ctx.values.top), r.width / 2, 6 * s, s, [0, 0, 0], 0.85);
      out = drawText(out, String(ctx.values.top), r.width / 2, 6 * s - 1, s, [255, 255, 255]);
      out = drawText(out, String(ctx.values.bottom), r.width / 2, r.height - 6 * s, s, [0, 0, 0], 0.85);
      out = drawText(out, String(ctx.values.bottom), r.width / 2, r.height - 6 * s - 1, s, [255, 255, 255]);
      return png(out, ctx.fileName, 'meme', 'Meme ready'); } },
  simple('image-blur-tool', 'Image Blur Tool', 'Blur an image with an adjustable radius, free in your browser.', ['blur image', 'tasveer blur'], [num('radius', 'Blur radius (1-50)', 5)], (r, v) => boxBlur(r, +v.radius), 'separable box blur, exact radius'),
  simple('image-sharpen-tool', 'Image Sharpen Tool', 'Sharpen an image, free in your browser.', ['sharpen image'], [num('amount', 'Amount (0-3)', 1)], (r, v) => sharpen(r, +v.amount), 'unsharp convolution kernel'),
  simple('image-brightness-adjuster', 'Image Brightness Adjuster', 'Adjust image brightness by percentage, free in your browser.', ['brightness image'], [num('percent', 'Brightness % (100 = same)', 120)], (r, v) => brightness(r, +v.percent), 'per-channel scale'),
  simple('image-contrast-adjuster', 'Image Contrast Adjuster', 'Adjust image contrast by percentage, free in your browser.', ['contrast image'], [num('percent', 'Contrast % (100 = same)', 120)], (r, v) => contrast(r, +v.percent), 'contrast around mid-grey'),
  simple('image-saturation-adjuster', 'Image Saturation Adjuster', 'Adjust image colour saturation, free in your browser.', ['saturation image'], [num('percent', 'Saturation % (100 = same)', 140)], (r, v) => saturation(r, +v.percent), 'HSL saturation scale'),
  simple('image-hue-adjuster', 'Image Hue Adjuster', 'Shift image hues by degrees, free in your browser.', ['hue image', 'colour change'], [num('degrees', 'Hue shift (degrees)', 90)], (r, v) => hueShift(r, +v.degrees), 'HSL hue rotation'),
  simple('image-invert-tool', 'Image Invert Tool', 'Invert image colours, free in your browser.', ['invert image', 'negative image'], [], (r) => invert(r), '255 minus each channel'),
  simple('image-pixelator', 'Image Pixelator', 'Pixelate an image with adjustable blocks, free in your browser.', ['pixelate image'], [num('block', 'Block size (px)', 12)], (r, v) => pixelate(r, +v.block), 'block-average pixelation'),
  simple('image-grayscale-converter', 'Image Grayscale Converter', 'Convert an image to grayscale, free in your browser.', ['grayscale image', 'black and white photo'], [], (r) => grayscale(r), 'luminance 0.299/0.587/0.114'),
  simple('image-sepia-converter', 'Image Sepia Converter', 'Give an image a sepia tone, free in your browser.', ['sepia image'], [], (r) => sepia(r), 'standard sepia matrix'),
  simple('black-and-white-converter', 'Black and White Converter', 'Convert an image to pure black and white, free in your browser.', ['black white converter'], [num('threshold', 'Threshold (0-255)', 128)], (r, v) => blackAndWhite(r, +v.threshold), 'luminance threshold'),
  simple('vintage-filter', 'Vintage Filter', 'Apply a vintage photo filter, free in your browser.', ['vintage filter'], [], (r) => vintage(r), 'sepia + brightness + contrast'),
  simple('photo-filter-tool', 'Photo Filter Tool', 'Apply warm, cool, vivid, fade or mono photo filters.', ['photo filter'], [text('filter', 'Filter: warm, cool, vivid, fade or mono', 'vivid')], (r, v) => photoFilter(r, String(v.filter)), 'named colour-grade presets'),
  simple('image-border-adder', 'Image Border Adder', 'Add a coloured border around an image, free in your browser.', ['image border', 'photo frame border'], [num('px', 'Border width (px)', 16), text('colour', 'Border colour (#RRGGBB)', '#14532D')], (r, v) => addBorder(r, +v.px, String(v.colour)), 'solid border, exact pixels'),
  simple('image-rounded-corner-maker', 'Image Rounded Corner Maker', 'Round image corners with transparency, free in your browser.', ['rounded corners image'], [num('radius', 'Corner radius (px)', 40)], (r, v) => roundedCorners(r, +v.radius), 'alpha cut outside corner circles'),
  simple('photo-frame-maker', 'Photo Frame Maker', 'Put a photo in a double frame, free in your browser.', ['photo frame'], [num('px', 'Frame width (px)', 18), text('colour', 'Frame colour (#RRGGBB)', '#7C2D12')], (r, v) => addBorder(addBorder(r, Math.max(2, Math.floor(+v.px / 3)), '#FFFFFF'), +v.px, String(v.colour)), 'inner white mat + outer frame'),
  { slug: 'image-splitter', titleEn: 'Image Splitter', summaryEn: 'Split an image into a grid of tiles in a ZIP, free in your browser.', keywords: ['split image', 'image tiles'], methodText: 'exact grid tiles, store-only ZIP',
    fields: [num('cols', 'Columns', 2), num('rows', 'Rows', 2)],
    run: async (ctx) => { const r = await ctx.raster(); const cols = Math.max(1, Math.floor(+ctx.values.cols)), rows = Math.max(1, Math.floor(+ctx.values.rows));
      const files = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const tile = crop(r, Math.floor(x * r.width / cols), Math.floor(y * r.height / rows), Math.floor((x + 1) * r.width / cols) - Math.floor(x * r.width / cols), Math.floor((y + 1) * r.height / rows) - Math.floor(y * r.height / rows));
        files.push({ name: `tile-${y + 1}-${x + 1}.png`, bytes: encodePng(tile) }); }
      return { formattedResult: `Split into ${files.length} tiles (${cols}×${rows})`, detailText: 'ZIP of PNG tiles, exact grid.', downloadBytes: zipStore(files), downloadName: outName(ctx.fileName, 'tiles', 'zip'), downloadMime: 'application/zip' }; } },
  { slug: 'image-combiner', titleEn: 'Image Combiner', summaryEn: 'Combine two images side by side or stacked, free in your browser.', keywords: ['combine images', 'join images'], methodText: 'exact side-by-side/stack combine', secondFile: true,
    fields: [text('mode', 'Mode: horizontal or vertical', 'horizontal')],
    run: async (ctx) => { const out = combine(await ctx.raster(), await ctx.raster2(), String(ctx.values.mode)); return png(out, ctx.fileName, 'combined', `Combined — ${out.width}×${out.height}`); } },
  { slug: 'image-collage-maker', titleEn: 'Image Collage Maker', summaryEn: 'Make a collage from two images (add the same image twice for a grid of one), free in your browser.', keywords: ['collage maker', 'photo collage'], methodText: 'centre-crop square tiles with gaps', secondFile: true,
    fields: [num('cell', 'Tile size (px)', 400), num('gap', 'Gap (px)', 12), text('background', 'Background (#RRGGBB)', '#FFFFFF')],
    run: async (ctx) => { const a = await ctx.raster(), b = await ctx.raster2();
      const out = collage([a, b, b, a], 2, +ctx.values.cell, +ctx.values.gap, String(ctx.values.background));
      return png(out, ctx.fileName, 'collage', `Collage ready — ${out.width}×${out.height}`, '2×2 collage from your two images (mirrored layout).'); } },
  { slug: 'image-metadata-viewer', titleEn: 'Image Metadata Viewer', summaryEn: 'View image format, size, DPI and EXIF/metadata segments locally.', keywords: ['image metadata', 'exif viewer', 'photo data'], methodText: 'segment/chunk inspection, nothing uploaded', fields: [],
    run: async (ctx) => { const r = await ctx.raster().catch(() => null); const m = imageMetadata(ctx.bytes, ctx.fileName);
      return { formattedResult: `${m.format} · ${formatBytes(m.sizeBytes)}${r ? ` · ${r.width}×${r.height}` : ''}${m.dpi ? ` · ${m.dpi} DPI` : ''}`, detailText: m.details.join('\n') }; } },
  { slug: 'image-metadata-remover', titleEn: 'Image Metadata Remover', summaryEn: 'Remove EXIF and metadata from PNG, JPEG, WebP or SVG without re-encoding pixels.', keywords: ['remove exif', 'metadata remover', 'photo privacy'], methodText: 'metadata segments stripped, pixels untouched', fields: [],
    run: async (ctx) => { const r = stripMetadata(ctx.bytes, ctx.fileName);
      const ext = ctx.format === 'JPEG' ? 'jpg' : ctx.format.toLowerCase();
      return { formattedResult: `Metadata removed: ${r.removed}`, detailText: `${formatBytes(ctx.bytes.length)} → ${formatBytes(r.bytes.length)}. Image pixels are byte-identical; only metadata segments were removed.`,
        downloadBytes: r.bytes, downloadName: outName(ctx.fileName, 'clean', ext), downloadMime: ctx.format === 'JPEG' ? 'image/jpeg' : `image/${ext}` }; } },
  { slug: 'image-colour-picker', titleEn: 'Image Colour Picker', summaryEn: 'Pick the exact colour at a pixel in an image.', keywords: ['colour picker image', 'pixel colour'], methodText: 'exact pixel read', fields: [num('x', 'X (px, 0 = centre)', 0), num('y', 'Y (px, 0 = centre)', 0)],
    run: async (ctx) => { const r = await ctx.raster(); const x = +ctx.values.x > 0 ? Math.min(r.width - 1, Math.floor(+ctx.values.x)) : Math.floor(r.width / 2);
      const y = +ctx.values.y > 0 ? Math.min(r.height - 1, Math.floor(+ctx.values.y)) : Math.floor(r.height / 2);
      const p = pixelAt(r, x, y); const hex = '#' + p.slice(0, 3).map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
      return { formattedResult: `${hex} · rgb(${p[0]}, ${p[1]}, ${p[2]})`, detailText: `Pixel (${x}, ${y}) of ${r.width}×${r.height}, alpha ${p[3]}.` }; } },
];
const paletteSpec = (slug: string, title: string, kw: string[]): ImageToolSpec => ({
  slug, titleEn: title, summaryEn: `${title}: extract the dominant colours from an image, free in your browser.`, keywords: kw,
  methodText: 'sampled colour buckets, share %', fields: [num('count', 'Colours (2-12)', 6)],
  run: async (ctx) => { const r = await ctx.raster(); const cols = dominantColours(r, Math.max(2, Math.min(12, Math.floor(+ctx.values.count))));
    return { formattedResult: cols.map((c) => `${c.hex} (${c.share}%)`).join('\n'), detailText: `Dominant colours of ${r.width}×${r.height}, sampled locally.` }; },
});
specs.push(
  paletteSpec('image-palette-generator', 'Image Palette Generator', ['palette from image', 'image colours']),
  paletteSpec('image-colour-extractor', 'Image Colour Extractor', ['extract colours image']),
  paletteSpec('dominant-colour-finder', 'Dominant Colour Finder', ['dominant colour']),
  paletteSpec('colour-palette-from-image', 'Colour Palette From Image', ['colour palette image']),
);
const histSpec = (slug: string, title: string, kw: string[]): ImageToolSpec => ({
  slug, titleEn: title, summaryEn: `${title}: see red, green, blue and luminance distribution of an image.`, keywords: kw,
  methodText: '16-bin per-channel histogram', fields: [],
  run: async (ctx) => { const r = await ctx.raster(); const h = histogram(r); const total = r.width * r.height;
    const line = (label: string, bins: number[]) => `${label}: ` + bins.map((n) => `${Math.round(n / total * 100)}%`).join(' ');
    return { formattedResult: [line('R', h.r), line('G', h.g), line('B', h.b), line('Luminance', h.lum)].join('\n'), detailText: '16 bins from dark (0) to bright (255), % of pixels.' }; },
});
specs.push(histSpec('image-histogram-viewer', 'Image Histogram Viewer', ['image histogram']), histSpec('colour-histogram-generator', 'Colour Histogram Generator', ['colour histogram']));
specs.push(
  { slug: 'image-aspect-ratio-calculator', titleEn: 'Image Aspect Ratio Calculator', summaryEn: 'Get the exact aspect ratio and print sizes of an image.', keywords: ['aspect ratio image'], methodText: 'gcd-reduced ratio', fields: [],
    run: async (ctx) => { const r = await ctx.raster(); const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a; const g = gcd(r.width, r.height);
      return { formattedResult: `${r.width}×${r.height} = ${r.width / g}:${r.height / g} (${(r.width / r.height).toFixed(3)})`,
        detailText: `At 300 DPI prints ${(r.width / 300).toFixed(2)}×${(r.height / 300).toFixed(2)} inches; at 72 DPI ${(r.width / 72).toFixed(2)}×${(r.height / 72).toFixed(2)} inches.` }; } },
  { slug: 'image-dpi-checker', titleEn: 'Image DPI Checker', summaryEn: 'Check the DPI stored in a PNG or JPEG image.', keywords: ['dpi checker', 'image dpi'], methodText: 'PNG pHYs / JPEG JFIF density', fields: [],
    run: async (ctx) => { const m = imageMetadata(ctx.bytes, ctx.fileName); const r = await ctx.raster().catch(() => null);
      return { formattedResult: m.dpi ? `${m.dpi} DPI` : 'No DPI stored in this file', detailText: `${m.format}${r ? ` ${r.width}×${r.height}` : ''}. ${m.dpi && r ? `Print size ${(r.width / m.dpi).toFixed(2)}×${(r.height / m.dpi).toFixed(2)} inches.` : 'Screens ignore DPI; it only sets print size.'}` }; } },
  { slug: 'image-dpi-changer', titleEn: 'Image DPI Changer', summaryEn: 'Set the DPI stored in a PNG or JPEG without changing pixels.', keywords: ['change dpi', '300 dpi'], methodText: 'density header only, pixels untouched', fields: [num('dpi', 'New DPI', 300)],
    run: async (ctx) => { const dpi = Math.max(1, Math.min(2400, Math.floor(+ctx.values.dpi))); const r = setDpi(ctx.bytes, dpi, ctx.fileName);
      return { formattedResult: `DPI set to ${dpi}`, detailText: 'Only the density header changed; pixel dimensions are identical.', downloadBytes: r.bytes, downloadName: outName(ctx.fileName, `${dpi}dpi`, r.ext), downloadMime: r.mime }; } },
  { slug: 'image-to-base64-converter', titleEn: 'Image to Base64 Converter', summaryEn: 'Convert an image file to a Base64 data URI, free in your browser.', keywords: ['image to base64'], methodText: 'exact bytes to Base64', fields: [],
    run: async (ctx) => { const mime = ctx.format === 'JPEG' ? 'image/jpeg' : `image/${ctx.format.toLowerCase()}`;
      const uri = `data:${mime};base64,${bytesToBase64(ctx.bytes)}`;
      return { formattedResult: uri, detailText: `${formatBytes(ctx.bytes.length)} ${ctx.format} → ${uri.length} characters.` }; } },
  { slug: 'base64-to-image-converter', titleEn: 'Base64 to Image Converter', summaryEn: 'Turn Base64 text back into a downloadable image file.', keywords: ['base64 to image'], methodText: 'exact Base64 decode', noFile: true,
    fields: [area('base64', 'Base64 or data URI', 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=')],
    run: async (ctx) => { const raw = String(ctx.values.base64).trim(); if (!raw) throw new Error('Paste Base64 text first.');
      const bytes = base64ToBytes(raw); const fmt = bytes[0] === 137 ? 'png' : bytes[0] === 0xff ? 'jpg' : bytes[0] === 0x47 ? 'gif' : 'bin';
      return { formattedResult: `Image ready — ${formatBytes(bytes.length)} (${fmt.toUpperCase()})`, detailText: 'Decoded locally, 0 bytes uploaded.',
        downloadBytes: bytes, downloadName: `image.${fmt}`, downloadMime: fmt === 'jpg' ? 'image/jpeg' : `image/${fmt}` }; } },
  { slug: 'image-to-ascii-converter', titleEn: 'Image to ASCII Converter', summaryEn: 'Turn an image into ASCII art text, free in your browser.', keywords: ['image to ascii', 'ascii art'], methodText: 'luminance to character ramp', fields: [num('width', 'Width (characters)', 80)],
    run: async (ctx) => { const r = await ctx.raster(); const w = Math.max(10, Math.min(200, Math.floor(+ctx.values.width)));
      const h = Math.max(1, Math.round(w * r.height / r.width / 2)); const small = resizeBilinear(grayscale(r), w, h);
      const ramp = ' .:-=+*#%@'; let art = '';
      for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) art += ramp[Math.min(9, Math.floor((255 - pixelAt(small, x, y)[0]) / 256 * 10))]; art += '\n'; }
      return { formattedResult: art, detailText: `${w}×${h} characters.` }; } },
  { slug: 'image-to-css-converter', titleEn: 'Image to CSS Converter', summaryEn: 'Get CSS background code with your image embedded as a data URI.', keywords: ['image to css'], methodText: 'data URI background CSS', fields: [],
    run: async (ctx) => { const r = await ctx.raster(); const mime = ctx.format === 'JPEG' ? 'image/jpeg' : `image/${ctx.format.toLowerCase()}`;
      return { formattedResult: `.toolkorahub-image {\n  width: ${r.width}px;\n  height: ${r.height}px;\n  background-image: url("data:${mime};base64,${bytesToBase64(ctx.bytes)}");\n  background-size: cover;\n}`,
        detailText: 'Self-contained CSS; large images make large CSS.' }; } },
  simple('image-to-pixel-art-converter', 'Image to Pixel Art Converter', 'Turn an image into pixel art, free in your browser.', ['pixel art'], [num('pixels', 'Pixel art width', 48)], (r, v) => { const w = Math.max(8, Math.floor(+v.pixels)); const h = Math.max(1, Math.round(w * r.height / r.width)); return resizeNearest(resizeBilinear(r, w, h), w * 8, h * 8); }, 'downscale then nearest-neighbour upscale'),
  { slug: 'image-to-emoji-converter', titleEn: 'Image to Emoji Converter', summaryEn: 'Turn an image into emoji art, free in your browser.', keywords: ['emoji art'], methodText: 'nearest emoji colour blocks', fields: [num('width', 'Width (emoji)', 32)],
    run: async (ctx) => { const r = await ctx.raster(); const w = Math.max(8, Math.min(80, Math.floor(+ctx.values.width)));
      const h = Math.max(1, Math.round(w * r.height / r.width / 2)); const small = resizeBilinear(r, w, h);
      const palette: Array<[string, number[]]> = [['⬛', [0, 0, 0]], ['⬜', [255, 255, 255]], ['🟥', [220, 40, 40]], ['🟧', [240, 140, 30]], ['🟨', [245, 215, 60]], ['🟩', [50, 170, 70]], ['🟦', [45, 90, 210]], ['🟪', [140, 70, 190]], ['🟫', [130, 85, 50]]];
      let art = ''; for (let y = 0; y < h; y++) { for (let x = 0; x < w; x++) { const p = pixelAt(small, x, y);
        art += palette.reduce((best, cur) => { const d = (p[0] - cur[1][0]) ** 2 + (p[1] - cur[1][1]) ** 2 + (p[2] - cur[1][2]) ** 2; return d < best[1] ? [cur[0], d] as [string, number] : best; }, ['', Infinity] as [string, number])[0]; } art += '\n'; }
      return { formattedResult: art, detailText: `${w}×${h} emoji.` }; } },
  simple('image-to-mosaic-converter', 'Image to Mosaic Converter', 'Turn an image into a colour mosaic, free in your browser.', ['mosaic image'], [num('tiles', 'Tiles across', 24)], (r, v) => { const t = Math.max(4, Math.floor(+v.tiles)); const cell = Math.max(2, Math.floor(r.width / t)); return pixelate(r, cell); }, 'block-average mosaic tiles'),
  { slug: 'image-to-puzzle-converter', titleEn: 'Image to Puzzle Converter', summaryEn: 'Cut an image into puzzle pieces in a ZIP, free in your browser.', keywords: ['image puzzle', 'jigsaw'], methodText: 'grid pieces ZIP', fields: [num('cols', 'Columns', 4), num('rows', 'Rows', 3)],
    run: async (ctx) => { const r = await ctx.raster(); const cols = Math.max(1, Math.floor(+ctx.values.cols)), rows = Math.max(1, Math.floor(+ctx.values.rows));
      const files = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++)
        files.push({ name: `piece-${y + 1}-${x + 1}.png`, bytes: encodePng(crop(r, Math.floor(x * r.width / cols), Math.floor(y * r.height / rows), Math.floor((x + 1) * r.width / cols) - Math.floor(x * r.width / cols), Math.floor((y + 1) * r.height / rows) - Math.floor(y * r.height / rows))) });
      return { formattedResult: `${files.length} puzzle pieces`, detailText: 'ZIP of PNG pieces in row order.', downloadBytes: zipStore(files), downloadName: outName(ctx.fileName, 'puzzle', 'zip'), downloadMime: 'application/zip' }; } },
  simple('image-to-wallpaper-converter', 'Image to Wallpaper Converter', 'Crop and resize an image to wallpaper size, free in your browser.', ['wallpaper maker'], [num('width', 'Width (px)', 1920), num('height', 'Height (px)', 1080)], (r, v) => { const w = Math.floor(+v.width), h = Math.floor(+v.height); const scale = Math.max(w / r.width, h / r.height); const scaled = resizeBilinear(r, Math.ceil(r.width * scale), Math.ceil(r.height * scale)); return crop(scaled, Math.floor((scaled.width - w) / 2), Math.floor((scaled.height - h) / 2), w, h); }, 'cover-crop to exact size'),
  simple('passport-photo-maker', 'Passport Photo Maker', 'Crop a photo to passport size 35×45 mm at 300 DPI (413×531).', ['passport photo'], [], (r) => { const scale = Math.max(413 / r.width, 531 / r.height); const scaled = resizeBilinear(r, Math.ceil(r.width * scale), Math.ceil(r.height * scale)); return crop(scaled, Math.floor((scaled.width - 413) / 2), 0, 413, 531); }, '35×45mm at 300 DPI, top-aligned crop; check your country rules'),
  simple('id-photo-maker', 'ID Photo Maker', 'Crop a photo to ID size 2×2 inch at 300 DPI (600×600).', ['id photo'], [], (r) => { const s = Math.min(r.width, r.height); return resizeBilinear(crop(r, Math.floor((r.width - s) / 2), 0, s, s), 600, 600); }, '2×2 inch at 300 DPI, top-aligned crop; check your ID rules'),
  { slug: 'image-to-icon-converter', titleEn: 'Image to Icon Converter', summaryEn: 'Convert an image to a Windows .ico icon, free in your browser.', keywords: ['image to ico', 'icon maker'], methodText: 'PNG-embedded ICO', fields: [num('size', 'Icon size (16-256)', 256)],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = encodeIco(r, +ctx.values.size);
      return { formattedResult: `ICO ready — ${formatBytes(bytes.length)}`, detailText: 'Centre-cropped square icon.', downloadBytes: bytes, downloadName: outName(ctx.fileName, 'icon', 'ico'), downloadMime: 'image/x-icon' }; } },
  { slug: 'ico-converter', titleEn: 'ICO Converter', summaryEn: 'Convert an image to ICO format, free in your browser.', keywords: ['ico converter'], methodText: 'PNG-embedded ICO', fields: [num('size', 'Icon size (16-256)', 64)],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = encodeIco(r, +ctx.values.size);
      return { formattedResult: `ICO ready — ${formatBytes(bytes.length)}`, detailText: 'Centre-cropped square icon.', downloadBytes: bytes, downloadName: outName(ctx.fileName, 'converted', 'ico'), downloadMime: 'image/x-icon' }; } },
  { slug: 'svg-optimizer', titleEn: 'SVG Optimiser', summaryEn: 'Shrink SVG code by removing comments, metadata and extra whitespace.', keywords: ['svg optimizer', 'optimize svg'], methodText: 'comment/metadata/whitespace removal, ids kept', fields: [],
    run: async (ctx) => { if (ctx.format !== 'SVG') throw new Error('Choose an SVG file for the SVG optimizer.');
      const r = optimizeSvg(new TextDecoder().decode(ctx.bytes));
      return { formattedResult: `${formatBytes(r.before)} → ${formatBytes(r.after)} (${r.before ? Math.round((1 - r.after / r.before) * 100) : 0}% smaller)`,
        detailText: 'Comments, metadata and whitespace removed; ids/classes kept so styles still work.',
        downloadBytes: new TextEncoder().encode(r.svg), downloadName: outName(ctx.fileName, 'optimized', 'svg'), downloadMime: 'image/svg+xml' }; } },
  { slug: 'svg-converter', titleEn: 'SVG Converter', summaryEn: 'Convert an image to SVG, or an SVG to PNG, free in your browser.', keywords: ['svg converter', 'png to svg', 'svg to png'], methodText: 'raster embedded in SVG / SVG rendered to PNG', fields: [],
    run: async (ctx) => { const r = await ctx.raster();
      if (ctx.format === 'SVG') return png(r, ctx.fileName, 'converted', `SVG rendered to PNG — ${r.width}×${r.height}`);
      const svg = rasterToSvgEmbed(encodePng(r), r.width, r.height, bytesToBase64(encodePng(r)));
      return { formattedResult: `SVG ready — ${r.width}×${r.height}`, detailText: 'Honest note: the raster image is embedded inside the SVG; it is not traced into vector shapes.',
        downloadBytes: new TextEncoder().encode(svg), downloadName: outName(ctx.fileName, 'converted', 'svg'), downloadMime: 'image/svg+xml' }; } },
  { slug: 'webp-converter', titleEn: 'WebP Converter', summaryEn: 'Convert an image to WebP, free in your browser.', keywords: ['webp converter', 'png to webp'], methodText: 'browser canvas WebP encode', fields: [num('quality', 'Quality % (10-100)', 85)],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = await encodeWithCanvas(r, 'image/webp', Math.max(0.1, Math.min(1, +ctx.values.quality / 100)));
      return { formattedResult: `WebP ready — ${formatBytes(bytes.length)}`, detailText: `${r.width}×${r.height}, encoded locally.`, downloadBytes: bytes, downloadName: outName(ctx.fileName, 'converted', 'webp'), downloadMime: 'image/webp' }; } },
  { slug: 'bmp-converter', titleEn: 'BMP Converter', summaryEn: 'Convert an image to BMP format, free in your browser.', keywords: ['bmp converter'], methodText: 'uncompressed 24-bit BMP', fields: [],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = encodeBmp(r);
      return { formattedResult: `BMP ready — ${formatBytes(bytes.length)}`, detailText: `${r.width}×${r.height} uncompressed BMP.`, downloadBytes: bytes, downloadName: outName(ctx.fileName, 'converted', 'bmp'), downloadMime: 'image/bmp' }; } },
  { slug: 'tiff-converter', titleEn: 'TIFF Converter', summaryEn: 'Convert an image to TIFF format, free in your browser.', keywords: ['tiff converter'], methodText: 'uncompressed RGB TIFF', fields: [],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = encodeTiff(r);
      return { formattedResult: `TIFF ready — ${formatBytes(bytes.length)}`, detailText: `${r.width}×${r.height} uncompressed TIFF.`, downloadBytes: bytes, downloadName: outName(ctx.fileName, 'converted', 'tiff'), downloadMime: 'image/tiff' }; } },
  { slug: 'image-comparison-tool', titleEn: 'Image Comparison Tool', summaryEn: 'Compare two images: size, dimensions and pixel difference.', keywords: ['compare images'], methodText: 'per-pixel difference on shared area', secondFile: true, fields: [],
    run: async (ctx) => { const a = await ctx.raster(), b = await ctx.raster2();
      const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height); let diff = 0, total = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = pixelAt(a, x, y), q = pixelAt(b, x, y);
        total += Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]); if (p[0] !== q[0] || p[1] !== q[1] || p[2] !== q[2]) diff++; }
      return { formattedResult: `${diff} of ${w * h} shared pixels differ (${(diff / (w * h) * 100).toFixed(2)}%)`,
        detailText: `First ${a.width}×${a.height} (${formatBytes(ctx.bytes.length)}), second ${b.width}×${b.height} (${formatBytes(ctx.bytes2?.length ?? 0)}). Average channel difference ${(total / (w * h * 3)).toFixed(2)}.` }; } },
  { slug: 'image-difference-finder', titleEn: 'Image Difference Finder', summaryEn: 'Highlight pixel differences between two images.', keywords: ['image difference', 'diff images'], methodText: 'difference map, red = changed', secondFile: true, fields: [],
    run: async (ctx) => { const a = await ctx.raster(), b = await ctx.raster2();
      const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
      const out = mapPixels(crop(a, 0, 0, w, h), (R, G, B, A) => [R, G, B, A]);
      let diff = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = pixelAt(a, x, y), q = pixelAt(b, x, y);
        if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]) > 24) { out.data.set([255, 0, 0, 255], (y * w + x) * 4); diff++; } }
      return png(out, ctx.fileName, 'difference', `${diff} changed pixels highlighted red`); } },
);
export const tools = [...specs, ...imageMega3, ...imageResearch, ...imageTraffic, ...imageMega95].map(createImageTool);
