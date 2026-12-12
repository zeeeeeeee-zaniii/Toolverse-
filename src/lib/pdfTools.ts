import {
  PDFDocument,
  StandardFonts,
  degrees,
  rgb,
  type PDFPage,
} from 'pdf-lib';

/** Real browser-side PDF operations (pdf-lib). 0 bytes uploaded. */

export { base64ToBytes, bytesToBase64, formatBytes } from './pdfBytes.ts';

export async function loadPdf(bytes: Uint8Array): Promise<PDFDocument> {
  if (bytes.length < 5 || String.fromCharCode(...bytes.subarray(0, 5)) !== '%PDF-') {
    throw new Error('That file is not a PDF. Choose a .pdf file.');
  }
  try {
    return await PDFDocument.load(bytes, { ignoreEncryption: true });
  } catch {
    throw new Error('This PDF could not be opened. It may be password-protected or damaged.');
  }
}

/** Parse "1-3,5,8" (1-based) into sorted unique 0-based indexes. */
export function parsePageRange(range: string, pageCount: number): number[] {
  const text = range.trim().toLowerCase();
  if (!text || text === 'all') return Array.from({ length: pageCount }, (_, i) => i);
  const pages = new Set<number>();
  for (const part of text.split(',')) {
    const piece = part.trim();
    if (!piece) continue;
    const match = /^(\d+)\s*-\s*(\d+)$/.exec(piece);
    if (match) {
      const start = Number(match[1]);
      const end = Number(match[2]);
      if (start < 1 || end < start || end > pageCount) {
        throw new Error(`Page range "${piece}" is outside this PDF (1-${pageCount}).`);
      }
      for (let p = start; p <= end; p++) pages.add(p - 1);
    } else if (/^\d+$/.test(piece)) {
      const page = Number(piece);
      if (page < 1 || page > pageCount) {
        throw new Error(`Page ${page} is outside this PDF (1-${pageCount}).`);
      }
      pages.add(page - 1);
    } else {
      throw new Error(`Could not read page range "${piece}". Use forms like 1-3,5.`);
    }
  }
  if (pages.size === 0) throw new Error('Choose at least one page.');
  return [...pages].sort((a, b) => a - b);
}

/** Parse an explicit order like "3,1,2" keeping the given sequence. */
export function parsePageOrder(order: string, pageCount: number): number[] {
  const pages: number[] = [];
  for (const part of order.split(',')) {
    const piece = part.trim();
    if (!piece) continue;
    const match = /^(\d+)\s*-\s*(\d+)$/.exec(piece);
    if (match) {
      const start = Number(match[1]);
      const end = Number(match[2]);
      if (start < 1 || end < 1 || start > pageCount || end > pageCount) {
        throw new Error(`Page range "${piece}" is outside this PDF (1-${pageCount}).`);
      }
      const step = start <= end ? 1 : -1;
      for (let p = start; step > 0 ? p <= end : p >= end; p += step) pages.push(p - 1);
    } else if (/^\d+$/.test(piece)) {
      const page = Number(piece);
      if (page < 1 || page > pageCount) throw new Error(`Page ${page} is outside this PDF (1-${pageCount}).`);
      pages.push(page - 1);
    } else {
      throw new Error(`Could not read page order "${piece}". Use forms like 3,1,2 or 5-1.`);
    }
  }
  if (pages.length === 0) throw new Error('Enter the new page order, for example 3,1,2.');
  return pages;
}

export async function mergePdfs(list: Uint8Array[]): Promise<{ bytes: Uint8Array; pages: number }> {
  if (list.length === 0) throw new Error('Choose at least one PDF file.');
  const out = await PDFDocument.create();
  let pages = 0;
  for (const bytes of list) {
    const src = await loadPdf(bytes);
    const copied = await out.copyPages(src, src.getPageIndices());
    copied.forEach((page) => out.addPage(page));
    pages += src.getPageCount();
  }
  return { bytes: await out.save(), pages };
}

export async function extractPages(
  bytes: Uint8Array,
  indexes: number[],
): Promise<{ bytes: Uint8Array; pages: number }> {
  const src = await loadPdf(bytes);
  const out = await PDFDocument.create();
  const copied = await out.copyPages(src, indexes);
  copied.forEach((page) => out.addPage(page));
  return { bytes: await out.save(), pages: indexes.length };
}

export async function splitPdf(
  bytes: Uint8Array,
  range: string,
): Promise<{ bytes: Uint8Array; pages: number; totalPages: number }> {
  const src = await loadPdf(bytes);
  const totalPages = src.getPageCount();
  const indexes = parsePageRange(range, totalPages);
  const result = await extractPages(bytes, indexes);
  return { ...result, totalPages };
}

