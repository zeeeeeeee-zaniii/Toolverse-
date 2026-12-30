import type { TextToolSpec } from '../text-utilities/template.ts';
import { AUDIO_VIDEO_UTILITIES_CATEGORY, type FileToolSpec } from '../file-utilities/template.ts';
import type { ImageToolSpec } from '../image-utilities/template.ts';
import { PDF_UTILITIES_CATEGORY, type PdfToolSpec } from '../pdf-utilities/template.ts';
import { cloneRaster, encodePng, mapPixels, resizeBilinear, saturation, sharpen, type Raster } from '../../lib/imageTools.ts';
import { formatBytes } from '../../lib/pdfBytes.ts';

// Step 95 / DEC-126 — strong mega traffic tools that were missing:
// OCR, HEIC, background remover, upscaler, enhancer, PDF crop/grayscale/
// compare/OCR, MP4-to-MP3, video-to-GIF/trim/compress/frames, grammar and
// paraphrasing. Real browser-side only, no fake/demo. Heavy libraries
// (tesseract.js OCR engine, heic2any/libheif) are dynamic-imported inside
// the tool so they lazy-load only when that tool runs; the user's file
// itself is never uploaded (0 bytes). Partial tools state limits honestly.
// Owner: Zainab Fatima.

const num = (v: string | number, label: string, min = 0) => {
  const n = Number(v);
  if (!Number.isFinite(n) || n < min) throw new Error(`${label} must be a number of at least ${min}.`);
  return n;
};
const browserOnly = (what: string) => {
  if (typeof document === 'undefined') throw new Error(`${what} needs a browser — open this tool in Chrome/Edge/Firefox.`);
};

/* ---------------- image mega ---------------- */
type IF = ImageToolSpec['fields'][number];
const inum = (name: string, labelEn: string, def: number): IF => ({ name, labelEn, kind: 'number', defaultValue: def });
const itxt = (name: string, labelEn: string, def: string): IF => ({ name, labelEn, kind: 'text', defaultValue: def });
const pngOut = (r: Raster, fileName: string, suffix: string, result: string, detail: string) => ({
  formattedResult: result, detailText: detail, downloadBytes: encodePng(r),
  downloadName: `${fileName.replace(/\.[^/.]+$/, '') || 'image'}-${suffix}.png`, downloadMime: 'image/png',
});

/** Flood-fill from the borders: pixels close to the edge colour become transparent. */
function removeBackground(r: Raster, tolerance: number): { out: Raster; removedPct: number } {
  const { width: w, height: h } = r;
  const out = cloneRaster(r);
  const corners = [0, w - 1, (h - 1) * w, h * w - 1].map((i) => [r.data[i * 4], r.data[i * 4 + 1], r.data[i * 4 + 2]]);
  const bg = [0, 1, 2].map((c) => corners.reduce((a, p) => a + p[c], 0) / 4);
  const tol = Math.max(4, Math.min(160, tolerance));
  const seen = new Uint8Array(w * h);
  const stack: number[] = [];
  for (let x = 0; x < w; x++) { stack.push(x, (h - 1) * w + x); }
  for (let y = 0; y < h; y++) { stack.push(y * w, y * w + w - 1); }
  let removed = 0;
  while (stack.length) {
    const i = stack.pop()!;
    if (seen[i]) continue;
    seen[i] = 1;
    const d = Math.hypot(r.data[i * 4] - bg[0], r.data[i * 4 + 1] - bg[1], r.data[i * 4 + 2] - bg[2]);
    if (d > tol) continue;
    // Feather the edge: partial alpha near the tolerance boundary.
    out.data[i * 4 + 3] = d > tol * 0.75 ? Math.round(255 * (d - tol * 0.75) / (tol * 0.25)) : 0;
    removed++;
    const x = i % w, y = Math.floor(i / w);
    if (x > 0) stack.push(i - 1);
    if (x < w - 1) stack.push(i + 1);
    if (y > 0) stack.push(i - w);
    if (y < h - 1) stack.push(i + w);
  }
  return { out, removedPct: Math.round(removed / (w * h) * 100) };
}

function autoEnhance(r: Raster): Raster {
  // Histogram stretch (1%..99% per channel) + saturation + sharpen.
  const lo = [255, 255, 255], hi = [0, 0, 0];
  const hist = [new Uint32Array(256), new Uint32Array(256), new Uint32Array(256)];
  for (let i = 0; i < r.data.length; i += 4) for (let c = 0; c < 3; c++) hist[c][r.data[i + c]]++;
  const total = r.width * r.height;
  for (let c = 0; c < 3; c++) {
    let acc = 0;
    for (let v = 0; v < 256; v++) { acc += hist[c][v]; if (acc >= total * 0.01) { lo[c] = v; break; } }
    acc = 0;
    for (let v = 255; v >= 0; v--) { acc += hist[c][v]; if (acc >= total * 0.01) { hi[c] = v; break; } }
    if (hi[c] - lo[c] < 24) { lo[c] = Math.max(0, lo[c] - 12); hi[c] = Math.min(255, hi[c] + 12); }
  }
  const stretched = mapPixels(r, (R, G, B, A) => [
    (R - lo[0]) * 255 / (hi[0] - lo[0]), (G - lo[1]) * 255 / (hi[1] - lo[1]), (B - lo[2]) * 255 / (hi[2] - lo[2]), A,
  ]);
  return sharpen(saturation(stretched, 115), 0.7);
}

