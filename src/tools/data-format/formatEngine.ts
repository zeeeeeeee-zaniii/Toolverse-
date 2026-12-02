import { dump as dumpYaml, load as parseYaml } from 'js-yaml';
import { parse as parseToml, stringify as stringifyToml } from 'smol-toml';
import type { LocalizedText } from '../../data/benchData.ts';

export type DataFormatId =
  | 'json'
  | 'csv'
  | 'tsv'
  | 'xml'
  | 'yaml'
  | 'toml'
  | 'sql'
  | 'html'
  | 'md'
  | 'txt';

export interface DataFormatMeta {
  id: DataFormatId;
  slugPart: DataFormatId;
  shortName: string;
  ext: string;
  mimeType: string;
  label: LocalizedText;
  sampleInput: string;
  aliases: string[];
}

export const DATA_FORMATS: readonly DataFormatMeta[] = [
  {
    id: 'json',
    slugPart: 'json',
    shortName: 'JSON',
    ext: '.json',
    mimeType: 'application/json;charset=utf-8',
    label: { en: 'JSON', ur: 'جے سون (JSON)' },
    sampleInput: '[{"name":"Zainab","city":"Karachi"}]',
    aliases: ['json', 'javascript object notation', 'json badlo', 'format badlo'],
  },
  {
    id: 'csv',
    slugPart: 'csv',
    shortName: 'CSV',
    ext: '.csv',
    mimeType: 'text/csv;charset=utf-8',
    label: { en: 'CSV', ur: 'سی ایس وی (CSV)' },
    sampleInput: 'name,city\nZainab,Karachi',
    aliases: ['csv', 'comma separated', 'spreadsheet', 'csv badlo', 'format badlo'],
  },
  {
    id: 'tsv',
    slugPart: 'tsv',
    shortName: 'TSV',
    ext: '.tsv',
    mimeType: 'text/tab-separated-values;charset=utf-8',
    label: { en: 'TSV', ur: 'ٹی ایس وی (TSV)' },
    sampleInput: 'name\tcity\nZainab\tKarachi',
    aliases: ['tsv', 'tab separated', 'tsv badlo', 'format badlo'],
  },
  {
    id: 'xml',
    slugPart: 'xml',
    shortName: 'XML',
    ext: '.xml',
    mimeType: 'application/xml;charset=utf-8',
    label: { en: 'XML', ur: 'ایکس ایم ایل (XML)' },
    sampleInput: '<root><name>Zainab</name><city>Karachi</city></root>',
    aliases: ['xml', 'extensible markup language', 'xml badlo', 'format badlo'],
  },
  {
    id: 'yaml',
    slugPart: 'yaml',
    shortName: 'YAML',
    ext: '.yaml',
    mimeType: 'text/yaml;charset=utf-8',
    label: { en: 'YAML', ur: 'یمل (YAML)' },
    sampleInput: 'name: Zainab\ncity: Karachi',
    aliases: ['yaml', 'yml', 'yaml badlo', 'format badlo'],
  },
  {
    id: 'toml',
    slugPart: 'toml',
    shortName: 'TOML',
    ext: '.toml',
    mimeType: 'application/toml;charset=utf-8',
    label: { en: 'TOML', ur: 'ٹامل (TOML)' },
    sampleInput: 'name = "Zainab"\ncity = "Karachi"',
    aliases: ['toml', 'config', 'toml badlo', 'format badlo'],
  },
  {
    id: 'sql',
    slugPart: 'sql',
    shortName: 'SQL',
    ext: '.sql',
    mimeType: 'application/sql;charset=utf-8',
    label: { en: 'SQL', ur: 'ایس کیو ایل (SQL)' },
    sampleInput: "INSERT INTO data (name, city) VALUES ('Zainab', 'Karachi');",
    aliases: ['sql', 'insert', 'database sql', 'sql badlo', 'format badlo'],
  },
  {
    id: 'html',
    slugPart: 'html',
    shortName: 'HTML',
    ext: '.html',
    mimeType: 'text/html;charset=utf-8',
    label: { en: 'HTML', ur: 'ایچ ٹی ایم ایل (HTML)' },
    sampleInput:
      '<table><thead><tr><th>name</th><th>city</th></tr></thead><tbody><tr><td>Zainab</td><td>Karachi</td></tr></tbody></table>',
    aliases: ['html', 'htm', 'html table', 'html badlo', 'format badlo'],
  },
  {
    id: 'md',
    slugPart: 'md',
    shortName: 'Markdown',
    ext: '.md',
    mimeType: 'text/markdown;charset=utf-8',
    label: { en: 'Markdown (MD)', ur: 'مارک ڈاؤن (MD)' },
    sampleInput: '| name | city |\n| --- | --- |\n| Zainab | Karachi |',
    aliases: ['md', 'markdown', 'md badlo', 'markdown badlo', 'format badlo'],
  },
  {
    id: 'txt',
    slugPart: 'txt',
    shortName: 'TXT',
    ext: '.txt',
    mimeType: 'text/plain;charset=utf-8',
    label: { en: 'Plain Text (TXT)', ur: 'سادہ متن (TXT)' },
    sampleInput: 'name: Zainab\ncity: Karachi',
    aliases: ['txt', 'text', 'plain text', 'txt badlo', 'format badlo'],
  },
] as const;