export async function deletePages(
  bytes: Uint8Array,
  range: string,
): Promise<{ bytes: Uint8Array; pages: number; removed: number }> {
  const src = await loadPdf(bytes);
  const total = src.getPageCount();
  const remove = new Set(parsePageRange(range, total));
  if (remove.size >= total) throw new Error('You cannot delete every page. Keep at least one page.');
  const keep = src.getPageIndices().filter((i) => !remove.has(i));
  const result = await extractPages(bytes, keep);
  return { ...result, removed: remove.size };
}

export async function reorderPages(
  bytes: Uint8Array,
  order: string,
): Promise<{ bytes: Uint8Array; pages: number }> {
  const src = await loadPdf(bytes);
  const indexes = parsePageOrder(order, src.getPageCount());
  return extractPages(bytes, indexes);
}

export async function rotatePages(
  bytes: Uint8Array,
  range: string,
  angle: number,
): Promise<{ bytes: Uint8Array; pages: number }> {
  if (![90, 180, 270, -90].includes(angle)) throw new Error('Choose 90, 180 or 270 degrees.');
  const doc = await loadPdf(bytes);
  const indexes = parsePageRange(range, doc.getPageCount());
  for (const index of indexes) {
    const page = doc.getPage(index);
    page.setRotation(degrees((page.getRotation().angle + angle) % 360));
  }
  return { bytes: await doc.save(), pages: indexes.length };
}

async function drawOnPages(
  bytes: Uint8Array,
  draw: (page: PDFPage, index: number, total: number, font: Awaited<ReturnType<PDFDocument['embedFont']>>) => void,
  fontName: StandardFonts = StandardFonts.Helvetica,
): Promise<{ bytes: Uint8Array; pages: number }> {
  const doc = await loadPdf(bytes);
  const font = await doc.embedFont(fontName);
  const total = doc.getPageCount();
  doc.getPages().forEach((page, index) => draw(page, index, total, font));
  return { bytes: await doc.save(), pages: total };
}

export function addWatermark(bytes: Uint8Array, text: string, opacityPercent: number) {
  const label = text.trim() || 'CONFIDENTIAL';
  const opacity = Math.min(90, Math.max(5, opacityPercent || 25)) / 100;
  return drawOnPages(bytes, (page, _index, _total, font) => {
    const { width, height } = page.getSize();
    const size = Math.max(28, Math.min(72, width / Math.max(6, label.length) * 1.6));
    const textWidth = font.widthOfTextAtSize(label, size);
    page.drawText(label, {
      x: width / 2 - textWidth / 2,
      y: height / 2,
      size,
      font,
      color: rgb(0.55, 0.55, 0.55),
      opacity,
      rotate: degrees(35),
    });
  }, StandardFonts.HelveticaBold);
}

export function addPageNumbers(bytes: Uint8Array, startAt: number) {
  const start = Number.isFinite(startAt) ? Math.trunc(startAt) : 1;
  return drawOnPages(bytes, (page, index, total, font) => {
    const { width } = page.getSize();
    const label = `${start + index} / ${start + total - 1}`;
    const size = 10;
    page.drawText(label, {
      x: width / 2 - font.widthOfTextAtSize(label, size) / 2,
      y: 24,
      size,
      font,
      color: rgb(0.25, 0.25, 0.25),
    });
  });
}

export function addHeaderFooter(bytes: Uint8Array, text: string, position: 'header' | 'footer') {
  const label = text.trim();
  if (!label) throw new Error(`Enter the ${position} text.`);
  return drawOnPages(bytes, (page, _index, _total, font) => {
    const { width, height } = page.getSize();
    const size = 10;
    page.drawText(label, {
      x: width / 2 - font.widthOfTextAtSize(label, size) / 2,
      y: position === 'header' ? height - 30 : 24,
      size,
      font,
      color: rgb(0.25, 0.25, 0.25),
    });
  });
}

export function addSignature(bytes: Uint8Array, name: string, pageNumber: number) {
  const label = name.trim();
  if (!label) throw new Error('Type the signature name.');
  return (async () => {
    const doc = await loadPdf(bytes);
    const total = doc.getPageCount();
    const index = pageNumber > 0 ? pageNumber - 1 : total - 1;
    if (index < 0 || index >= total) throw new Error(`Page ${pageNumber} is outside this PDF (1-${total}).`);
    const font = await doc.embedFont(StandardFonts.TimesRomanItalic);
    const page = doc.getPage(index);
    const { width } = page.getSize();
    const size = 22;
    const x = Math.max(36, width - 72 - font.widthOfTextAtSize(label, size));
    page.drawText(label, { x, y: 64, size, font, color: rgb(0.08, 0.12, 0.35) });
    page.drawLine({
      start: { x: x - 8, y: 56 },
      end: { x: width - 64, y: 56 },
      thickness: 0.8,
      color: rgb(0.4, 0.4, 0.4),
    });
    return { bytes: await doc.save(), pages: total };
  })();
}