interface OcrResult { text: string; words: Array<{ text: string; x0: number; y0: number; x1: number; y1: number }> }
async function ocrData(bytes: Uint8Array, lang: string): Promise<OcrResult> {
  const codes = (lang || 'eng').split('+').map((c) => c.trim()).filter(Boolean);
  for (const c of codes) if (!/^[a-z]{3}$/.test(c)) throw new Error('Language must look like eng, urd or eng+urd.');
  // Multi-language (eng+urd): each language data lives in its own jsDelivr
  // package, so one langPath cannot serve a combo under CSP. Run each
  // language separately (pinned paths) and join the results.
  if (codes.length > 1) {
    const parts: string[] = [];
    const words: OcrResult['words'] = [];
    for (const c of codes) { const r = await ocrData(bytes, c); if (r.text) parts.push(r.text); words.push(...r.words); }
    return { text: parts.join('\n'), words };
  }
  const Tesseract = (await import('tesseract.js')).default;
  const code = codes[0];
  // Single language: small best_int data (~3 MB) from jsDelivr instead of
  // the default ~11 MB file. The image itself never leaves the device.
  // DEC-149: worker/core paths pinned to the exact jsDelivr URLs the CSP
  // in public/_headers allows in script-src. Without them the OCR worker
  // (blob:) importScripts() jsDelivr and the browser blocks it, so OCR
  // silently failed in production. Bump these and _headers together.
  const options = {
    workerPath: 'https://cdn.jsdelivr.net/npm/tesseract.js@v7.0.0/dist/worker.min.js',
    corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@v7.0.0',
    ...(/^[a-z]{3}$/.test(code)
      ? { langPath: `https://cdn.jsdelivr.net/npm/@tesseract.js-data/${code}@1.0.0/4.0.0_best_int` }
      : {}),
  };
  const worker = await Tesseract.createWorker(code, undefined, options);
  try {
    // blocks:true is required for word bounding boxes (searchable PDF
    // text layer); default output is text only.
    const { data } = await worker.recognize(
      new Blob([bytes.slice().buffer as ArrayBuffer]),
      {},
      { text: true, blocks: true } as never,
    );
    type RawWord = { text?: string; bbox?: { x0: number; y0: number; x1: number; y1: number } };
    type RawBlock = { paragraphs?: Array<{ lines?: Array<{ words?: RawWord[] }> }> };
    const blocks = ((data as unknown as { blocks?: RawBlock[] }).blocks ?? []) as RawBlock[];
    const words = blocks
      .flatMap((b) => b.paragraphs ?? [])
      .flatMap((para) => para.lines ?? [])
      .flatMap((line) => line.words ?? [])
      .filter((w) => w.text?.trim() && w.bbox)
      .map((w) => ({ text: w.text as string, x0: w.bbox!.x0, y0: w.bbox!.y0, x1: w.bbox!.x1, y1: w.bbox!.y1 }));
    return { text: data.text.trim(), words };
  } finally {
    await worker.terminate();
  }
}

async function ocrBytes(bytes: Uint8Array, lang: string): Promise<string> {
  return (await ocrData(bytes, lang)).text;
}

export const imageMega95: ImageToolSpec[] = [
  {
    slug: 'background-remover', titleEn: 'Background Remover',
    summaryEn: 'Remove a solid or plain photo background and download a transparent PNG, free in your browser.',
    keywords: ['background remover', 'remove background', 'bg remover', 'transparent png', 'background hatao'],
    methodText: 'edge flood-fill background removal with feathered edges — best on plain/solid backgrounds; busy backgrounds are honestly partial',
    fields: [inum('tolerance', 'Tolerance (10 strict — 120 loose)', 42)],
    run: async (ctx) => {
      const r = await ctx.raster();
      const { out, removedPct } = removeBackground(r, num(ctx.values.tolerance, 'Tolerance', 4));
      if (removedPct < 2) throw new Error('Almost no background was found at the edges. Raise the tolerance, or use a photo with a plainer background.');
      return pngOut(out, ctx.fileName, 'no-background', `Background removed — ${removedPct}% transparent`, `${out.width}×${out.height} transparent PNG. Plain/solid backgrounds work best; hair and busy scenes may keep a halo — raise tolerance to clean more.`);
    },
  },
  {
    slug: 'image-upscaler', titleEn: 'Image Upscaler',
    summaryEn: 'Upscale an image 2x or 4x bigger with smoothing and sharpening, free in your browser.',
    keywords: ['image upscaler', 'upscale image', 'enlarge image', 'image bara karo', '4k image'],
    methodText: 'bilinear upscale + sharpen pass (not AI super-resolution — stated honestly)',
    fields: [inum('scale', 'Scale (2 or 4)', 2)],
    run: async (ctx) => {
      const r = await ctx.raster();
      const scale = Math.max(2, Math.min(4, Math.round(num(ctx.values.scale, 'Scale', 2))));
      const w = r.width * scale, h = r.height * scale;
      if (w > 8000 || h > 8000) throw new Error(`That would be ${w}×${h} — over the 8000px browser limit. Use a smaller scale or image.`);
      const out = sharpen(resizeBilinear(r, w, h), 0.8);
      return pngOut(out, ctx.fileName, `upscaled-${scale}x`, `Upscaled ${scale}x — ${w}×${h}`, `From ${r.width}×${r.height}. Smoothing + sharpen upscale, not AI detail invention.`);
    },
  },
  {
    slug: 'image-enhancer', titleEn: 'Image Enhancer',
    summaryEn: 'Enhance a dull photo: auto contrast, richer colour and sharpening in one click, free in your browser.',
    keywords: ['image enhancer', 'enhance photo', 'photo quality improve', 'tasveer achi karo'],
    methodText: 'histogram auto-levels + saturation + sharpen',
    fields: [],
    run: async (ctx) => {
      const r = await ctx.raster();
      return pngOut(autoEnhance(r), ctx.fileName, 'enhanced', 'Photo enhanced', `${r.width}×${r.height} — auto contrast, colour and sharpness applied locally.`);
    },
  },
  {
    slug: 'heic-to-jpg-converter', titleEn: 'HEIC to JPG Converter',
    summaryEn: 'Convert iPhone HEIC/HEIF photos to JPG in your browser — no upload, free.',
    keywords: ['heic to jpg', 'heic converter', 'iphone photo convert', 'heif to jpg'],
    methodText: 'libheif decoder lazy-loaded only for this tool; photo never leaves your device',
    fields: [inum('quality', 'JPG quality % (50-100)', 92)],
    run: async (ctx) => {
      browserOnly('HEIC conversion');
      const heic2any = (await import('heic2any')).default;
      const quality = Math.max(0.5, Math.min(1, num(ctx.values.quality, 'Quality', 50) / 100));
      let blob: Blob;
      try {
        const out = await heic2any({ blob: new Blob([ctx.bytes.slice().buffer as ArrayBuffer], { type: 'image/heic' }), toType: 'image/jpeg', quality });
        blob = Array.isArray(out) ? out[0] : out;
      } catch {
        throw new Error('This file could not be decoded as HEIC/HEIF. Choose an iPhone .heic photo.');
      }
      const bytes = new Uint8Array(await blob.arrayBuffer());
      return {
        formattedResult: `JPG ready — ${formatBytes(bytes.length)}`,
        detailText: 'Converted locally with the lazy-loaded HEIF decoder; 0 bytes uploaded.',
        downloadBytes: bytes, downloadName: `${ctx.fileName.replace(/\.[^/.]+$/, '') || 'photo'}.jpg`, downloadMime: 'image/jpeg',
      };
    },
  },
  {
    slug: 'ocr-image-to-text', titleEn: 'OCR — Image to Text',
    summaryEn: 'Extract text from a photo or screenshot with OCR (English, Urdu and more), free in your browser.',
    keywords: ['ocr', 'image to text', 'photo se text', 'extract text from image', 'tasveer se text'],
    methodText: 'Tesseract OCR engine lazy-loaded only for this tool; image never leaves your device',
    fields: [itxt('lang', 'Language: eng, urd, eng+urd, hin, ara…', 'eng')],
    run: async (ctx) => {
      const lang = String(ctx.values.lang || 'eng').trim().toLowerCase();
      if (!/^[a-z]{3}(\+[a-z]{3})*$/.test(lang)) throw new Error('Language must look like eng, urd or eng+urd.');
      const text = await ocrBytes(ctx.bytes, lang);
      if (!text) throw new Error('No readable text found. Try a sharper, straighter photo with bigger text.');
      return {
        formattedResult: text,
        detailText: `OCR (${lang}) extracted ${text.length} characters locally. First run downloads the OCR engine/language once; your image is never uploaded.`,
        downloadBytes: new TextEncoder().encode(text), downloadName: 'ocr-text.txt', downloadMime: 'text/plain',
      };
    },
  },
];

