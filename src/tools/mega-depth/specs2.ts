import type { TextToolSpec } from '../text-utilities/template.ts';
import type { FileToolSpec } from '../file-utilities/template.ts';
import { AUDIO_VIDEO_UTILITIES_CATEGORY } from '../file-utilities/template.ts';
import { zipStore } from '../../lib/imageTools.ts';

// Step 86 — 75 mega tools only (owner order: sirf mega file tools,
// calculators nahi — zero calculators in this batch). Exact CSV browser
// slugs, real browser-side processing, no fake/demo, no new dependency,
// existing shells/classes only — no UI/UX design change.
type Field = TextToolSpec['fields'][number];
type Compute = TextToolSpec['compute'];
const t = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const a = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Tool)`, summaryEn,
    summaryUr: 'براؤزر میں مفت ٹول — کچھ بھی اپلوڈ نہیں ہوتا، 0 بائٹس۔',
    methodText, keywords, fields, compute };
}
const req = (v: string | number, label: string): string => {
  const s = String(v ?? '').trim();
  if (!s) throw new Error(`${label} is required.`);
  return s;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unesc = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const pick = <T,>(xs: T[]): T => xs[crypto.getRandomValues(new Uint32Array(1))[0] % xs.length];
const lines = (v: string | number, label: string): string[] => {
  const xs = req(v, label).split('\n').map((s) => s.trim()).filter(Boolean);
  if (!xs.length) throw new Error(`${label}: add at least one line.`);
  return xs;
};

/* ---------- shared CSV / JSON helpers ---------- */
function parseCsv(src: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cell = '', quoted = false;
  const text = src.replace(/\r\n?/g, '\n');
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
  const clean = rows.filter((r) => r.some((c) => c.trim() !== ''));
  if (!clean.length) throw new Error('No rows found — paste CSV with at least one row.');
  return clean;
}
const csvCell = (c: string) => (/[",\n]/.test(c) ? `"${c.replace(/"/g, '""')}"` : c);
const toCsv = (rows: string[][]) => rows.map((r) => r.map(csvCell).join(',')).join('\n');
function parseJson(v: string | number, label = 'JSON'): unknown {
  try { return JSON.parse(req(v, label)); }
  catch { throw new Error(`That is not valid ${label} — check commas and quotes.`); }
}
function flatten(value: unknown, prefix: string, acc: [string, string][]): void {
  if (Array.isArray(value)) value.forEach((x, i) => flatten(x, `${prefix}.${i}`, acc));
  else if (value !== null && typeof value === 'object')
    Object.entries(value as Record<string, unknown>).forEach(([k, x]) => flatten(x, prefix ? `${prefix}.${k}` : k, acc));
  else acc.push([prefix || 'value', value === null ? '' : String(value)]);
}
const flatJson = (v: string | number): [string, string][] => {
  const acc: [string, string][] = []; flatten(parseJson(v), '', acc);
  if (!acc.length) throw new Error('JSON has no values.');
  return acc;
};
function unflatten(pairs: [string, string][]): unknown {
  const root: Record<string, unknown> = {};
  for (const [key, raw] of pairs) {
    const parts = key.split('.').filter(Boolean);
    let node: Record<string, unknown> = root;
    parts.forEach((p, i) => {
      if (i === parts.length - 1) node[p] = /^-?\d+$/.test(raw) ? Number(raw) : /^-?\d*\.\d+$/.test(raw) ? Number(raw) : raw === 'true' ? true : raw === 'false' ? false : raw;
      else { if (typeof node[p] !== 'object' || node[p] === null) node[p] = {}; node = node[p] as Record<string, unknown>; }
    });
  }
  return root;
}