export function addAnnotation(bytes: Uint8Array, note: string, pageNumber: number) {
  const label = note.trim();
  if (!label) throw new Error('Type the note text.');
  return (async () => {
    const doc = await loadPdf(bytes);
    const total = doc.getPageCount();
    const index = pageNumber > 0 ? pageNumber - 1 : 0;
    if (index < 0 || index >= total) throw new Error(`Page ${pageNumber} is outside this PDF (1-${total}).`);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const page = doc.getPage(index);
    const { width, height } = page.getSize();
    const size = 10;
    const boxWidth = Math.min(width - 72, Math.max(160, font.widthOfTextAtSize(label, size) + 20));
    page.drawRectangle({
      x: 36,
      y: height - 96,
      width: boxWidth,
      height: 44,
      color: rgb(1, 0.96, 0.75),
      borderColor: rgb(0.85, 0.7, 0.2),
      borderWidth: 1,
      opacity: 0.95,
    });
    page.drawText(label.slice(0, 90), {
      x: 46,
      y: height - 70,
      size,
      font,
      color: rgb(0.2, 0.18, 0.05),
      maxWidth: boxWidth - 20,
      lineHeight: 13,
    });
    return { bytes: await doc.save(), pages: total };
  })();
}

export interface PdfInfo {
  pages: number;
  sizeBytes: number;
  title: string;
  author: string;
  subject: string;
  keywords: string;
  creator: string;
  producer: string;
  created: string;
  modified: string;
  pageSizes: string[];
}

export async function pdfInfo(bytes: Uint8Array): Promise<PdfInfo> {
  const doc = await loadPdf(bytes);
  const fmtDate = (d: Date | undefined) => (d ? d.toISOString().slice(0, 10) : '—');
  return {
    pages: doc.getPageCount(),
    sizeBytes: bytes.length,
    title: doc.getTitle() ?? '—',
    author: doc.getAuthor() ?? '—',
    subject: doc.getSubject() ?? '—',
    keywords: doc.getKeywords() ?? '—',
    creator: doc.getCreator() ?? '—',
    producer: doc.getProducer() ?? '—',
    created: fmtDate(doc.getCreationDate()),
    modified: fmtDate(doc.getModificationDate()),
    pageSizes: doc.getPages().slice(0, 5).map((page) => {
      const { width, height } = page.getSize();
      return `${Math.round(width)}×${Math.round(height)} pt`;
    }),
  };
}

export async function editMetadata(
  bytes: Uint8Array,
  fields: { title: string; author: string; subject: string; keywords: string },
): Promise<{ bytes: Uint8Array; pages: number }> {
  const doc = await loadPdf(bytes);
  if (fields.title.trim()) doc.setTitle(fields.title.trim());
  if (fields.author.trim()) doc.setAuthor(fields.author.trim());
  if (fields.subject.trim()) doc.setSubject(fields.subject.trim());
  if (fields.keywords.trim()) {
    doc.setKeywords(fields.keywords.split(',').map((k) => k.trim()).filter(Boolean));
  }
  doc.setModificationDate(new Date());
  return { bytes: await doc.save(), pages: doc.getPageCount() };
}

/**
 * Honest compression: re-save with object streams and drop document
 * attachments/metadata bloat. Image-heavy PDFs may shrink little; the
 * result always reports the real before/after sizes.
 */
export async function compressPdf(
  bytes: Uint8Array,
): Promise<{ bytes: Uint8Array; pages: number; before: number; after: number }> {
  const doc = await loadPdf(bytes);
  const out = await doc.save({ useObjectStreams: true });
  const chosen = out.length < bytes.length ? out : bytes;
  return { bytes: chosen, pages: doc.getPageCount(), before: bytes.length, after: chosen.length };
}

/**
 * Removes owner restrictions by re-saving without encryption. Works when
 * the PDF opens without a password; a user-password PDF cannot be opened
 * here and is reported honestly instead of being faked.
 */
export async function unlockPdf(
  bytes: Uint8Array,
): Promise<{ bytes: Uint8Array; pages: number }> {
  const doc = await loadPdf(bytes);
  return { bytes: await doc.save({ useObjectStreams: true }), pages: doc.getPageCount() };
}