/* ---------------- PDF mega ---------------- */
type PF = PdfToolSpec['fields'][number];
const pnum = (name: string, labelEn: string, def: number): PF => ({ name, labelEn, labelUr: labelEn, kind: 'number', defaultValue: def });
const pdfSpec = (slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: PF[], run: PdfToolSpec['run'], methodText: string): PdfToolSpec => ({
  slug, titleEn, titleUr: `${titleEn} (PDF)`, summaryEn,
  summaryUr: 'پی ڈی ایف براؤزر میں ہی پروسیس ہوتی ہے — کوئی فائل اپلوڈ نہیں ہوتی، 0 بائٹس۔',
  methodText, keywords, fields, run,
});

async function loadPdfJs() {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  try {
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  } catch { /* worker optional in some environments */ }
  return pdfjs;
}

async function renderPdfPagePng(bytes: Uint8Array, pageNo: number, scale: number): Promise<{ png: Uint8Array; width: number; height: number }> {
  browserOnly('PDF page rendering');
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
  const page = await doc.getPage(pageNo);
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
  const cx = canvas.getContext('2d')!;
  cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvas, canvasContext: cx, viewport } as never).promise;
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'));
  if (!blob) throw new Error('Page rendering failed in this browser.');
  return { png: new Uint8Array(await blob.arrayBuffer()), width: canvas.width, height: canvas.height };
}