/* ---------- Developer depth (15) ---------- */
const SAMPLE_CSV = 'name,city,price\nGlow Studio,Lahore,1500\n"Tea, Chai House",Karachi,300';
export const developerMega2: TextToolSpec[] = [
  mk('html-table-to-csv-converter', 'HTML Table to CSV Converter', 'Extract an HTML table into clean CSV.',
    ['html table to csv', 'table to csv'],
    [a('html', 'HTML table', '<table><tr><th>name</th><th>city</th></tr><tr><td>Glow Studio</td><td>Lahore</td></tr><tr><td>Tea House</td><td>Karachi</td></tr></table>')],
    ({ html }) => {
      const src = req(html, 'HTML');
      const rows = [...src.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((m) =>
        [...m[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map((c) =>
          unesc(c[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim()));
      const clean = rows.filter((r) => r.length);
      if (!clean.length) throw new Error('No <tr> rows with <td>/<th> cells found.');
      return out(toCsv(clean), `${clean.length} row(s), ${Math.max(...clean.map((r) => r.length))} column(s)`);
    }, 'Table rows and cells parsed, tags stripped, CSV quoted where needed'),
  mk('csv-to-html-table-converter', 'CSV to HTML Table Converter', 'Turn CSV into a semantic HTML table with header row.',
    ['csv to html table', 'csv table html'],
    [a('csv', 'CSV data', SAMPLE_CSV)],
    ({ csv }) => {
      const rows = parseCsv(req(csv, 'CSV'));
      const [head, ...body] = rows;
      const html = `<table>\n  <thead>\n    <tr>${head.map((c) => `<th>${esc(c)}</th>`).join('')}</tr>\n  </thead>\n  <tbody>\n${body.map((r) => `    <tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n')}\n  </tbody>\n</table>`;
      return out(html, `${body.length} body row(s) — first CSV row used as header`);
    }, 'First row becomes <thead>, values HTML-escaped'),
  mk('md-table-to-csv-converter', 'Markdown Table to CSV Converter', 'Convert a Markdown pipe table into CSV.',
    ['markdown table to csv', 'md table csv'],
    [a('md', 'Markdown table', '| name | city |\n| --- | --- |\n| Glow Studio | Lahore |\n| Tea House | Karachi |')],
    ({ md }) => {
      const rows = lines(md, 'Markdown table')
        .filter((l) => !/^\|?[\s:|-]+\|?$/.test(l) || !l.includes('-'))
        .map((l) => l.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
      const clean = rows.filter((r) => r.length > 1 || r[0]);
      if (clean.length < 1) throw new Error('No table rows found — use | cell | cell | format.');
      return out(toCsv(clean), `${clean.length} row(s) — separator row removed`);
    }, 'Pipe rows split, alignment separator dropped'),
  mk('csv-to-md-table-converter', 'CSV to Markdown Table Converter', 'Turn CSV into a GitHub-flavoured Markdown table.',
    ['csv to markdown table', 'csv md table'],
    [a('csv', 'CSV data', SAMPLE_CSV)],
    ({ csv }) => {
      const rows = parseCsv(req(csv, 'CSV'));
      const width = Math.max(...rows.map((r) => r.length));
      const norm = rows.map((r) => [...r, ...Array(width - r.length).fill('')].map((c) => c.replace(/\|/g, '\\|')));
      const md = [`| ${norm[0].join(' | ')} |`, `| ${Array(width).fill('---').join(' | ')} |`,
        ...norm.slice(1).map((r) => `| ${r.join(' | ')} |`)].join('\n');
      return out(md, `${rows.length - 1} body row(s), ${width} column(s)`);
    }, 'First row header, pipes escaped'),
  mk('json-to-properties-converter', 'JSON to Properties Converter', 'Flatten JSON into Java .properties key=value lines.',
    ['json to properties', 'properties file'],
    [a('json', 'JSON', '{\n  "app": { "name": "ToolKoraHub", "port": 8080 },\n  "debug": true\n}')],
    ({ json }) => out(flatJson(json).map(([k, v]) => `${k}=${v}`).join('\n'),
      'Nested keys flattened with dots — arrays use numeric suffixes'),
    'JSON flattened to dotted keys'),
  mk('properties-to-json-converter', 'Properties to JSON Converter', 'Turn .properties lines back into nested JSON.',
    ['properties to json', 'properties file json'],
    [a('props', '.properties content', 'app.name=ToolKoraHub\napp.port=8080\ndebug=true')],
    ({ props }) => {
      const pairs: [string, string][] = lines(props, 'Properties')
        .filter((l) => !l.startsWith('#') && !l.startsWith('!'))
        .map((l) => { const i = l.search(/[=:]/); if (i < 0) throw new Error(`Line has no = or :: "${l}"`);
          return [l.slice(0, i).trim(), l.slice(i + 1).trim()] as [string, string]; });
      if (!pairs.length) throw new Error('No key=value lines found.');
      return out(JSON.stringify(unflatten(pairs), null, 2), `${pairs.length} propert${pairs.length === 1 ? 'y' : 'ies'} — numbers/booleans typed`);
    }, 'Dotted keys unflattened, values typed'),
  mk('json-to-ini-converter', 'JSON to INI Converter', 'Turn a JSON object into INI sections and keys.',
    ['json to ini', 'ini file generator'],
    [a('json', 'JSON object', '{\n  "server": { "host": "localhost", "port": 8080 },\n  "owner": "Zainab Fatima"\n}')],
    ({ json }) => {
      const data = parseJson(json);
      if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error('Paste a JSON object.');
      const top: string[] = [], sections: string[] = [];
      for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
        if (v !== null && typeof v === 'object' && !Array.isArray(v)) {
          const acc: [string, string][] = []; flatten(v, '', acc);
          sections.push(`[${k}]\n${acc.map(([kk, vv]) => `${kk}=${vv}`).join('\n')}`);
        } else top.push(`${k}=${Array.isArray(v) ? v.join(',') : String(v ?? '')}`);
      }
      return out([...top, ...sections].join('\n\n'), 'Nested objects become [sections], deeper keys dotted');
    }, 'Objects to sections, scalars to keys'),
  mk('json-to-env-converter', 'JSON to ENV Converter', 'Flatten JSON into .env variables with UPPER_SNAKE names.',
    ['json to env', 'env file generator'],
    [a('json', 'JSON', '{\n  "database": { "url": "postgres://localhost/app" },\n  "port": 8080\n}')],
    ({ json }) => out(flatJson(json).map(([k, v]) =>
      `${k.replace(/[^a-zA-Z0-9]+/g, '_').replace(/([a-z])([A-Z])/g, '$1_$2').toUpperCase()}=${/[\s#]/.test(v) ? `"${v.replace(/"/g, '\\"')}"` : v}`).join('\n'),
      'Keep real secrets out of chat/tools — paste structure, fill secrets on your server'),
    'Keys upper-snaked, values quoted when needed'),
  mk('json-to-plist-converter', 'JSON to Plist Converter', 'Convert JSON to an Apple XML property list.',
    ['json to plist', 'plist generator'],
    [a('json', 'JSON', '{\n  "name": "ToolKoraHub",\n  "version": 3,\n  "free": true,\n  "tags": ["tools", "urdu"]\n}')],
    ({ json }) => {
      const render = (v: unknown, ind: string): string => {
        if (Array.isArray(v)) return `${ind}<array>\n${v.map((x) => render(x, ind + '  ')).join('\n')}\n${ind}</array>`;
        if (v !== null && typeof v === 'object')
          return `${ind}<dict>\n${Object.entries(v as Record<string, unknown>).map(([k, x]) => `${ind}  <key>${esc(k)}</key>\n${render(x, ind + '  ')}`).join('\n')}\n${ind}</dict>`;
        if (typeof v === 'boolean') return `${ind}<${v}/>`;
        if (typeof v === 'number') return Number.isInteger(v) ? `${ind}<integer>${v}</integer>` : `${ind}<real>${v}</real>`;
        return `${ind}<string>${esc(String(v ?? ''))}</string>`;
      };
      const body = render(parseJson(json), '');
      return out(`<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">\n<plist version="1.0">\n${body}\n</plist>`,
        'Valid XML plist — save as .plist');
    }, 'JSON types mapped to plist types'),
  mk('plist-to-json-converter', 'Plist to JSON Converter', 'Parse an XML plist (dict/array/string/number/bool) into JSON.',
    ['plist to json', 'plist parser'],
    [a('plist', 'XML plist', '<?xml version="1.0" encoding="UTF-8"?>\n<plist version="1.0">\n<dict>\n  <key>name</key>\n  <string>ToolKoraHub</string>\n  <key>version</key>\n  <integer>3</integer>\n  <key>free</key>\n  <true/>\n</dict>\n</plist>')],
    ({ plist }) => {
      const src = req(plist, 'Plist');
      let pos = src.indexOf('<dict>'); const arrPos = src.indexOf('<array>');
      if (pos < 0 && arrPos < 0) throw new Error('No <dict> or <array> found — paste an XML plist.');
      pos = pos < 0 ? arrPos : arrPos < 0 ? pos : Math.min(pos, arrPos);
      const parse = (): unknown => {
        const rest = src.slice(pos);
        const tag = rest.match(/^<(dict|array|string|integer|real|true|false|key)\s*\/?>/);
        if (!tag) throw new Error(`Cannot parse plist near: ${rest.slice(0, 40)}`);
        pos += tag[0].length;
        if (tag[1] === 'true') return true;
        if (tag[1] === 'false') return false;
        if (tag[1] === 'dict') {
          const obj: Record<string, unknown> = {};
          for (;;) {
            skipWs(); if (src.startsWith('</dict>', pos)) { pos += 7; return obj; }
            const key = String(parse()); skipWs(); obj[key] = parse();
          }
        }
        if (tag[1] === 'array') {
          const arr: unknown[] = [];
          for (;;) { skipWs(); if (src.startsWith('</array>', pos)) { pos += 8; return arr; } arr.push(parse()); }
        }
        const end = src.indexOf(`</${tag[1]}>`, pos);
        if (end < 0) throw new Error(`Missing </${tag[1]}>.`);
        const raw = unesc(src.slice(pos, end).trim()); pos = end + tag[1].length + 3;
        return tag[1] === 'integer' || tag[1] === 'real' ? Number(raw) : raw;
      };
      const skipWs = () => { while (pos < src.length && /\s/.test(src[pos])) pos++; };
      return out(JSON.stringify(parse(), null, 2), 'Binary plists are not supported — XML plist only');
    }, 'Recursive plist XML parser'),
  mk('xml-to-json-schema-converter', 'XML to JSON Schema Converter', 'Infer a JSON Schema (draft 2020-12) from an XML sample.',
    ['xml to json schema', 'json schema generator'],
    [a('xml', 'XML sample', '<product id="42"><name>Glow Serum</name><price>1499.5</price><inStock>true</inStock></product>')],
    ({ xml }) => {
      const src = req(xml, 'XML');
      interface Node { tag: string; attrs: Record<string, string>; children: Node[]; text: string }
      const stack: Node[] = []; let root: Node | null = null;
      const tokens = src.matchAll(/<(\/?)([A-Za-z_][\w.-]*)((?:\s+[\w.-]+="[^"]*")*)\s*(\/?)>|([^<]+)/g);
      for (const m of tokens) {
        if (m[5] !== undefined) { if (stack.length) stack[stack.length - 1].text += m[5]; continue; }
        if (m[1] === '/') { const node = stack.pop(); if (!node || node.tag !== m[2]) throw new Error(`Mismatched closing tag </${m[2]}>.`); if (!stack.length) root = node; continue; }
        const attrs: Record<string, string> = {};
        for (const am of m[3].matchAll(/([\w.-]+)="([^"]*)"/g)) attrs[am[1]] = am[2];
        const node: Node = { tag: m[2], attrs, children: [], text: '' };
        if (stack.length) stack[stack.length - 1].children.push(node);
        if (m[4] === '/') { if (!stack.length) root = node; } else stack.push(node);
      }
      if (!root) throw new Error('No complete XML element found.');
      const typeOf = (s: string) => /^-?\d+$/.test(s.trim()) ? 'integer' : /^-?\d*\.\d+$/.test(s.trim()) ? 'number' : /^(true|false)$/.test(s.trim()) ? 'boolean' : 'string';
      const schema = (node: Node): Record<string, unknown> => {
        const props: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(node.attrs)) props[`@${k}`] = { type: typeOf(v) };
        const groups = new Map<string, Node[]>();
        node.children.forEach((c) => groups.set(c.tag, [...(groups.get(c.tag) ?? []), c]));
        for (const [tag, group] of groups)
          props[tag] = group.length > 1 ? { type: 'array', items: schema(group[0]) } : schema(group[0]);
        if (!Object.keys(props).length) return { type: typeOf(node.text || '') };
        return { type: 'object', properties: props, required: Object.keys(props) };
      };
      return out(JSON.stringify({ $schema: 'https://json-schema.org/draft/2020-12/schema', title: root.tag, ...schema(root) }, null, 2),
        'Inferred from one sample — attributes prefixed @, repeated tags become arrays');
    }, 'XML tree walked, value types inferred'),
  mk('css-to-tailwind-converter', 'CSS to Tailwind Converter', 'Map common CSS declarations to Tailwind utility classes.',
    ['css to tailwind', 'tailwind classes'],
    [a('css', 'CSS declarations', 'display: flex;\njustify-content: center;\nalign-items: center;\npadding: 16px;\nfont-weight: 700;\ncolor: #14532d;\nborder-radius: 8px;')],
    ({ css }) => {
      const spacing = (v: string) => { const n = parseFloat(v); return v.endsWith('px') && n % 4 === 0 ? String(n / 4) : `[${v.replace(/\s/g, '_')}]`; };
      const map: Record<string, (v: string) => string | null> = {
        display: (v) => ({ flex: 'flex', block: 'block', 'inline-block': 'inline-block', grid: 'grid', none: 'hidden', inline: 'inline' }[v] ?? null),
        'justify-content': (v) => `justify-${({ center: 'center', 'space-between': 'between', 'flex-start': 'start', 'flex-end': 'end', 'space-around': 'around' } as Record<string, string>)[v] ?? v}`,
        'align-items': (v) => `items-${({ center: 'center', 'flex-start': 'start', 'flex-end': 'end', stretch: 'stretch' } as Record<string, string>)[v] ?? v}`,
        'flex-direction': (v) => (v === 'column' ? 'flex-col' : v === 'row' ? 'flex-row' : `flex-${v}`),
        padding: (v) => `p-${spacing(v)}`, margin: (v) => `m-${spacing(v)}`,
        'padding-top': (v) => `pt-${spacing(v)}`, 'padding-bottom': (v) => `pb-${spacing(v)}`,
        'padding-left': (v) => `pl-${spacing(v)}`, 'padding-right': (v) => `pr-${spacing(v)}`,
        'margin-top': (v) => `mt-${spacing(v)}`, 'margin-bottom': (v) => `mb-${spacing(v)}`,
        gap: (v) => `gap-${spacing(v)}`, width: (v) => `w-${v === '100%' ? 'full' : spacing(v)}`,
        height: (v) => `h-${v === '100%' ? 'full' : spacing(v)}`,
        'font-weight': (v) => ({ '400': 'font-normal', '500': 'font-medium', '600': 'font-semibold', '700': 'font-bold', bold: 'font-bold' } as Record<string, string>)[v] ?? `font-[${v}]`,
        'font-size': (v) => `text-[${v}]`, color: (v) => `text-[${v}]`,
        'background-color': (v) => `bg-[${v}]`, background: (v) => `bg-[${v}]`,
        'border-radius': (v) => ({ '4px': 'rounded', '8px': 'rounded-lg', '12px': 'rounded-xl', '16px': 'rounded-2xl', '9999px': 'rounded-full' } as Record<string, string>)[v] ?? `rounded-[${v}]`,
        'text-align': (v) => `text-${v}`, position: (v) => v,
        'line-height': (v) => `leading-[${v}]`, 'letter-spacing': (v) => `tracking-[${v}]`,
      };
      const classes: string[] = [], unmapped: string[] = [];
      for (const decl of req(css, 'CSS').split(';')) {
        const i = decl.indexOf(':'); if (i < 0) continue;
        const prop = decl.slice(0, i).trim().toLowerCase(), val = decl.slice(i + 1).trim();
        if (!prop || !val) continue;
        const cls = map[prop]?.(val);
        if (cls) classes.push(cls); else unmapped.push(`${prop}: ${val}`);
      }
      if (!classes.length && !unmapped.length) throw new Error('Paste declarations like "display: flex; padding: 16px;".');
      return out(`class="${classes.join(' ')}"${unmapped.length ? `\n\nNo direct utility (keep as CSS / arbitrary):\n${unmapped.join('\n')}` : ''}`,
        `${classes.length} mapped, ${unmapped.length} unmapped — arbitrary values use Tailwind [] syntax`);
    }, 'Declaration mapping table with arbitrary-value fallback'),
  mk('user-agent-checker', 'User Agent Checker', 'Parse a user-agent string into browser, engine, OS and device.',
    ['user agent checker', 'user agent parser', 'ua checker'],
    [a('ua', 'User-agent string', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')],
    ({ ua }) => out(parseUa(req(ua, 'User agent')).join('\n'),
      'Pattern-based parsing — spoofed UAs report what they claim'),
    'Browser/engine/OS/device pattern matching'),
  mk('fake-address-generator', 'Fake Address Generator', 'Generate clearly-fake test addresses for forms and QA.',
    ['fake address generator', 'test address'],
    [f('count', 'How many (1–20)', 5), t('country', 'Country label', 'Pakistan')],
    ({ count, country }) => {
      const n = Math.min(20, Math.max(1, Math.floor(Number(count) || 5)));
      const streets = ['Rose Street', 'Canal Road', 'University Road', 'Garden Town', 'Main Boulevard', 'Lake City Road'];
      const cities = ['Lahore', 'Karachi', 'Islamabad', 'Faisalabad', 'Multan', 'Peshawar'];
      const rows = Array.from({ length: n }, () => {
        const num = 1 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900);
        const zip = 10000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 89999);
        return `House ${num}, ${pick(streets)}, ${pick(cities)} ${zip}, ${req(country, 'Country')}`;
      });
      return out(rows.join('\n'), 'TEST DATA ONLY — invented addresses, never use for real deliveries or identity');
    }, 'Crypto-random test addresses'),
  mk('openapi-validator', 'OpenAPI Validator', 'Check an OpenAPI 3.x JSON document for required structure.',
    ['openapi validator', 'swagger validator'],
    [a('doc', 'OpenAPI JSON', '{\n  "openapi": "3.0.3",\n  "info": { "title": "ToolKoraHub API", "version": "1.0.0" },\n  "paths": {\n    "/tools": { "get": { "responses": { "200": { "description": "OK" } } } }\n  }\n}')],
    ({ doc }) => {
      const data = parseJson(doc, 'OpenAPI JSON') as Record<string, unknown>;
      const errors: string[] = [], warnings: string[] = [];
      if (typeof data.openapi !== 'string' || !/^3\.\d+\.\d+$/.test(data.openapi)) errors.push('openapi must be a 3.x version string, e.g. "3.0.3".');
      const info = data.info as Record<string, unknown> | undefined;
      if (!info || typeof info.title !== 'string' || !info.title) errors.push('info.title is required.');
      if (!info || typeof info.version !== 'string' || !info.version) errors.push('info.version is required.');
      const paths = data.paths as Record<string, Record<string, unknown>> | undefined;
      if (!paths || typeof paths !== 'object' || !Object.keys(paths).length) errors.push('paths must contain at least one path.');
      let ops = 0;
      for (const [path, item] of Object.entries(paths ?? {})) {
        if (!path.startsWith('/')) errors.push(`Path "${path}" must start with /.`);
        for (const method of ['get', 'post', 'put', 'patch', 'delete']) {
          const op = item?.[method] as Record<string, unknown> | undefined;
          if (!op) continue;
          ops++;
          const responses = op.responses as Record<string, unknown> | undefined;
          if (!responses || !Object.keys(responses).length) errors.push(`${method.toUpperCase()} ${path} has no responses.`);
          else for (const [code, resp] of Object.entries(responses))
            if (!(resp as Record<string, unknown>)?.description) warnings.push(`${method.toUpperCase()} ${path} response ${code} has no description.`);
        }
      }
      if (!ops && paths) warnings.push('No operations (get/post/…) found under paths.');
      return out(errors.length
        ? `INVALID — ${errors.length} error(s):\n${errors.map((e) => `✗ ${e}`).join('\n')}${warnings.length ? `\n\nWarnings:\n${warnings.map((w) => `! ${w}`).join('\n')}` : ''}`
        : `VALID structure — OpenAPI ${String(data.openapi)}, ${Object.keys(paths ?? {}).length} path(s), ${ops} operation(s)${warnings.length ? `\n\nWarnings:\n${warnings.map((w) => `! ${w}`).join('\n')}` : ''}`,
        'Structural check of JSON documents — full spec validation needs a dedicated linter');
    }, 'Required fields, paths, operations and responses checked'),
];
function parseUa(ua: string): string[] {
  const browser = /Edg\/([\d.]+)/.exec(ua) ? `Microsoft Edge ${/Edg\/([\d.]+)/.exec(ua)![1]}`
    : /OPR\/([\d.]+)/.exec(ua) ? `Opera ${/OPR\/([\d.]+)/.exec(ua)![1]}`
    : /Firefox\/([\d.]+)/.exec(ua) ? `Firefox ${/Firefox\/([\d.]+)/.exec(ua)![1]}`
    : /Chrome\/([\d.]+)/.exec(ua) ? `Chrome ${/Chrome\/([\d.]+)/.exec(ua)![1]}`
    : /Version\/([\d.]+).*Safari/.exec(ua) ? `Safari ${/Version\/([\d.]+)/.exec(ua)![1]}`
    : 'Unknown browser';
  const engine = /AppleWebKit/.test(ua) ? 'WebKit/Blink' : /Gecko\//.test(ua) ? 'Gecko' : 'Unknown';
  const os = /Windows NT 10/.test(ua) ? 'Windows 10/11' : /Windows NT/.test(ua) ? 'Windows'
    : /Android ([\d.]+)/.exec(ua) ? `Android ${/Android ([\d.]+)/.exec(ua)![1]}`
    : /iPhone OS ([\d_]+)/.exec(ua) ? `iOS ${/iPhone OS ([\d_]+)/.exec(ua)![1].replace(/_/g, '.')}`
    : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown OS';
  const device = /Mobile|iPhone|Android.*Mobile/.test(ua) ? 'Mobile' : /iPad|Tablet/.test(ua) ? 'Tablet' : 'Desktop';
  return [`Browser: ${browser}`, `Engine: ${engine}`, `OS: ${os}`, `Device: ${device}`];
}

/* ---------- File depth (15) ---------- */
type FF = FileToolSpec['fields'][number];
const ft = (name: string, labelEn: string, def: string): FF => ({ name, labelEn, kind: 'text', defaultValue: def });
const fa = (name: string, labelEn: string, def: string): FF => ({ name, labelEn, kind: 'textarea', defaultValue: def });
const enc = new TextEncoder(); const dec = new TextDecoder();
function fmk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: FF[],
  run: FileToolSpec['run'], opts: Partial<FileToolSpec> = {}): FileToolSpec {
  return { slug, titleEn, summaryEn, keywords, fields, run,
    methodText: 'File processed in your browser — 0 bytes uploaded', ...opts };
}
const dlBytes = (bytes: Uint8Array, name: string, mime: string, result: string, detail: string) =>
  ({ formattedResult: result, detailText: detail, downloadBytes: bytes, downloadName: name, downloadMime: mime });
const dlText = (text: string, name: string, mime: string, result: string, detail: string) =>
  dlBytes(enc.encode(text), name, mime, result, detail);
const baseName = (n: string) => n.replace(/[/\\]/g, '_').replace(/\.[^/.]+$/, '') || 'file';

function tarCreate(name: string, bytes: Uint8Array): Uint8Array {
  const header = new Uint8Array(512);
  const put = (off: number, s: string, len: number) => header.set(enc.encode(s.slice(0, len)), off);
  put(0, name.slice(0, 100), 100);
  put(100, '0000644\0', 8); put(108, '0000000\0', 8); put(116, '0000000\0', 8);
  put(124, bytes.length.toString(8).padStart(11, '0') + ' ', 12);
  put(136, Math.floor(Date.now() / 1000).toString(8).padStart(11, '0') + ' ', 12);
  header.fill(0x20, 148, 156);
  header[156] = 0x30; // regular file
  put(257, 'ustar\0', 6); put(263, '00', 2);
  let sum = 0; header.forEach((b) => { sum += b; });
  put(148, sum.toString(8).padStart(6, '0') + '\0 ', 8);
  const padded = new Uint8Array(Math.ceil(bytes.length / 512) * 512);
  padded.set(bytes);
  const outBytes = new Uint8Array(512 + padded.length + 1024);
  outBytes.set(header, 0); outBytes.set(padded, 512);
  return outBytes;
}
function tarList(bytes: Uint8Array): { name: string; bytes: Uint8Array }[] {
  const entries: { name: string; bytes: Uint8Array }[] = [];
  let off = 0;
  while (off + 512 <= bytes.length) {
    const header = bytes.subarray(off, off + 512);
    if (header.every((b) => b === 0)) break;
    const name = dec.decode(header.subarray(0, 100)).replace(/\0.*$/, '');
    const prefix = dec.decode(header.subarray(345, 500)).replace(/\0.*$/, '');
    const size = parseInt(dec.decode(header.subarray(124, 136)).replace(/[^0-7]/g, '') || '0', 8);
    if (!name || Number.isNaN(size)) throw new Error('That does not look like a tar archive.');
    const type = String.fromCharCode(header[156] || 0x30);
    if (type === '0' || type === '\0')
      entries.push({ name: prefix ? `${prefix}/${name}` : name, bytes: bytes.slice(off + 512, off + 512 + size) });
    off += 512 + Math.ceil(size / 512) * 512;
  }
  if (!entries.length) throw new Error('No files found in that tar archive.');
  return entries;
}
async function gzipTransform(bytes: Uint8Array, mode: 'gzip' | 'gunzip'): Promise<Uint8Array> {
  const stream = mode === 'gzip' ? new CompressionStream('gzip') : new DecompressionStream('gzip');
  const buf = await new Response(new Blob([bytes as BlobPart]).stream().pipeThrough(stream)).arrayBuffer();
  return new Uint8Array(buf);
}
const rtfEscape = (s: string) => s.replace(/\\/g, '\\\\').replace(/\{/g, '\\{').replace(/\}/g, '\\}')
  .split('').map((c) => (c.charCodeAt(0) > 127 ? `\\u${c.charCodeAt(0) > 32767 ? c.charCodeAt(0) - 65536 : c.charCodeAt(0)}?` : c)).join('');
const toRtf = (text: string) =>
  `{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Arial;}}\\f0\\fs24 ${text.split('\n').map(rtfEscape).join('\\par\n')}}`;
function rtfToText(rtf: string): string {
  if (!rtf.includes('\\rtf')) throw new Error('That does not look like RTF — it should start with {\\rtf1.');
  let s = rtf.replace(/\{\\\*[^}]*\}/g, '')
    .replace(/\{\\fonttbl[^}]*\}/g, '').replace(/\{\\colortbl[^}]*\}/g, '')
    .replace(/\\u(-?\d+)\??/g, (_, n: string) => String.fromCharCode(Number(n) < 0 ? Number(n) + 65536 : Number(n)))
    .replace(/\\par[d]?\b/g, '\n').replace(/\\line\b/g, '\n').replace(/\\tab\b/g, '\t')
    .replace(/\\'[0-9a-fA-F]{2}/g, (m) => String.fromCharCode(parseInt(m.slice(2), 16)))
    .replace(/\\[a-zA-Z]+-?\d*\s?/g, '').replace(/[{}]/g, '')
    .replace(/\\\\/g, '\\');
  s = s.split('\n').map((l) => l.trim()).filter((l, i, arr) => l || (i > 0 && arr[i - 1])).join('\n').trim();
  if (!s) throw new Error('No readable text found in that RTF.');
  return s;
}
const SAMPLE_RTF = '{\\rtf1\\ansi\\deff0 {\\fonttbl {\\f0 Arial;}}\\f0\\fs24 Hello from ToolKoraHub\\par\\par Made by Zainab Fatima}';
const rtfInput = (slug: string, title: string, ext: string, mime: string,
  convert: (text: string) => string, note: string): FileToolSpec =>
  fmk(slug, title, `Convert RTF content to ${ext.toUpperCase()} in your browser.`,
    [title.toLowerCase(), 'rtf converter'],
    [fa('rtf', 'RTF content', SAMPLE_RTF)],
    (c) => { const text = rtfToText(req(c.values.rtf, 'RTF')); const converted = convert(text);
      return dlText(converted, `converted.${ext}`, mime, converted.slice(0, 2000), note); },
    { noFile: true });
const toRtfTool = (slug: string, title: string, label: string, sample: string,
  prepare: (src: string) => string, note: string): FileToolSpec =>
  fmk(slug, title, `Convert ${label} into a downloadable RTF document.`,
    [title.toLowerCase(), 'rtf converter'],
    [fa('src', label, sample)],
    (c) => { const text = prepare(req(c.values.src, label));
      return dlText(toRtf(text), 'converted.rtf', 'application/rtf', `RTF ready — ${text.length} characters of text`, note); },
    { noFile: true });

export const fileMega2: FileToolSpec[] = [
  fmk('tar-file-creator', 'TAR File Creator', 'Wrap a file into a real ustar .tar archive.',
    ['tar file creator', 'create tar'],
    [],
    (c) => { const tar = tarCreate(c.fileName.replace(/[/\\]/g, '_') || 'file', c.bytes);
      return dlBytes(tar, `${baseName(c.fileName)}.tar`, 'application/x-tar',
        `TAR archive ready — ${tar.length.toLocaleString()} bytes`, `Contains ${c.fileName} (${c.bytes.length.toLocaleString()} bytes), ustar format`); }),
  fmk('gz-file-compressor', 'GZ File Compressor', 'Compress a file to .gz with real gzip.',
    ['gz compressor', 'gzip file'],
    [],
    async (c) => { const gz = await gzipTransform(c.bytes, 'gzip');
      return dlBytes(gz, `${c.fileName}.gz`, 'application/gzip',
        `Gzip ready — ${c.bytes.length.toLocaleString()} → ${gz.length.toLocaleString()} bytes`,
        c.bytes.length ? `${Math.round((1 - gz.length / c.bytes.length) * 100)}% smaller` : 'Empty file'); }),
  fmk('ungzip-files-online', 'Ungzip Files Online', 'Decompress a .gz file back to its original bytes.',
    ['ungzip', 'extract gz'],
    [],
    async (c) => { let raw: Uint8Array;
      try { raw = await gzipTransform(c.bytes, 'gunzip'); }
      catch { throw new Error('That file is not valid gzip data.'); }
      return dlBytes(raw, c.fileName.replace(/\.gz$/i, '') || 'extracted', 'application/octet-stream',
        `Extracted — ${raw.length.toLocaleString()} bytes`, 'Original bytes restored exactly'); }),
  fmk('untar-files-online', 'Untar Files Online', 'Extract a .tar archive into a ZIP of its files.',
    ['untar', 'extract tar'],
    [],
    (c) => { const entries = tarList(c.bytes);
      return dlBytes(zipStore(entries), `${baseName(c.fileName)}-extracted.zip`, 'application/zip',
        `Extracted ${entries.length} file(s):\n${entries.map((e) => `${e.name} (${e.bytes.length.toLocaleString()} bytes)`).join('\n')}`,
        'Download is a ZIP containing every file from the tar'); }),
  toRtfTool('txt-to-rtf-converter', 'TXT to RTF Converter', 'Plain text',
    'Hello from ToolKoraHub\n\nMade by Zainab Fatima', (s) => s, 'Arial 12pt RTF — opens in Word/WordPad/LibreOffice'),
  rtfInput('rtf-to-txt-converter', 'RTF to TXT Converter', 'txt', 'text/plain', (x) => x, 'Plain text extracted, formatting removed'),
  rtfInput('rtf-to-html-converter', 'RTF to HTML Converter', 'html', 'text/html',
    (x) => `<!DOCTYPE html>\n<html lang="en">\n<head><meta charset="utf-8"><title>Converted document</title></head>\n<body>\n${x.split(/\n{2,}/).map((p) => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('\n')}\n</body>\n</html>`,
    'Paragraphs preserved — rich RTF styling is simplified'),
  rtfInput('rtf-to-md-converter', 'RTF to MD Converter', 'md', 'text/markdown', (x) => x, 'Markdown text — paragraphs preserved'),
  toRtfTool('md-to-rtf-converter', 'MD to RTF Converter', 'Markdown',
    '# Hello ToolKoraHub\n\nThis is **bold** text.\n\n- First point\n- Second point',
    (s) => s.replace(/^#{1,6}\s+/gm, '').replace(/\*\*([^*]+)\*\*/g, '$1').replace(/\*([^*]+)\*/g, '$1')
      .replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'),
    'Markdown markers stripped, text kept in RTF'),
  toRtfTool('html-to-rtf-converter', 'HTML to RTF Converter', 'HTML',
    '<h1>Hello ToolKoraHub</h1><p>Made by <b>Zainab Fatima</b>.</p>',
    (s) => unesc(s.replace(/<br\s*\/?>/gi, '\n').replace(/<\/(p|h[1-6]|li|div)>/gi, '\n').replace(/<[^>]+>/g, ''))
      .split('\n').map((l) => l.trim()).filter(Boolean).join('\n'),
    'Tags stripped, block breaks kept'),
  toRtfTool('csv-to-rtf-converter', 'CSV to RTF Converter', 'CSV data', SAMPLE_CSV,
    (s) => parseCsv(s).map((r) => r.join('\t')).join('\n'), 'Rows tab-separated in RTF — paste into a table if needed'),
  toRtfTool('json-to-rtf-converter', 'JSON to RTF Converter', 'JSON',
    '{\n  "name": "ToolKoraHub",\n  "owner": "Zainab Fatima",\n  "free": true\n}',
    (s) => JSON.stringify(parseJson(s), null, 2), 'Pretty-printed JSON inside RTF'),
  fmk('file-organizer', 'File Organizer', 'Plan folders for a list of file names, grouped by type.',
    ['file organizer', 'organize files'],
    [fa('names', 'File names, one per line', 'photo.jpg\ninvoice.pdf\nnotes.docx\nsong.mp3\nlogo.png\nbudget.xlsx\nvideo.mp4\nscript.js')],
    (c) => {
      const groups: Record<string, string> = {
        Images: 'jpg jpeg png gif webp svg bmp ico', Documents: 'pdf doc docx txt md rtf odt',
        Spreadsheets: 'xls xlsx csv ods', Audio: 'mp3 wav ogg flac m4a', Video: 'mp4 mkv mov webm avi',
        Archives: 'zip tar gz rar 7z', Code: 'js ts tsx jsx py html css json java c cpp php rb go rs',
        Presentations: 'ppt pptx odp',
      };
      const byFolder = new Map<string, string[]>();
      for (const name of lines(c.values.names, 'File names')) {
        const ext = (name.match(/\.([^/.]+)$/)?.[1] ?? '').toLowerCase();
        const folder = Object.entries(groups).find(([, exts]) => exts.split(' ').includes(ext))?.[0] ?? 'Other';
        byFolder.set(folder, [...(byFolder.get(folder) ?? []), name]);
      }
      const plan = [...byFolder.entries()].sort().map(([folder, files]) =>
        `${folder}/\n${files.map((x) => `  ${x}`).join('\n')}`).join('\n\n');
      return dlText(plan, 'file-organizer-plan.txt', 'text/plain', plan,
        `${lines(c.values.names, 'File names').length} file(s) into ${byFolder.size} folder(s) — plan only, nothing moved`);
    }, { noFile: true }),
  fmk('file-icon-generator', 'File Icon Generator', 'Make a file-type icon SVG with your extension and colour.',
    ['file icon generator', 'file icon'],
    [ft('ext', 'Extension (pdf, doc, zip…)', 'PDF'), ft('colour', 'Colour (hex)', '#b91c1c')],
    (c) => {
      const ext = req(c.values.ext, 'Extension').replace(/^\./, '').toUpperCase().slice(0, 5);
      const colour = req(c.values.colour, 'Colour');
      if (!/^#[0-9a-fA-F]{6}$/.test(colour)) throw new Error('Colour must be hex like #b91c1c.');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="240" viewBox="0 0 200 240">\n  <path d="M30 10h90l50 50v170H30z" fill="#ffffff" stroke="${colour}" stroke-width="6"/>\n  <path d="M120 10v50h50" fill="none" stroke="${colour}" stroke-width="6"/>\n  <rect x="30" y="150" width="140" height="46" fill="${colour}"/>\n  <text x="100" y="182" text-anchor="middle" font-family="Arial" font-size="30" font-weight="bold" fill="#ffffff">${esc(ext)}</text>\n</svg>`;
      return dlText(svg, `file-icon-${ext.toLowerCase()}.svg`, 'image/svg+xml', `${ext} file icon ready — SVG download below`, 'Scales to any size');
    }, { noFile: true }),
  fmk('folder-icon-maker', 'Folder Icon Maker', 'Make a labelled folder icon SVG in your colour.',
    ['folder icon maker', 'folder icon'],
    [ft('label', 'Folder label', 'Projects'), ft('colour', 'Colour (hex)', '#d4a017')],
    (c) => {
      const label = req(c.values.label, 'Label');
      const colour = req(c.values.colour, 'Colour');
      if (!/^#[0-9a-fA-F]{6}$/.test(colour)) throw new Error('Colour must be hex like #d4a017.');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="240" viewBox="0 0 320 240">\n  <path d="M20 60a14 14 0 0 1 14-14h86l26 30h140a14 14 0 0 1 14 14v110a14 14 0 0 1-14 14H34a14 14 0 0 1-14-14z" fill="${colour}"/>\n  <text x="160" y="155" text-anchor="middle" font-family="Arial" font-size="34" font-weight="bold" fill="#ffffff">${esc(label)}</text>\n</svg>`;
      return dlText(svg, 'folder-icon.svg', 'image/svg+xml', `Folder icon "${label}" ready — SVG download below`, 'Scales to any size');
    }, { noFile: true }),
];

/* ---------- Subtitle conversions (10, audio/video category) ---------- */
interface Cue { start: number; end: number; text: string }
const ACAT = { slug: 'audio-video-utilities', categoryId: 'cat-audio-video-utilities', filterGroup: 'audio-video-utilities', categoryName: AUDIO_VIDEO_UTILITIES_CATEGORY };
function parseClock(s: string): number {
  const m = s.trim().match(/(?:(\d+):)?(\d{1,2}):(\d{2})[,.](\d{1,3})/);
  if (!m) throw new Error(`Bad timestamp: ${s}`);
  return Number(m[1] ?? 0) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4].padEnd(3, '0')) / 1000;
}
function fmtClock(sec: number, sep: ',' | '.'): string {
  const ms = Math.round(sec * 1000);
  const h = Math.floor(ms / 3600000), mi = Math.floor(ms % 3600000 / 60000),
    s = Math.floor(ms % 60000 / 1000), milli = ms % 1000;
  return `${String(h).padStart(2, '0')}:${String(mi).padStart(2, '0')}:${String(s).padStart(2, '0')}${sep}${String(milli).padStart(3, '0')}`;
}
function parseSrtLike(src: string): Cue[] {
  const cues: Cue[] = [];
  for (const block of src.replace(/\r\n?/g, '\n').split(/\n{2,}/)) {
    const ls = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const ti = ls.findIndex((l) => l.includes('-->'));
    if (ti < 0) continue;
    const [start, end] = ls[ti].split('-->').map((x) => parseClock(x.trim().split(' ')[0]));
    const text = ls.slice(ti + 1).join('\n').replace(/<[^>]+>/g, '');
    if (text) cues.push({ start, end, text });
  }
  if (!cues.length) throw new Error('No cues found — check the subtitle format.');
  return cues;
}
function parseAss(src: string): Cue[] {
  const cues: Cue[] = [];
  for (const line of src.split('\n')) {
    if (!line.startsWith('Dialogue:')) continue;
    const parts = line.slice(9).split(',');
    if (parts.length < 10) continue;
    cues.push({ start: parseClock(parts[1]), end: parseClock(parts[2]),
      text: parts.slice(9).join(',').replace(/\{[^}]*\}/g, '').replace(/\\N/g, '\n').trim() });
  }
  if (!cues.length) throw new Error('No Dialogue lines found in that ASS/SSA file.');
  return cues;
}
function parseSbv(src: string): Cue[] {
  const cues: Cue[] = [];
  for (const block of src.replace(/\r\n?/g, '\n').split(/\n{2,}/)) {
    const ls = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (!ls.length || !ls[0].includes(',')) continue;
    const [start, end] = ls[0].split(',').map((x) => parseClock(x));
    const text = ls.slice(1).join('\n');
    if (text) cues.push({ start, end, text });
  }
  if (!cues.length) throw new Error('No SBV cues found — format is H:MM:SS.mmm,H:MM:SS.mmm then text.');
  return cues;
}
function parseTtml(src: string): Cue[] {
  const cues: Cue[] = [];
  for (const m of src.matchAll(/<p[^>]*begin="([^"]+)"[^>]*end="([^"]+)"[^>]*>([\s\S]*?)<\/p>/g))
    cues.push({ start: parseClock(m[1]), end: parseClock(m[2]),
      text: unesc(m[3].replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')).trim() });
  if (!cues.length) throw new Error('No <p begin= end=> cues found in that TTML.');
  return cues;
}
const toSrt = (cues: Cue[]) => cues.map((c, i) => `${i + 1}\n${fmtClock(c.start, ',')} --> ${fmtClock(c.end, ',')}\n${c.text}`).join('\n\n') + '\n';
const toVtt = (cues: Cue[]) => 'WEBVTT\n\n' + cues.map((c) => `${fmtClock(c.start, '.')} --> ${fmtClock(c.end, '.')}\n${c.text}`).join('\n\n') + '\n';
const assClock = (sec: number) => fmtClock(sec, '.').slice(1, -1);
const toAss = (cues: Cue[]) => `[Script Info]\nTitle: ToolKoraHub subtitles\nScriptType: v4.00+\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\nStyle: Default,Arial,20,&H00FFFFFF,&H0000FFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,2,0,2,10,10,10,1\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n${cues.map((c) => `Dialogue: 0,${assClock(c.start)},${assClock(c.end)},Default,,0,0,0,,${c.text.replace(/\n/g, '\\N')}`).join('\n')}\n`;
const toSbv = (cues: Cue[]) => cues.map((c) => `${fmtClock(c.start, '.')},${fmtClock(c.end, '.')}\n${c.text}`).join('\n\n') + '\n';
const toTtml = (cues: Cue[]) => `<?xml version="1.0" encoding="UTF-8"?>\n<tt xmlns="http://www.w3.org/ns/ttml"><body><div>\n${cues.map((c) => `<p begin="${fmtClock(c.start, '.')}" end="${fmtClock(c.end, '.')}">${esc(c.text).replace(/\n/g, '<br/>')}</p>`).join('\n')}\n</div></body></tt>\n`;
const SAMPLE_SRT = '1\n00:00:01,000 --> 00:00:04,000\nAssalam-o-Alaikum, welcome to ToolKoraHub.\n\n2\n00:00:05,000 --> 00:00:08,500\nToday we convert subtitles.\n';
const SAMPLE_VTT = 'WEBVTT\n\n00:00:01.000 --> 00:00:04.000\nAssalam-o-Alaikum, welcome to ToolKoraHub.\n\n00:00:05.000 --> 00:00:08.500\nToday we convert subtitles.\n';
const SAMPLE_ASS = '[Script Info]\nTitle: Sample\nScriptType: v4.00+\n\n[Events]\nFormat: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\nDialogue: 0,0:00:01.00,0:00:04.00,Default,,0,0,0,,Assalam-o-Alaikum, welcome to ToolKoraHub.\nDialogue: 0,0:00:05.00,0:00:08.50,Default,,0,0,0,,Today we convert subtitles.\n';
const SAMPLE_SBV = '0:00:01.000,0:00:04.000\nAssalam-o-Alaikum, welcome to ToolKoraHub.\n\n0:00:05.000,0:00:08.500\nToday we convert subtitles.\n';
const SAMPLE_TTML = '<?xml version="1.0" encoding="UTF-8"?>\n<tt xmlns="http://www.w3.org/ns/ttml"><body><div>\n<p begin="00:00:01.000" end="00:00:04.000">Assalam-o-Alaikum, welcome to ToolKoraHub.</p>\n<p begin="00:00:05.000" end="00:00:08.500">Today we convert subtitles.</p>\n</div></body></tt>';
function subTool(slug: string, title: string, fromLabel: string, sample: string,
  parse: (src: string) => Cue[], render: (cues: Cue[]) => string, ext: string, mime: string): FileToolSpec {
  return fmk(slug, title, `Convert ${title.replace(' Converter', '')} subtitles with timings preserved.`,
    [title.toLowerCase(), 'subtitle converter', 'subtitles badlo'],
    [fa('subs', fromLabel, sample)],
    (c) => { const cues = parse(req(c.values.subs, fromLabel)); const text = render(cues);
      return dlText(text, `subtitles.${ext}`, mime, text.slice(0, 2000), `${cues.length} cue(s) converted — download below`); },
    { noFile: true, category: ACAT });
}
export const subtitleMega: FileToolSpec[] = [
  subTool('srt-to-ass-converter', 'SRT to ASS Converter', 'SRT subtitles', SAMPLE_SRT, parseSrtLike, toAss, 'ass', 'text/plain'),
  subTool('srt-to-sbv-converter', 'SRT to SBV Converter', 'SRT subtitles', SAMPLE_SRT, parseSrtLike, toSbv, 'sbv', 'text/plain'),
  subTool('srt-to-ttml-converter', 'SRT to TTML Converter', 'SRT subtitles', SAMPLE_SRT, parseSrtLike, toTtml, 'ttml', 'application/ttml+xml'),
  subTool('vtt-to-ass-converter', 'VTT to ASS Converter', 'WebVTT subtitles', SAMPLE_VTT, parseSrtLike, toAss, 'ass', 'text/plain'),
  subTool('vtt-to-sbv-converter', 'VTT to SBV Converter', 'WebVTT subtitles', SAMPLE_VTT, parseSrtLike, toSbv, 'sbv', 'text/plain'),
  subTool('ass-to-srt-converter', 'ASS to SRT Converter', 'ASS subtitles', SAMPLE_ASS, parseAss, toSrt, 'srt', 'application/x-subrip'),
  subTool('ass-to-vtt-converter', 'ASS to VTT Converter', 'ASS subtitles', SAMPLE_ASS, parseAss, toVtt, 'vtt', 'text/vtt'),
  subTool('sbv-to-srt-converter', 'SBV to SRT Converter', 'SBV subtitles', SAMPLE_SBV, parseSbv, toSrt, 'srt', 'application/x-subrip'),
  subTool('ttml-to-srt-converter', 'TTML to SRT Converter', 'TTML subtitles', SAMPLE_TTML, parseTtml, toSrt, 'srt', 'application/x-subrip'),
  fmk('sub-to-srt-converter', 'SUB to SRT Converter', 'Convert MicroDVD .sub frame timings to SRT using your frame rate.',
    ['sub to srt', 'microdvd converter', 'subtitle converter'],
    [fa('subs', 'MicroDVD SUB content', '{25}{100}Assalam-o-Alaikum, welcome to ToolKoraHub.\n{125}{212}Today we convert subtitles.'),
     { name: 'fps', labelEn: 'Frame rate (fps)', kind: 'number', defaultValue: 25 }],
    (c) => {
      const fps = Number(c.values.fps);
      if (!Number.isFinite(fps) || fps <= 0 || fps > 240) throw new Error('Frame rate must be between 1 and 240.');
      const cues: Cue[] = [];
      for (const line of lines(c.values.subs, 'SUB content')) {
        const m = line.match(/^\{(\d+)\}\{(\d+)\}(.*)$/);
        if (!m) continue;
        cues.push({ start: Number(m[1]) / fps, end: Number(m[2]) / fps, text: m[3].replace(/\|/g, '\n').trim() });
      }
      if (!cues.length) throw new Error('No {start}{end}text lines found — MicroDVD format expected.');
      const text = toSrt(cues);
      return dlText(text, 'subtitles.srt', 'application/x-subrip', text.slice(0, 2000),
        `${cues.length} cue(s) at ${fps} fps — wrong fps shifts timings, match your video`);
    }, { noFile: true, category: ACAT }),
];

/* ---------- SEO & marketing depth (15) ---------- */
const bizFields = (offerDef = 'salon services with clear prices'): Field[] => [
  t('business', 'Business name', 'Glow Studio'), t('offer', 'What you sell', offerDef),
  t('audience', 'Who it is for', 'busy women who book on WhatsApp'), t('cta', 'Call to action', 'DM START to book'),
];
export const marketingMega: TextToolSpec[] = [
  mk('brochure-maker', 'Brochure Maker', 'Draft a tri-fold brochure: cover, inside panels and back page.',
    ['brochure maker', 'brochure banao'], bizFields(),
    (v) => out([
      `COVER\n${req(v.business, 'Business')}\n${req(v.offer, 'Offer')} — made simple.`,
      `INSIDE LEFT — The problem\nFinding a trustworthy option takes time. Prices are hidden, replies are slow.`,
      `INSIDE CENTRE — What you get\n• ${req(v.offer, 'Offer')}\n• Clear prices before you commit\n• Friendly service, on time`,
      `INSIDE RIGHT — Who it is for\n${req(v.audience, 'Audience')}.`,
      `BACK PAGE\n${req(v.cta, 'Call to action')}\n[Phone / WhatsApp] · [Address] · [Instagram]`,
    ].join('\n\n'), 'Print tri-fold (A4 landscape, 3 panels) — replace bracketed details'),
    'Tri-fold panel structure filled with your offer'),
  mk('banner-maker', 'Banner Maker', 'Write banner headline options with sub-line and CTA.',
    ['banner maker', 'banner text'], bizFields(),
    (v) => out([
      `${req(v.business, 'Business').toUpperCase()}`,
      `${req(v.offer, 'Offer')} — clear prices, zero hassle.`,
      `For ${req(v.audience, 'Audience')}.`,
      `👉 ${req(v.cta, 'Call to action')}`,
      ``,
      `Short version: ${req(v.business, 'Business')} · ${req(v.offer, 'Offer')} · ${req(v.cta, 'Call to action')}`,
    ].join('\n'), 'Keep the headline readable from 10 metres — few words, big type'),
    'Headline hierarchy for print/digital banners'),
  mk('instagram-ad-generator', 'Instagram Ad Generator', 'Write Instagram ad primary text, headline and CTA options.',
    ['instagram ad generator', 'insta ad copy'], bizFields(),
    (v) => out([
      `Primary text:\nStill guessing prices in DMs? ${req(v.business, 'Business')} puts ${req(v.offer, 'Offer')} upfront — clear, honest, bookable in one tap.`,
      `Headline: ${req(v.offer, 'Offer')} — see prices first`,
      `CTA button: Send Message`,
      `First comment: ${req(v.cta, 'Call to action')} 👇`,
      `Creative note: show the result in the first 2 seconds, face the camera or show hands at work.`,
    ].join('\n\n'), 'Pattern-based draft — test 2–3 hooks before scaling spend'),
    'Ad copy structure: hook, proof, CTA'),
  mk('linkedin-ad-generator', 'LinkedIn Ad Generator', 'Write a professional LinkedIn sponsored-content draft.',
    ['linkedin ad generator', 'linkedin ad copy'],
    [t('business', 'Business / your name', 'Zainab Fatima'), t('offer', 'Offer', 'one-page business websites with WhatsApp booking'), t('audience', 'Audience', 'small business owners'), t('cta', 'Call to action', 'Message me START for details')],
    (v) => out([
      `Most ${req(v.audience, 'Audience')} lose enquiries because prices and booking live only in DMs.`,
      `I help with ${req(v.offer, 'Offer')} — clear page, clear prices, one-tap contact.`,
      `If your business is hard to find or hard to book, that is fixable in days, not months.`,
      `— ${req(v.business, 'Business')}`,
      `${req(v.cta, 'Call to action')}`,
    ].join('\n\n'), 'Professional tone, one idea, one CTA — add a real result/photo for proof'),
    'Problem → offer → proof → CTA structure'),
  mk('email-campaign-generator', 'Email Campaign Generator', 'Draft a 3-email campaign: announcement, value, last call.',
    ['email campaign generator', 'email marketing'],
    [t('business', 'Business name', 'Glow Studio'), t('offer', 'Offer', 'Eid glow package at Rs 4,999'), t('deadline', 'Deadline', 'Sunday night')],
    (v) => out([
      `EMAIL 1 — Announcement\nSubject: ${req(v.offer, 'Offer')} is live\nBody: Assalam-o-Alaikum! ${req(v.business, 'Business')} just opened bookings for ${req(v.offer, 'Offer')}. Reply to this email to reserve your slot.`,
      `EMAIL 2 — Value (2 days later)\nSubject: What is included, exactly?\nBody: Clear list, clear price, no surprises. Here is everything you get — and what it normally costs separately.`,
      `EMAIL 3 — Last call\nSubject: Closing ${req(v.deadline, 'Deadline')}\nBody: Final reminder — bookings for ${req(v.offer, 'Offer')} close ${req(v.deadline, 'Deadline')}. Reply now and we will hold your slot.`,
    ].join('\n\n'), 'Send only to people who opted in — include an unsubscribe line'),
    'Three-email arc with subjects'),
  mk('newsletter-generator', 'Newsletter Generator', 'Outline a newsletter issue with sections and subject lines.',
    ['newsletter generator', 'newsletter likho'],
    [t('topic', 'Newsletter topic', 'AI tools for small businesses'), t('audience', 'Readers', 'shop owners and creators')],
    (v) => out([
      `Subject options:\n1. One ${req(v.topic, 'Topic')} idea you can use today\n2. This week: ${req(v.topic, 'Topic')}, minus the hype`,
      `Opening (2 lines): Salaam! One practical idea for ${req(v.audience, 'Readers')}, no fluff.`,
      `Main piece: the problem, the tool/method, exact steps, one screenshot or example.`,
      `Quick wins: 3 one-line tips readers can apply in 5 minutes.`,
      `Question of the week: reply and tell me your biggest struggle — I read every reply.`,
      `Sign-off: — Zainab Fatima, ToolKoraHub`,
    ].join('\n\n'), 'One main idea per issue keeps readers opening'),
    'Newsletter section structure'),
  mk('landing-page-copy-generator', 'Landing Page Copy Generator', 'Write landing page sections: hero, benefits, proof, FAQ, CTA.',
    ['landing page copy', 'landing page likho'], bizFields(),
    (v) => out([
      `HERO\n${req(v.offer, 'Offer')} — without the DM back-and-forth.\nFor ${req(v.audience, 'Audience')}.\n[${req(v.cta, 'Call to action')}]`,
      `BENEFITS\n• Clear prices upfront\n• Book/order in one tap on WhatsApp\n• Real photos, real timings, real location`,
      `HOW IT WORKS\n1. See services and prices  2. Tap WhatsApp  3. Confirm your slot`,
      `FAQ\nQ: How do I book? A: Tap the WhatsApp button — message is pre-filled.\nQ: Where are you? A: [Address + map link]`,
      `FINAL CTA\nReady? ${req(v.cta, 'Call to action')} — ${req(v.business, 'Business')}`,
    ].join('\n\n'), 'Replace brackets, add real reviews/photos for proof'),
    'Hero → benefits → steps → FAQ → CTA'),
  mk('sales-page-generator', 'Sales Page Generator', 'Write a long-form sales page outline with objection handling.',
    ['sales page generator', 'sales page likho'], bizFields('a complete online setup: page, prices, WhatsApp booking'),
    (v) => out([
      `HEADLINE\n${req(v.audience, 'Audience')}: get ${req(v.offer, 'Offer')} — done for you.`,
      `THE PROBLEM\nCustomers search, find nothing clear, and buy from whoever replies first with a price.`,
      `THE SOLUTION\n${req(v.business, 'Business')} sets up ${req(v.offer, 'Offer')} so enquiries turn into bookings.`,
      `WHAT YOU GET\n• One clear page with services + prices\n• WhatsApp booking button\n• Google profile setup`,
      `OBJECTIONS\n"Too expensive?" — one extra customer usually covers it.\n"No time?" — we need your photos and prices, we do the rest.`,
      `CTA\n${req(v.cta, 'Call to action')} — limited slots each month.`,
    ].join('\n\n'), 'Add real proof and a clear price — never invent testimonials'),
    'Problem → solution → stack → objections → CTA'),
  mk('video-idea-generator', 'Video Idea Generator', 'Generate short-video ideas with hooks for a niche.',
    ['video idea generator', 'reel ideas'],
    [t('niche', 'Your niche', 'AI tools for students'), t('count', 'How many ideas (1–20)', '10')],
    (v) => {
      const n = Math.min(20, Math.max(1, Math.floor(Number(v.count) || 10)));
      const angles = ['Stop doing X the slow way', '3 tools nobody talks about', 'I tried X for 7 days',
        'The mistake beginners make', 'Before vs after', 'Answering your top question',
        'One setting that changes everything', 'Free vs paid — honest test', 'My exact workflow, step by step',
        'What I would do if I started today', 'Myth vs reality', 'Reacting to a viral claim',
        '60-second tutorial', 'Tools I actually pay for', 'Beginner roadmap', 'Common question, simple answer',
        'Save this checklist', 'Part 1 of a series', 'Behind the scenes', 'Results after 30 days'];
      const picked = [...angles].sort(() => (crypto.getRandomValues(new Uint32Array(1))[0] % 3) - 1).slice(0, n);
      return out(picked.map((x, i) => `${i + 1}. ${x} — ${req(v.niche, 'Niche')}`).join('\n'),
        'Hook in the first 2 seconds, one idea per video, comment-keyword CTA');
    }, 'Proven short-video angles for your niche'),
  mk('podcast-idea-generator', 'Podcast Idea Generator', 'Generate episode ideas with guest angles for a theme.',
    ['podcast idea generator', 'podcast topics'],
    [t('theme', 'Podcast theme', 'building online income from Pakistan')],
    (v) => out([
      `1. Starting from zero: ${req(v.theme, 'Theme')} — first steps that actually matter`,
      `2. Guest episode: someone 2 years ahead shares exact numbers and mistakes`,
      `3. Myth-busting: what social media gets wrong about ${req(v.theme, 'Theme')}`,
      `4. Listener questions answered live`,
      `5. Tools and costs breakdown — free vs paid`,
      `6. Failure episode: what did not work and why`,
      `7. 30-day challenge results`,
      `8. Future outlook: where this is heading in 2027`,
    ].join('\n'), 'Record in batches, one clear promise per episode title'),
    'Episode formats for your theme'),
  mk('campaign-name-generator', 'Campaign Name Generator', 'Generate marketing campaign name ideas.',
    ['campaign name generator', 'campaign naam'],
    [t('product', 'Product / offer', 'Eid glow package'), t('vibe', 'Vibe (bold, soft, festive…)', 'festive')],
    (v) => {
      const p = req(v.product, 'Product'), vibe = req(v.vibe, 'Vibe');
      return out([
        `The ${vibe} Edit: ${p}`, `${p} — Limited Days`, `Glow Up Season`, `Book Early, Shine More`,
        `${p} Fest`, `Your ${vibe} Moment`, `3 Days Only: ${p}`, `The ${p} Drop`,
        `Chand Raat Ready`, `${p} — Family Edition`,
      ].join('\n'), 'Check trademark/social handle availability before printing');
    }, 'Campaign naming patterns'),
  mk('marketing-plan-generator', 'Marketing Plan Generator', 'Draft a 30-day marketing plan with weekly actions.',
    ['marketing plan generator', 'marketing plan'], bizFields(),
    (v) => out([
      `GOAL (30 days): steady enquiries for ${req(v.offer, 'Offer')} from ${req(v.audience, 'Audience')}.`,
      `WEEK 1 — Foundation: clear page with prices, Google profile, WhatsApp button, 3 proof posts.`,
      `WEEK 2 — Content: 3 reels (problem, demo, result), daily stories, reply to every comment.`,
      `WEEK 3 — Outreach: message past customers, collaborate with one nearby business, collect reviews.`,
      `WEEK 4 — Offer push: limited-slot offer, countdown stories, ${req(v.cta, 'Call to action')}.`,
      `MEASURE: enquiries, bookings, cost per enquiry — double down on what worked.`,
      `— ${req(v.business, 'Business')}`,
    ].join('\n\n'), 'One channel done well beats five channels done badly'),
    'Weekly action plan with metrics'),
  mk('customer-journey-mapper', 'Customer Journey Mapper', 'Map awareness to advocacy with touchpoints and fixes.',
    ['customer journey map', 'journey mapper'], bizFields(),
    (v) => out([
      `1. AWARENESS — sees a reel/search result. Fix: hook + clear offer in 2 seconds.`,
      `2. CONSIDERATION — checks prices/reviews. Fix: prices upfront, real photos, reviews visible.`,
      `3. DECISION — messages on WhatsApp. Fix: pre-filled message, fast reply, clear next step.`,
      `4. EXPERIENCE — uses ${req(v.offer, 'Offer')}. Fix: confirm timing, deliver as promised.`,
      `5. LOYALTY — returns. Fix: follow-up message, small loyalty perk.`,
      `6. ADVOCACY — recommends ${req(v.business, 'Business')}. Fix: ask for review at the happy moment.`,
      `Audience: ${req(v.audience, 'Audience')} · CTA: ${req(v.cta, 'Call to action')}`,
    ].join('\n'), 'Find the leakiest stage first — usually consideration (hidden prices)'),
    'Six-stage journey with fixes'),
  mk('sales-funnel-builder', 'Sales Funnel Builder', 'Outline a simple funnel: traffic, lead magnet, offer, follow-up.',
    ['sales funnel builder', 'funnel banao'], bizFields(),
    (v) => out([
      `TRAFFIC: reels + Google search → profile/page`,
      `LEAD MAGNET: free checklist/guide related to ${req(v.offer, 'Offer')} (comment keyword to get it)`,
      `NURTURE: 3 messages — value, proof, soft offer`,
      `OFFER: ${req(v.offer, 'Offer')} with clear price and deadline`,
      `CTA: ${req(v.cta, 'Call to action')}`,
      `FOLLOW-UP: reminder at 24h and 72h, then a helpful check-in (no spam)`,
      `Business: ${req(v.business, 'Business')} · Audience: ${req(v.audience, 'Audience')}`,
    ].join('\n'), 'Keep it simple — one magnet, one offer, honest follow-up'),
    'Funnel stages with copy angles'),
  mk('lead-magnet-generator', 'Lead Magnet Generator', 'Generate lead-magnet ideas with titles and delivery format.',
    ['lead magnet generator', 'free guide ideas'],
    [t('niche', 'Your niche', 'Instagram growth for salons')],
    (v) => out([
      `1. "7-Day ${req(v.niche, 'Niche')} Checklist" — one-page PDF`,
      `2. "10 Hooks That Work" — swipe file with examples`,
      `3. "Price-List Template" — fill-in sheet`,
      `4. "Caption Starter Pack" — 15 copy-paste captions`,
      `5. "Mistakes Audit" — self-check quiz`,
      `Delivery: comment keyword → DM the file. Keep it genuinely useful, one problem solved.`,
    ].join('\n'), 'A magnet that solves one small problem beats a 50-page ebook'),
    'Lead magnet formats for your niche'),
];

/* ---------- Generators: writing & education (10) ---------- */
export const generatorMega2: TextToolSpec[] = [
  mk('toast-generator', 'Toast Generator', 'Write a short celebratory toast for any occasion.',
    ['toast generator', 'speech toast'],
    [t('occasion', 'Occasion', 'a wedding'), t('person', 'Person / couple', 'Ali and Fatima')],
    (v) => out(pick([
      `To ${req(v.person, 'Person')} — may your days be as bright as this ${req(v.occasion, 'Occasion')} feels. To love, laughter, and a lifetime of small kindnesses!`,
      `Raise your glasses: to ${req(v.person, 'Person')}, to new beginnings, and to everyone who made this ${req(v.occasion, 'Occasion')} possible. Cheers!`,
      `Here is to ${req(v.person, 'Person')} — may the road ahead be gentle, the company warm, and the chai always hot. To you!`,
    ]), 'Keep it under 30 seconds — run again for another'),
    'Toast templates for your occasion'),
  mk('limerick-generator', 'Limerick Generator', 'Generate a rhyming limerick about a person or place.',
    ['limerick generator', 'funny poem'],
    [t('subject', 'Subject (name or place)', 'Zainab')],
    (v) => {
      const s = req(v.subject, 'Subject');
      return out(pick([
        `There once was a coder named ${s},\nWho built tools both clever and fine,\nWith a click and a cheer,\nFree tools appeared,\nAnd users came back every time!`,
        `A student in town, ${s} by name,\nStudied hard and earned quiet fame,\nWith notes in a row,\nAnd a steady glow,\nSuccess became part of the game!`,
        `There was a bright maker, ${s},\nWhose ideas would sparkle and shine,\nShe shipped day and night,\nTill the launch felt just right,\nAnd the whole town said, "That is fine!"`,
      ]), 'AABBA rhyme — run again for another');
    }, 'Limerick templates with your subject'),
  mk('story-starter-generator', 'Story Starter Generator', 'Generate opening lines to start a story.',
    ['story starter', 'kahani shuru'],
    [t('genre', 'Genre', 'mystery')],
    (v) => out([
      `The last train left at midnight, and ${pick(['Ayesha', 'Bilal', 'Maryam', 'Usman'])} was still holding a ticket with tomorrow's date.`,
      `Nobody in the village talked about the locked room — until the morning it was found open.`,
      `The letter arrived ten years late, addressed in her own handwriting.`,
      `When the lights went out, the ${req(v.genre, 'Genre')} truly began.`,
      `He had exactly one hour to prove he was not the person in the photograph.`,
    ].join('\n\n'), 'Pick one and write 10 minutes without stopping'),
    'Opening-line prompts'),
  mk('writing-prompt-generator', 'Writing Prompt Generator', 'Generate writing prompts for practice or content.',
    ['writing prompt generator', 'likhne ke ideas'],
    [t('theme', 'Theme', 'small town life')],
    (v) => out([
      `Write about a morning in ${req(v.theme, 'Theme')} using only sounds.`,
      `A stranger arrives with one suitcase and a secret. What happens in the first hour?`,
      `Describe your favourite place as if guiding a blind friend.`,
      `Two old friends meet after 10 years — write only their dialogue.`,
      `The object on your desk has watched you for a year. Tell its story.`,
    ].join('\n\n'), 'Set a timer: 10 minutes per prompt, no editing'),
    'Practice prompts around your theme'),
  mk('essay-title-generator', 'Essay Title Generator', 'Generate essay title options for a topic.',
    ['essay title generator', 'essay unwan'],
    [t('topic', 'Essay topic', 'the role of AI in education')],
    (v) => { const tp = req(v.topic, 'Topic');
      return out([
        `Understanding ${tp}: Opportunities and Challenges`,
        `${tp.charAt(0).toUpperCase() + tp.slice(1)} — A Balanced View`,
        `Why ${tp} Matters More Than Ever`,
        `The Future of ${tp}`,
        `${tp}: Benefits, Risks, and the Way Forward`,
        `A Critical Look at ${tp}`,
      ].join('\n'), 'Pick the title your essay can actually prove');
    }, 'Academic title patterns'),
  mk('thesis-statement-generator', 'Thesis Statement Generator', 'Draft thesis statements with claim and reasons.',
    ['thesis statement generator', 'thesis likho'],
    [t('topic', 'Topic', 'online learning'), t('position', 'Your position', 'online learning helps students when it is structured')],
    (v) => out([
      `Although critics argue otherwise, ${req(v.position, 'Position')} because it improves access, flexibility, and feedback.`,
      `This essay argues that ${req(v.position, 'Position')}, as shown by cost, reach, and measurable outcomes in ${req(v.topic, 'Topic')}.`,
      `${req(v.topic, 'Topic').charAt(0).toUpperCase() + req(v.topic, 'Topic').slice(1)} should be judged by results: ${req(v.position, 'Position')}.`,
    ].join('\n\n'), 'A thesis must be arguable — someone reasonable could disagree'),
    'Claim + reasons thesis patterns'),
  mk('research-question-generator', 'Research Question Generator', 'Turn a topic into focused research questions.',
    ['research question generator', 'research sawal'],
    [t('topic', 'Research topic', 'AI tools in Pakistani classrooms')],
    (v) => { const tp = req(v.topic, 'Topic');
      return out([
        `How does ${tp} affect learning outcomes compared with traditional methods?`,
        `What barriers limit ${tp}, and which are easiest to remove?`,
        `How do teachers and students experience ${tp} differently?`,
        `What measurable changes follow ${tp} over one academic term?`,
        `Which conditions make ${tp} succeed or fail?`,
      ].join('\n'), 'Narrow to one question your data can answer');
    }, 'Focused, answerable question patterns'),
  mk('survey-question-generator', 'Survey Question Generator', 'Generate survey questions with answer scales.',
    ['survey question generator', 'survey sawal'],
    [t('subject', 'Survey subject', 'customer satisfaction at our salon')],
    (v) => out([
      `1. How satisfied are you with ${req(v.subject, 'Subject')}? (1–5 scale)`,
      `2. What did you like most? (open text)`,
      `3. What should we improve first? (choose one: price / waiting time / quality / staff)`,
      `4. How likely are you to recommend us? (0–10)`,
      `5. How did you hear about us? (Instagram / Google / friend / walk-in)`,
      `6. Anything else you want to tell us? (open text)`,
    ].join('\n'), 'Keep surveys under 8 questions for honest completion'),
    'Mixed scale + open questions'),
  mk('quiz-question-generator', 'Quiz Question Generator', 'Generate quiz questions from facts you provide.',
    ['quiz question generator', 'quiz banao'],
    [a('facts', 'Facts, one per line as "Question :: Answer"', 'Capital of Pakistan :: Islamabad\nChemical symbol for gold :: Au\nLargest planet :: Jupiter')],
    (v) => {
      const rows = lines(v.facts, 'Facts').map((l) => {
        const [q, ans] = l.split('::').map((s) => s?.trim());
        if (!q || !ans) throw new Error(`Use "Question :: Answer" format — check: "${l}"`);
        return { q, ans };
      });
      const answers = rows.map((r) => r.ans);
      const quiz = rows.map((r, i) => {
        const wrong = answers.filter((x) => x !== r.ans)
          .sort(() => (crypto.getRandomValues(new Uint32Array(1))[0] % 3) - 1).slice(0, 3);
        const options = [...wrong, r.ans].sort(() => (crypto.getRandomValues(new Uint32Array(1))[0] % 3) - 1);
        return `Q${i + 1}. ${r.q}?\n${options.map((o, j) => `   ${'ABCD'[j]}) ${o}`).join('\n')}`;
      }).join('\n\n');
      return out(`${quiz}\n\nANSWER KEY\n${rows.map((r, i) => `${i + 1}. ${r.ans}`).join('\n')}`,
        'Distractors drawn from your other answers — add 4+ facts for full options');
    }, 'MCQs built from your fact list'),
  mk('lesson-plan-generator', 'Lesson Plan Generator', 'Draft a lesson plan with objectives, activities and assessment.',
    ['lesson plan generator', 'lesson plan banao'],
    [t('subject', 'Subject / topic', 'Fractions — adding unlike denominators'), t('level', 'Class level', 'Grade 6'), f('minutes', 'Lesson minutes', 45)],
    (v) => {
      const mins = Math.min(240, Math.max(10, Math.floor(Number(v.minutes) || 45)));
      return out([
        `LESSON PLAN — ${req(v.subject, 'Subject')} (${req(v.level, 'Level')}, ${mins} min)`,
        `Objective: by the end, students can explain and apply the key idea with examples.`,
        `1. Hook (${Math.round(mins * 0.1)} min): real-life question that creates curiosity.`,
        `2. Teach (${Math.round(mins * 0.35)} min): concept + 2 worked examples, think-aloud.`,
        `3. Guided practice (${Math.round(mins * 0.3)} min): pairs solve, teacher circulates.`,
        `4. Independent check (${Math.round(mins * 0.15)} min): 3 exit questions.`,
        `5. Wrap-up (${Math.max(2, mins - Math.round(mins * 0.9))} min): recap + homework preview.`,
        `Assessment: exit questions sorted into got-it / almost / reteach for tomorrow.`,
      ].join('\n\n'), 'Adjust timings to your class — keep the exit check');
    }, 'Objective → hook → teach → practice → check'),
];

/* ---------- Everyday & education depth (10) ---------- */
export const everydayMega2: TextToolSpec[] = [
  mk('ingredient-substitutor', 'Ingredient Substitutor', 'Find common cooking substitutions with ratios.',
    ['ingredient substitute', 'badal ingredient'],
    [t('ingredient', 'Ingredient you are missing', 'buttermilk')],
    (v) => {
      const table: Record<string, string> = {
        buttermilk: '1 cup milk + 1 tbsp lemon juice/vinegar, rest 5 min',
        butter: 'Same amount of oil (for cakes) or ghee; for spreading, softened margarine',
        egg: '1 egg = 1/4 cup yogurt, or 1 tbsp ground flaxseed + 3 tbsp water',
        'baking powder': '1 tsp = 1/4 tsp baking soda + 1/2 tsp cream of tartar / lemon juice',
        'sour cream': 'Same amount of plain yogurt',
        honey: 'Same amount of sugar + a splash of water; or date syrup',
        'lemon juice': 'Same amount of vinegar (white) or lime juice',
        garlic: '1 clove = 1/8 tsp garlic powder',
        onion: '1 medium onion = 1 tbsp onion powder',
        'cornstarch': 'Same amount of arrowroot, or double amount of flour',
        'heavy cream': '3/4 cup milk + 1/4 cup melted butter',
        'brown sugar': '1 cup white sugar + 1 tbsp molasses / honey',
        'vanilla extract': 'Same amount of vanilla essence or a pinch of vanilla powder',
        'bread crumbs': 'Crushed crackers, oats, or semolina (sooji)',
        'parmesan': 'Grated hard cheese, or nutritional yeast for vegan',
      };
      const key = req(v.ingredient, 'Ingredient').toLowerCase();
      const hit = table[key] ?? Object.entries(table).find(([k]) => key.includes(k) || k.includes(key))?.[1];
      if (!hit) throw new Error(`No substitute on file for "${key}". Try: ${Object.keys(table).join(', ')}.`);
      return out(`${key} → ${hit}`, 'Ratios are kitchen-standard — taste and adjust');
    }, 'Substitution table with ratios'),
  mk('pantry-tracker', 'Pantry Tracker', 'Turn a pantry list into a stock sheet with low-stock flags.',
    ['pantry tracker', 'ghar ka saman list'],
    [a('items', 'Items as "name, quantity, unit" one per line', 'Rice, 5, kg\nAtta, 10, kg\nSugar, 0.5, kg\nOil, 3, litre\nDaal, 1, kg')],
    (v) => {
      const rows = lines(v.items, 'Items').map((l) => {
        const [name, qty, unit] = l.split(',').map((s) => s?.trim());
        const n = Number(qty);
        if (!name || !Number.isFinite(n)) throw new Error(`Use "name, quantity, unit" — check: "${l}"`);
        return { name, qty: n, unit: unit ?? '' };
      });
      const low = rows.filter((r) => r.qty <= 1);
      return out([
        'PANTRY STOCK',
        ...rows.map((r) => `${r.qty <= 1 ? '⚠' : '✓'} ${r.name}: ${r.qty} ${r.unit}`),
        '',
        low.length ? `Shopping list: ${low.map((r) => r.name).join(', ')}` : 'Nothing low — pantry looks healthy.',
      ].join('\n'), 'Items at 1 unit or less are flagged low — adjust to your household use');
    }, 'Stock sheet with low-stock flags'),
  mk('expiry-date-tracker', 'Expiry Date Tracker', 'Check expiry dates and sort what to use first.',
    ['expiry date tracker', 'expiry check'],
    [a('items', 'Items as "name, YYYY-MM-DD" one per line', 'Milk, 2026-12-14\nYogurt, 2026-12-20\nFrozen peas, 2027-06-01\nOld jam, 2026-11-01')],
    (v) => {
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const rows = lines(v.items, 'Items').map((l) => {
        const [name, date] = l.split(',').map((s) => s?.trim());
        const d = new Date(`${date}T00:00:00`);
        if (!name || Number.isNaN(d.getTime())) throw new Error(`Use "name, YYYY-MM-DD" — check: "${l}"`);
        return { name, days: Math.round((d.getTime() - today.getTime()) / 86400000) };
      }).sort((x, y) => x.days - y.days);
      return out(rows.map((r) => r.days < 0 ? `✗ ${r.name}: expired ${-r.days} day(s) ago — discard`
        : r.days === 0 ? `⚠ ${r.name}: expires today — use now`
        : r.days <= 7 ? `⚠ ${r.name}: ${r.days} day(s) left — use soon`
        : `✓ ${r.name}: ${r.days} day(s) left`).join('\n'),
        'Sorted use-first — when in doubt about safety, throw it out');
    }, 'Days-to-expiry sorted, expired flagged'),
  mk('gift-idea-generator', 'Gift Idea Generator', 'Generate gift ideas by person, occasion and budget.',
    ['gift idea generator', 'tohfa ideas'],
    [t('person', 'Who is it for?', 'my mother'), t('occasion', 'Occasion', 'Eid'), t('budget', 'Budget', 'Rs 3,000')],
    (v) => out([
      `For ${req(v.person, 'Person')} (${req(v.occasion, 'Occasion')}, budget ${req(v.budget, 'Budget')}):`,
      `1. A handwritten letter + their favourite snack hamper`,
      `2. A framed photo / small photo book of shared memories`,
      `3. A quality everyday upgrade they would not buy themselves (mug, shawl, notebook)`,
      `4. An experience together: chai outing, picnic, or a class`,
      `5. A plant with a care card in your handwriting`,
      `Tip: one thoughtful gift + a note beats three random items.`,
    ].join('\n'), 'Adjust to what they actually use — thoughtfulness over price'),
    'Gift ideas by person and budget'),
  mk('gym-workout-planner', 'Gym Workout Planner', 'Build a weekly workout split by goal and days available.',
    ['gym workout planner', 'workout plan'],
    [t('goal', 'Goal (strength, muscle, fitness, weight loss)', 'muscle'), f('days', 'Days per week (2–6)', 4)],
    (v) => {
      const days = Math.min(6, Math.max(2, Math.floor(Number(v.days) || 4)));
      const splits: Record<number, string[]> = {
        2: ['Full body A: squat, bench, row, plank', 'Full body B: deadlift, overhead press, pull-ups/lat pulldown, carries'],
        3: ['Push: bench, overhead press, dips, triceps', 'Pull: rows, pull-ups, face pulls, biceps', 'Legs: squat, Romanian deadlift, lunges, calves'],
        4: ['Upper strength', 'Lower strength', 'Upper volume', 'Lower volume + core'],
        5: ['Push', 'Pull', 'Legs', 'Upper', 'Arms + conditioning'],
        6: ['Push', 'Pull', 'Legs', 'Push', 'Pull', 'Legs'],
      };
      return out([
        `Goal: ${req(v.goal, 'Goal')} · ${days} day(s)/week`,
        ...splits[days].map((s, i) => `Day ${i + 1}: ${s}`),
        'Rules: warm up 5 min, add a little weight/reps weekly, sleep 7–9h, protein at every meal.',
        'Stop if pain is sharp — this is general fitness info, not medical advice.',
      ].join('\n'), 'Progressive overload + consistency beats the perfect split');
    }, 'Weekly split by training days'),
  mk('mood-tracker', 'Mood Tracker', 'Turn daily mood scores into a weekly pattern summary.',
    ['mood tracker', 'mood diary'],
    [a('entries', 'Entries as "day, score 1-10" one per line', 'Mon, 6\nTue, 5\nWed, 7\nThu, 8\nFri, 7\nSat, 9\nSun, 8')],
    (v) => {
      const rows = lines(v.entries, 'Entries').map((l) => {
        const [day, score] = l.split(',').map((s) => s?.trim());
        const n = Number(score);
        if (!day || !Number.isFinite(n) || n < 1 || n > 10) throw new Error(`Use "day, score 1-10" — check: "${l}"`);
        return { day, n };
      });
      const avg = rows.reduce((s, r) => s + r.n, 0) / rows.length;
      const best = rows.reduce((x, y) => (y.n > x.n ? y : x));
      const worst = rows.reduce((x, y) => (y.n < x.n ? y : x));
      return out([
        ...rows.map((r) => `${r.day}: ${'█'.repeat(r.n)}${'░'.repeat(10 - r.n)} ${r.n}/10`),
        '',
        `Average: ${avg.toFixed(1)}/10 · Best: ${best.day} (${best.n}) · Hardest: ${worst.day} (${worst.n})`,
        avg >= 7 ? 'A strong stretch — note what helped and repeat it.'
          : avg >= 5 ? 'Mixed days — small routines (sleep, walk, sunlight) usually lift the average.'
          : 'A hard stretch. Be gentle with yourself; talk to someone you trust if it persists.',
      ].join('\n'), 'Self-reflection aid only — not a medical tool');
    }, 'Scores charted with average and extremes'),
  mk('gratitude-journal', 'Gratitude Journal', 'Create a 7-day gratitude journal with daily prompts.',
    ['gratitude journal', 'shukar diary'],
    [t('name', 'Your name', 'Zainab')],
    (v) => out([
      `GRATITUDE JOURNAL — ${req(v.name, 'Name')}`,
      'Day 1: One person who helped me recently — what exactly did they do?',
      'Day 2: One small comfort I usually ignore (chai, fan, soft bed…).',
      'Day 3: Something my body did for me today.',
      'Day 4: A lesson from a hard day that still helps me.',
      'Day 5: A place that makes me feel calm — describe it.',
      'Day 6: One thing I am learning, however slowly.',
      'Day 7: Write a thank-you note to someone (send it if you can).',
      'Rule: 3 lines a day is enough. Specific beats grand.',
    ].join('\n\n'), 'Copy into your notes app and fill one day at a time'),
    'Seven daily gratitude prompts'),
  mk('reference-generator', 'Reference Generator', 'Format a book/website reference in APA, MLA and Harvard styles.',
    ['reference generator', 'citation generator', 'apa reference'],
    [t('author', 'Author (Surname, First name)', 'Khan, Ayesha'), t('year', 'Year', '2024'),
     t('title', 'Title', 'Digital tools in Pakistani classrooms'), t('source', 'Publisher / journal / site', 'Oxford University Press')],
    (v) => {
      const author = req(v.author, 'Author'), year = req(v.year, 'Year'),
        title = req(v.title, 'Title'), source = req(v.source, 'Source');
      const surname = author.split(',')[0].trim();
      const initials = (author.split(',')[1] ?? '').trim().split(/\s+/).map((w) => `${w.charAt(0)}.`).join(' ');
      return out([
        `APA 7th: ${surname}, ${initials} (${year}). ${title}. ${source}.`,
        `MLA 9th: ${author}. "${title}." ${source}, ${year}.`,
        `Harvard: ${surname}, ${initials} (${year}) ${title}. ${source}.`,
      ].join('\n\n'), 'Check your institution guide — details vary by source type');
    }, 'APA/MLA/Harvard formatting'),
  mk('speed-reading-trainer', 'Speed Reading Trainer', 'Chunk text into timed reading groups with a pace plan.',
    ['speed reading trainer', 'tez parhna'],
    [a('text', 'Text to practise with', 'Reading quickly is a skill that improves with short daily practice and full attention on meaning rather than single words.'),
     f('wpm', 'Target words per minute', 300)],
    (v) => {
      const words = req(v.text, 'Text').split(/\s+/);
      const wpm = Math.min(1000, Math.max(50, Number(v.wpm) || 300));
      const chunks: string[] = [];
      for (let i = 0; i < words.length; i += 3) chunks.push(words.slice(i, i + 3).join(' '));
      const seconds = (words.length / wpm) * 60;
      return out([
        `${words.length} words · at ${wpm} wpm this takes ${seconds.toFixed(1)} seconds`,
        `Read each chunk in one eye-fixation (${(60 / (wpm / 3)).toFixed(2)}s per chunk):`,
        '',
        chunks.map((c, i) => `${i + 1}. ${c}`).join('\n'),
        '',
        'After reading, say the main idea aloud — speed without recall is skimming.',
      ].join('\n'), '3-word chunks reduce subvocalisation');
    }, 'Text chunked with pace maths'),
  mk('typing-tutor', 'Typing Tutor', 'Generate a typing practice passage with home-row drills.',
    ['typing tutor', 'typing practice'],
    [t('level', 'Level (beginner, intermediate, advanced)', 'beginner')],
    (v) => {
      const level = req(v.level, 'Level').toLowerCase();
      const drills: Record<string, string[]> = {
        beginner: ['asdf jkl; asdf jkl; fj fj dk dk sl sl a; a;', 'sad lad fall; ask dad; flask salad', 'the quick brown fox jumps over the lazy dog'],
        intermediate: ['Pack my box with five dozen liquor jugs.', 'Typing well is accuracy first, speed second.', 'Zainab builds free tools for everyone, every day.'],
        advanced: ['The five boxing wizards jump quickly at dawn; vexed nymphs waft zephyrs.', 'Sphinx of black quartz, judge my vow — 1234567890!', 'How vexingly quick daft zebras jump! Pack my box.'],
      };
      const set = drills[level];
      if (!set) throw new Error('Level must be beginner, intermediate or advanced.');
      return out([
        `TYPING PRACTICE — ${level}`,
        ...set.map((s, i) => `Drill ${i + 1}: ${s}`),
        'Method: eyes on screen, fingers on home row (ASDF JKL;), repeat each drill 3×, aim 95%+ accuracy before speed.',
      ].join('\n\n'), 'Pangrams cover every letter — track accuracy, not just WPM');
    }, 'Home-row drills and pangrams by level'),
];
