import { fileMega } from '../mega-depth/specs.ts';
import { fileMega2 } from '../mega-depth/specs2.ts';
import { fileMega3 } from '../mega-depth/specs3.ts';
import { fileMega4 } from '../mega-depth/specs4.ts';
import { fileResearch } from '../mega-depth/specs5.ts';
import { fileTraffic } from '../mega-depth/specs6.ts';
import { bytesToBase64, base64ToBytes, formatBytes } from '../../lib/pdfBytes.ts';
import { zipStore } from '../../lib/imageTools.ts';
import { markdownToHtml } from '../developer-utilities/batch3.ts';
import { createFileTool, type FileToolSpec, type FileContext } from './template.ts';

// Step 71 — 38 File Tools from verified CSV TV-T-8384–8462 (selected exact
// browser rows). Real file processing in browser, 0 bytes uploaded.

const enc = new TextEncoder(); const dec = new TextDecoder();
const textOf = (b: Uint8Array) => dec.decode(b);
const base = (n: string) => n.replace(/\.[^/.]+$/, '') || 'file';
const extOf = (n: string) => (n.match(/\.([^/.]+)$/)?.[1] ?? '').toLowerCase();
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export interface ZipEntry { name: string; bytes: Uint8Array }
export async function unzip(bytes: Uint8Array): Promise<ZipEntry[]> {
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const entries: ZipEntry[] = []; let off = 0;
  while (off + 30 <= bytes.length && dv.getUint32(off, true) === 0x04034b50) {
    const method = dv.getUint16(off + 8, true);
    const compSize = dv.getUint32(off + 18, true);
    const nameLen = dv.getUint16(off + 26, true);
    const extraLen = dv.getUint16(off + 28, true);
    const name = dec.decode(bytes.subarray(off + 30, off + 30 + nameLen));
    const dataStart = off + 30 + nameLen + extraLen;
    const comp = bytes.subarray(dataStart, dataStart + compSize);
    let data: Uint8Array;
    if (method === 0) data = new Uint8Array(comp);
    else if (method === 8) {
      const stream = new Blob([comp as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      data = new Uint8Array(await new Response(stream).arrayBuffer());
    } else throw new Error(`Unsupported ZIP compression method ${method} in ${name}.`);
    if (!name.endsWith('/')) entries.push({ name, bytes: data });
    off = dataStart + compSize;
  }
  if (!entries.length) throw new Error('No files found — is this a valid ZIP file?');
  return entries;
}
export function detectType(bytes: Uint8Array, name = ''): { type: string; mime: string } {
  const h = [...bytes.subarray(0, 12)].map((b) => b.toString(16).padStart(2, '0')).join('');
  const sig: Array<[string, string, string]> = [
    ['25504446', 'PDF document', 'application/pdf'], ['504b0304', 'ZIP archive (or Office .docx/.xlsx/.pptx)', 'application/zip'],
    ['89504e47', 'PNG image', 'image/png'], ['ffd8ff', 'JPEG image', 'image/jpeg'],
    ['47494638', 'GIF image', 'image/gif'], ['52494646', 'RIFF (WebP/WAV)', 'application/octet-stream'],
    ['494433', 'MP3 audio', 'audio/mpeg'], ['1f8b', 'GZIP archive', 'application/gzip'],
    ['377abcaf271c', '7-Zip archive', 'application/x-7z-compressed'], ['52617221', 'RAR archive', 'application/vnd.rar'],
    ['d0cf11e0', 'Legacy Office document (.doc/.xls/.ppt)', 'application/msword'],
  ];
  for (const [prefix, type, mime] of sig) if (h.startsWith(prefix)) return { type, mime };
  const sample = textOf(bytes.subarray(0, 512));
  if (/^\s*[{[]/.test(sample)) { try { JSON.parse(textOf(bytes)); return { type: 'JSON text', mime: 'application/json' }; } catch { /* fallthrough */ } }
  if (/^\s*<\?xml|^\s*<[a-zA-Z]/.test(sample)) return { type: 'XML/HTML text', mime: 'text/html' };
  if (/^[\x09\x0a\x0d\x20-\x7e]*$/.test(sample)) return { type: 'Plain text', mime: 'text/plain' };
  const e = extOf(name);
  return { type: e ? `Unknown binary (.${e} by name)` : 'Unknown binary', mime: 'application/octet-stream' };
}
function parseCsv(src: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cell = '', q = false;
  const s = src.replace(/\r\n?/g, '\n');
  for (let i = 0; i < s.length; i++) { const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n') { row.push(cell); cell = ''; rows.push(row); row = []; } else cell += c; }
  row.push(cell); rows.push(row);
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}
const csvCell = (v: string) => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v;
async function xlsxToCsv(bytes: Uint8Array): Promise<string> {
  const entries = await unzip(bytes);
  const shared = entries.find((e) => e.name === 'xl/sharedStrings.xml');
  const strings: string[] = shared ? [...textOf(shared.bytes).matchAll(/<si>([\s\S]*?)<\/si>/g)]
    .map((m) => [...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')) : [];
  const sheet = entries.find((e) => /^xl\/worksheets\/sheet\d+\.xml$/.test(e.name));
  if (!sheet) throw new Error('No worksheet found — is this a valid .xlsx file?');
  const rows: string[][] = [];
  for (const rowMatch of textOf(sheet.bytes).matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)) {
    const cells: string[] = [];
    // DEC-148: parse cell attributes order-safely — Excel writes r="A1"
    // before t="s", and a lazy regex skipped the type, emitting shared
    // string indices instead of text (silent wrong output).
    for (const c of rowMatch[1].matchAll(/<c\b([^>]*)>(?:<v>([\s\S]*?)<\/v>|<is><t[^>]*>([\s\S]*?)<\/t><\/is>)?<\/c>/g)) {
      const type = /\st="([^"]+)"/.exec(c[1])?.[1];
      const val = c[3] ?? c[2] ?? '';
      cells.push(type === 's' ? (strings[Number(val)] ?? '') : val);
    }
    rows.push(cells);
  }
  if (!rows.length) throw new Error('Worksheet is empty.');
  return rows.map((r) => r.map(csvCell).join(',')).join('\n');
}
function csvToXls(csv: string): Uint8Array {
  const rows = parseCsv(csv);
  const body = rows.map((r) => `<Row>${r.map((c) => {
    const num = /^-?\d+(\.\d+)?$/.test(c.trim());
    return `<Cell><Data ss:Type="${num ? 'Number' : 'String'}">${esc(c)}</Data></Cell>`;
  }).join('')}</Row>`).join('');
  const xml = `<?xml version="1.0"?>\n<?mso-application progid="Excel.Sheet"?>\n<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="Sheet1"><Table>${body}</Table></Worksheet></Workbook>`;
  return enc.encode(xml);
}
function compareText(a: string, b: string): { result: string; detail: string } {
  const A = a.split('\n'), B = b.split('\n');
  let same = 0; const diffs: string[] = [];
  for (let i = 0; i < Math.max(A.length, B.length); i++) {
    if (A[i] === B[i]) same++;
    else if (diffs.length < 50) diffs.push(`Line ${i + 1}:\n  A: ${A[i] ?? '(missing)'}\n  B: ${B[i] ?? '(missing)'}`);
  }
  const identical = a === b;
  return { result: identical ? '✓ Files are identical' : `✗ Files differ\n${diffs.join('\n')}`,
    detail: `${same} line(s) identical, ${Math.abs(A.length - B.length)} line count difference` };
}
const CODE39: Record<string, string> = {
  '0':'nnnwwnwnn','1':'wnnwnnnnw','2':'nnwwnnnnw','3':'wnwwnnnnn','4':'nnnwwnnnw','5':'wnnwwnnnn','6':'nnwwwnnnn','7':'nnnwnnwnw','8':'wnnwnnwnn','9':'nnwwnnwnn',
  A:'wnnnnwnnw',B:'nnwnnwnnw',C:'wnwnnwnnn',D:'nnnnwwnnw',E:'wnnnwwnnn',F:'nnwnwwnnn',G:'nnnnnwwnw',H:'wnnnnwwnn',I:'nnwnnwwnn',J:'nnnnwwwnn',
  K:'wnnnnnnww',L:'nnwnnnnww',M:'wnwnnnnwn',N:'nnnnwnnww',O:'wnnnwnnwn',P:'nnwnwnnwn',Q:'nnnnnnwww',R:'wnnnnnwwn',S:'nnwnnnwwn',T:'nnnnwnwwn',
  U:'wwnnnnnnw',V:'nwwnnnnnw',W:'wwwnnnnnn',X:'nwnnwnnnw',Y:'wwnnwnnnn',Z:'nwwnwnnnn','-':'nwnnnnwnw','.':'wwnnnnwnn',' ':'nwwnnnwnn','$':'nwnwnwnnn','/':'nwnwnnnwn','+':'nwnnnwnwn','%':'nnnwnwnwn','*':'nwnnwnwnn',
};
export function barcodeSvg(text: string): string {
  const clean = text.toUpperCase().replace(/[^0-9A-Z .$/+%-]/g, '');
  if (!clean) throw new Error('Enter letters/numbers for the barcode.');
  const full = `*${clean}*`; let x = 10; const bars: string[] = [];
  for (const ch of full) {
    const pattern = CODE39[ch];
    [...pattern].forEach((p, i) => { const w = p === 'w' ? 3 : 1; if (i % 2 === 0) bars.push(`<rect x="${x}" y="10" width="${w}" height="70" fill="#000"/>`); x += w; });
    x += 1;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${x + 10}" height="105" viewBox="0 0 ${x + 10} 105"><rect width="100%" height="100%" fill="#fff"/>${bars.join('')}<text x="${(x + 10) / 2}" y="98" font-family="monospace" font-size="14" text-anchor="middle">${esc(clean)}</text></svg>`;
}

type F = FileToolSpec['fields'][number];
const field = (name: string, labelEn: string, def: string): F => ({ name, labelEn, kind: 'text', defaultValue: def });
const area = (name: string, labelEn: string, def: string): F => ({ name, labelEn, kind: 'textarea', defaultValue: def });
const num = (name: string, labelEn: string, def: number): F => ({ name, labelEn, kind: 'number', defaultValue: def });
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: F[],
  run: FileToolSpec['run'], opts: Partial<FileToolSpec> = {}): FileToolSpec {
  return { slug, titleEn, summaryEn, keywords, fields, run,
    methodText: 'File stays in your browser — 0 bytes uploaded', ...opts };
}
const dl = (bytes: Uint8Array, name: string, mime: string, result: string, detail: string) =>
  ({ formattedResult: result, detailText: detail, downloadBytes: bytes, downloadName: name, downloadMime: mime });

const specs: FileToolSpec[] = [
  mk('zip-creator', 'ZIP Creator', 'Create a ZIP archive from your file (add a second file too).', ['zip creator', 'zip banao', 'compress file'],
    [], async (c) => { const files = [{ name: c.fileName, bytes: c.bytes }, ...(c.bytes2 ? [{ name: c.file2Name, bytes: c.bytes2 }] : [])];
      const zip = zipStore(files);
      return dl(zip, `${base(c.fileName)}.zip`, 'application/zip', `ZIP created with ${files.length} file(s)`, `${formatBytes(c.bytes.length)} → ${formatBytes(zip.length)} (stored, no compression loss)`); },
    { secondFile: true, optionalSecond: true }),
  mk('zip-extractor', 'ZIP Extractor', 'Extract a ZIP file and list/download its contents.', ['zip extractor', 'unzip online', 'zip kholo'],
    [], async (c) => { const entries = await unzip(c.bytes);
      const listing = entries.map((e) => `${e.name} — ${formatBytes(e.bytes.length)}`).join('\n');
      const first = entries[0];
      return dl(first.bytes, first.name.split('/').pop() || 'file', 'application/octet-stream',
        `${entries.length} file(s) in ZIP:\n${listing}`, `Download button gives the first file (${first.name})`); }),
  mk('excel-to-csv-converter', 'Excel to CSV Converter', 'Convert the first sheet of an .xlsx file to CSV.', ['excel to csv', 'xlsx to csv'],
    [], async (c) => { const csv = await xlsxToCsv(c.bytes);
      return dl(enc.encode(csv), `${base(c.fileName)}.csv`, 'text/csv', csv.slice(0, 2000), `${csv.split('\n').length} row(s) converted from first sheet`); }),
  mk('csv-to-excel-converter', 'CSV to Excel Converter', 'Convert a CSV file to an Excel-openable .xls spreadsheet.', ['csv to excel', 'csv to xls'],
    [], (c) => { const xls = csvToXls(textOf(c.bytes));
      return dl(xls, `${base(c.fileName)}.xls`, 'application/vnd.ms-excel', 'Excel file created', 'SpreadsheetML .xls — opens in Excel, LibreOffice and Google Sheets'); }),
  mk('file-size-checker', 'File Size Checker', 'Check the exact size of any file.', ['file size checker', 'file size batao'],
    [], (c) => ({ formattedResult: `${c.fileName}: ${formatBytes(c.bytes.length)}`, detailText: `${c.bytes.length.toLocaleString()} bytes exactly` })),
  mk('file-type-checker', 'File Type Checker', 'Detect a file’s real type from its contents, not its name.', ['file type checker', 'file type batao'],
    [], (c) => { const t = detectType(c.bytes, c.fileName);
      return { formattedResult: `${c.fileName} is: ${t.type}`, detailText: `MIME: ${t.mime} · ${formatBytes(c.bytes.length)}` }; }),
  mk('file-renamer', 'File Renamer', 'Rename a file and download it with the new name.', ['file renamer', 'file ka naam badlo'],
    [field('newName', 'New file name', 'renamed-file')],
    (c) => { const wanted = String(c.values.newName).trim() || 'renamed-file';
      const name = wanted.includes('.') ? wanted : `${wanted}.${extOf(c.fileName) || 'bin'}`;
      return dl(c.bytes, name, 'application/octet-stream', `Renamed to ${name}`, 'Contents unchanged — only the name changes'); }),
  mk('file-splitter', 'File Splitter', 'Split a file into equal parts inside a ZIP.', ['file splitter', 'file toro'],
    [num('parts', 'Number of parts (2-20)', 2)],
    (c) => { const n = Math.min(20, Math.max(2, Math.round(Number(c.values.parts) || 2)));
      const size = Math.ceil(c.bytes.length / n);
      const files = Array.from({ length: n }, (_, i) => ({ name: `${c.fileName}.part${i + 1}`, bytes: c.bytes.subarray(i * size, (i + 1) * size) })).filter((f) => f.bytes.length);
      return dl(zipStore(files), `${base(c.fileName)}-parts.zip`, 'application/zip',
        `Split into ${files.length} part(s) of ~${formatBytes(size)}`, 'Join them back in order with File Joiner'); }),
  mk('file-joiner', 'File Joiner', 'Join two file parts back into one file, in order.', ['file joiner', 'file joro'],
    [], (c) => { const joined = new Uint8Array(c.bytes.length + (c.bytes2?.length ?? 0));
      joined.set(c.bytes); joined.set(c.bytes2 ?? new Uint8Array(0), c.bytes.length);
      const name = c.fileName.replace(/\.part\d+$/, '');
      return dl(joined, name, 'application/octet-stream', `Joined into ${name}`, `${formatBytes(c.bytes.length)} + ${formatBytes(c.bytes2?.length ?? 0)} = ${formatBytes(joined.length)}`); },
    { secondFile: true }),
  mk('file-to-base64-converter', 'File to Base64 Converter', 'Encode any file as Base64 text.', ['file to base64', 'base64 encode file'],
    [], (c) => { const b64 = bytesToBase64(c.bytes);
      return dl(enc.encode(b64), `${c.fileName}.base64.txt`, 'text/plain', b64.slice(0, 500) + (b64.length > 500 ? '…' : ''), `${b64.length.toLocaleString()} Base64 characters — full text in download`); }),
  mk('base64-to-file-converter', 'Base64 to File Converter', 'Decode Base64 text back into the original file.', ['base64 to file', 'decode base64 file'],
    [area('text', 'Base64 text', 'SGVsbG8gV29ybGQ='), field('outName', 'Output file name', 'decoded.txt')],
    (c) => { const clean = String(c.values.text).replace(/\s/g, '');
      if (!/^[A-Za-z0-9+/=]+$/.test(clean)) throw new Error('That is not valid Base64 text.');
      const bytes = base64ToBytes(clean);
      return dl(bytes, String(c.values.outName) || 'decoded.bin', 'application/octet-stream',
        `Decoded ${formatBytes(bytes.length)}`, detectType(bytes).type); }, { noFile: true }),
  mk('file-to-hex-converter', 'File to Hex Converter', 'Encode any file as hexadecimal text.', ['file to hex'],
    [], (c) => { const hex = [...c.bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
      return dl(enc.encode(hex), `${c.fileName}.hex.txt`, 'text/plain', hex.slice(0, 500) + (hex.length > 500 ? '…' : ''), `${hex.length.toLocaleString()} hex characters`); }),
  mk('hex-to-file-converter', 'Hex to File Converter', 'Decode hexadecimal text back into a file.', ['hex to file'],
    [area('text', 'Hex text', '48656c6c6f20576f726c64'), field('outName', 'Output file name', 'decoded.txt')],
    (c) => { const clean = String(c.values.text).replace(/0x/gi, '').replace(/\s/g, '');
      if (!/^[0-9a-fA-F]+$/.test(clean) || clean.length % 2) throw new Error('Enter even-length hexadecimal text.');
      const bytes = new Uint8Array(clean.match(/.{2}/g)!.map((h) => parseInt(h, 16)));
      return dl(bytes, String(c.values.outName) || 'decoded.bin', 'application/octet-stream', `Decoded ${formatBytes(bytes.length)}`, detectType(bytes).type); },
    { noFile: true }),
  mk('file-to-binary-converter', 'File to Binary Converter', 'Encode any file as binary (0/1) text.', ['file to binary'],
    [], (c) => { const bin = [...c.bytes].map((b) => b.toString(2).padStart(8, '0')).join(' ');
      return dl(enc.encode(bin), `${c.fileName}.binary.txt`, 'text/plain', bin.slice(0, 500) + (bin.length > 500 ? '…' : ''), `${c.bytes.length} byte(s) → ${bin.length.toLocaleString()} characters`); }),
  mk('binary-to-file-converter', 'Binary to File Converter', 'Decode binary (0/1) text back into a file.', ['binary to file'],
    [area('text', 'Binary text', '01001000 01101001'), field('outName', 'Output file name', 'decoded.txt')],
    (c) => { const clean = String(c.values.text).replace(/\s/g, '');
      if (!/^[01]+$/.test(clean) || clean.length % 8) throw new Error('Enter binary in groups of 8 bits.');
      const bytes = new Uint8Array(clean.match(/.{8}/g)!.map((b) => parseInt(b, 2)));
      return dl(bytes, String(c.values.outName) || 'decoded.bin', 'application/octet-stream', `Decoded ${formatBytes(bytes.length)}`, detectType(bytes).type); },
    { noFile: true }),
  ...([
    ['file-comparison-tool', 'File Comparison Tool', 'Compare two files byte by byte.'],
    ['text-file-comparison', 'Text File Comparison', 'Compare two text files line by line.'],
    ['csv-comparison-tool', 'CSV Comparison Tool', 'Compare two CSV files row by row.'],
    ['json-comparison-tool', 'JSON Comparison Tool', 'Compare two JSON files key by key.'],
    ['xml-comparison-tool', 'XML Comparison Tool', 'Compare two XML files line by line.'],
  ] as const).map(([slug, title, summary]) => mk(slug, title, summary, [title.toLowerCase(), 'compare files'],
    [], (c) => {
      if (slug === 'json-comparison-tool') {
        const a = JSON.parse(textOf(c.bytes)) as Record<string, unknown>;
        const b = JSON.parse(textOf(c.bytes2!)) as Record<string, unknown>;
        const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
        const diffs = [...keys].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]))
          .map((k) => `${k}: ${JSON.stringify(a[k])} → ${JSON.stringify(b[k])}`);
        return { formattedResult: diffs.length ? `✗ ${diffs.length} key(s) differ\n${diffs.join('\n')}` : '✓ JSON files are identical', detailText: `${keys.size} key(s) compared` };
      }
      const r = compareText(textOf(c.bytes), textOf(c.bytes2!));
      const byteSame = c.bytes.length === c.bytes2!.length && c.bytes.every((v, i) => v === c.bytes2![i]);
      return { formattedResult: r.result, detailText: `${r.detail} · bytes ${byteSame ? 'identical' : 'differ'}` };
    }, { secondFile: true })),
  mk('file-format-identifier', 'File Format Identifier', 'Identify a file’s format from its magic bytes.', ['file format identifier', 'magic bytes'],
    [], (c) => { const t = detectType(c.bytes, c.fileName);
      const magic = [...c.bytes.subarray(0, 8)].map((b) => b.toString(16).padStart(2, '0').toUpperCase()).join(' ');
      return { formattedResult: `${t.type}\nMagic bytes: ${magic}`, detailText: `MIME: ${t.mime}` }; }),
  mk('file-extension-changer', 'File Extension Changer', 'Change a file’s extension and download it (contents unchanged).', ['extension changer', 'extension badlo'],
    [field('newExt', 'New extension (without dot)', 'txt')],
    (c) => { const e = String(c.values.newExt).trim().replace(/^\./, '').replace(/[^a-zA-Z0-9]/g, '') || 'txt';
      const name = `${base(c.fileName)}.${e}`;
      return dl(c.bytes, name, 'application/octet-stream', `Now named ${name}`, 'Warning: changing the extension does not convert the contents'); }),
  mk('file-extension-finder', 'File Extension Finder', 'Find the extension and real type of a file.', ['extension finder'],
    [], (c) => { const t = detectType(c.bytes, c.fileName);
      return { formattedResult: `Extension: .${extOf(c.fileName) || '(none)'}\nReal type: ${t.type}`, detailText: `MIME: ${t.mime}` }; }),
  mk('mime-type-finder', 'MIME Type Finder', 'Find the MIME type of a file from its contents.', ['mime type finder'],
    [], (c) => { const t = detectType(c.bytes, c.fileName);
      return { formattedResult: t.mime, detailText: `${c.fileName} — ${t.type}` }; }),
  ...([
    ['file-preview-tool', 'File Preview Tool', 'Preview the text content of any file.'],
    ['text-file-viewer', 'Text File Viewer', 'View a text file right in your browser.'],
    ['log-file-viewer', 'Log File Viewer', 'View a log file with error/warning counts.'],
  ] as const).map(([slug, title, summary]) => mk(slug, title, summary, [title.toLowerCase(), 'file dekho'],
    [], (c) => { const t = textOf(c.bytes);
      const errors = (t.match(/\b(error|fail|exception)\b/gi) ?? []).length;
      const warns = (t.match(/\bwarn(ing)?\b/gi) ?? []).length;
      return { formattedResult: t.slice(0, 4000) + (t.length > 4000 ? '\n…(truncated preview)' : ''),
        detailText: `${t.split('\n').length} line(s) · ${formatBytes(c.bytes.length)}${slug === 'log-file-viewer' ? ` · ${errors} error mention(s), ${warns} warning(s)` : ''}` }; })),
  mk('csv-viewer', 'CSV Viewer', 'View CSV rows and columns clearly.', ['csv viewer', 'csv dekho'],
    [], (c) => { const rows = parseCsv(textOf(c.bytes));
      return { formattedResult: rows.slice(0, 30).map((r) => r.join(' | ')).join('\n'),
        detailText: `${rows.length} row(s), ${Math.max(...rows.map((r) => r.length))} column(s)${rows.length > 30 ? ' — first 30 shown' : ''}` }; }),
  mk('json-viewer', 'JSON Viewer', 'View JSON pretty-printed with structure summary.', ['json viewer', 'json dekho'],
    [], (c) => { const v = JSON.parse(textOf(c.bytes)) as unknown;
      const kind = Array.isArray(v) ? `array, ${v.length} item(s)` : v && typeof v === 'object' ? `object, ${Object.keys(v).length} key(s)` : typeof v;
      return { formattedResult: JSON.stringify(v, null, 2).slice(0, 4000), detailText: `Top level: ${kind}` }; }),
  mk('xml-viewer', 'XML Viewer', 'View XML with tag structure summary.', ['xml viewer'],
    [], (c) => { const t = textOf(c.bytes);
      const tags = t.match(/<\/?[a-zA-Z][^>]*>/g) ?? [];
      const root = t.match(/<([a-zA-Z][\w:.-]*)/)?.[1] ?? 'none';
      return { formattedResult: t.slice(0, 4000), detailText: `Root element: <${root}> · ${tags.length} tag(s)` }; }),
  mk('markdown-viewer', 'Markdown Viewer', 'Preview Markdown as HTML.', ['markdown viewer', 'md preview'],
    [], (c) => { const html = markdownToHtml(textOf(c.bytes));
      return dl(enc.encode(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(base(c.fileName))}</title></head><body>${html}</body></html>`),
        `${base(c.fileName)}.html`, 'text/html', html.slice(0, 2000), 'Download gives a ready HTML page'); }),
  mk('markdown-editor', 'Markdown Editor', 'Write Markdown and get clean HTML out.', ['markdown editor', 'md editor'],
    [area('text', 'Markdown', '# Hello\n\nWrite **bold** text here.\n\n- Point one\n- Point two')],
    (c) => { const html = markdownToHtml(String(c.values.text));
      return dl(enc.encode(html), 'document.html', 'text/html', html, 'HTML generated from your Markdown'); }, { noFile: true }),
  ...([
    ['resume-builder', 'Resume Builder', 'Build a clean text resume from your details.'],
    ['cv-maker', 'CV Maker', 'Build a clean text CV from your details.'],
  ] as const).map(([slug, title, summary]) => mk(slug, title, summary, [title.toLowerCase(), 'resume banao'],
    [field('name', 'Full name', 'Zainab Fatima'), field('role', 'Job title', 'Web Developer'),
     field('contact', 'Email / phone', 'you@example.com · 0300 0000000'),
     area('skills', 'Skills (comma separated)', 'HTML, CSS, JavaScript, React'),
     area('experience', 'Experience', 'Built websites for small businesses (2024–present)')],
    (c) => { const v = c.values;
      const doc = `${String(v.name).toUpperCase()}\n${v.role}\n${v.contact}\n\nSKILLS\n${String(v.skills).split(',').map((s) => `- ${s.trim()}`).join('\n')}\n\nEXPERIENCE\n${v.experience}\n`;
      return dl(enc.encode(doc), `${slug}.txt`, 'text/plain', doc, 'Edit the downloaded text file to add education and projects'); },
    { noFile: true })),
  mk('cover-letter-builder', 'Cover Letter Builder', 'Build a professional cover letter from your details.', ['cover letter banao'],
    [field('name', 'Your name', 'Zainab Fatima'), field('role', 'Job you want', 'Web Developer'),
     field('company', 'Company', 'Example Company'), area('strength', 'Your strongest point', 'I build fast, mobile-friendly websites for small businesses.')],
    (c) => { const v = c.values;
      const doc = `Dear Hiring Manager at ${v.company},\n\nI am writing to apply for the ${v.role} position. ${v.strength}\n\nI would welcome the chance to discuss how I can help your team. Thank you for your time and consideration.\n\nSincerely,\n${v.name}\n`;
      return dl(enc.encode(doc), 'cover-letter.txt', 'text/plain', doc, 'Personalise one line about the company before sending'); },
    { noFile: true }),
  mk('quote-maker', 'Quote Maker', 'Make a clean business quote/invoice summary.', ['quote maker', 'quotation banao'],
    [field('business', 'Your business', 'ToolKoraHub Studio'), field('client', 'Client', 'Client Name'),
     area('items', 'Items (name = price, one per line)', 'Website landing page = 15000\nGoogle profile setup = 3000')],
    (c) => { const v = c.values; let total = 0; const lines: string[] = [];
      for (const raw of String(v.items).split('\n')) { const m = raw.match(/^(.+?)=\s*([\d,]+)/); if (!m) continue;
        const price = Number(m[2].replace(/,/g, '')); total += price; lines.push(`${m[1].trim()} — Rs ${price.toLocaleString()}`); }
      if (!lines.length) throw new Error('Add items like: Website = 15000');
      const doc = `QUOTATION\n${v.business}\nFor: ${v.client}\n\n${lines.join('\n')}\n\nTotal: Rs ${total.toLocaleString()}\n`;
      return dl(enc.encode(doc), 'quotation.txt', 'text/plain', doc, 'Total calculated from your items'); },
    { noFile: true }),
  mk('contract-generator', 'Contract Generator', 'Generate a simple service agreement draft.', ['contract generator', 'agreement banao'],
    [field('provider', 'Service provider', 'Zainab Fatima'), field('client', 'Client', 'Client Name'),
     field('service', 'Service', 'Business landing page'), field('amount', 'Amount (Rs)', '15000')],
    (c) => { const v = c.values;
      const doc = `SERVICE AGREEMENT\n\nBetween ${v.provider} (Provider) and ${v.client} (Client).\n\n1. Service: ${v.service}.\n2. Fee: Rs ${Number(String(v.amount).replace(/[^\d]/g, '') || 0).toLocaleString()}, 50% advance, balance on delivery.\n3. Timeline: agreed in writing before work starts.\n4. The Client provides text, photos and approvals on time.\n5. Either side may cancel in writing; completed work is paid for.\n\nSigned: ____________  Date: ____________\n`;
      return dl(enc.encode(doc), 'service-agreement.txt', 'text/plain', doc, 'Simple draft — for big deals, get a lawyer to review'); },
    { noFile: true }),
  mk('barcode-generator', 'Barcode Generator', 'Generate a Code 39 barcode as SVG.', ['barcode generator', 'barcode banao'],
    [field('text', 'Barcode text (letters/numbers)', 'TOOLKORAHUB-2026')],
    (c) => { const svg = barcodeSvg(String(c.values.text));
      return dl(enc.encode(svg), 'barcode.svg', 'image/svg+xml', `Barcode for "${String(c.values.text).toUpperCase()}"`, 'Code 39 SVG — print or embed anywhere'); },
    { noFile: true }),
];

export const tools = [...specs, ...fileMega, ...fileMega2, ...fileMega3, ...fileMega4, ...fileResearch, ...fileTraffic].map(createFileTool);
export default tools;