export const pdfMega95: PdfToolSpec[] = [
  pdfSpec('pdf-cropper', 'Crop PDF', 'Crop PDF page margins by percentage on every page, free in your browser.',
    ['crop pdf', 'pdf cropper', 'pdf margins cut'], [pnum('margin', 'Crop margin % from each side (1-40)', 10)],
    async (bytes, values, fileName) => {
      const margin = Math.max(1, Math.min(40, num(values.margin, 'Margin', 1))) / 100;
      const { PDFDocument } = await import('pdf-lib');
      let doc;
      try { doc = await PDFDocument.load(bytes, { ignoreEncryption: true }); }
      catch { throw new Error('This PDF could not be opened. Choose a valid PDF file.'); }
      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        page.setCropBox(width * margin, height * margin, width * (1 - 2 * margin), height * (1 - 2 * margin));
      }
      const out = await doc.save();
      return {
        formattedResult: `Cropped ${doc.getPageCount()} page(s) by ${Math.round(margin * 100)}%`,
        detailText: 'Crop box set on every page — content outside is hidden, not deleted, so it stays reversible in PDF editors.',
        downloadBytes: out, downloadName: `${fileName.replace(/\.pdf$/i, '') || 'document'}-cropped.pdf`, downloadMime: 'application/pdf',
      };
    }, 'pdf-lib crop box on every page'),
  pdfSpec('pdf-grayscale-converter', 'PDF to Grayscale', 'Convert a colour PDF to black-and-white grayscale for cheaper printing, free in your browser.',
    ['pdf grayscale', 'black and white pdf', 'pdf to bw'], [pnum('quality', 'Quality % (50-100)', 85)],
    async (bytes, values, fileName) => {
      browserOnly('PDF grayscale conversion');
      const quality = Math.max(0.5, Math.min(1, num(values.quality, 'Quality', 50) / 100));
      const pdfjs = await loadPdfJs();
      const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
      if (doc.numPages > 60) throw new Error(`This PDF has ${doc.numPages} pages — the browser limit here is 60 pages. Split it first.`);
      const { jsPDF } = await import('jspdf');
      let pdf: InstanceType<typeof jsPDF> | null = null;
      for (let p = 1; p <= doc.numPages; p++) {
        const page = await doc.getPage(p);
        const viewport = page.getViewport({ scale: 1.6 });
        const canvas = document.createElement('canvas');
        canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
        const cx = canvas.getContext('2d')!;
        cx.fillStyle = '#ffffff'; cx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvas, canvasContext: cx, viewport } as never).promise;
        const img = cx.getImageData(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < img.data.length; i += 4) {
          const y = 0.299 * img.data[i] + 0.587 * img.data[i + 1] + 0.114 * img.data[i + 2];
          img.data[i] = img.data[i + 1] = img.data[i + 2] = y;
        }
        cx.putImageData(img, 0, 0);
        const jpg = canvas.toDataURL('image/jpeg', quality);
        const wPt = viewport.width / 1.6, hPt = viewport.height / 1.6;
        if (!pdf) pdf = new jsPDF({ unit: 'pt', format: [wPt, hPt], orientation: wPt > hPt ? 'landscape' : 'portrait' });
        else pdf.addPage([wPt, hPt], wPt > hPt ? 'landscape' : 'portrait');
        pdf.addImage(jpg, 'JPEG', 0, 0, wPt, hPt);
      }
      const out = new Uint8Array(pdf!.output('arraybuffer'));
      return {
        formattedResult: `Grayscale PDF ready — ${doc.numPages} page(s), ${formatBytes(out.length)}`,
        detailText: 'Pages are rasterised to grayscale images, so text is no longer selectable — stated honestly. Original file untouched.',
        downloadBytes: out, downloadName: `${fileName.replace(/\.pdf$/i, '') || 'document'}-grayscale.pdf`, downloadMime: 'application/pdf',
      };
    }, 'pdf.js render + grayscale + rebuild, lazy-loaded'),
  pdfSpec('pdf-ocr-converter', 'OCR PDF to Text', 'Run OCR on a scanned PDF and download the extracted text or a searchable PDF, free in your browser.',
    ['ocr pdf', 'scanned pdf to text', 'pdf ocr converter', 'searchable pdf'], [pnum('pages', 'Pages to OCR (max 10)', 3), { name: 'output', labelEn: 'Output: text or searchable-pdf', labelUr: 'Output: text or searchable-pdf', kind: 'text', defaultValue: 'text' }],
    async (bytes, values, fileName) => {
      browserOnly('PDF OCR');
      const maxPages = Math.max(1, Math.min(10, Math.floor(num(values.pages, 'Pages', 1))));
      const pdfjs = await loadPdfJs();
      const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
      const count = Math.min(doc.numPages, maxPages);
      const output = String(values.output || 'text').trim().toLowerCase();
      if (output !== 'text' && output !== 'searchable-pdf') throw new Error('Output must be text or searchable-pdf.');
      const parts: string[] = [];
      const searchablePages = [];
      for (let p = 1; p <= count; p++) {
        const rendered = await renderPdfPagePng(bytes, p, 2);
        const ocr = await ocrData(rendered.png, 'eng');
        parts.push(`--- Page ${p} ---\n${ocr.text || '(no text found)'}`);
        searchablePages.push({
          png: rendered.png,
          widthPt: rendered.width / 2,
          heightPt: rendered.height / 2,
          imageWidthPx: rendered.width,
          words: ocr.words,
        });
      }
      if (output === 'searchable-pdf') {
        if (searchablePages.every((pg) => pg.words.length === 0)) throw new Error('No readable text found in this PDF. Try a sharper scan.');
        const { buildSearchablePdf } = await import('../../lib/searchablePdf.ts');
        const out = await buildSearchablePdf(searchablePages);
        return {
          formattedResult: `Searchable PDF ready — ${count} page(s), ${formatBytes(out.length)}`,
          detailText: `OCR text layer added over the scanned pages locally; the PDF looks like the scan but text is searchable and selectable. Pages beyond ${count} are not included. Your PDF is never uploaded.`,
          downloadBytes: out, downloadName: `${fileName.replace(/\.pdf$/i, '') || 'document'}-searchable.pdf`, downloadMime: 'application/pdf',
        };
      }
      if (parts.every((part) => part.includes('(no text found)'))) throw new Error('No readable text found in this PDF. Try a sharper scan.');
      const all = parts.join('\n\n');
      return {
        formattedResult: all.slice(0, 4000),
        detailText: `OCR done on ${count} of ${doc.numPages} page(s) locally; full text in the download. First run downloads the OCR engine once; your PDF is never uploaded.`,
        downloadBytes: new TextEncoder().encode(all), downloadName: `${fileName.replace(/\.pdf$/i, '') || 'document'}-ocr.txt`, downloadMime: 'text/plain',
      };
    }, 'pdf.js render + Tesseract OCR, both lazy-loaded'),
];

/* ---------------- file / video mega ---------------- */
type FF = FileToolSpec['fields'][number];
const fnum = (name: string, labelEn: string, def: number): FF => ({ name, labelEn, kind: 'number', defaultValue: def });
const audioCat = { slug: 'audio-video-utilities', categoryId: 'cat-audio-video-utilities', filterGroup: 'audio-video-utilities', categoryName: AUDIO_VIDEO_UTILITIES_CATEGORY };
const pdfCat = { slug: 'pdf-utilities', categoryId: 'cat-pdf-utilities', filterGroup: 'pdf-utilities', categoryName: PDF_UTILITIES_CATEGORY };
const fileSpec = (slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: FF[], run: FileToolSpec['run'], methodText: string, opts: Partial<FileToolSpec> = {}): FileToolSpec => ({
  slug, titleEn, summaryEn, keywords, fields, run, methodText, category: audioCat, ...opts,
});

async function pdfText(bytes: Uint8Array): Promise<string[]> {
  const pdfjs = await loadPdfJs();
  const doc = await pdfjs.getDocument({ data: bytes.slice() }).promise;
  const lines: string[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const text = tc.items.map((it) => ('str' in it ? it.str : '')).join(' ').replace(/\s+/g, ' ').trim();
    lines.push(`[Page ${p}] ${text}`);
  }
  return lines;
}

