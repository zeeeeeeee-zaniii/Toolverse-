import {
  createPdfTool,
  outName,
  type PdfToolField,
  type PdfToolSpec,
} from './template.ts';
import { formatBytes } from '../../lib/pdfBytes.ts';
import { pdfResearch } from '../mega-depth/specs5.ts';
import { pdfPresets } from '../mega-depth/specs7.ts';
import { pdfMega95 } from '../mega-depth/specs8.ts';
type PdfLib = typeof import('../../lib/pdfTools.ts');
const loadLib = (): Promise<PdfLib> => import('../../lib/pdfTools.ts');

// Step 69 mega — real PDF suite, exact CSV TV-T-8618–8645 browser rows that
// pdf-lib/pdf.js can genuinely do in-browser. DEC-148: PDF password
// encryption (AES-256) and cryptographic digital signature are now real
// via lazy-loaded @cantoo/pdf-lib + @signpdf (src/lib/pdfSecure.ts).
// True redaction (content removal) is still NOT built — overlay
// redaction would leave text extractable; faking it is banned.
const text = (name: string, labelEn: string, def: string): PdfToolField => ({
  name, labelEn, labelUr: labelEn, kind: 'text', defaultValue: def,
});
const area = (name: string, labelEn: string, def: string): PdfToolField => ({
  name, labelEn, labelUr: labelEn, kind: 'textarea', defaultValue: def,
});
const num = (name: string, labelEn: string, def: number): PdfToolField => ({
  name, labelEn, labelUr: labelEn, kind: 'number', defaultValue: def,
});
const pagesField = text('pages', 'Pages (e.g. 1-3,5 or all)', 'all');
const done = (
  formattedResult: string,
  detailText: string,
  downloadBytes: Uint8Array,
  downloadName: string,
  downloadMime = 'application/pdf',
) => ({ formattedResult, detailText, downloadBytes, downloadName, downloadMime });

function mk(
  slug: string,
  titleEn: string,
  summaryEn: string,
  keywords: string[],
  fields: PdfToolField[],
  run: (lib: PdfLib, bytes: Uint8Array, values: Record<string, string | number>, fileName: string) => ReturnType<PdfToolSpec['run']>,
  methodText: string,
): PdfToolSpec {
  return {
    slug,
    titleEn,
    titleUr: `${titleEn} (PDF)`,
    summaryEn,
    summaryUr: 'پی ڈی ایف براؤزر میں ہی پروسیس ہوتی ہے — کوئی فائل اپلوڈ نہیں ہوتی، 0 بائٹس۔',
    methodText,
    keywords,
    fields,
    run: async (bytes: Uint8Array, values: Record<string, string | number>, fileName: string) => run(await loadLib(), bytes, values, fileName),
  };
}

