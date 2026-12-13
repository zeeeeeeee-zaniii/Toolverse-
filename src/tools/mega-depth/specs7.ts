import type { PdfToolSpec } from '../pdf-utilities/template.ts';
import { formatBytes } from '../../lib/pdfBytes.ts';

// Step 92 — PDF preset/SEO pages for exact form limits people search for
// (100KB / 200KB / 500KB / 1MB). Same real engine as compress-pdf-to-exact-size:
// object-stream re-save first, then page rasterise at shrinking scale/quality
// only if needed. Lazy pdf.js/pdf-lib, browser-only. Owner: Zainab Fatima.
async function compressToTarget(bytes: Uint8Array, targetKb: number, name: string) {
  const target = targetKb * 1024;
  const { compressPdf } = await import('../../lib/pdfTools.ts');
  let res = await compressPdf(bytes);
  if (res.bytes.length > target) {
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    if (typeof window !== 'undefined' && !(pdfjs as any).GlobalWorkerOptions.workerSrc) {
      const w = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
      (pdfjs as any).GlobalWorkerOptions.workerSrc = (w as any).default;
    }
    const { PDFDocument } = await import('pdf-lib');
    const src = await (pdfjs as any).getDocument({ data: bytes.slice() }).promise;
    let scale = 1.4, quality = 0.8, built: Uint8Array | null = null;
    for (let attempt = 0; attempt < 6 && !built; attempt++) {
      const doc = await PDFDocument.create();
      for (let i = 1; i <= src.numPages; i++) {
        const page = await src.getPage(i);
        const viewport = page.getViewport({ scale });
        const g = globalThis as any;
        if (typeof g.OffscreenCanvas !== 'function') throw new Error('Exact-size PDF compression needs a modern browser canvas.');
        const canvas = new g.OffscreenCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
        await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
        const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality });
        const img = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
        const p = doc.addPage([viewport.width / scale, viewport.height / scale]);
        p.drawImage(img, { x: 0, y: 0, width: p.getWidth(), height: p.getHeight() });
      }
      const outBytes = await doc.save({ useObjectStreams: true });
      if (outBytes.length <= target) built = outBytes;
      else { scale *= 0.75; quality = Math.max(0.3, quality - 0.15); if (attempt === 5) built = outBytes; }
    }
    res = { bytes: built!, pages: src.numPages, before: bytes.length, after: built!.length };
  }
  const ok = res.bytes.length <= target;
  return {
    formattedResult: `${formatBytes(bytes.length)} → ${formatBytes(res.bytes.length)}${ok ? ` (under ${targetKb} KB)` : ' — still above target, try the exact-size tool with a larger target'}`,
    detailText: ok
      ? 'Done locally, 0 bytes uploaded. Note: if pages were rasterised to reach the size, text is no longer selectable.'
      : 'This PDF could not reach that size without destroying readability.',
    downloadBytes: res.bytes,
    downloadName: name.replace(/\.pdf$/i, '') + `-under-${targetKb}kb.pdf`,
    downloadMime: 'application/pdf',
  };
}

function preset(slug: string, label: string, targetKb: number, kw: string[]): PdfToolSpec {
  return {
    slug,
    titleEn: `Compress PDF to ${label}`,
    titleUr: `Compress PDF to ${label} (PDF)`,
    summaryEn: `Compress a PDF under ${label} for online forms and job portals, free in your browser.`,
    summaryUr: 'فائل براؤزر میں ہی پروسیس ہوتی ہے — 0 بائٹس اپلوڈ۔',
    methodText: `object-stream re-save, then rasterise only if still above ${label}`,
    keywords: kw,
    fields: [],
    run: async (bytes, _v, name) => compressToTarget(bytes, targetKb, name),
  };
}

export const pdfPresets: PdfToolSpec[] = [
  preset('compress-pdf-to-100kb', '100KB', 100, ['compress pdf to 100kb', 'pdf 100kb online', 'pdf size 100kb karo']),
  preset('compress-pdf-to-200kb', '200KB', 200, ['compress pdf to 200kb', 'pdf 200kb online']),
  preset('compress-pdf-to-500kb', '500KB', 500, ['compress pdf to 500kb', 'pdf 500kb online']),
  preset('compress-pdf-to-1mb', '1MB', 1024, ['compress pdf to 1mb', 'pdf 1mb online', 'pdf under 1mb']),
];
