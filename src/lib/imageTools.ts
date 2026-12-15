// Browser-only image raster engine. Pure pixel operations (testable in Node
// with PNG/BMP/PPM fixtures); JPEG/WebP/GIF/SVG decoding and JPEG/WebP
// encoding use the browser's own canvas when available. 0 bytes uploaded.
export interface Raster { width: number; height: number; data: Uint8ClampedArray }
export const clamp255 = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
export function makeRaster(width: number, height: number, fill = [0, 0, 0, 0]): Raster {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let i = 0; i < width * height; i++) data.set(fill, i * 4);
  return { width, height, data };
}
export const cloneRaster = (r: Raster): Raster => ({ width: r.width, height: r.height, data: new Uint8ClampedArray(r.data) });
export function pixelAt(r: Raster, x: number, y: number): number[] {
  const i = (y * r.width + x) * 4; return [r.data[i], r.data[i + 1], r.data[i + 2], r.data[i + 3]];
}
const CRC_TABLE = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
export function crc32(bytes: Uint8Array): number { let c = 0xffffffff; for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
const u32be = (b: Uint8Array, o: number) => ((b[o] << 24) | (b[o + 1] << 16) | (b[o + 2] << 8) | b[o + 3]) >>> 0;
function pngChunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length); const dv = new DataView(out.buffer);
  dv.setUint32(0, data.length); out.set(new TextEncoder().encode(type), 4); out.set(data, 8);
  dv.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length))); return out;
}
function zlibStored(data: Uint8Array): Uint8Array {
  const blocks: Uint8Array[] = [new Uint8Array([0x78, 0x01])];
  for (let o = 0; o < data.length || o === 0; o += 65535) {
    const part = data.subarray(o, Math.min(data.length, o + 65535));
    const head = new Uint8Array(5); head[0] = o + part.length >= data.length ? 1 : 0;
    head[1] = part.length & 0xff; head[2] = part.length >> 8;
    head[3] = ~part.length & 0xff; head[4] = (~part.length >> 8) & 0xff;
    blocks.push(head, part); if (part.length === 0) break;
  }
  let a = 1, b = 0; for (const x of data) { a = (a + x) % 65521; b = (b + a) % 65521; }
  blocks.push(new Uint8Array([(b >> 8) & 255, b & 255, (a >> 8) & 255, a & 255]));
  const total = blocks.reduce((s, x) => s + x.length, 0); const out = new Uint8Array(total);
  let o = 0; for (const x of blocks) { out.set(x, o); o += x.length; } return out;
}
export function encodePng(r: Raster, dpi?: number): Uint8Array {
  const raw = new Uint8Array(r.height * (1 + r.width * 4));
  for (let y = 0; y < r.height; y++) raw.set(r.data.subarray(y * r.width * 4, (y + 1) * r.width * 4), y * (1 + r.width * 4) + 1);
  const ihdr = new Uint8Array(13); const dv = new DataView(ihdr.buffer);
  dv.setUint32(0, r.width); dv.setUint32(4, r.height); ihdr[8] = 8; ihdr[9] = 6;
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), pngChunk('IHDR', ihdr)];
  if (dpi && dpi > 0) { const p = new Uint8Array(9); const pd = new DataView(p.buffer); const ppm = Math.round(dpi / 0.0254); pd.setUint32(0, ppm); pd.setUint32(4, ppm); p[8] = 1; parts.push(pngChunk('pHYs', p)); }
  parts.push(pngChunk('IDAT', zlibStored(raw)), pngChunk('IEND', new Uint8Array(0)));
  const total = parts.reduce((s, x) => s + x.length, 0); const out = new Uint8Array(total);
  let o = 0; for (const x of parts) { out.set(x, o); o += x.length; } return out;
}
async function inflateZlib(data: Uint8Array): Promise<Uint8Array> {
  const DS = (globalThis as any).DecompressionStream;
  if (!DS) throw new Error('PNG decompression is not available in this browser.');
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DS('deflate'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
export interface PngChunkInfo { type: string; offset: number; length: number }
export function pngChunks(bytes: Uint8Array): PngChunkInfo[] {
  if (bytes.length < 8 || bytes[0] !== 137 || bytes[1] !== 80) return [];
  const out: PngChunkInfo[] = []; let o = 8;
  while (o + 12 <= bytes.length) { const len = u32be(bytes, o); const type = String.fromCharCode(...bytes.subarray(o + 4, o + 8)); out.push({ type, offset: o, length: len }); o += 12 + len; if (type === 'IEND') break; }
  return out;
}
export async function decodePng(bytes: Uint8Array): Promise<Raster> {
  const chunks = pngChunks(bytes); if (!chunks.length) throw new Error('Not a PNG file.');
  let width = 0, height = 0, depth = 8, color = 6, interlace = 0;
  let palette: Uint8Array | null = null, trns: Uint8Array | null = null; const idat: Uint8Array[] = [];
  for (const c of chunks) { const d = bytes.subarray(c.offset + 8, c.offset + 8 + c.length);
    if (c.type === 'IHDR') { width = u32be(d, 0); height = u32be(d, 4); depth = d[8]; color = d[9]; interlace = d[12]; }
    else if (c.type === 'PLTE') palette = d; else if (c.type === 'tRNS') trns = d; else if (c.type === 'IDAT') idat.push(d); }
  if (!width || !height) throw new Error('PNG header is missing.');
  if (interlace) throw new Error('Interlaced PNG needs the browser decoder; open it in a modern browser.');
  if (![8, 16].includes(depth) && !(color === 3 && [1, 2, 4, 8].includes(depth)) && !(color === 0 && [1, 2, 4, 8, 16].includes(depth)))
    throw new Error(`Unsupported PNG bit depth ${depth}.`);
  const channels = color === 0 ? 1 : color === 2 ? 3 : color === 3 ? 1 : color === 4 ? 2 : 4;
  const bitsPerPixel = channels * depth;
  const rowBytes = Math.ceil(width * bitsPerPixel / 8);
  const joined = new Uint8Array(idat.reduce((s, x) => s + x.length, 0)); let jo = 0;
  for (const x of idat) { joined.set(x, jo); jo += x.length; }
  const raw = await inflateZlib(joined);
  if (raw.length < height * (rowBytes + 1)) throw new Error('PNG pixel data is incomplete.');
  const rows: Uint8Array[] = []; const bpp = Math.max(1, Math.ceil(bitsPerPixel / 8));
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (rowBytes + 1)]; const row = new Uint8Array(raw.subarray(y * (rowBytes + 1) + 1, (y + 1) * (rowBytes + 1)));
    const prev = y ? rows[y - 1] : new Uint8Array(rowBytes);
    for (let i = 0; i < rowBytes; i++) { const a = i >= bpp ? row[i - bpp] : 0, b = prev[i], c = i >= bpp ? prev[i - bpp] : 0;
      let v = row[i];
      if (filter === 1) v += a; else if (filter === 2) v += b; else if (filter === 3) v += Math.floor((a + b) / 2);
      else if (filter === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      else if (filter !== 0) throw new Error('Unsupported PNG filter.');
      row[i] = v & 255; }
    rows.push(row);
  }
  const out = makeRaster(width, height);
  const sample = (row: Uint8Array, x: number, ch: number): number => {
    if (depth === 16) return row[(x * channels + ch) * 2];
    if (depth === 8) return row[x * channels + ch];
    const bitPos = x * depth; const byte = row[Math.floor(bitPos / 8)];
    const shift = 8 - depth - (bitPos % 8); const mask = (1 << depth) - 1;
    return Math.round(((byte >> shift) & mask) * 255 / mask);
  };
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const i = (y * width + x) * 4, row = rows[y];
    if (color === 6) { out.data[i] = sample(row, x, 0); out.data[i + 1] = sample(row, x, 1); out.data[i + 2] = sample(row, x, 2); out.data[i + 3] = sample(row, x, 3); }
    else if (color === 2) { out.data[i] = sample(row, x, 0); out.data[i + 1] = sample(row, x, 1); out.data[i + 2] = sample(row, x, 2); out.data[i + 3] = 255; }
    else if (color === 0) { const g = sample(row, x, 0); out.data.set([g, g, g, 255], i); }
    else if (color === 4) { const g = sample(row, x, 0); out.data.set([g, g, g, sample(row, x, 1)], i); }
    else if (color === 3) { const idx = depth === 8 ? row[x] : Math.round(sample(row, x, 0) * ((1 << depth) - 1) / 255);
      if (!palette || idx * 3 + 2 >= palette.length) throw new Error('PNG palette is missing.');
      out.data.set([palette[idx * 3], palette[idx * 3 + 1], palette[idx * 3 + 2], trns && idx < trns.length ? trns[idx] : 255], i); }
    else throw new Error(`Unsupported PNG colour type ${color}.`);
  }
  return out;
}
export function decodeBmp(bytes: Uint8Array): Raster {
  if (bytes[0] !== 0x42 || bytes[1] !== 0x4d) throw new Error('Not a BMP file.');
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const offset = dv.getUint32(10, true), width = dv.getInt32(18, true), rawH = dv.getInt32(22, true);
  const bpp = dv.getUint16(28, true), compression = dv.getUint32(30, true);
  if (![24, 32].includes(bpp) || compression !== 0) throw new Error('Only uncompressed 24/32-bit BMP is supported here.');
  const height = Math.abs(rawH), topDown = rawH < 0, rowSize = Math.floor((bpp * width + 31) / 32) * 4;
  const out = makeRaster(width, height);
  for (let y = 0; y < height; y++) { const srcY = topDown ? y : height - 1 - y;
    for (let x = 0; x < width; x++) { const s = offset + srcY * rowSize + x * (bpp / 8), i = (y * width + x) * 4;
      out.data.set([bytes[s + 2], bytes[s + 1], bytes[s], bpp === 32 ? bytes[s + 3] : 255], i); } }
  return out;
}
export function encodeBmp(r: Raster): Uint8Array {
  const rowSize = Math.floor((24 * r.width + 31) / 32) * 4, size = 54 + rowSize * r.height;
  const out = new Uint8Array(size), dv = new DataView(out.buffer);
  out.set([0x42, 0x4d]); dv.setUint32(2, size, true); dv.setUint32(10, 54, true); dv.setUint32(14, 40, true);
  dv.setInt32(18, r.width, true); dv.setInt32(22, r.height, true); dv.setUint16(26, 1, true); dv.setUint16(28, 24, true);
  dv.setUint32(34, rowSize * r.height, true);
  for (let y = 0; y < r.height; y++) { const srcY = r.height - 1 - y;
    for (let x = 0; x < r.width; x++) { const i = (srcY * r.width + x) * 4, o = 54 + y * rowSize + x * 3;
      out[o] = r.data[i + 2]; out[o + 1] = r.data[i + 1]; out[o + 2] = r.data[i]; } }
  return out;
}
export function decodePpm(bytes: Uint8Array): Raster {
  const text = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(bytes.length, 4096)));
  const m = text.match(/^(P[2356])\s+(?:#[^\n]*\n\s*)*(\d+)\s+(\d+)\s+(\d+)\s/);
  if (!m) throw new Error('Not a PPM/PGM file.');
  const kind = m[1], width = +m[2], height = +m[3], max = +m[4], ch = kind === 'P6' || kind === 'P3' ? 3 : 1;
  const out = makeRaster(width, height);
  if (kind === 'P6' || kind === 'P5') { const start = m[0].length, step = max > 255 ? 2 : 1;
    for (let p = 0; p < width * height; p++) { const s = start + p * ch * step, i = p * 4;
      const v = (k: number) => Math.round(bytes[s + k * step] * 255 / max);
      out.data.set(ch === 3 ? [v(0), v(1), v(2), 255] : [v(0), v(0), v(0), 255], i); } }
  else { const nums = new TextDecoder().decode(bytes.subarray(m[0].length)).trim().split(/\s+/).map(Number);
    for (let p = 0; p < width * height; p++) { const i = p * 4, v = (k: number) => Math.round(nums[p * ch + k] * 255 / max);
      out.data.set(ch === 3 ? [v(0), v(1), v(2), 255] : [v(0), v(0), v(0), 255], i); } }
  return out;
}
export function detectFormat(bytes: Uint8Array, fileName = ''): string {
  if (bytes[0] === 137 && bytes[1] === 80) return 'PNG';
  if (bytes[0] === 0xff && bytes[1] === 0xd8) return 'JPEG';
  if (String.fromCharCode(...bytes.subarray(0, 4)) === 'GIF8') return 'GIF';
  if (String.fromCharCode(...bytes.subarray(0, 4)) === 'RIFF' && String.fromCharCode(...bytes.subarray(8, 12)) === 'WEBP') return 'WebP';
  if (bytes[0] === 0x42 && bytes[1] === 0x4d) return 'BMP';
  if (bytes[0] === 0x50 && [0x32, 0x33, 0x35, 0x36].includes(bytes[1])) return 'PPM';
  const head = new TextDecoder().decode(bytes.subarray(0, Math.min(512, bytes.length))).trimStart();
  if (head.startsWith('<svg') || (head.startsWith('<?xml') && head.includes('<svg'))) return 'SVG';
  if ((bytes[0] === 0x49 && bytes[1] === 0x49) || (bytes[0] === 0x4d && bytes[1] === 0x4d)) return 'TIFF';
  const ext = fileName.split('.').pop()?.toUpperCase(); return ext && ext.length <= 5 ? ext : 'Unknown';
}
export async function decodeImage(bytes: Uint8Array, fileName = ''): Promise<Raster> {
  const fmt = detectFormat(bytes, fileName);
  // Browser decoder first for formats it knows (JPEG/WebP/GIF/SVG/interlaced PNG).
  const g = globalThis as any;
  if (typeof g.createImageBitmap === 'function' && typeof g.OffscreenCanvas === 'function' && fmt !== 'PPM') {
    try {
      const mime = fmt === 'PNG' ? 'image/png' : fmt === 'JPEG' ? 'image/jpeg' : fmt === 'GIF' ? 'image/gif' : fmt === 'WebP' ? 'image/webp' : fmt === 'SVG' ? 'image/svg+xml' : fmt === 'BMP' ? 'image/bmp' : 'application/octet-stream';
      const bmp = await g.createImageBitmap(new Blob([bytes as BlobPart], { type: mime }));
      const canvas = new g.OffscreenCanvas(bmp.width, bmp.height);
      const ctx = canvas.getContext('2d'); ctx.drawImage(bmp, 0, 0);
      const img = ctx.getImageData(0, 0, bmp.width, bmp.height);
      return { width: bmp.width, height: bmp.height, data: new Uint8ClampedArray(img.data) };
    } catch { /* fall through to the Image-element decoder / pure decoders */ }
  }
  // Chrome's createImageBitmap rejects SVG blobs ("source image could not be
  // decoded") even with explicit width/height; an <img> element decodes them.
  if (typeof g.Image === 'function' && typeof g.URL?.createObjectURL === 'function' && typeof g.OffscreenCanvas === 'function' && fmt !== 'PPM') {
    try {
      const mime = fmt === 'PNG' ? 'image/png' : fmt === 'JPEG' ? 'image/jpeg' : fmt === 'GIF' ? 'image/gif' : fmt === 'WebP' ? 'image/webp' : fmt === 'SVG' ? 'image/svg+xml' : fmt === 'BMP' ? 'image/bmp' : 'application/octet-stream';
      const url = g.URL.createObjectURL(new Blob([bytes as BlobPart], { type: mime }));
      try {
        const imgEl = new g.Image();
        imgEl.src = url;
        await imgEl.decode();
        const width = imgEl.naturalWidth, height = imgEl.naturalHeight;
        if (!width || !height) throw new Error('Image has no intrinsic size.');
        const canvas = new g.OffscreenCanvas(width, height);
        const ctx = canvas.getContext('2d'); ctx.drawImage(imgEl, 0, 0);
        const img = ctx.getImageData(0, 0, width, height);
        return { width, height, data: new Uint8ClampedArray(img.data) };
      } finally { g.URL.revokeObjectURL(url); }
    } catch { /* fall through to pure decoders */ }
  }
  if (fmt === 'PNG') return decodePng(bytes);
  if (fmt === 'BMP') return decodeBmp(bytes);
  if (fmt === 'PPM') return decodePpm(bytes);
  throw new Error(`${fmt} decoding needs a modern browser canvas; PNG, BMP and PPM work everywhere here.`);
}
export async function encodeWithCanvas(r: Raster, mime: string, quality = 0.92): Promise<Uint8Array> {
  const g = globalThis as any;
  if (typeof g.OffscreenCanvas !== 'function') throw new Error(`${mime} encoding needs a modern browser canvas.`);
  const canvas = new g.OffscreenCanvas(r.width, r.height);
  const ctx = canvas.getContext('2d');
  ctx.putImageData(new g.ImageData(new Uint8ClampedArray(r.data), r.width, r.height), 0, 0);
  const blob = await canvas.convertToBlob({ type: mime, quality });
  if (blob.type !== mime) throw new Error(`This browser cannot encode ${mime} (it produced ${blob.type || 'nothing'}).`);
  return new Uint8Array(await blob.arrayBuffer());
}

// ---- pixel operations ----
export function mapPixels(r: Raster, fn: (r: number, g: number, b: number, a: number) => number[]): Raster {
  const out = cloneRaster(r);
  for (let i = 0; i < out.data.length; i += 4) out.data.set(fn(out.data[i], out.data[i + 1], out.data[i + 2], out.data[i + 3]).map(clamp255), i);
  return out;
}
export const grayscale = (r: Raster) => mapPixels(r, (R, G, B, A) => { const y = 0.299 * R + 0.587 * G + 0.114 * B; return [y, y, y, A]; });
export const blackAndWhite = (r: Raster, threshold = 128) => mapPixels(r, (R, G, B, A) => { const y = 0.299 * R + 0.587 * G + 0.114 * B >= threshold ? 255 : 0; return [y, y, y, A]; });
export const sepia = (r: Raster) => mapPixels(r, (R, G, B, A) => [0.393 * R + 0.769 * G + 0.189 * B, 0.349 * R + 0.686 * G + 0.168 * B, 0.272 * R + 0.534 * G + 0.131 * B, A]);
export const invert = (r: Raster) => mapPixels(r, (R, G, B, A) => [255 - R, 255 - G, 255 - B, A]);
export const brightness = (r: Raster, pct: number) => mapPixels(r, (R, G, B, A) => [R * pct / 100, G * pct / 100, B * pct / 100, A]);
export const contrast = (r: Raster, pct: number) => { const f = pct / 100; return mapPixels(r, (R, G, B, A) => [(R - 128) * f + 128, (G - 128) * f + 128, (B - 128) * f + 128, A]); };
function rgbToHsl(R: number, G: number, B: number): number[] {
  R /= 255; G /= 255; B /= 255; const mx = Math.max(R, G, B), mn = Math.min(R, G, B), l = (mx + mn) / 2;
  if (mx === mn) return [0, 0, l]; const d = mx - mn, s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  let h = mx === R ? (G - B) / d + (G < B ? 6 : 0) : mx === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [h * 60, s, l];
}
function hslToRgb(h: number, s: number, l: number): number[] {
  h = ((h % 360) + 360) % 360 / 360; const q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
  const f = (t: number) => { t = ((t % 1) + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; };
  return s === 0 ? [l * 255, l * 255, l * 255] : [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
}
export const saturation = (r: Raster, pct: number) => mapPixels(r, (R, G, B, A) => { const [h, s, l] = rgbToHsl(R, G, B); return [...hslToRgb(h, Math.max(0, Math.min(1, s * pct / 100)), l), A]; });
export const hueShift = (r: Raster, deg: number) => mapPixels(r, (R, G, B, A) => { const [h, s, l] = rgbToHsl(R, G, B); return [...hslToRgb(h + deg, s, l), A]; });
export const vintage = (r: Raster) => contrast(brightness(sepia(r), 105), 90);
export const photoFilter = (r: Raster, name: string): Raster => {
  switch (name.toLowerCase()) {
    case 'warm': return mapPixels(r, (R, G, B, A) => [R * 1.12, G * 1.02, B * 0.86, A]);
    case 'cool': return mapPixels(r, (R, G, B, A) => [R * 0.88, G * 1.02, B * 1.14, A]);
    case 'vivid': return contrast(saturation(r, 140), 108);
    case 'fade': return mapPixels(r, (R, G, B, A) => [R * 0.82 + 42, G * 0.82 + 42, B * 0.82 + 42, A]);
    case 'mono': return grayscale(r);
    default: throw new Error('Filter must be warm, cool, vivid, fade or mono.');
  }
};
export function crop(r: Raster, x: number, y: number, w: number, h: number): Raster {
  x = Math.max(0, Math.floor(x)); y = Math.max(0, Math.floor(y));
  w = Math.min(Math.floor(w), r.width - x); h = Math.min(Math.floor(h), r.height - y);
  if (w <= 0 || h <= 0) throw new Error('Crop area is outside the image.');
  const out = makeRaster(w, h);
  for (let yy = 0; yy < h; yy++) out.data.set(r.data.subarray(((y + yy) * r.width + x) * 4, ((y + yy) * r.width + x + w) * 4), yy * w * 4);
  return out;
}
export function resizeNearest(r: Raster, w: number, h: number): Raster {
  w = Math.max(1, Math.floor(w)); h = Math.max(1, Math.floor(h));
  const out = makeRaster(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++)
    out.data.set(pixelAt(r, Math.min(r.width - 1, Math.floor(x * r.width / w)), Math.min(r.height - 1, Math.floor(y * r.height / h))), (y * w + x) * 4);
  return out;
}
export function resizeBilinear(r: Raster, w: number, h: number): Raster {
  w = Math.max(1, Math.floor(w)); h = Math.max(1, Math.floor(h));
  const out = makeRaster(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const sx = (x + 0.5) * r.width / w - 0.5, sy = (y + 0.5) * r.height / h - 0.5;
    const x0 = Math.max(0, Math.floor(sx)), y0 = Math.max(0, Math.floor(sy));
    const x1 = Math.min(r.width - 1, x0 + 1), y1 = Math.min(r.height - 1, y0 + 1);
    const fx = Math.max(0, Math.min(1, sx - x0)), fy = Math.max(0, Math.min(1, sy - y0));
    const p00 = pixelAt(r, x0, y0), p10 = pixelAt(r, x1, y0), p01 = pixelAt(r, x0, y1), p11 = pixelAt(r, x1, y1);
    out.data.set([0, 1, 2, 3].map((c) => clamp255((p00[c] * (1 - fx) + p10[c] * fx) * (1 - fy) + (p01[c] * (1 - fx) + p11[c] * fx) * fy)), (y * w + x) * 4);
  }
  return out;
}
export function rotate90(r: Raster, turns: number): Raster {
  turns = ((Math.round(turns) % 4) + 4) % 4; let cur = r;
  for (let t = 0; t < turns; t++) { const out = makeRaster(cur.height, cur.width);
    for (let y = 0; y < cur.height; y++) for (let x = 0; x < cur.width; x++)
      out.data.set(pixelAt(cur, x, y), (x * out.width + (cur.height - 1 - y)) * 4);
    cur = out; }
  return cur;
}
export function rotateAngle(r: Raster, deg: number): Raster {
  const norm = ((deg % 360) + 360) % 360;
  if (norm % 90 === 0) return rotate90(r, norm / 90);
  const rad = deg * Math.PI / 180, cos = Math.cos(rad), sin = Math.sin(rad);
  const w = Math.ceil(Math.abs(r.width * cos) + Math.abs(r.height * sin));
  const h = Math.ceil(Math.abs(r.width * sin) + Math.abs(r.height * cos));
  const out = makeRaster(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = x - w / 2, dy = y - h / 2;
    const sx = Math.round(dx * cos + dy * sin + r.width / 2), sy = Math.round(-dx * sin + dy * cos + r.height / 2);
    if (sx >= 0 && sx < r.width && sy >= 0 && sy < r.height) out.data.set(pixelAt(r, sx, sy), (y * w + x) * 4);
  }
  return out;
}
export function flip(r: Raster, mode: string): Raster {
  const out = makeRaster(r.width, r.height), m = mode.toLowerCase();
  if (!['horizontal', 'vertical', 'both'].includes(m)) throw new Error('Flip must be horizontal, vertical or both.');
  for (let y = 0; y < r.height; y++) for (let x = 0; x < r.width; x++) {
    const sx = m === 'horizontal' || m === 'both' ? r.width - 1 - x : x;
    const sy = m === 'vertical' || m === 'both' ? r.height - 1 - y : y;
    out.data.set(pixelAt(r, sx, sy), (y * r.width + x) * 4);
  }
  return out;
}
export function boxBlur(r: Raster, radius: number): Raster {
  radius = Math.max(1, Math.min(50, Math.floor(radius)));
  const tmp = makeRaster(r.width, r.height), out = makeRaster(r.width, r.height);
  const pass = (src: Raster, dst: Raster, horizontal: boolean) => {
    for (let y = 0; y < r.height; y++) for (let x = 0; x < r.width; x++) {
      const acc = [0, 0, 0, 0]; let n = 0;
      for (let k = -radius; k <= radius; k++) {
        const sx = horizontal ? Math.max(0, Math.min(r.width - 1, x + k)) : x;
        const sy = horizontal ? y : Math.max(0, Math.min(r.height - 1, y + k));
        const p = pixelAt(src, sx, sy); for (let c = 0; c < 4; c++) acc[c] += p[c]; n++;
      }
      dst.data.set(acc.map((v) => clamp255(v / n)), (y * r.width + x) * 4);
    }
  };
  pass(r, tmp, true); pass(tmp, out, false); return out;
}
export function sharpen(r: Raster, amount = 1): Raster {
  const out = cloneRaster(r), a = Math.max(0, Math.min(3, amount));
  for (let y = 0; y < r.height; y++) for (let x = 0; x < r.width; x++) {
    const c = pixelAt(r, x, y);
    const n = pixelAt(r, x, Math.max(0, y - 1)), s = pixelAt(r, x, Math.min(r.height - 1, y + 1));
    const w = pixelAt(r, Math.max(0, x - 1), y), e = pixelAt(r, Math.min(r.width - 1, x + 1), y);
    out.data.set([0, 1, 2].map((k) => clamp255(c[k] + a * (4 * c[k] - n[k] - s[k] - w[k] - e[k]) / 2)).concat(c[3]), (y * r.width + x) * 4);
  }
  return out;
}
export function pixelate(r: Raster, block: number): Raster {
  block = Math.max(2, Math.floor(block)); const out = cloneRaster(r);
  for (let by = 0; by < r.height; by += block) for (let bx = 0; bx < r.width; bx += block) {
    const acc = [0, 0, 0, 0]; let n = 0;
    for (let y = by; y < Math.min(r.height, by + block); y++) for (let x = bx; x < Math.min(r.width, bx + block); x++) { const p = pixelAt(r, x, y); for (let c = 0; c < 4; c++) acc[c] += p[c]; n++; }
    const avg = acc.map((v) => clamp255(v / n));
    for (let y = by; y < Math.min(r.height, by + block); y++) for (let x = bx; x < Math.min(r.width, bx + block); x++) out.data.set(avg, (y * r.width + x) * 4);
  }
  return out;
}
export function parseHexColour(s: string): number[] {
  const m = s.trim().match(/^#?([0-9a-f]{6})$/i); if (!m) throw new Error('Colour must look like #RRGGBB.');
  const n = parseInt(m[1], 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 255];
}
export function addBorder(r: Raster, px: number, colour: string): Raster {
  px = Math.max(1, Math.floor(px)); const c = parseHexColour(colour);
  const out = makeRaster(r.width + px * 2, r.height + px * 2, c);
  for (let y = 0; y < r.height; y++) out.data.set(r.data.subarray(y * r.width * 4, (y + 1) * r.width * 4), ((y + px) * out.width + px) * 4);
  return out;
}
export function roundedCorners(r: Raster, radius: number): Raster {
  radius = Math.max(1, Math.min(Math.floor(radius), Math.floor(Math.min(r.width, r.height) / 2)));
  const out = cloneRaster(r);
  for (let y = 0; y < r.height; y++) for (let x = 0; x < r.width; x++) {
    const cx = x < radius ? radius : x >= r.width - radius ? r.width - radius - 1 : x;
    const cy = y < radius ? radius : y >= r.height - radius ? r.height - radius - 1 : y;
    if ((x - cx) ** 2 + (y - cy) ** 2 > radius * radius) out.data[(y * r.width + x) * 4 + 3] = 0;
  }
  return out;
}
export function combine(a: Raster, b: Raster, mode: string): Raster {
  const m = mode.toLowerCase();
  if (m === 'vertical') { const w = Math.max(a.width, b.width), out = makeRaster(w, a.height + b.height, [255, 255, 255, 255]);
    blit(out, a, 0, 0); blit(out, b, 0, a.height); return out; }
  if (m !== 'horizontal') throw new Error('Combine mode must be horizontal or vertical.');
  const h = Math.max(a.height, b.height), out = makeRaster(a.width + b.width, h, [255, 255, 255, 255]);
  blit(out, a, 0, 0); blit(out, b, a.width, 0); return out;
}
export function blit(dst: Raster, src: Raster, ox: number, oy: number): void {
  for (let y = 0; y < src.height && oy + y < dst.height; y++)
    for (let x = 0; x < src.width && ox + x < dst.width; x++) {
      if (ox + x < 0 || oy + y < 0) continue;
      const p = pixelAt(src, x, y), i = ((oy + y) * dst.width + ox + x) * 4, alpha = p[3] / 255;
      for (let c = 0; c < 3; c++) dst.data[i + c] = clamp255(p[c] * alpha + dst.data[i + c] * (1 - alpha));
      dst.data[i + 3] = Math.max(dst.data[i + 3], p[3]);
    }
}
export function collage(images: Raster[], cols: number, cell: number, gap: number, bg: string): Raster {
  cols = Math.max(1, Math.floor(cols)); cell = Math.max(16, Math.floor(cell)); gap = Math.max(0, Math.floor(gap));
  const rows = Math.ceil(images.length / cols);
  const out = makeRaster(cols * cell + gap * (cols + 1), rows * cell + gap * (rows + 1), parseHexColour(bg));
  images.forEach((img, idx) => {
    const scale = Math.max(cell / img.width, cell / img.height);
    const scaled = resizeBilinear(img, Math.ceil(img.width * scale), Math.ceil(img.height * scale));
    const tile = crop(scaled, Math.floor((scaled.width - cell) / 2), Math.floor((scaled.height - cell) / 2), cell, cell);
    blit(out, tile, gap + (idx % cols) * (cell + gap), gap + Math.floor(idx / cols) * (cell + gap));
  });
  return out;
}
// Tiny 5x7 bitmap font for watermark/meme text (A-Z 0-9 basic punctuation).
const FONT: Record<string, string[]> = {
  A: ['01110','10001','10001','11111','10001','10001','10001'], B: ['11110','10001','10001','11110','10001','10001','11110'],
  C: ['01110','10001','10000','10000','10000','10001','01110'], D: ['11100','10010','10001','10001','10001','10010','11100'],
  E: ['11111','10000','10000','11110','10000','10000','11111'], F: ['11111','10000','10000','11110','10000','10000','10000'],
  G: ['01110','10001','10000','10111','10001','10001','01111'], H: ['10001','10001','10001','11111','10001','10001','10001'],
  I: ['01110','00100','00100','00100','00100','00100','01110'], J: ['00111','00010','00010','00010','00010','10010','01100'],
  K: ['10001','10010','10100','11000','10100','10010','10001'], L: ['10000','10000','10000','10000','10000','10000','11111'],
  M: ['10001','11011','10101','10101','10001','10001','10001'], N: ['10001','11001','10101','10011','10001','10001','10001'],
  O: ['01110','10001','10001','10001','10001','10001','01110'], P: ['11110','10001','10001','11110','10000','10000','10000'],
  Q: ['01110','10001','10001','10001','10101','10010','01101'], R: ['11110','10001','10001','11110','10100','10010','10001'],
  S: ['01111','10000','10000','01110','00001','00001','11110'], T: ['11111','00100','00100','00100','00100','00100','00100'],
  U: ['10001','10001','10001','10001','10001','10001','01110'], V: ['10001','10001','10001','10001','10001','01010','00100'],
  W: ['10001','10001','10001','10101','10101','10101','01010'], X: ['10001','01010','00100','00100','00100','01010','10001'],
  Y: ['10001','01010','00100','00100','00100','00100','00100'], Z: ['11111','00001','00010','00100','01000','10000','11111'],
  '0': ['01110','10001','10011','10101','11001','10001','01110'], '1': ['00100','01100','00100','00100','00100','00100','01110'],
  '2': ['01110','10001','00001','00110','01000','10000','11111'], '3': ['11111','00010','00100','00010','00001','10001','01110'],
  '4': ['00010','00110','01010','10010','11111','00010','00010'], '5': ['11111','10000','11110','00001','00001','10001','01110'],
  '6': ['00110','01000','10000','11110','10001','10001','01110'], '7': ['11111','00001','00010','00100','01000','01000','01000'],
  '8': ['01110','10001','10001','01110','10001','10001','01110'], '9': ['01110','10001','10001','01111','00001','00010','01100'],
  ' ': ['00000','00000','00000','00000','00000','00000','00000'], '.': ['00000','00000','00000','00000','00000','01100','01100'],
  '!': ['00100','00100','00100','00100','00100','00000','00100'], '-': ['00000','00000','00000','01110','00000','00000','00000'],
  '@': ['01110','10001','10111','10101','10110','10000','01110'], '#': ['01010','01010','11111','01010','11111','01010','01010'],
};
export function drawText(r: Raster, text: string, cx: number, cy: number, scale: number, colour: number[], opacity = 1): Raster {
  const out = cloneRaster(r); const clean = text.toUpperCase().replace(/[^A-Z0-9 .!@#-]/g, ' ');
  const w = clean.length * 6 * scale - scale, h = 7 * scale;
  const ox = Math.round(cx - w / 2), oy = Math.round(cy - h / 2);
  [...clean].forEach((ch, ci) => { const glyph = FONT[ch] ?? FONT[' '];
    glyph.forEach((row, gy) => [...row].forEach((bit, gx) => { if (bit !== '1') return;
      for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
        const x = ox + ci * 6 * scale + gx * scale + dx, y = oy + gy * scale + dy;
        if (x < 0 || y < 0 || x >= out.width || y >= out.height) continue;
        const i = (y * out.width + x) * 4;
        for (let c = 0; c < 3; c++) out.data[i + c] = clamp255(colour[c] * opacity + out.data[i + c] * (1 - opacity));
        out.data[i + 3] = 255;
      } })); });
  return out;
}
export function dominantColours(r: Raster, count = 6): Array<{ hex: string; share: number }> {
  const buckets = new Map<string, { n: number; r: number; g: number; b: number }>();
  const step = Math.max(1, Math.floor(Math.sqrt(r.width * r.height / 20000)));
  let total = 0;
  for (let y = 0; y < r.height; y += step) for (let x = 0; x < r.width; x += step) {
    const p = pixelAt(r, x, y); if (p[3] < 16) continue; total++;
    const key = `${p[0] >> 4},${p[1] >> 4},${p[2] >> 4}`;
    const cur = buckets.get(key) ?? { n: 0, r: 0, g: 0, b: 0 };
    cur.n++; cur.r += p[0]; cur.g += p[1]; cur.b += p[2]; buckets.set(key, cur);
  }
  return [...buckets.values()].sort((a, b) => b.n - a.n).slice(0, count).map((v) => ({
    hex: '#' + [v.r / v.n, v.g / v.n, v.b / v.n].map((x) => clamp255(x).toString(16).padStart(2, '0')).join('').toUpperCase(),
    share: total ? Math.round(v.n / total * 1000) / 10 : 0,
  }));
}
export function histogram(r: Raster): { r: number[]; g: number[]; b: number[]; lum: number[] } {
  const mk = () => new Array(16).fill(0); const out = { r: mk(), g: mk(), b: mk(), lum: mk() };
  for (let i = 0; i < r.data.length; i += 4) { out.r[r.data[i] >> 4]++; out.g[r.data[i + 1] >> 4]++; out.b[r.data[i + 2] >> 4]++;
    out.lum[Math.floor((0.299 * r.data[i] + 0.587 * r.data[i + 1] + 0.114 * r.data[i + 2]) / 16)]++; }
  return out;
}
export function encodeIco(r: Raster, size = 256): Uint8Array {
  const s = Math.min(256, Math.max(16, Math.floor(size)));
  const square = resizeBilinear(crop(r, Math.floor((r.width - Math.min(r.width, r.height)) / 2), Math.floor((r.height - Math.min(r.width, r.height)) / 2), Math.min(r.width, r.height), Math.min(r.width, r.height)), s, s);
  const png = encodePng(square); const out = new Uint8Array(22 + png.length); const dv = new DataView(out.buffer);
  dv.setUint16(2, 1, true); dv.setUint16(4, 1, true);
  out[6] = s >= 256 ? 0 : s; out[7] = s >= 256 ? 0 : s; dv.setUint16(10, 1, true); dv.setUint16(12, 32, true);
  dv.setUint32(14, png.length, true); dv.setUint32(18, 22, true); out.set(png, 22); return out;
}
export function encodeTiff(r: Raster): Uint8Array {
  const pixelBytes = r.width * r.height * 3, ifdOffset = 8 + pixelBytes, entries = 9;
  const out = new Uint8Array(ifdOffset + 2 + entries * 12 + 4 + 6), dv = new DataView(out.buffer);
  out.set([0x49, 0x49, 42, 0]); dv.setUint32(4, ifdOffset, true);
  for (let p = 0; p < r.width * r.height; p++) out.set(r.data.subarray(p * 4, p * 4 + 3), 8 + p * 3);
  let o = ifdOffset; dv.setUint16(o, entries, true); o += 2;
  const entry = (tag: number, type: number, count: number, value: number) => { dv.setUint16(o, tag, true); dv.setUint16(o + 2, type, true); dv.setUint32(o + 4, count, true); dv.setUint32(o + 8, value, true); o += 12; };
  entry(256, 4, 1, r.width); entry(257, 4, 1, r.height); entry(258, 3, 3, ifdOffset + 2 + entries * 12 + 4);
  entry(259, 3, 1, 1); entry(262, 3, 1, 2); entry(273, 4, 1, 8); entry(277, 3, 1, 3);
  entry(278, 4, 1, r.height); entry(279, 4, 1, pixelBytes);
  dv.setUint32(o, 0, true); o += 4; dv.setUint16(o, 8, true); dv.setUint16(o + 2, 8, true); dv.setUint16(o + 4, 8, true);
  return out;
}
export function zipStore(files: Array<{ name: string; bytes: Uint8Array }>): Uint8Array {
  const enc = new TextEncoder(); const parts: Uint8Array[] = []; const central: Uint8Array[] = []; let offset = 0;
  for (const f of files) { const name = enc.encode(f.name), crc = crc32(f.bytes);
    const local = new Uint8Array(30 + name.length); const dv = new DataView(local.buffer);
    dv.setUint32(0, 0x04034b50, true); dv.setUint16(4, 20, true); dv.setUint32(14, crc, true);
    dv.setUint32(18, f.bytes.length, true); dv.setUint32(22, f.bytes.length, true); dv.setUint16(26, name.length, true);
    local.set(name, 30); parts.push(local, f.bytes);
    const cen = new Uint8Array(46 + name.length); const cd = new DataView(cen.buffer);
    cd.setUint32(0, 0x02014b50, true); cd.setUint16(4, 20, true); cd.setUint16(6, 20, true);
    cd.setUint32(16, crc, true); cd.setUint32(20, f.bytes.length, true); cd.setUint32(24, f.bytes.length, true);
    cd.setUint16(28, name.length, true); cd.setUint32(42, offset, true); cen.set(name, 46); central.push(cen);
    offset += local.length + f.bytes.length; }
  const cenSize = central.reduce((s, x) => s + x.length, 0);
  const end = new Uint8Array(22); const ed = new DataView(end.buffer);
  ed.setUint32(0, 0x06054b50, true); ed.setUint16(8, files.length, true); ed.setUint16(10, files.length, true);
  ed.setUint32(12, cenSize, true); ed.setUint32(16, offset, true);
  const all = [...parts, ...central, end]; const out = new Uint8Array(all.reduce((s, x) => s + x.length, 0));
  let o = 0; for (const x of all) { out.set(x, o); o += x.length; } return out;
}

// ---- metadata / DPI / SVG ----
export interface ImageMeta { format: string; sizeBytes: number; details: string[]; dpi: number | null }
export function imageMetadata(bytes: Uint8Array, fileName = ''): ImageMeta {
  const format = detectFormat(bytes, fileName); const details: string[] = []; let dpi: number | null = null;
  if (format === 'PNG') { for (const c of pngChunks(bytes)) { const d = bytes.subarray(c.offset + 8, c.offset + 8 + c.length);
      if (c.type === 'pHYs' && c.length >= 9) { const ppm = ((d[0] << 24) | (d[1] << 16) | (d[2] << 8) | d[3]) >>> 0; if (d[8] === 1) dpi = Math.round(ppm * 0.0254); details.push(`pHYs density ${ppm} px/m`); }
      else if (['tEXt', 'iTXt', 'zTXt'].includes(c.type)) details.push(`${c.type} text chunk (${c.length} bytes): ${new TextDecoder().decode(d.subarray(0, Math.min(80, d.length))).replace(/\0/g, ': ')}`);
      else if (c.type === 'eXIf') details.push(`EXIF chunk present (${c.length} bytes)`);
      else if (!['IHDR', 'IDAT', 'IEND', 'PLTE', 'tRNS'].includes(c.type)) details.push(`${c.type} chunk (${c.length} bytes)`); } }
  else if (format === 'JPEG') { let o = 2;
    while (o + 4 < bytes.length) { if (bytes[o] !== 0xff) break; const marker = bytes[o + 1];
      if (marker === 0xda) break; const len = (bytes[o + 2] << 8) | bytes[o + 3];
      const seg = bytes.subarray(o + 4, o + 2 + len);
      if (marker === 0xe0 && seg.length >= 12 && String.fromCharCode(...seg.subarray(0, 4)) === 'JFIF') {
        const unit = seg[7], xd = (seg[8] << 8) | seg[9]; dpi = unit === 1 ? xd : unit === 2 ? Math.round(xd * 2.54) : null;
        details.push(`JFIF ${seg[5]}.${seg[6]}, density ${xd} ${unit === 1 ? 'dpi' : unit === 2 ? 'dots/cm' : '(aspect only)'}`); }
      else if (marker === 0xe1 && String.fromCharCode(...seg.subarray(0, 4)) === 'Exif') details.push(`EXIF APP1 segment present (${len} bytes) — may contain camera/GPS data`);
      else if (marker === 0xe1 && String.fromCharCode(...seg.subarray(0, 5)).includes('xmp')) details.push('XMP APP1 segment present');
      else if (marker >= 0xe0 && marker <= 0xef) details.push(`APP${marker - 0xe0} segment (${len} bytes)`);
      else if (marker === 0xfe) details.push(`Comment: ${new TextDecoder().decode(seg.subarray(0, 80))}`);
      o += 2 + len; } }
  else if (format === 'WebP') { let o = 12;
    while (o + 8 <= bytes.length) { const type = String.fromCharCode(...bytes.subarray(o, o + 4));
      const len = bytes[o + 4] | (bytes[o + 5] << 8) | (bytes[o + 6] << 16) | (bytes[o + 7] << 24);
      if (['EXIF', 'XMP '].includes(type)) details.push(`${type.trim()} chunk present (${len} bytes)`);
      o += 8 + len + (len % 2); } }
  else if (format === 'GIF') details.push(`GIF version ${String.fromCharCode(...bytes.subarray(3, 6))}`);
  else if (format === 'SVG') { const s = new TextDecoder().decode(bytes);
    details.push(`SVG text, ${s.length} characters`, /<metadata[\s>]/.test(s) ? 'Contains <metadata> element' : 'No <metadata> element'); }
  if (!details.length) details.push('No EXIF/text metadata segments found.');
  return { format, sizeBytes: bytes.length, details, dpi };
}
export function stripMetadata(bytes: Uint8Array, fileName = ''): { bytes: Uint8Array; removed: string } {
  const format = detectFormat(bytes, fileName);
  if (format === 'PNG') { const keep = new Set(['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND']); const removed: string[] = [];
    const parts = [bytes.subarray(0, 8)];
    for (const c of pngChunks(bytes)) { if (keep.has(c.type)) parts.push(bytes.subarray(c.offset, c.offset + 12 + c.length)); else removed.push(c.type); }
    const out = new Uint8Array(parts.reduce((s, x) => s + x.length, 0)); let o = 0;
    for (const x of parts) { out.set(x, o); o += x.length; }
    return { bytes: out, removed: removed.length ? removed.join(', ') : 'nothing (already clean)' }; }
  if (format === 'JPEG') { const parts: Uint8Array[] = [bytes.subarray(0, 2)]; const removed: string[] = []; let o = 2;
    while (o + 4 < bytes.length) { if (bytes[o] !== 0xff) break; const marker = bytes[o + 1];
      if (marker === 0xda) { parts.push(bytes.subarray(o)); o = bytes.length; break; }
      const len = (bytes[o + 2] << 8) | bytes[o + 3];
      if ((marker >= 0xe1 && marker <= 0xef) || marker === 0xfe) removed.push(marker === 0xfe ? 'COM' : `APP${marker - 0xe0}`);
      else parts.push(bytes.subarray(o, o + 2 + len));
      o += 2 + len; }
    if (o < bytes.length) parts.push(bytes.subarray(o));
    const out = new Uint8Array(parts.reduce((s, x) => s + x.length, 0)); let p = 0;
    for (const x of parts) { out.set(x, p); p += x.length; }
    return { bytes: out, removed: removed.length ? removed.join(', ') : 'nothing (already clean)' }; }
  if (format === 'WebP') { const parts: Uint8Array[] = []; const removed: string[] = []; let o = 12;
    while (o + 8 <= bytes.length) { const type = String.fromCharCode(...bytes.subarray(o, o + 4));
      const len = bytes[o + 4] | (bytes[o + 5] << 8) | (bytes[o + 6] << 16) | (bytes[o + 7] << 24);
      const total = 8 + len + (len % 2);
      if (['EXIF', 'XMP '].includes(type)) removed.push(type.trim()); else parts.push(bytes.subarray(o, o + total));
      o += total; }
    const body = parts.reduce((s, x) => s + x.length, 0); const out = new Uint8Array(12 + body);
    out.set(bytes.subarray(0, 12)); new DataView(out.buffer).setUint32(4, 4 + body, true);
    let p = 12; for (const x of parts) { out.set(x, p); p += x.length; }
    return { bytes: out, removed: removed.length ? removed.join(', ') : 'nothing (already clean)' }; }
  if (format === 'SVG') { const s = new TextDecoder().decode(bytes)
      .replace(/<metadata[\s\S]*?<\/metadata>/gi, '').replace(/<!--[\s\S]*?-->/g, '');
    return { bytes: new TextEncoder().encode(s), removed: 'metadata element + comments' }; }
  throw new Error(`Metadata stripping here supports PNG, JPEG, WebP and SVG (this file is ${format}). Re-encoding through another tool also drops metadata.`);
}
export function setDpi(bytes: Uint8Array, dpi: number, fileName = ''): { bytes: Uint8Array; ext: string; mime: string } {
  const format = detectFormat(bytes, fileName);
  if (format === 'JPEG') { const out = new Uint8Array(bytes); let o = 2;
    while (o + 4 < out.length) { if (out[o] !== 0xff) break; const marker = out[o + 1]; if (marker === 0xda) break;
      const len = (out[o + 2] << 8) | out[o + 3];
      if (marker === 0xe0 && String.fromCharCode(...out.subarray(o + 4, o + 8)) === 'JFIF') {
        out[o + 11] = 1; out[o + 12] = dpi >> 8; out[o + 13] = dpi & 255; out[o + 14] = dpi >> 8; out[o + 15] = dpi & 255;
        return { bytes: out, ext: 'jpg', mime: 'image/jpeg' }; }
      o += 2 + len; }
    throw new Error('This JPEG has no JFIF header to set density in.'); }
  if (format === 'PNG') { const stripped = stripMetadata(bytes, fileName).bytes;
    // Insert pHYs after IHDR (33 bytes: signature 8 + IHDR chunk 25).
    const ppm = Math.round(dpi / 0.0254); const data = new Uint8Array(9); const dv = new DataView(data.buffer);
    dv.setUint32(0, ppm); dv.setUint32(4, ppm); data[8] = 1;
    const chunk = new Uint8Array(21); const cd = new DataView(chunk.buffer);
    cd.setUint32(0, 9); chunk.set(new TextEncoder().encode('pHYs'), 4); chunk.set(data, 8);
    // crc via encodePng helper path: reuse by importing crc32 dynamically is messy; compute inline table-free
    let crc = 0xffffffff; for (const b of chunk.subarray(4, 17)) { crc ^= b; for (let k = 0; k < 8; k++) crc = crc & 1 ? 0xedb88320 ^ (crc >>> 1) : crc >>> 1; }
    cd.setUint32(17, (crc ^ 0xffffffff) >>> 0);
    const out = new Uint8Array(stripped.length + 21);
    out.set(stripped.subarray(0, 33)); out.set(chunk, 33); out.set(stripped.subarray(33), 54);
    return { bytes: out, ext: 'png', mime: 'image/png' }; }
  throw new Error(`DPI can be set in PNG (pHYs) and JPEG (JFIF) here; this file is ${format}.`);
}
export function optimizeSvg(svg: string): { svg: string; before: number; after: number } {
  if (!/<svg[\s>]/.test(svg)) throw new Error('Not an SVG file.');
  let out = svg.replace(/<\?xml[\s\S]*?\?>/g, '').replace(/<!DOCTYPE[\s\S]*?>/g, '')
    .replace(/<!--[\s\S]*?-->/g, '').replace(/<metadata[\s\S]*?<\/metadata>/gi, '')
    .replace(/\s(id|class)="[^"]*"/g, (m) => m) // keep ids/classes: styles may use them
    .replace(/>\s+</g, '><').replace(/\s{2,}/g, ' ')
    .replace(/(\d+\.\d{3,})/g, (n) => String(Math.round(parseFloat(n) * 100) / 100))
    .trim();
  return { svg: out, before: svg.length, after: out.length };
}
export function rasterToSvgEmbed(pngBytes: Uint8Array, width: number, height: number, base64: string): string {
  void pngBytes;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image width="${width}" height="${height}" href="data:image/png;base64,${base64}"/></svg>`;
}
