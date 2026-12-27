// DEC-149 (F-96): batch image processing core. Pure logic shared by the
// Batch Image Processor workspace and Node tests; JPEG/WebP encoding uses
// the browser canvas (encodeWithCanvas), PNG/BMP paths work anywhere.
// Everything runs on the visitor's device — 0 bytes uploaded.
import {
  decodeImage, encodePng, encodeWithCanvas, resizeBilinear, zipStore,
  type Raster,
} from './imageTools.ts';

export const BATCH_MAX_FILES = 50;
export const BATCH_MAX_FILE_BYTES = 30 * 1024 * 1024;
export const BATCH_MAX_TOTAL_BYTES = 200 * 1024 * 1024;

export type BatchFormat = 'jpeg' | 'webp' | 'png';
export interface BatchSettings {
  format: BatchFormat;
  /** 10–100, JPEG/WebP only. */
  quality: number;
  /** 0 = keep original width. Never upscales. */
  maxWidth: number;
  /** 0 = keep original height. Never upscales. */
  maxHeight: number;
}
export interface BatchResult {
  name: string;
  bytes: Uint8Array;
  mime: string;
  width: number;
  height: number;
  originalBytes: number;
}

export const BATCH_FORMAT_META: Record<BatchFormat, { ext: string; mime: string }> = {
  jpeg: { ext: 'jpg', mime: 'image/jpeg' },
  webp: { ext: 'webp', mime: 'image/webp' },
  png: { ext: 'png', mime: 'image/png' },
};

/** Fit w×h inside maxWidth×maxHeight (0 = unbounded), aspect kept, never upscale. */
export function fitDimensions(
  width: number, height: number, maxWidth: number, maxHeight: number,
): { width: number; height: number } {
  let scale = 1;
  if (maxWidth > 0 && width > maxWidth) scale = Math.min(scale, maxWidth / width);
  if (maxHeight > 0 && height > maxHeight) scale = Math.min(scale, maxHeight / height);
  if (scale >= 1) return { width, height };
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

/** JPEG has no transparency: composite onto white instead of black. */
export function flattenOnWhite(r: Raster): Raster {
  const out: Raster = { width: r.width, height: r.height, data: new Uint8ClampedArray(r.data) };
  for (let i = 0; i < out.data.length; i += 4) {
    const a = out.data[i + 3] / 255;
    if (a < 1) {
      for (let c = 0; c < 3; c++) out.data[i + c] = Math.round(out.data[i + c] * a + 255 * (1 - a));
      out.data[i + 3] = 255;
    }
  }
  return out;
}

/** Output file name for one input, de-duplicated against names already used. */
export function batchOutputName(fileName: string, format: BatchFormat, taken: Set<string>): string {
  const base = (fileName.replace(/\.[^/.]+$/, '') || 'image').replace(/[\\/:*?"<>|]/g, '-');
  const ext = BATCH_FORMAT_META[format].ext;
  let name = `${base}.${ext}`;
  for (let n = 2; taken.has(name.toLowerCase()); n++) name = `${base}-${n}.${ext}`;
  taken.add(name.toLowerCase());
  return name;
}

/** Validate a picked batch before processing; returns a plain-language error or null. */
export function validateBatch(files: Array<{ name: string; size: number }>): string | null {
  if (!files.length) return 'Choose at least one image first.';
  if (files.length > BATCH_MAX_FILES)
    return `That is ${files.length} images — the batch limit here is ${BATCH_MAX_FILES} at a time. Split them into smaller batches.`;
  const total = files.reduce((s, f) => s + f.size, 0);
  if (total > BATCH_MAX_TOTAL_BYTES)
    return `These images total ${(total / 1024 / 1024).toFixed(0)} MB — over the ${(BATCH_MAX_TOTAL_BYTES / 1024 / 1024).toFixed(0)} MB batch limit for browser memory. Process them in smaller batches.`;
  return null;
}

/** Process one image: decode → optional downscale → encode in the chosen format. */
export async function processBatchItem(
  bytes: Uint8Array, fileName: string, settings: BatchSettings, taken: Set<string>,
): Promise<BatchResult> {
  if (bytes.length > BATCH_MAX_FILE_BYTES)
    throw new Error(`${fileName} is ${(bytes.length / 1024 / 1024).toFixed(1)} MB — over the 30 MB per-image browser limit.`);
  let raster = await decodeImage(bytes, fileName);
  const fitted = fitDimensions(raster.width, raster.height, settings.maxWidth, settings.maxHeight);
  if (fitted.width !== raster.width || fitted.height !== raster.height)
    raster = resizeBilinear(raster, fitted.width, fitted.height);
  const quality = Math.max(0.1, Math.min(1, settings.quality / 100));
  let out: Uint8Array;
  if (settings.format === 'png') out = encodePng(raster);
  else if (settings.format === 'jpeg') out = await encodeWithCanvas(flattenOnWhite(raster), 'image/jpeg', quality);
  else out = await encodeWithCanvas(raster, 'image/webp', quality);
  return {
    name: batchOutputName(fileName, settings.format, taken),
    bytes: out,
    mime: BATCH_FORMAT_META[settings.format].mime,
    width: raster.width,
    height: raster.height,
    originalBytes: bytes.length,
  };
}

/** Store-only ZIP of every processed image (same writer as the PDF/image tools). */
export function zipBatch(results: BatchResult[]): Uint8Array {
  return zipStore(results.map((r) => ({ name: r.name, bytes: r.bytes })));
}