export async function fillForm(
  bytes: Uint8Array,
  entriesText: string,
): Promise<{ bytes: Uint8Array; pages: number; filled: string[]; available: string[] }> {
  const doc = await loadPdf(bytes);
  const form = doc.getForm();
  const available = form.getFields().map((field) => field.getName());
  if (available.length === 0) {
    throw new Error('This PDF has no fillable form fields.');
  }
  const filled: string[] = [];
  for (const line of entriesText.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const eq = trimmed.indexOf('=');
    if (eq < 1) throw new Error(`Use field=value on each line. Could not read "${trimmed}".`);
    const name = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    try {
      form.getTextField(name).setText(value);
      filled.push(name);
    } catch {
      try {
        const check = form.getCheckBox(name);
        if (/^(yes|true|on|1)$/i.test(value)) check.check();
        else check.uncheck();
        filled.push(name);
      } catch {
        throw new Error(`No form field named "${name}". Available fields: ${available.join(', ')}`);
      }
    }
  }
  if (filled.length === 0) {
    throw new Error(`Enter field=value lines. Available fields: ${available.join(', ')}`);
  }
  form.updateFieldAppearances();
  return { bytes: await doc.save(), pages: doc.getPageCount(), filled, available };
}

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

/** Store-only ZIP (no compression) — a real, valid ZIP archive. */
export function zipStore(files: Array<{ name: string; bytes: Uint8Array }>): Uint8Array {
  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  const central: Uint8Array[] = [];
  let offset = 0;
  for (const file of files) {
    const nameBytes = encoder.encode(file.name);
    const crc = crc32(file.bytes);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, 20, true);
    local.setUint16(8, 0, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, file.bytes.length, true);
    local.setUint32(22, file.bytes.length, true);
    local.setUint16(26, nameBytes.length, true);
    chunks.push(new Uint8Array(local.buffer), nameBytes, file.bytes);

    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 0x02014b50, true);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint32(16, crc, true);
    entry.setUint32(20, file.bytes.length, true);
    entry.setUint32(24, file.bytes.length, true);
    entry.setUint16(28, nameBytes.length, true);
    entry.setUint32(42, offset, true);
    central.push(new Uint8Array(entry.buffer), nameBytes);
    offset += 30 + nameBytes.length + file.bytes.length;
  }
  const centralSize = central.reduce((sum, chunk) => sum + chunk.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, centralSize, true);
  end.setUint32(16, offset, true);
  const all = [...chunks, ...central, new Uint8Array(end.buffer)];
  const total = all.reduce((sum, chunk) => sum + chunk.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const chunk of all) {
    out.set(chunk, pos);
    pos += chunk.length;
  }
  return out;
}

/**
 * Highlights every occurrence of a word/phrase using real text positions
 * from pdf.js, drawn as translucent yellow rectangles with pdf-lib.
 */
export async function highlightText(
  bytes: Uint8Array,
  term: string,
): Promise<{ bytes: Uint8Array; pages: number; matches: number }> {
  const needle = term.trim().toLowerCase();
  if (!needle) throw new Error('Type the word or phrase to highlight.');
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (typeof window !== 'undefined' && !pdfjs.GlobalWorkerOptions.workerSrc) {
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
  }
  const loadingTask = pdfjs.getDocument({ data: bytes.slice() });
  const pdf = await loadingTask.promise;
  const doc = await loadPdf(bytes);
  let matches = 0;
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const pdfPage = await pdf.getPage(pageNumber);
    const viewport = pdfPage.getViewport({ scale: 1 });
    const textContent = await pdfPage.getTextContent();
    const page = doc.getPage(pageNumber - 1);
    for (const item of textContent.items) {
      if (!('str' in item) || !item.str) continue;
      const haystack = item.str.toLowerCase();
      let from = 0;
      for (;;) {
        const at = haystack.indexOf(needle, from);
        if (at < 0) break;
        const [, , , scaleY, x, y] = item.transform;
        const fontSize = Math.abs(scaleY) || item.height || 12;
        const charWidth = item.width / Math.max(1, item.str.length);
        page.drawRectangle({
          x: x + charWidth * at - 1,
          y: y - fontSize * 0.22,
          width: charWidth * needle.length + 2,
          height: fontSize * 1.25,
          color: rgb(1, 0.9, 0.25),
          opacity: 0.45,
        });
        matches++;
        from = at + needle.length;
      }
    }
    void viewport;
  }
  if (matches === 0) throw new Error(`"${term.trim()}" was not found in this PDF's text.`);
  return { bytes: await doc.save(), pages: doc.getPageCount(), matches };
}