const specs: PdfToolSpec[] = [
  mk('pdf-compressor', 'PDF Compressor',
    'Re-save a PDF with object streams to reduce file size, free in your browser.',
    ['pdf compressor', 'compress pdf', 'pdf size kam karo'], [],
    async (lib, bytes, _v, name) => {
      const r = await lib.compressPdf(bytes);
      const saved = r.before - r.after;
      return done(
        `${formatBytes(r.before)} → ${formatBytes(r.after)}${saved > 0 ? ` (saved ${formatBytes(saved)}, ${((saved / r.before) * 100).toFixed(1)}%)` : ' (already compact — no saving possible this way)'}`,
        `${r.pages} pages. Honest method: object-stream re-save. Image-heavy PDFs may shrink little; no quality is destroyed.`,
        r.bytes, outName(name, 'compressed'));
    }, 'object-stream re-save, real before/after sizes'),
  mk('pdf-rotator', 'PDF Rotator',
    'Rotate PDF pages 90, 180 or 270 degrees, free in your browser.',
    ['pdf rotator', 'rotate pdf', 'pdf ghumao'],
    [pagesField, num('angle', 'Angle (90, 180 or 270)', 90)],
    async (lib, bytes, v, name) => {
      const r = await lib.rotatePages(bytes, String(v.pages), Number(v.angle));
      return done(`Rotated ${r.pages} page(s) by ${Number(v.angle)}°`,
        'Rotation is saved in the PDF page settings; content is untouched.',
        r.bytes, outName(name, 'rotated'));
    }, 'page rotation flag, exact degrees'),
  mk('pdf-watermark-adder', 'PDF Watermark Adder',
    'Add a diagonal text watermark to every PDF page, free in your browser.',
    ['pdf watermark', 'watermark adder'],
    [text('watermark', 'Watermark text', 'CONFIDENTIAL'), num('opacity', 'Opacity % (5-90)', 25)],
    async (lib, bytes, v, name) => {
      const r = await lib.addWatermark(bytes, String(v.watermark), Number(v.opacity));
      return done(`Watermark "${String(v.watermark).trim() || 'CONFIDENTIAL'}" added to ${r.pages} page(s)`,
        'Diagonal centred watermark on every page.',
        r.bytes, outName(name, 'watermarked'));
    }, 'diagonal text watermark, every page'),
  mk('pdf-unlocker', 'PDF Unlocker',
    'Remove owner restrictions from a PDF you own that opens without a password.',
    ['pdf unlocker', 'unlock pdf', 'pdf password remove'], [],
    async (lib, bytes, _v, name) => {
      const r = await lib.unlockPdf(bytes);
      return done(`Unlocked copy ready — ${r.pages} page(s)`,
        'Works when the PDF opens without a password (owner restrictions removed). A PDF that needs a password to open cannot be unlocked here.',
        r.bytes, outName(name, 'unlocked'));
    }, 're-save without encryption; user-password PDFs reported honestly'),
  mk('pdf-page-deleter', 'PDF Page Deleter',
    'Delete chosen pages from a PDF, free in your browser.',
    ['pdf page deleter', 'delete pdf pages'],
    [text('pages', 'Pages to delete (e.g. 2,4-5)', '2')],
    async (lib, bytes, v, name) => {
      const r = await lib.deletePages(bytes, String(v.pages));
      return done(`Deleted ${r.removed} page(s) — ${r.pages} page(s) remain`,
        'Remaining pages keep their original content and order.',
        r.bytes, outName(name, 'pages-deleted'));
    }, 'copy remaining pages into a new PDF'),
  mk('pdf-page-extractor', 'PDF Page Extractor',
    'Extract chosen pages into a new PDF, free in your browser.',
    ['pdf page extractor', 'extract pdf pages'],
    [text('pages', 'Pages to extract (e.g. 1-3,5)', '1-2')],
    async (lib, bytes, v, name) => {
      const doc = await lib.loadPdf(bytes);
      const indexes = lib.parsePageRange(String(v.pages), doc.getPageCount());
      const r = await lib.extractPages(bytes, indexes);
      return done(`Extracted ${r.pages} page(s) into a new PDF`,
        `Pages ${indexes.map((i: number) => i + 1).join(', ')} copied with original content.`,
        r.bytes, outName(name, 'extracted'));
    }, 'copy selected pages into a new PDF'),
  mk('pdf-page-reorderer', 'PDF Page Reorderer',
    'Reorder PDF pages in any sequence, free in your browser.',
    ['pdf page reorderer', 'reorder pdf pages'],
    [text('order', 'New order (e.g. 3,1,2 or 5-1)', '2,1')],
    async (lib, bytes, v, name) => {
      const r = await lib.reorderPages(bytes, String(v.order));
      return done(`Reordered into ${r.pages} page(s): ${String(v.order)}`,
        'Pages not listed are left out; list every page to keep them all.',
        r.bytes, outName(name, 'reordered'));
    }, 'copy pages in the given sequence'),
  mk('pdf-signature-adder', 'PDF Signature Adder',
    'Add a typed signature with a signature line to a PDF page.',
    ['pdf signature', 'sign pdf', 'signature adder'],
    [text('signature', 'Signature name', 'Zainab Fatima'), num('page', 'Page (0 = last page)', 0)],
    async (lib, bytes, v, name) => {
      const r = await lib.addSignature(bytes, String(v.signature), Number(v.page));
      return done(`Signature added (${r.pages} page PDF)`,
        'Typed signature in italic script style with a line, bottom-right of the chosen page. This is a visual signature, not a cryptographic digital signature.',
        r.bytes, outName(name, 'signed'));
    }, 'typed signature + line; not a cryptographic signature'),
  mk('pdf-form-filler', 'PDF Form Filler',
    'Fill real PDF form fields with field=value lines, free in your browser.',
    ['pdf form filler', 'fill pdf form'],
    [area('entries', 'Entries, one field=value per line', 'name=Zainab Fatima')],
    async (lib, bytes, v, name) => {
      const r = await lib.fillForm(bytes, String(v.entries));
      return done(`Filled field(s): ${r.filled.join(', ')}`,
        `Available fields in this PDF: ${r.available.join(', ')}`,
        r.bytes, outName(name, 'filled'));
    }, 'AcroForm text/checkbox fields filled by name'),
  mk('pdf-highlighter', 'PDF Highlighter',
    'Highlight every occurrence of a word or phrase in a PDF.',
    ['pdf highlighter', 'highlight pdf text'],
    [text('term', 'Word or phrase to highlight', 'important')],
    async (lib, bytes, v, name) => {
      const r = await lib.highlightText(bytes, String(v.term));
      return done(`Highlighted ${r.matches} match(es) of "${String(v.term).trim()}"`,
        'Real text positions from the PDF; scanned/image PDFs have no text to highlight.',
        r.bytes, outName(name, 'highlighted'));
    }, 'pdf.js text positions + translucent highlight'),
  mk('pdf-annotator', 'PDF Annotator',
    'Add a sticky-note style annotation box to a PDF page.',
    ['pdf annotator', 'annotate pdf', 'pdf notes'],
    [text('note', 'Note text', 'Review this page'), num('page', 'Page (0 = first page)', 0)],
    async (lib, bytes, v, name) => {
      const r = await lib.addAnnotation(bytes, String(v.note), Number(v.page));
      return done(`Note added (${r.pages} page PDF)`,
        'Yellow note box at the top of the chosen page.',
        r.bytes, outName(name, 'annotated'));
    }, 'note box drawn on the chosen page'),
  mk('pdf-metadata-editor', 'PDF Metadata Editor',
    'Edit PDF title, author, subject and keywords, free in your browser.',
    ['pdf metadata editor', 'edit pdf metadata'],
    [text('title', 'Title', ''), text('author', 'Author', ''),
     text('subject', 'Subject', ''), text('keywords', 'Keywords (comma separated)', '')],
    async (lib, bytes, v, name) => {
      const r = await lib.editMetadata(bytes, {
        title: String(v.title), author: String(v.author),
        subject: String(v.subject), keywords: String(v.keywords),
      });
      const info = await lib.pdfInfo(r.bytes);
      return done(`Metadata updated — Title: ${info.title} · Author: ${info.author}`,
        'Empty fields are left unchanged. Modification date is refreshed.',
        r.bytes, outName(name, 'metadata'));
    }, 'document info dictionary fields'),
  mk('pdf-metadata-viewer', 'PDF Metadata Viewer',
    'View PDF metadata: title, author, dates, pages and page sizes.',
    ['pdf metadata viewer', 'view pdf metadata'], [],
    async (lib, bytes) => {
      const info = await lib.pdfInfo(bytes);
      return {
        formattedResult:
          `Title: ${info.title}\nAuthor: ${info.author}\nSubject: ${info.subject}\nKeywords: ${info.keywords}\nCreator: ${info.creator}\nProducer: ${info.producer}\nCreated: ${info.created} · Modified: ${info.modified}`,
        detailText: `${info.pages} page(s), ${formatBytes(info.sizeBytes)}. Page sizes: ${info.pageSizes.join(', ')}`,
      };
    }, 'document info dictionary, read locally'),
  mk('pdf-page-number-adder', 'PDF Page Number Adder',
    'Add page numbers to the bottom of every PDF page.',
    ['pdf page numbers', 'add page numbers pdf'],
    [num('startAt', 'Start numbering at', 1)],
    async (lib, bytes, v, name) => {
      const r = await lib.addPageNumbers(bytes, Number(v.startAt));
      return done(`Page numbers added to ${r.pages} page(s)`,
        'Centred at the bottom of every page, shown as current / total.',
        r.bytes, outName(name, 'numbered'));
    }, 'centred footer numbers, current / total'),
  mk('pdf-header-adder', 'PDF Header Adder',
    'Add a header line to the top of every PDF page.',
    ['pdf header', 'add header pdf'],
    [text('header', 'Header text', 'ToolKoraHub Document')],
    async (lib, bytes, v, name) => {
      const r = await lib.addHeaderFooter(bytes, String(v.header), 'header');
      return done(`Header added to ${r.pages} page(s)`, 'Centred at the top of every page.',
        r.bytes, outName(name, 'header'));
    }, 'centred header text, every page'),
  mk('pdf-footer-adder', 'PDF Footer Adder',
    'Add a footer line to the bottom of every PDF page.',
    ['pdf footer', 'add footer pdf'],
    [text('footer', 'Footer text', 'Made with ToolKoraHub')],
    async (lib, bytes, v, name) => {
      const r = await lib.addHeaderFooter(bytes, String(v.footer), 'footer');
      return done(`Footer added to ${r.pages} page(s)`, 'Centred at the bottom of every page.',
        r.bytes, outName(name, 'footer'));
    }, 'centred footer text, every page'),
  mk('pdf-size-checker', 'PDF Size Checker',
    'Check a PDF file size, page count and page dimensions.',
    ['pdf size checker', 'pdf file size'], [],
    async (lib, bytes) => {
      const info = await lib.pdfInfo(bytes);
      return {
        formattedResult: `${formatBytes(info.sizeBytes)} · ${info.pages} page(s)`,
        detailText: `Page sizes (first ${info.pageSizes.length}): ${info.pageSizes.join(', ')}. 72 pt = 1 inch.`,
      };
    }, 'real byte size + page count'),
  mk('pdf-page-counter', 'PDF Page Counter',
    'Count the pages in a PDF instantly in your browser.',
    ['pdf page counter', 'count pdf pages', 'pdf pages kitne'], [],
    async (lib, bytes) => {
      const info = await lib.pdfInfo(bytes);
      return {
        formattedResult: `${info.pages} page(s)`,
        detailText: `File size ${formatBytes(info.sizeBytes)}. Counted locally, 0 bytes uploaded.`,
      };
    }, 'page tree count, read locally'),
  mk('pdf-to-zip-converter', 'PDF to ZIP Converter',
    'Pack a PDF into a ZIP archive, free in your browser.',
    ['pdf to zip', 'zip pdf'], [],
    async (lib, bytes, _v, name) => {
      const info = await lib.pdfInfo(bytes);
      const zip = lib.zipStore([{ name: name.toLowerCase().endsWith('.pdf') ? name : `${name}.pdf`, bytes }]);
      return done(`ZIP ready — ${formatBytes(zip.length)} (${info.pages} page PDF inside)`,
        'Valid store-only ZIP archive containing your PDF unchanged.',
        zip, outName(name, 'archive', 'zip'), 'application/zip');
    }, 'store-only ZIP with CRC32, PDF unchanged inside'),
  mk('pdf-password-protect', 'PDF Password Protect',
    'Encrypt a PDF with a real AES-256 open password, free in your browser.',
    ['pdf password protect', 'encrypt pdf', 'pdf lock', 'pdf password lagao'],
    [text('password', 'Password to open the PDF', ''), text('confirm', 'Repeat the password', ''),
     text('ownerPassword', 'Owner password (optional, different from open password)', ''),
     text('printing', 'Allow printing: yes or no', 'yes'), text('copying', 'Allow copying text: yes or no', 'no')],
    async (_lib, bytes, v, name) => {
      const password = String(v.password ?? '');
      if (!password) throw new Error('Enter a password to open the PDF.');
      if (password !== String(v.confirm ?? '')) throw new Error('Passwords do not match. Type the same password twice.');
      const { protectPdf } = await import('../../lib/pdfSecure.ts');
      const out = await protectPdf(bytes, {
        userPassword: password,
        ownerPassword: String(v.ownerPassword ?? '') || undefined,
        allowPrinting: String(v.printing).trim().toLowerCase() !== 'no',
        allowCopying: String(v.copying).trim().toLowerCase() === 'yes',
      });
      return done('Encrypted PDF ready — AES-256 password protection',
        'The file now needs your password to open in any PDF reader. Keep the password safe: a lost password cannot be recovered, by us or anyone. Permission flags (printing/copying) are honoured by standard readers but are advisory; the open password is the real protection. Processed locally, 0 bytes uploaded.',
        out, outName(name, 'protected'));
    }, 'AES-256 (ISO 32000-2 R=6) encryption in browser, lazy-loaded'),
  mk('pdf-digital-signature', 'PDF Digital Signature',
    'Add a real cryptographic digital signature (PKCS#7) to a PDF, free in your browser.',
    ['pdf digital signature', 'sign pdf digitally', 'pdf sign online'],
    [text('signerName', 'Signer name (on the certificate)', 'Zainab Fatima'),
     text('reason', 'Reason for signing', 'I agree to this document'),
     text('location', 'Location (optional)', '')],
    async (_lib, bytes, v, name) => {
      const { signPdf } = await import('../../lib/pdfSecure.ts');
      const out = await signPdf(bytes, {
        name: String(v.signerName ?? ''),
        reason: String(v.reason ?? ''),
        location: String(v.location ?? ''),
      });
      return done('Digitally signed PDF ready — PKCS#7 signature',
        'Honest limit: the certificate is self-signed and generated on your device, so the signature proves the document was not changed after signing (tampering breaks it), but it does not prove identity to strangers — readers will show it as valid but untrusted. For legally trusted identity you need a certificate from a recognised certificate authority. Private key never left your browser.',
        out, outName(name, 'digitally-signed'));
    }, 'PKCS#7 detached signature, self-signed RSA-2048 cert generated locally'),

];

export const tools = [...specs, ...pdfResearch, ...pdfPresets, ...pdfMega95].map(createPdfTool);
export default tools;