function loadVideo(bytes: Uint8Array): Promise<{ video: HTMLVideoElement; url: string }> {
  browserOnly('Video tools');
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(new Blob([bytes.slice().buffer as ArrayBuffer]));
    const video = document.createElement('video');
    video.muted = true; video.playsInline = true; video.preload = 'auto'; video.src = url;
    video.onloadedmetadata = () => resolve({ video, url });
    video.onerror = () => { URL.revokeObjectURL(url); reject(new Error('This video could not be opened. MP4/WebM from your phone or camera works best.')); };
  });
}
const seekTo = (video: HTMLVideoElement, t: number) => new Promise<void>((resolve) => {
  const done = () => { video.removeEventListener('seeked', done); resolve(); };
  video.addEventListener('seeked', done);
  video.currentTime = Math.max(0, Math.min(t, Math.max(0, video.duration - 0.05)));
  setTimeout(done, 3000);
});
function frameCanvas(video: HTMLVideoElement, width: number): HTMLCanvasElement {
  const scale = width / video.videoWidth;
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width); canvas.height = Math.max(2, Math.round(video.videoHeight * scale));
  canvas.getContext('2d')!.drawImage(video, 0, 0, canvas.width, canvas.height);
  return canvas;
}
const canvasBytes = (canvas: HTMLCanvasElement, mime: string, quality = 0.9) => new Promise<Uint8Array>((resolve, reject) => {
  canvas.toBlob(async (b) => (b ? resolve(new Uint8Array(await b.arrayBuffer())) : reject(new Error('Frame capture failed.'))), mime, quality);
});

/** Minimal GIF89a encoder: 3-3-2 palette + LZW. Real animated GIF output. */
export function encodeGif(frames: ImageData[], delayCs: number): Uint8Array {
  const { width: w, height: h } = frames[0];
  const out: number[] = [];
  const push = (...bs: number[]) => out.push(...bs);
  const str = (s: string) => { for (const ch of s) out.push(ch.charCodeAt(0)); };
  str('GIF89a');
  push(w & 255, w >> 8, h & 255, h >> 8, 0xf7, 0, 0);
  for (let i = 0; i < 256; i++) push((i >> 5) * 36, ((i >> 2) & 7) * 36, (i & 3) * 85);
  push(0x21, 0xff, 11); str('NETSCAPE2.0'); push(3, 1, 0, 0, 0);
  for (const frame of frames) {
    push(0x21, 0xf9, 4, 0, delayCs & 255, delayCs >> 8, 0, 0);
    push(0x2c, 0, 0, 0, 0, w & 255, w >> 8, h & 255, h >> 8, 0);
    const indices = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) {
      indices[i] = ((frame.data[i * 4] >> 5) << 5) | ((frame.data[i * 4 + 1] >> 5) << 2) | (frame.data[i * 4 + 2] >> 6);
    }
    push(8);
    // LZW
    const minCode = 8, clear = 1 << minCode, eoi = clear + 1;
    let dict = new Map<string, number>();
    let nextCode = eoi + 1, codeSize = minCode + 1;
    const bytes: number[] = [];
    let bitBuf = 0, bitLen = 0;
    const emit = (code: number) => {
      bitBuf |= code << bitLen; bitLen += codeSize;
      while (bitLen >= 8) { bytes.push(bitBuf & 255); bitBuf >>= 8; bitLen -= 8; }
    };
    const reset = () => { dict = new Map(); nextCode = eoi + 1; codeSize = minCode + 1; };
    reset(); emit(clear);
    let prefix = String(indices[0]);
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i], joined = `${prefix},${k}`;
      if (dict.has(joined)) { prefix = joined; continue; }
      emit(prefix.includes(',') ? dict.get(prefix)! : Number(prefix));
      if (nextCode < 4096) {
        dict.set(joined, nextCode++);
        if (nextCode > (1 << codeSize) && codeSize < 12) codeSize++;
      } else { emit(clear); reset(); }
      prefix = String(k);
    }
    emit(prefix.includes(',') ? dict.get(prefix)! : Number(prefix));
    emit(eoi);
    if (bitLen > 0) bytes.push(bitBuf & 255);
    for (let i = 0; i < bytes.length; i += 255) {
      const chunk = bytes.slice(i, i + 255);
      push(chunk.length, ...chunk);
    }
    push(0);
  }
  push(0x3b);
  return new Uint8Array(out);
}

