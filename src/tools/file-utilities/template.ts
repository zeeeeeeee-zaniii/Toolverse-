import { defineTool } from '../../engine/defineTool.ts';
import { tv, type EngineToolDefinition, type SchemaType } from '../../engine/types.ts';
import { base64ToBytes, bytesToBase64, formatBytes } from '../../lib/pdfBytes.ts';

export const FILE_UTILITIES_CATEGORY = {
  en: 'File Tools', ur: 'فائل ٹولز (File Tools)', hi: 'फ़ाइल उपकरण (File Tools)',
  ar: 'أدوات الملفات', bn: 'ফাইল সরঞ্জাম (File Tools)',
};
export interface FileToolField { name: string; labelEn: string; kind: 'number' | 'text' | 'textarea'; defaultValue: number | string }
export interface FileToolResult { formattedResult: string; detailText: string; downloadBytes?: Uint8Array; downloadName?: string; downloadMime?: string }
export interface FileContext { bytes: Uint8Array; fileName: string; bytes2: Uint8Array | null; file2Name: string; values: Record<string, string | number> }
export const AUDIO_VIDEO_UTILITIES_CATEGORY = {
  en: 'Audio & Video Tools', ur: 'آڈیو اور ویڈیو ٹولز (Audio & Video Tools)', hi: 'ऑडियो और वीडियो उपकरण (Audio & Video Tools)',
  ar: 'أدوات الصوت والفيديو', bn: 'অডিও ও ভিডিও সরঞ্জাম (Audio & Video Tools)',
};
export interface FileToolSpec {
  slug: string; titleEn: string; summaryEn: string; keywords: string[];
  fields: FileToolField[]; secondFile?: boolean; optionalSecond?: boolean; noFile?: boolean; methodText: string;
  run: (ctx: FileContext) => Promise<FileToolResult> | FileToolResult;
  category?: { slug: string; categoryId: string; filterGroup: string; categoryName: typeof FILE_UTILITIES_CATEGORY };
}
/** Same shell/classes/dropzone/download flow as PDF/image file tools. */
export function createFileTool(spec: FileToolSpec): EngineToolDefinition {
  // DEC-117: only validate the file keys this tool actually shows.
  // Requiring all four made no-file tools (QR Code Generator and kin)
  // fail schema validation on their own defaults with
  // "File must be plain text.".
  const shape: Record<string, SchemaType<unknown>> = {};
  if (!spec.noFile) {
    shape.fileBase64 = tv.string({ label: 'File' }) as SchemaType<unknown>;
  }
  if (spec.secondFile) {
    shape.file2Base64 = tv.string({ label: 'Second file' }) as SchemaType<unknown>;
  }
  for (const f of spec.fields) shape[f.name] = f.kind === 'number'
    ? (tv.number({ label: f.labelEn }) as SchemaType<unknown>)
    : (tv.string({ label: f.labelEn, maxLength: 200000 }) as SchemaType<unknown>);
  return defineTool({
    id: `${spec.category?.slug ?? 'file-utilities'}-${spec.slug}`, slug: spec.slug,
    categorySlug: spec.category?.slug ?? 'file-utilities', categoryId: spec.category?.categoryId ?? 'cat-file-utilities',
    filterGroup: (spec.category?.filterGroup ?? 'file-utilities') as never, layout: 'generic-file',
    maxInputBytes: 42_000_000, timeoutMs: 120_000,
    metadata: {
      title: { en: spec.titleEn, ur: `${spec.titleEn} (File)` },
      summary: { en: spec.summaryEn, ur: 'فائل براؤزر میں ہی پروسیس ہوتی ہے — کوئی فائل اپلوڈ نہیں ہوتی، 0 بائٹس۔' },
      seoTitle: { en: `${spec.titleEn} — Free Online — ToolKoraHub`, ur: `${spec.titleEn} — مفت آن لائن — ToolKoraHub` },
      seoDescription: { en: spec.summaryEn, ur: 'فائل براؤزر میں ہی پروسیس ہوتی ہے — 0 بائٹس اپلوڈ۔' },
      categoryName: spec.category?.categoryName ?? FILE_UTILITIES_CATEGORY,
      keywords: Array.from(new Set([spec.slug, spec.titleEn.toLowerCase(), 'file', 'online', ...spec.keywords])),
      formats: ['file', 'browser', '0 bytes uploaded'],
    },
    fields: [
      ...(spec.noFile ? [] : [{ name: 'fileBase64', kind: 'file' as const, label: { en: 'File', ur: 'فائل' }, defaultValue: '' }]),
      ...(spec.secondFile ? [{ name: 'file2Base64', kind: 'file' as const, label: { en: 'Second file', ur: 'دوسری فائل' }, defaultValue: '' }] : []),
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
      if (!spec.noFile && !bytes.length) throw new Error('Choose a file first.');
      if (bytes.length > 30 * 1024 * 1024) throw new Error(`File is ${formatBytes(bytes.length)}. The browser limit here is 30 MB.`);
      const bytes2 = input.file2Base64 ? base64ToBytes(String(input.file2Base64)) : null;
      if (spec.secondFile && !spec.optionalSecond && !bytes2?.length) throw new Error('Choose the second file too.');
      const result = await spec.run({ bytes, bytes2, fileName: String(input.fileName || 'file'), file2Name: String(input.file2Name || 'file2'), values: input });
      return {
        formattedResult: result.formattedResult, formulaText: spec.methodText, detailText: result.detailText,
        downloadBase64: result.downloadBytes ? bytesToBase64(result.downloadBytes) : '',
        downloadName: result.downloadName ?? '', downloadMime: result.downloadMime ?? 'application/octet-stream',
      };
    },
  }) as unknown as EngineToolDefinition;
}
