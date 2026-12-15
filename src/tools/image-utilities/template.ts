import { defineTool } from '../../engine/defineTool.ts';
import { tv, type EngineToolDefinition, type SchemaType } from '../../engine/types.ts';
import { base64ToBytes, bytesToBase64, formatBytes } from '../../lib/pdfBytes.ts';
import { decodeImage, detectFormat, type Raster } from '../../lib/imageTools.ts';

export const IMAGE_UTILITIES_CATEGORY = {
  en: 'Image Tools',
  ur: 'تصویری ٹولز (Image Tools)',
  hi: 'इमेज टूल्स (Image Tools)',
  ar: 'أدوات الصور',
  bn: 'ইমেজ টুলস (Image Tools)',
};
export interface ImageToolField { name: string; labelEn: string; kind: 'number' | 'text' | 'textarea'; defaultValue: number | string }
export interface ImageToolResult {
  formattedResult: string; detailText: string;
  downloadBytes?: Uint8Array; downloadName?: string; downloadMime?: string;
}
export interface ImageContext {
  bytes: Uint8Array; fileName: string; format: string;
  values: Record<string, string | number>;
  raster: () => Promise<Raster>;
  raster2: () => Promise<Raster>;
  bytes2: Uint8Array | null;
}
export interface ImageToolSpec {
  slug: string; titleEn: string; summaryEn: string; keywords: string[];
  fields: ImageToolField[]; secondFile?: boolean; noFile?: boolean; methodText: string;
  run: (ctx: ImageContext) => Promise<ImageToolResult>;
}
export function createImageTool(spec: ImageToolSpec): EngineToolDefinition {
  // DEC-117: only validate the file keys this tool actually shows
  // (same hidden-key schema bug as the file template / QR generator).
  const shape: Record<string, SchemaType<unknown>> = {};
  if (!spec.noFile) {
    shape.fileBase64 = tv.string({ label: 'Image file' }) as SchemaType<unknown>;
  }
  if (spec.secondFile) {
    shape.file2Base64 = tv.string({ label: 'Second image' }) as SchemaType<unknown>;
  }
  for (const f of spec.fields) shape[f.name] = f.kind === 'number'
    ? (tv.number({ label: f.labelEn }) as SchemaType<unknown>)
    : (tv.string({ label: f.labelEn, maxLength: 200000 }) as SchemaType<unknown>);
  return defineTool({
    id: `image-utilities-${spec.slug}`, slug: spec.slug,
    categorySlug: 'image-utilities', categoryId: 'cat-image-utilities',
    filterGroup: 'image', layout: 'image-file',
    maxInputBytes: 42_000_000, timeoutMs: 120_000,
    metadata: {
      title: { en: spec.titleEn, ur: `${spec.titleEn} (Image)` },
      summary: { en: spec.summaryEn, ur: 'تصویر براؤزر میں ہی پروسیس ہوتی ہے — کوئی فائل اپلوڈ نہیں ہوتی، 0 بائٹس۔' },
      seoTitle: { en: `${spec.titleEn} — Free Online — ToolKoraHub`, ur: `${spec.titleEn} — مفت آن لائن — ToolKoraHub` },
      seoDescription: { en: spec.summaryEn, ur: 'تصویر براؤزر میں ہی پروسیس ہوتی ہے — 0 بائٹس اپلوڈ۔' },
      categoryName: IMAGE_UTILITIES_CATEGORY,
      keywords: Array.from(new Set([spec.slug, spec.titleEn.toLowerCase(), 'image', 'tasveer', 'photo', ...spec.keywords])),
      formats: ['JPG', 'PNG', 'WebP', 'browser', '0 bytes uploaded'],
    },
    fields: [
      ...(spec.noFile ? [] : [{ name: 'fileBase64', kind: 'file' as const, label: { en: 'Image file', ur: 'تصویری فائل' }, defaultValue: '' }]),
      ...(spec.secondFile ? [{ name: 'file2Base64', kind: 'file' as const, label: { en: 'Second image file', ur: 'دوسری تصویری فائل' }, defaultValue: '' }] : []),
      ...spec.fields.map((f) => ({ name: f.name, kind: f.kind, label: { en: f.labelEn, ur: f.labelEn }, defaultValue: f.defaultValue })),
    ],
    inputSchema: tv.object(shape) as unknown as SchemaType<Record<string, string | number>>,
    outputSchema: tv.object({
      formattedResult: tv.string({ label: 'Result' }), formulaText: tv.string({ label: 'Method' }),
      detailText: tv.string({ label: 'Detail' }), downloadBase64: tv.string({ label: 'Download' }),
      downloadName: tv.string({ label: 'Download name' }), downloadMime: tv.string({ label: 'Download type' }),
    }),
    async execute(input: Record<string, string | number>) {
      const bytes = input.fileBase64 ? base64ToBytes(String(input.fileBase64)) : new Uint8Array(0);
      if (!spec.noFile && !bytes.length) throw new Error('Choose an image file first.');
      if (bytes.length > 30 * 1024 * 1024) throw new Error(`Image is ${formatBytes(bytes.length)}. The browser limit here is 30 MB.`);
      const bytes2 = input.file2Base64 ? base64ToBytes(String(input.file2Base64)) : null;
      if (spec.secondFile && !bytes2?.length) throw new Error('Choose the second image file too.');
      let cache: Raster | null = null, cache2: Raster | null = null;
      const ctx: ImageContext = {
        bytes, bytes2, fileName: String(input.fileName || 'image.png'),
        format: bytes.length ? detectFormat(bytes, String(input.fileName || '')) : 'None',
        values: input,
        raster: async () => (cache ??= await decodeImage(bytes, String(input.fileName || ''))),
        raster2: async () => {
          if (!bytes2) throw new Error('Second image is missing.');
          return (cache2 ??= await decodeImage(bytes2, String(input.file2Name || '')));
        },
      };
      const result = await spec.run(ctx);
      return {
        formattedResult: result.formattedResult, formulaText: spec.methodText, detailText: result.detailText,
        downloadBase64: result.downloadBytes ? bytesToBase64(result.downloadBytes) : '',
        downloadName: result.downloadName ?? '', downloadMime: result.downloadMime ?? 'image/png',
      };
    },
  }) as unknown as EngineToolDefinition;
}
export function outName(fileName: string, suffix: string, ext = 'png'): string {
  const base = fileName.replace(/\.[^/.]+$/, '') || 'image';
  return `${base}-${suffix}.${ext}`;
}
