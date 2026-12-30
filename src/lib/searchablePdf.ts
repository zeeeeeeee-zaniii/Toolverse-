// DEC-198: searchable-PDF builder for the OCR tool. Each scanned page
// image is embedded full-page and the OCR words are drawn over it as
// an invisible (opacity 0) text layer at their recognised positions,
// so the result looks like the scan but text can be searched, selected
// and copied. Pure pdf-lib work: no DOM, unit-testable in Node.
import { PDFDocument, StandardFonts } from 'pdf-lib';

export interface OcrWordBox {
  text: string;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export interface SearchablePage {
  png: Uint8Array;
  /** Page size in PDF points (original page size). */
  widthPt: number;
  heightPt: number;
  /** Rendered image width in pixels; word boxes are in image pixels. */
  imageWidthPx: number;
  words: OcrWordBox[];
}

export async function buildSearchablePdf(pages: SearchablePage[]): Promise<Uint8Array> {
  if (!pages.length) throw new Error('No pages to build a searchable PDF from.');
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (const p of pages) {
    const image = await doc.embedPng(p.png);
    const page = doc.addPage([p.widthPt, p.heightPt]);
    page.drawImage(image, { x: 0, y: 0, width: p.widthPt, height: p.heightPt });
    const scale = p.widthPt / p.imageWidthPx;
    for (const w of p.words) {
      // Helvetica is WinAnsi-only; non-Latin OCR words cannot be drawn
      // with it and are skipped rather than crashing the build.
      const text = w.text.replace(/[^\x20-\x7E]/g, '').trim();
      if (!text) continue;
      const size = Math.max(4, (w.y1 - w.y0) * scale);
      page.drawText(text, {
        x: w.x0 * scale,
        y: p.heightPt - w.y1 * scale,
        size,
        font,
        opacity: 0,
      });
    }
  }
  return doc.save();
}
