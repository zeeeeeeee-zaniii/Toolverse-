import { defineTool } from '../../engine/defineTool.ts';
import { tv, type EngineToolDefinition, type SchemaType } from '../../engine/types.ts';
import { base64ToBytes, bytesToBase64, formatBytes } from '../../lib/pdfBytes.ts';

export const PDF_UTILITIES_CATEGORY = {
  en: 'PDF Tools',
  ur: 'پی ڈی ایف ٹولز (PDF Tools)',
  hi: 'PDF टूल्स (PDF Tools)',
  ar: 'أدوات PDF',
  bn: 'PDF টুলস (PDF Tools)',
};

export interface PdfToolField {
  name: string;
  labelEn: string;
  labelUr: string;
  kind: 'number' | 'text' | 'textarea';
  defaultValue: number | string;
}

export interface PdfToolResult {
  formattedResult: string;
  detailText: string;
  downloadBytes?: Uint8Array;
  downloadName?: string;
  downloadMime?: string;
}

export interface PdfToolSpec {
  slug: string;
  titleEn: string;
  titleUr: string;
  summaryEn: string;
  summaryUr: string;
  methodText: string;
  keywords: string[];
  fields: PdfToolField[];
  run: (
    bytes: Uint8Array,
    values: Record<string, string | number>,
    fileName: string,
  ) => Promise<PdfToolResult>;
}

export interface PdfToolInput {
  fileBase64: string;
  fileName: string;
  [key: string]: string | number;
}

export interface PdfToolOutput {
  formattedResult: string;
  formulaText: string;
  detailText: string;
  downloadBase64: string;
  downloadName: string;
  downloadMime: string;
}

export function createPdfTool(spec: PdfToolSpec): EngineToolDefinition {
  // DEC-117: fileName is shell-supplied metadata, not a shown field;
  // requiring it in schema is the same hidden-key bug as QR generator.
  const shape: Record<string, SchemaType<unknown>> = {
    fileBase64: tv.string({ label: 'PDF file', minLength: 1 }) as SchemaType<unknown>,
  };
  for (const field of spec.fields) {
    shape[field.name] =
      field.kind === 'number'
        ? (tv.number({ label: field.labelEn }) as SchemaType<unknown>)
        : (tv.string({ label: field.labelEn, maxLength: 4000 }) as SchemaType<unknown>);
  }
  return defineTool<PdfToolInput, PdfToolOutput>({
    id: `pdf-utilities-${spec.slug}`,
    slug: spec.slug,
    categorySlug: 'pdf-utilities',
    categoryId: 'cat-pdf-utilities',
    filterGroup: 'pdf',
    layout: 'pdf-file',
    maxInputBytes: 42_000_000,
    timeoutMs: 120_000,
    metadata: {
      title: { en: spec.titleEn, ur: spec.titleUr },
      summary: { en: spec.summaryEn, ur: spec.summaryUr },
      seoTitle: {
        en: `${spec.titleEn} — Free Online — ToolKoraHub`,
        ur: `${spec.titleUr} — مفت آن لائن — ToolKoraHub`,
      },
      seoDescription: { en: spec.summaryEn, ur: spec.summaryUr },
      categoryName: PDF_UTILITIES_CATEGORY,
      keywords: Array.from(
        new Set([spec.slug, spec.titleEn.toLowerCase(), 'pdf', 'free pdf tool', ...spec.keywords]),
      ),
      formats: ['PDF', 'browser', '0 bytes uploaded'],
    },
    fields: [
      {
        name: 'fileBase64',
        kind: 'file' as const,
        label: { en: 'PDF file', ur: 'پی ڈی ایف فائل' },
        defaultValue: '',
      },
      ...spec.fields.map((f) => ({
        name: f.name,
        kind: f.kind,
        label: { en: f.labelEn, ur: f.labelUr },
        defaultValue: f.defaultValue,
      })),
    ],
    inputSchema: tv.object(shape) as unknown as SchemaType<PdfToolInput>,
    outputSchema: tv.object({
      formattedResult: tv.string({ label: 'Result' }),
      formulaText: tv.string({ label: 'Method' }),
      detailText: tv.string({ label: 'Detail' }),
      downloadBase64: tv.string({ label: 'Download' }),
      downloadName: tv.string({ label: 'Download name' }),
      downloadMime: tv.string({ label: 'Download type' }),
    }),
    async execute(input) {
      if (!input.fileBase64) throw new Error('Choose a PDF file first.');
      const bytes = base64ToBytes(input.fileBase64);
      if (bytes.length > 30 * 1024 * 1024) {
        throw new Error(`PDF is ${formatBytes(bytes.length)}. The browser limit here is 30 MB.`);
      }
      const result = await spec.run(bytes, input, input.fileName || 'document.pdf');
      return {
        formattedResult: result.formattedResult,
        formulaText: spec.methodText,
        detailText: result.detailText,
        downloadBase64: result.downloadBytes ? bytesToBase64(result.downloadBytes) : '',
        downloadName: result.downloadName ?? '',
        downloadMime: result.downloadMime ?? 'application/pdf',
      };
    },
  }) as unknown as EngineToolDefinition;
}

export function outName(fileName: string, suffix: string, ext = 'pdf'): string {
  const base = fileName.replace(/\.[^/.]+$/, '') || 'document';
  return `${base}-${suffix}.${ext}`;
}