export const DATA_FORMAT_MAP: Record<DataFormatId, DataFormatMeta> = Object.fromEntries(
  DATA_FORMATS.map((f) => [f.id, f]),
) as Record<DataFormatId, DataFormatMeta>;

function isPlainObject(val: unknown): val is Record<string, unknown> {
  return Boolean(val) && typeof val === 'object' && !Array.isArray(val) && !(val instanceof Date);
}

// ---------- Delimited (CSV / TSV) Parser & Serializer ----------

function parseDelimitedRows(raw: string, delimiter: ',' | '\t'): string[][] {
  const input = raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    if (inQuotes) {
      if (ch === '"') {
        if (input[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      if (cell.length > 0) {
        throw new Error('Unexpected quote inside unquoted field.');
      }
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(cell);
      cell = '';
    } else if (ch === '\n') {
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }

  if (inQuotes) {
    throw new Error('Unterminated quoted string in delimited input.');
  }

  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }

  return rows.filter((r) => !(r.length === 1 && r[0] === ''));
}

function parseDelimitedObjects(raw: string, delimiter: ',' | '\t', label: string): Record<string, string>[] {
  const rows = parseDelimitedRows(raw, delimiter);
  if (rows.length < 2) {
    throw new Error(`Enter ${label} with a header row and at least one data row.`);
  }
  const headers = rows[0].map((h, idx) => (h.trim() ? h.trim() : `column_${idx + 1}`));
  const records: Record<string, string>[] = [];
  for (let r = 1; r < rows.length; r += 1) {
    const line = rows[r];
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c += 1) {
      // Values stay strictly as STRINGS per Step 21 specification.
      obj[headers[c]] = line[c] !== undefined ? String(line[c]) : '';
    }
    records.push(obj);
  }
  return records;
}

function escapeDelimitedCell(raw: unknown, delimiter: ',' | '\t'): string {
  if (raw === null || raw === undefined) return '';
  const str = typeof raw === 'object' ? JSON.stringify(raw) : String(raw);
  const needsQuotes =
    str.includes(delimiter) || str.includes('"') || str.includes('\n') || str.includes('\r');
  if (!needsQuotes) return str;
  return `"${str.replace(/"/g, '""')}"`;
}

function normalizeToTable(value: unknown): { columns: string[]; rows: Record<string, unknown>[] } {
  const unwrapped =
    isPlainObject(value) && Object.keys(value).length === 1 && Array.isArray(value.rows)
      ? value.rows
      : value;

  if (Array.isArray(unwrapped)) {
    if (unwrapped.length === 0) {
      return { columns: ['value'], rows: [] };
    }
    if (unwrapped.every((item) => isPlainObject(item))) {
      const colSet = new Set<string>();
      for (const item of unwrapped) {
        for (const k of Object.keys(item)) colSet.add(k);
      }
      const columns = Array.from(colSet);
      return {
        columns: columns.length > 0 ? columns : ['value'],
        rows: unwrapped as Record<string, unknown>[],
      };
    }
    return {
      columns: ['value'],
      rows: unwrapped.map((item) => ({ value: item })),
    };
  }

  if (isPlainObject(unwrapped)) {
    const cols = Object.keys(unwrapped);
    if (cols.length === 0) {
      return { columns: ['value'], rows: [] };
    }
    return {
      columns: cols,
      rows: [unwrapped],
    };
  }

  return {
    columns: ['value'],
    rows: [{ value: unwrapped }],
  };
}

function serializeDelimited(value: unknown, delimiter: ',' | '\t'): string {
  const { columns, rows } = normalizeToTable(value);
  const headerLine = columns.map((c) => escapeDelimitedCell(c, delimiter)).join(delimiter);
  const bodyLines = rows.map((row) =>
    columns.map((c) => escapeDelimitedCell(row[c], delimiter)).join(delimiter),
  );
  return [headerLine, ...bodyLines].join('\n');
}

// ---------- Strict Recursive-Descent XML Parser & <root> Serializer ----------

function decodeXmlEntities(str: string): string {
  return str
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&');
}

function encodeXmlEntities(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

interface XmlNode {
  tag: string;
  children: XmlNode[];
  text: string;
}

function parseXmlDocument(raw: string): unknown {
  const stripped = raw
    .replace(/^\uFEFF/, '')
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim();

  if (!stripped.startsWith('<')) {
    throw new Error('Invalid XML: expected an opening <tag>.');
  }

  let pos = 0;

  function skipWs() {
    while (pos < stripped.length && /\s/.test(stripped[pos])) pos += 1;
  }

  function parseElement(): XmlNode {
    skipWs();
    if (stripped[pos] !== '<') {
      throw new Error('Invalid XML syntax.');
    }
    pos += 1;
    const tagMatch = /^([A-Za-z_][A-Za-z0-9_.:-]*)/.exec(stripped.slice(pos));
    if (!tagMatch) {
      throw new Error('Invalid XML element name.');
    }
    const tag = tagMatch[1];
    pos += tag.length;

    // Skip attributes up to > or />
    let inQuote: '"' | "'" | null = null;
    let selfClosing = false;
    while (pos < stripped.length) {
      const ch = stripped[pos];
      if (inQuote) {
        if (ch === inQuote) inQuote = null;
        pos += 1;
      } else if (ch === '"' || ch === "'") {
        inQuote = ch;
        pos += 1;
      } else if (ch === '/' && stripped[pos + 1] === '>') {
        selfClosing = true;
        pos += 2;
        break;
      } else if (ch === '>') {
        pos += 1;
        break;
      } else {
        pos += 1;
      }
    }

    if (selfClosing) {
      return { tag, children: [], text: '' };
    }

    const children: XmlNode[] = [];
    let textBuf = '';

    while (pos < stripped.length) {
      if (stripped[pos] === '<') {
        if (stripped[pos + 1] === '/') {
          pos += 2;
          const closeMatch = /^([A-Za-z_][A-Za-z0-9_.:-]*)\s*>/.exec(stripped.slice(pos));
          if (!closeMatch || closeMatch[1] !== tag) {
            throw new Error(`Mismatched XML closing tag for <${tag}>.`);
          }
          pos += closeMatch[0].length;
          return { tag, children, text: decodeXmlEntities(textBuf.trim()) };
        }
        if (stripped.startsWith('<![CDATA[', pos)) {
          const endIdx = stripped.indexOf(']]>', pos + 9);
          if (endIdx === -1) throw new Error('Unterminated XML CDATA section.');
          textBuf += stripped.slice(pos + 9, endIdx);
          pos = endIdx + 3;
          continue;
        }
        children.push(parseElement());
      } else {
        textBuf += stripped[pos];
        pos += 1;
      }
    }

    throw new Error(`Unclosed XML element <${tag}>.`);
  }

  const rootNode = parseElement();
  skipWs();
  if (pos < stripped.length) {
    throw new Error('Unexpected trailing content outside XML root element.');
  }

  function xmlNodeToValue(node: XmlNode): unknown {
    if (node.children.length === 0) {
      return node.text;
    }
    const grouped: Record<string, unknown[]> = {};
    for (const child of node.children) {
      const val = xmlNodeToValue(child);
      if (!grouped[child.tag]) grouped[child.tag] = [];
      grouped[child.tag].push(val);
    }
    const entries = Object.entries(grouped);
    if (entries.length === 1 && (entries[0][0] === 'item' || entries[0][0] === 'row' || entries[0][1].length > 1)) {
      return entries[0][1];
    }
    const obj: Record<string, unknown> = {};
    for (const [k, vals] of entries) {
      obj[k] = vals.length === 1 ? vals[0] : vals;
    }
    return obj;
  }

  const body = xmlNodeToValue(rootNode);
  if (rootNode.tag === 'root') {
    return body;
  }
  return { [rootNode.tag]: body };
}

function sanitizeXmlTag(name: string): string {
  const cleaned = name.replace(/[^A-Za-z0-9_.-]/g, '_');
  if (!cleaned || /^[^A-Za-z_]/.test(cleaned)) {
    return `field_${cleaned || 'item'}`;
  }
  return cleaned;
}

function serializeXmlValue(val: unknown, tagName: string): string {
  const safeTag = sanitizeXmlTag(tagName);
  if (val === null || val === undefined) {
    return `<${safeTag}></${safeTag}>`;
  }
  if (Array.isArray(val)) {
    const inner = val.map((item) => serializeXmlValue(item, 'item')).join('');
    return `<${safeTag}>${inner}</${safeTag}>`;
  }
  if (isPlainObject(val)) {
    const inner = Object.entries(val)
      .map(([k, v]) => serializeXmlValue(v, k))
      .join('');
    return `<${safeTag}>${inner}</${safeTag}>`;
  }
  return `<${safeTag}>${encodeXmlEntities(String(val))}</${safeTag}>`;
}

function serializeXmlRoot(val: unknown): string {
  if (isPlainObject(val) && Object.keys(val).length === 1 && Object.keys(val)[0] === 'root') {
    return serializeXmlValue(val.root, 'root');
  }
  return serializeXmlValue(val, 'root');
}

// ---------- SQL (INSERT INTO data (...)) Parser & Serializer ----------

function sanitizeSqlIdent(name: string): string {
  const cleaned = name.trim().replace(/[^A-Za-z0-9_]/g, '_');
  return cleaned || 'col';
}

function formatSqlValue(val: unknown): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number' && Number.isFinite(val)) return String(val);
  if (typeof val === 'boolean') return val ? 'TRUE' : 'FALSE';
  const str = typeof val === 'object' ? JSON.stringify(val) : String(val);
  return `'${str.replace(/'/g, "''")}'`;
}

function splitSqlValuesList(tupleContent: string): unknown[] {
  const result: unknown[] = [];
  let i = 0;
  const len = tupleContent.length;

  while (i < len) {
    while (i < len && /\s/.test(tupleContent[i])) i += 1;
    if (i >= len) break;

    if (tupleContent[i] === "'") {
      i += 1;
      let buf = '';
      let closed = false;
      while (i < len) {
        if (tupleContent[i] === "'") {
          if (tupleContent[i + 1] === "'") {
            buf += "'";
            i += 2;
          } else {
            i += 1;
            closed = true;
            break;
          }
        } else {
          buf += tupleContent[i];
          i += 1;
        }
      }
      if (!closed) throw new Error('Unterminated SQL string literal.');
      result.push(buf);
    } else {
      let token = '';
      while (i < len && tupleContent[i] !== ',') {
        token += tupleContent[i];
        i += 1;
      }
      const trimmedTok = token.trim();
      if (/^NULL$/i.test(trimmedTok)) {
        result.push(null);
      } else if (/^TRUE$/i.test(trimmedTok)) {
        result.push(true);
      } else if (/^FALSE$/i.test(trimmedTok)) {
        result.push(false);
      } else if (/^-?\d+(\.\d+)?$/.test(trimmedTok)) {
        result.push(Number(trimmedTok));
      } else {
        result.push(trimmedTok);
      }
    }

    while (i < len && /\s/.test(tupleContent[i])) i += 1;
    if (i < len && tupleContent[i] === ',') {
      i += 1;
    }
  }

  return result;
}

function parseSqlInserts(raw: string): Record<string, unknown>[] {
  const rows: Record<string, unknown>[] = [];
  const stmtRegex =
    /INSERT\s+INTO\s+[`"[]?([A-Za-z_][A-Za-z0-9_]*)[`"\]]?\s*\(([^)]+)\)\s*VALUES\s*([\s\S]*?)(?:;|$)/gi;

  let match: RegExpExecArray | null;
  while ((match = stmtRegex.exec(raw)) !== null) {
    const columns = match[2]
      .split(',')
      .map((c) => c.trim().replace(/^[`"\[]|[`"\]]$/g, ''))
      .filter(Boolean);
    if (columns.length === 0) continue;

    const valuesSection = match[3].trim();
    // Extract top-level (...) tuples respecting quoted strings
    let idx = 0;
    while (idx < valuesSection.length) {
      while (idx < valuesSection.length && /[\s,]/.test(valuesSection[idx])) idx += 1;
      if (idx >= valuesSection.length) break;
      if (valuesSection[idx] !== '(') {
        throw new Error('Expected "(" starting SQL VALUES tuple.');
      }
      idx += 1;
      let inner = '';
      let inStr = false;
      let depth = 1;
      while (idx < valuesSection.length && depth > 0) {
        const ch = valuesSection[idx];
        if (inStr) {
          inner += ch;
          if (ch === "'") {
            if (valuesSection[idx + 1] === "'") {
              inner += "'";
              idx += 2;
              continue;
            }
            inStr = false;
          }
        } else if (ch === "'") {
          inStr = true;
          inner += ch;
        } else if (ch === '(') {
          depth += 1;
          inner += ch;
        } else if (ch === ')') {
          depth -= 1;
          if (depth > 0) inner += ch;
        } else {
          inner += ch;
        }
        idx += 1;
      }
      if (depth !== 0) throw new Error('Unclosed SQL VALUES tuple.');

      const vals = splitSqlValuesList(inner);
      const record: Record<string, unknown> = {};
      for (let c = 0; c < columns.length; c += 1) {
        record[columns[c]] = c < vals.length ? vals[c] : null;
      }
      rows.push(record);
    }
  }

  if (rows.length === 0) {
    throw new Error(
      "Invalid SQL: provide INSERT INTO data (col1, col2) VALUES ('v1', 'v2'); statements.",
    );
  }
  return rows;
}

function serializeSqlInserts(val: unknown): string {
  const { columns, rows } = normalizeToTable(val);
  if (rows.length === 0) {
    throw new Error('No rows available to generate SQL INSERT statements.');
  }
  const safeCols = columns.map(sanitizeSqlIdent);
  const colList = safeCols.join(', ');
  return rows
    .map((row) => {
      const valsList = columns.map((origCol) => formatSqlValue(row[origCol])).join(', ');
      return `INSERT INTO data (${colList}) VALUES (${valsList});`;
    })
    .join('\n');
}

// ---------- HTML Table Parser & Serializer ----------

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function decodeHtml(str: string): string {
  return str
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .trim();
}

function parseHtmlTable(raw: string): Record<string, string>[] {
  const rowMatches = Array.from(raw.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi));
  if (rowMatches.length === 0) {
    throw new Error('Invalid HTML: provide an HTML <table> with header and body rows.');
  }

  const parsedRows: Array<{ hasTh: boolean; cells: string[] }> = [];
  for (const rm of rowMatches) {
    const inner = rm[1];
    const cellMatches = Array.from(inner.matchAll(/<(th|td)\b[^>]*>([\s\S]*?)<\/\1>/gi));
    if (cellMatches.length === 0) continue;
    parsedRows.push({
      hasTh: cellMatches.some((cm) => cm[1].toLowerCase() === 'th'),
      cells: cellMatches.map((cm) => decodeHtml(cm[2])),
    });
  }

  if (parsedRows.length < 2) {
    throw new Error('HTML table must contain at least a header row and one data row.');
  }

  const headers = parsedRows[0].cells.map((h, i) => h || `column_${i + 1}`);
  const result: Record<string, string>[] = [];
  for (let i = 1; i < parsedRows.length; i += 1) {
    const record: Record<string, string> = {};
    for (let c = 0; c < headers.length; c += 1) {
      record[headers[c]] = parsedRows[i].cells[c] ?? '';
    }
    result.push(record);
  }
  return result;
}

function serializeHtmlTable(val: unknown): string {
  const { columns, rows } = normalizeToTable(val);
  const thCells = columns.map((c) => `<th>${escapeHtml(c)}</th>`).join('');
  const bodyRows = rows
    .map((row) => {
      const tds = columns
        .map((c) => {
          const cellVal = row[c];
          const text =
            cellVal === null || cellVal === undefined
              ? ''
              : typeof cellVal === 'object'
                ? JSON.stringify(cellVal)
                : String(cellVal);
          return `<td>${escapeHtml(text)}</td>`;
        })
        .join('');
      return `    <tr>${tds}</tr>`;
    })
    .join('\n');

  return [
    '<table>',
    `  <thead>\n    <tr>${thCells}</tr>\n  </thead>`,
    `  <tbody>\n${bodyRows}\n  </tbody>`,
    '</table>',
  ].join('\n');
}

// ---------- Markdown & Plain Text Parsers & Serializers ----------

function parseMarkdownData(raw: string): Record<string, string>[] | Record<string, string> {
  const lines = raw
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length === 0) {
    throw new Error('Enter Markdown content to convert.');
  }

  const pipeLines = lines.filter((l) => l.includes('|'));
  if (pipeLines.length >= 2) {
    const splitPipe = (line: string) =>
      line
        .replace(/^\|/, '')
        .replace(/\|$/, '')
        .split('|')
        .map((cell) => cell.trim());

    const headers = splitPipe(pipeLines[0]).map((h, idx) => h || `column_${idx + 1}`);
    const dataLines = pipeLines.slice(1).filter((line) => !/^\|?[\s:-]+(?:\|[\s:-]+)+\|?$/.test(line));
    if (dataLines.length > 0) {
      return dataLines.map((line) => {
        const cells = splitPipe(line);
        const rec: Record<string, string> = {};
        for (let i = 0; i < headers.length; i += 1) {
          rec[headers[i]] = cells[i] ?? '';
        }
        return rec;
      });
    }
  }

  return parsePlainTextData(raw);
}

function serializeMarkdownTable(val: unknown): string {
  const { columns, rows } = normalizeToTable(val);
  const esc = (s: unknown) => {
    if (s === null || s === undefined) return '';
    const str = typeof s === 'object' ? JSON.stringify(s) : String(s);
    return str.replace(/\|/g, '\\|').replace(/\n/g, ' ');
  };
  const header = `| ${columns.map(esc).join(' | ')} |`;
  const sep = `| ${columns.map(() => '---').join(' | ')} |`;
  const body = rows.map((row) => `| ${columns.map((c) => esc(row[c])).join(' | ')} |`);
  return [header, sep, ...body].join('\n');
}

function parsePlainTextData(raw: string): Record<string, string>[] | Record<string, string> {
  const normalized = raw.replace(/\r\n?/g, '\n').trim();
  if (!normalized) {
    throw new Error('Enter plain text content to convert.');
  }

  const blocks = normalized.split(/\n\s*\n+/).map((b) => b.trim()).filter(Boolean);
  const parsedBlocks: Record<string, string>[] = [];
  let allBlocksKeyValue = true;

  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const kvObj: Record<string, string> = {};
    let blockIsKv = lines.length > 0;
    for (const line of lines) {
      const m = /^([^:]+):\s*(.*)$/.exec(line);
      if (!m) {
        blockIsKv = false;
        break;
      }
      kvObj[m[1].trim()] = m[2];
    }
    if (!blockIsKv || Object.keys(kvObj).length === 0) {
      allBlocksKeyValue = false;
      break;
    }
    parsedBlocks.push(kvObj);
  }

  if (allBlocksKeyValue && parsedBlocks.length > 0) {
    return parsedBlocks.length === 1 ? parsedBlocks[0] : parsedBlocks;
  }

  return normalized.split('\n').map((line, idx) => ({
    line: String(idx + 1),
    text: line,
  }));
}

function serializePlainText(val: unknown): string {
  if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
    return String(val);
  }
  const { columns, rows } = normalizeToTable(val);
  return rows
    .map((row) =>
      columns
        .map((c) => {
          const cell = row[c];
          const text =
            cell === null || cell === undefined
              ? ''
              : typeof cell === 'object'
                ? JSON.stringify(cell)
                : String(cell);
          return `${c}: ${text}`;
        })
        .join('\n'),
    )
    .join('\n\n');
}

// ---------- TOML Null-Safe Normalization ----------

function sanitizeForToml(val: unknown): Record<string, unknown> {
  const cleanValue = (v: unknown): unknown => {
    if (v === null || v === undefined) return '';
    if (Array.isArray(v)) return v.map(cleanValue);
    if (isPlainObject(v)) {
      const out: Record<string, unknown> = {};
      for (const [k, inner] of Object.entries(v)) {
        out[k] = cleanValue(inner);
      }
      return out;
    }
    return v;
  };

  if (Array.isArray(val)) {
    return { rows: val.map((item) => (isPlainObject(item) ? cleanValue(item) : { value: cleanValue(item) })) };
  }
  if (isPlainObject(val)) {
    return cleanValue(val) as Record<string, unknown>;
  }
  return { value: cleanValue(val) };
}

// ---------- Unified Parse / Serialize Pipeline ----------

export function parseDataFormat(rawText: string, fromId: DataFormatId): unknown {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error(`Paste ${DATA_FORMAT_MAP[fromId].shortName} input or upload a local file to convert.`);
  }

  switch (fromId) {
    case 'json': {
      try {
        return JSON.parse(trimmed);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Syntax error';
        throw new Error(`Invalid JSON input: ${msg}`);
      }
    }
    case 'csv':
      return parseDelimitedObjects(rawText, ',', 'CSV');
    case 'tsv':
      return parseDelimitedObjects(rawText, '\t', 'TSV');
    case 'xml':
      return parseXmlDocument(trimmed);
    case 'yaml': {
      try {
        const parsed = parseYaml(trimmed);
        if (parsed === undefined || parsed === null) {
          throw new Error('YAML document is empty.');
        }
        return parsed;
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Syntax error';
        throw new Error(`Invalid YAML input: ${msg}`);
      }
    }
    case 'toml': {
      try {
        return parseToml(trimmed);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Syntax error';
        throw new Error(`Invalid TOML input: ${msg}`);
      }
    }
    case 'sql':
      return parseSqlInserts(trimmed);
    case 'html':
      return parseHtmlTable(trimmed);
    case 'md':
      return parseMarkdownData(rawText);
    case 'txt':
      return parsePlainTextData(rawText);
  }
}