async function recordVideoSegment(bytes: Uint8Array, start: number, end: number, width: number, bitrate: number): Promise<Uint8Array> {
  const { video, url } = await loadVideo(bytes);
  try {
    if (typeof MediaRecorder === 'undefined') throw new Error('Video recording is not supported in this browser — try Chrome or Edge.');
    const dur = Math.min(end, video.duration) - start;
    if (dur <= 0) throw new Error(`Pick a range inside the ${Math.round(video.duration)}s video, end after start.`);
    if (dur > 90) throw new Error('Browser re-encoding runs in real time — keep clips under 90 seconds here.');
    await seekTo(video, start);
    const canvas = frameCanvas(video, Math.min(width, video.videoWidth));
    const cx = canvas.getContext('2d')!;
    const stream = (canvas as HTMLCanvasElement & { captureStream(fps: number): MediaStream }).captureStream(30);
    // Carry the audio track when the browser exposes it.
    try {
      const vs = (video as HTMLVideoElement & { captureStream?: () => MediaStream }).captureStream?.();
      vs?.getAudioTracks().forEach((t) => stream.addTrack(t));
    } catch { /* video-only output, stated in detail */ }
    const mime = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4']
      .find((m) => MediaRecorder.isTypeSupported(m)) ?? '';
    const recorder = new MediaRecorder(stream, { mimeType: mime || undefined, videoBitsPerSecond: bitrate });
    const chunks: Blob[] = [];
    recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    const stopped = new Promise<void>((res) => { recorder.onstop = () => res(); });
    recorder.start(250);
    video.muted = false; video.volume = 0;
    await video.play();
    const t0 = performance.now();
    await new Promise<void>((resolve) => {
      const tick = () => {
        cx.drawImage(video, 0, 0, canvas.width, canvas.height);
        if (video.currentTime >= Math.min(end, video.duration) || performance.now() - t0 > dur * 1000 + 1500 || video.ended) resolve();
        else requestAnimationFrame(tick);
      };
      tick();
    });
    video.pause();
    recorder.stop();
    await stopped;
    return new Uint8Array(await new Blob(chunks).arrayBuffer());
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const fileMega95: FileToolSpec[] = [
  fileSpec('mp4-to-mp3-converter', 'MP4 to MP3 Converter', 'Extract MP3 audio from an MP4 video in your browser — no upload, free.',
    ['mp4 to mp3', 'video to mp3', 'mp4 se mp3'], [fnum('kbps', 'MP3 bitrate kbps (64-320)', 192)],
    async (c) => {
      const g = globalThis as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      const Ctx = g.AudioContext || g.webkitAudioContext;
      if (!Ctx) throw new Error('MP4 audio decoding needs a browser — open this tool in Chrome/Edge/Firefox.');
      const ctx = new Ctx();
      let buffer: AudioBuffer;
      try { buffer = await ctx.decodeAudioData(c.bytes.slice().buffer as ArrayBuffer); }
      catch { throw new Error('No decodable audio track found. Choose an MP4/WebM video with sound.'); }
      const kbps = Math.max(64, Math.min(320, Math.floor(num(c.values.kbps, 'Bitrate', 64))));
      const lame = await import('@breezystack/lamejs');
      const channels = Math.min(2, buffer.numberOfChannels);
      const encoder = new (lame as { Mp3Encoder: new (ch: number, rate: number, kbps: number) => { encodeBuffer(l: Int16Array, r?: Int16Array): Int8Array; flush(): Int8Array } }).Mp3Encoder(channels, buffer.sampleRate, kbps);
      const chunks: Uint8Array[] = [];
      const leftData = buffer.getChannelData(0);
      const rightData = channels > 1 ? buffer.getChannelData(1) : leftData;
      for (let i = 0; i < buffer.length; i += 1152) {
        const left = new Int16Array(1152), right = new Int16Array(1152);
        for (let s = 0; s < 1152 && i + s < buffer.length; s++) {
          left[s] = Math.max(-32768, Math.min(32767, Math.round(leftData[i + s] * 32767)));
          right[s] = Math.max(-32768, Math.min(32767, Math.round(rightData[i + s] * 32767)));
        }
        const data = channels > 1 ? encoder.encodeBuffer(left, right) : encoder.encodeBuffer(left);
        if (data.length) chunks.push(new Uint8Array(data));
      }
      const end = encoder.flush();
      if (end.length) chunks.push(new Uint8Array(end));
      const total = chunks.reduce((a, p) => a + p.length, 0);
      const bytes = new Uint8Array(total);
      let off = 0;
      for (const p of chunks) { bytes.set(p, off); off += p.length; }
      return {
        formattedResult: `MP3 ready — ${formatBytes(bytes.length)}, ${Math.round(buffer.duration)}s at ${kbps} kbps`,
        detailText: 'Audio decoded and encoded locally; encoder lazy-loaded. 0 bytes uploaded.',
        downloadBytes: bytes, downloadName: `${c.fileName.replace(/\.[^/.]+$/, '') || 'video'}.mp3`, downloadMime: 'audio/mpeg',
      };
    }, 'browser audio decode + lamejs MP3 encode, lazy-loaded'),
  fileSpec('video-to-gif-converter', 'Video to GIF Converter', 'Turn a short video clip into an animated GIF in your browser, free.',
    ['video to gif', 'mp4 to gif', 'gif maker video'], [fnum('start', 'Start (seconds)', 0), fnum('seconds', 'Length (seconds, max 10)', 3), fnum('width', 'GIF width px (160-640)', 320)],
    async (c) => {
      const { video, url } = await loadVideo(c.bytes);
      try {
        const start = num(c.values.start, 'Start');
        const seconds = Math.max(0.5, Math.min(10, num(c.values.seconds, 'Length', 0.5)));
        const width = Math.max(160, Math.min(640, Math.floor(num(c.values.width, 'Width', 160))));
        if (start >= video.duration) throw new Error(`Start is past the ${Math.round(video.duration)}s video.`);
        const fps = 10, count = Math.floor(seconds * fps);
        const frames: ImageData[] = [];
        for (let i = 0; i < count; i++) {
          await seekTo(video, start + i / fps);
          const canvas = frameCanvas(video, width);
          frames.push(canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height));
        }
        const bytes = encodeGif(frames, 10);
        return {
          formattedResult: `GIF ready — ${frames.length} frames, ${formatBytes(bytes.length)}`,
          detailText: `${width}px wide at 10 fps, looping. Made locally frame by frame; 0 bytes uploaded.`,
          downloadBytes: bytes, downloadName: `${c.fileName.replace(/\.[^/.]+$/, '') || 'video'}.gif`, downloadMime: 'image/gif',
        };
      } finally { URL.revokeObjectURL(url); }
    }, 'frame capture + GIF89a LZW encoder in browser'),
  fileSpec('video-trimmer', 'Video Trimmer', 'Trim a video clip between start and end seconds in your browser, free.',
    ['video trimmer', 'trim video', 'video cut online'], [fnum('start', 'Start (seconds)', 0), fnum('end', 'End (seconds)', 10)],
    async (c) => {
      const start = num(c.values.start, 'Start'), end = num(c.values.end, 'End', 1);
      const bytes = await recordVideoSegment(c.bytes, start, end, 1280, 5_000_000);
      return {
        formattedResult: `Trimmed clip ready — ${formatBytes(bytes.length)}`,
        detailText: 'Re-encoded in your browser in real time (WebM output plays everywhere modern; clip under 90s). 0 bytes uploaded.',
        downloadBytes: bytes, downloadName: `${c.fileName.replace(/\.[^/.]+$/, '') || 'video'}-trimmed.webm`, downloadMime: 'video/webm',
      };
    }, 'canvas capture + MediaRecorder re-encode'),
  fileSpec('video-compressor', 'Video Compressor', 'Compress a video to a smaller size for WhatsApp/email in your browser, free.',
    ['video compressor', 'compress video', 'video size kam karo'], [fnum('width', 'Output width px (320-1280)', 640), fnum('mbps', 'Bitrate Mbps (0.3-4)', 1)],
    async (c) => {
      const { video, url } = await loadVideo(c.bytes);
      const duration = video.duration;
      URL.revokeObjectURL(url);
      const width = Math.max(320, Math.min(1280, Math.floor(num(c.values.width, 'Width', 320))));
      const bitrate = Math.max(300_000, Math.min(4_000_000, num(c.values.mbps, 'Bitrate', 0.3) * 1_000_000));
      const bytes = await recordVideoSegment(c.bytes, 0, duration, width, bitrate);
      return {
        formattedResult: `Compressed — ${formatBytes(c.bytes.length)} → ${formatBytes(bytes.length)}`,
        detailText: 'Re-encoded smaller in your browser in real time (WebM output, clips under 90s). Lower width/bitrate = smaller file. 0 bytes uploaded.',
        downloadBytes: bytes, downloadName: `${c.fileName.replace(/\.[^/.]+$/, '') || 'video'}-compressed.webm`, downloadMime: 'video/webm',
      };
    }, 'downscale + MediaRecorder re-encode at chosen bitrate'),
  fileSpec('video-frame-extractor', 'Video Frame Extractor', 'Extract frames from a video as a contact-sheet image in your browser, free.',
    ['video frame extractor', 'extract frame from video', 'video to image'], [fnum('frames', 'Frames to extract (2-24)', 9), fnum('width', 'Frame width px (160-640)', 320)],
    async (c) => {
      const { video, url } = await loadVideo(c.bytes);
      try {
        const count = Math.max(2, Math.min(24, Math.floor(num(c.values.frames, 'Frames', 2))));
        const width = Math.max(160, Math.min(640, Math.floor(num(c.values.width, 'Width', 160))));
        const cols = Math.ceil(Math.sqrt(count)), rows = Math.ceil(count / cols);
        const fh = Math.round(width * video.videoHeight / video.videoWidth);
        const sheet = document.createElement('canvas');
        sheet.width = cols * width; sheet.height = rows * fh;
        const cx = sheet.getContext('2d')!;
        cx.fillStyle = '#111'; cx.fillRect(0, 0, sheet.width, sheet.height);
        for (let i = 0; i < count; i++) {
          await seekTo(video, video.duration * (i + 0.5) / count);
          cx.drawImage(video, (i % cols) * width, Math.floor(i / cols) * fh, width, fh);
        }
        const bytes = await canvasBytes(sheet, 'image/png');
        return {
          formattedResult: `${count} frames extracted — ${sheet.width}×${sheet.height} sheet`,
          detailText: 'Evenly spaced frames from the whole video, captured locally. 0 bytes uploaded.',
          downloadBytes: bytes, downloadName: `${c.fileName.replace(/\.[^/.]+$/, '') || 'video'}-frames.png`, downloadMime: 'image/png',
        };
      } finally { URL.revokeObjectURL(url); }
    }, 'seek + canvas frame capture'),
  fileSpec('pdf-compare-tool', 'Compare PDF', 'Compare two PDFs page by page and see which text changed, free in your browser.',
    ['compare pdf', 'pdf diff', 'pdf compare online'], [],
    async (c) => {
      const [a, b] = await Promise.all([pdfText(c.bytes), pdfText(c.bytes2 ?? new Uint8Array(0))]);
      const pages = Math.max(a.length, b.length);
      const report: string[] = [];
      let changed = 0;
      for (let i = 0; i < pages; i++) {
        const same = (a[i] ?? '') === (b[i] ?? '');
        if (!same) changed++;
        report.push(`Page ${i + 1}: ${same ? 'same text' : 'CHANGED'}`);
        if (!same) {
          report.push(`  First : ${(a[i] ?? '(missing page)').slice(0, 300)}`);
          report.push(`  Second: ${(b[i] ?? '(missing page)').slice(0, 300)}`);
        }
      }
      const text = report.join('\n');
      return {
        formattedResult: changed === 0 ? `No text differences — ${pages} page(s) match` : `${changed} of ${pages} page(s) have different text`,
        detailText: 'Compares extracted text per page (layout/images not compared — stated honestly). Both PDFs stay on your device.',
        downloadBytes: new TextEncoder().encode(text), downloadName: 'pdf-compare-report.txt', downloadMime: 'text/plain',
      };
    }, 'pdf.js text extraction + per-page diff', { category: pdfCat, secondFile: true }),
];

/* ---------------- text mega ---------------- */
type TF = TextToolSpec['fields'][number];
const tarea = (name: string, label: string, def: string): TF => ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const textSpec = (slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: TF[], compute: TextToolSpec['compute'], methodText: string): TextToolSpec => ({
  slug, titleEn, titleUr: `${titleEn} (Tool)`, summaryEn,
  summaryUr: 'براؤزر میں مفت ٹول — کچھ بھی اپلوڈ نہیں ہوتا، 0 بائٹس۔', methodText, keywords, fields, compute,
});

const SYNONYMS: Record<string, string> = {
  important: 'significant', big: 'large', small: 'compact', fast: 'quick', quick: 'swift', happy: 'glad',
  sad: 'unhappy', good: 'great', bad: 'poor', help: 'assist', show: 'display', use: 'utilise', make: 'create',
  get: 'obtain', buy: 'purchase', start: 'begin', end: 'finish', need: 'require', want: 'wish', like: 'enjoy',
  many: 'numerous', lots: 'plenty', very: 'extremely', really: 'truly', also: 'additionally', but: 'however',
  so: 'therefore', because: 'since', about: 'regarding', people: 'individuals', children: 'kids', kids: 'children',
  job: 'work', work: 'task', idea: 'concept', problem: 'issue', answer: 'response', question: 'query',
  difficult: 'challenging', easy: 'simple', simple: 'straightforward', strong: 'powerful', weak: 'fragile',
  rich: 'wealthy', poor: 'needy', beautiful: 'lovely', pretty: 'attractive', smart: 'intelligent',
  clever: 'bright', brave: 'courageous', scared: 'afraid', angry: 'furious', tired: 'exhausted',
  often: 'frequently', always: 'constantly', never: 'not ever', maybe: 'perhaps', probably: 'likely',
  finally: 'eventually', firstly: 'first', secondly: 'second', moreover: 'furthermore', however: 'nevertheless',
  nowadays: 'today', currently: 'presently', recently: 'lately', usually: 'generally', especially: 'particularly',
  improve: 'enhance', increase: 'raise', decrease: 'reduce', reduce: 'lower', change: 'modify', choose: 'select',
  provide: 'offer', give: 'offer', tell: 'inform', say: 'state', think: 'believe', know: 'understand',
  learn: 'discover', teach: 'instruct', write: 'compose', read: 'review', speak: 'talk', listen: 'hear',
  free: 'complimentary', cheap: 'affordable', expensive: 'costly', new: 'fresh', old: 'ancient',
  young: 'youthful', modern: 'contemporary', famous: 'renowned', popular: 'well-liked', common: 'typical',
  different: 'distinct', similar: 'alike', same: 'identical', whole: 'entire', complete: 'full',
};

export const textMega95: TextToolSpec[] = [
  textSpec('grammar-checker', 'Grammar Checker',
    'Check English grammar, spelling patterns and punctuation, with a corrected version — free in your browser.',
    ['grammar checker', 'grammar check online', 'english grammar theek karo'],
    [tarea('text', 'Your English text', 'i has a apple and she dont likes it.  the the cat is  very happy')],
    (v) => {
      let text = String(v.text ?? '');
      if (!text.trim()) throw new Error('Write or paste some English text first.');
      const issues: string[] = [];
      const fix = (re: RegExp, rep: string | ((m: string, ...g: string[]) => string), note: string) => {
        if (re.test(text)) { issues.push(note); text = text.replace(re, rep as never); }
      };
      fix(/ {2,}/g, ' ', 'Extra spaces removed');
      fix(/\b(\w+) \1\b/gi, '$1', 'Repeated word removed');
      fix(/\ba ([aeiou])/gi, 'an $1', '"a" before a vowel changed to "an"');
      fix(/\ban ([^aeiou\s])/gi, 'a $1', '"an" before a consonant changed to "a"');
      fix(/\b(i)\b/g, 'I', '"i" capitalised to "I"');
      fix(/\bI has\b/g, 'I have', '"I has" corrected to "I have"');
      fix(/\b(he|she|it) dont\b/gi, '$1 doesn\'t', '"dont" corrected to "doesn\'t"');
      fix(/\b(doesn't|don't|didn't) (likes|goes|wants|needs|knows|comes|makes|takes|gives|sees)\b/gi,
        (_m, aux, verb) => `${aux} ${verb.replace(/e?s$/, '')}`, 'Verb form after "doesn\'t/don\'t" corrected');
      fix(/\b(dont|cant|wont|isnt|didnt|doesnt|havent|couldnt|shouldnt|wouldnt)\b/gi,
        (m) => ({ dont: "don't", cant: "can't", wont: "won't", isnt: "isn't", didnt: "didn't", doesnt: "doesn't", havent: "haven't", couldnt: "couldn't", shouldnt: "shouldn't", wouldnt: "wouldn't" } as Record<string, string>)[m.toLowerCase()] ?? m,
        'Missing apostrophe in contraction fixed');
      fix(/\s+([.,!?;:])/g, '$1', 'Space before punctuation removed');
      fix(/([.!?])(\s*)([a-z])/g, (_m, p, s, ch) => `${p}${s || ' '}${ch.toUpperCase()}`, 'Sentence start capitalised');
      text = text.trim();
      if (text && !/[.!?]$/.test(text)) { text += '.'; issues.push('Full stop added at the end'); }
      if (text) text = text[0].toUpperCase() + text.slice(1);
      return {
        formattedResult: text,
        detailText: issues.length
          ? `${issues.length} fix(es): ${[...new Set(issues)].join('; ')}. Rule-based checker — it catches common mistakes, not every nuance.`
          : 'No common grammar or punctuation mistakes found. Rule-based checker — not a full human editor.',
      };
    }, 'rule-based grammar/punctuation checks with corrected output'),
  textSpec('paraphrasing-tool', 'Paraphrasing Tool',
    'Rewrite English sentences with synonyms to say the same thing in different words, free in your browser.',
    ['paraphrasing tool', 'paraphrase online', 'rewrite sentence', 'sentence badlo'],
    [tarea('text', 'Your English text', 'It is very important to help people and make good work fast.')],
    (v) => {
      const input = String(v.text ?? '').trim();
      if (!input) throw new Error('Write or paste some English text first.');
      let changed = 0;
      const out = input.replace(/[A-Za-z']+/g, (word) => {
        const lower = word.toLowerCase();
        const syn = SYNONYMS[lower];
        if (!syn) return word;
        changed++;
        return word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase()
          ? syn[0].toUpperCase() + syn.slice(1) : syn;
      });
      return {
        formattedResult: out,
        detailText: changed
          ? `${changed} word(s) rewritten with synonyms locally. Read it once — synonym rewriting keeps meaning but check the flow.`
          : 'No words from the synonym list matched. Try simpler everyday English words.',
      };
    }, 'synonym-based rewriting, fully local'),
];