export function serializeDataFormat(
  parsedValue: unknown,
  toId: DataFormatId,
): string {
  switch (toId) {
    case 'json':
      return JSON.stringify(parsedValue);
    case 'csv':
      return serializeDelimited(parsedValue, ',');
    case 'tsv':
      return serializeDelimited(parsedValue, '\t');
    case 'xml':
      return serializeXmlRoot(parsedValue);
    case 'yaml':
      return dumpYaml(parsedValue, { indent: 2, lineWidth: -1, noRefs: true }).trimEnd();
    case 'toml':
      return stringifyToml(sanitizeForToml(parsedValue)).trimEnd();
    case 'sql':
      return serializeSqlInserts(parsedValue);
    case 'html':
      return serializeHtmlTable(parsedValue);
    case 'md':
      return serializeMarkdownTable(parsedValue);
    case 'txt':
      return serializePlainText(parsedValue);
  }
}

export function convertDataFormat(
  rawText: string,
  fromId: DataFormatId,
  toId: DataFormatId,
): {
  outputText: string;
  recordCount: number;
} {
  if (!rawText.trim()) {
    throw new Error(`Paste ${DATA_FORMAT_MAP[fromId].shortName} input or choose a local file to convert.`);
  }

  // Pinned convention: TXT <-> MD is exact text passthrough (same content, different extension)
  if ((fromId === 'txt' && toId === 'md') || (fromId === 'md' && toId === 'txt')) {
    const lineCount = rawText.replace(/\r\n?/g, '\n').split('\n').length;
    return {
      outputText: rawText,
      recordCount: lineCount,
    };
  }

  const parsed = parseDataFormat(rawText, fromId);
  const outputText = serializeDataFormat(parsed, toId);
  const recordCount = Array.isArray(parsed) ? parsed.length : 1;

  return {
    outputText,
    recordCount,
  };
}
