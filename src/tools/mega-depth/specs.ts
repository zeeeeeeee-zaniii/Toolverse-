import type { TextToolSpec } from '../text-utilities/template.ts';
import type { FileToolSpec } from '../file-utilities/template.ts';
import { AUDIO_VIDEO_UTILITIES_CATEGORY } from '../file-utilities/template.ts';

// Step 85 — 75 mega tools only (owner redirect: calculators rok do).
// Exact CSV slugs, real browser-side processing, no fake/demo, no new
// dependency, existing shells/classes only — no UI/UX design change.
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
  const s = String(v).trim();
  if (!s) throw new Error(`${label} is required.`);
  return s;
};
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pick = <T,>(xs: T[]): T => xs[Math.floor(Math.random() * xs.length)];

/* ---------- Developer: JSON to language type definitions (23) ---------- */
type JType = 'string' | 'int' | 'double' | 'bool' | 'array' | 'object' | 'any';
const jtype = (v: unknown): JType =>
  v === null ? 'any' : Array.isArray(v) ? 'array' : typeof v === 'object' ? 'object'
  : typeof v === 'boolean' ? 'bool' : typeof v === 'number' ? (Number.isInteger(v) ? 'int' : 'double') : 'string';
const camel = (s: string) => s.replace(/[^a-zA-Z0-9]+(.)/g, (_, c: string) => c.toUpperCase()).replace(/^[^a-zA-Z]+/, '') || 'field';
const pascal = (s: string) => { const c = camel(s); return c.charAt(0).toUpperCase() + c.slice(1); };
const snake = (s: string) => camel(s).replace(/([A-Z])/g, '_$1').toLowerCase();

interface Lang { slug: string; title: string; types: Record<JType, string>; render: (name: string, fields: [string, string][]) => string }
const T = (s: string, i: string, d: string, b: string, arr: string, o: string, any: string): Record<JType, string> =>
  ({ string: s, int: i, double: d, bool: b, array: arr, object: o, any });
const LANGS: Lang[] = [
  { slug: 'json-to-java-converter', title: 'JSON to Java Converter', types: T('String', 'long', 'double', 'boolean', 'List<Object>', 'Map<String, Object>', 'Object'),
    render: (n, fs) => `public class ${n} {\n${fs.map(([k, ty]) => `    public ${ty} ${camel(k)};`).join('\n')}\n}` },
  { slug: 'json-to-csharp-converter', title: 'JSON to C# Converter', types: T('string', 'long', 'double', 'bool', 'List<object>', 'Dictionary<string, object>', 'object'),
    render: (n, fs) => `public class ${n}\n{\n${fs.map(([k, ty]) => `    public ${ty} ${pascal(k)} { get; set; }`).join('\n')}\n}` },
  { slug: 'json-to-ruby-converter', title: 'JSON to Ruby Converter', types: T('String', 'Integer', 'Float', 'Boolean', 'Array', 'Hash', 'Object'),
    render: (n, fs) => `${n} = Struct.new(${fs.map(([k]) => `:${snake(k)}`).join(', ')}, keyword_init: true)\n# types: ${fs.map(([k, ty]) => `${snake(k)}: ${ty}`).join(', ')}` },
  { slug: 'json-to-php-converter', title: 'JSON to PHP Converter', types: T('string', 'int', 'float', 'bool', 'array', 'array', 'mixed'),
    render: (n, fs) => `<?php\nclass ${n} {\n${fs.map(([k, ty]) => `    public ${ty} $${camel(k)};`).join('\n')}\n}` },
  { slug: 'json-to-swift-converter', title: 'JSON to Swift Converter', types: T('String', 'Int', 'Double', 'Bool', '[Any]', '[String: Any]', 'Any'),
    render: (n, fs) => `struct ${n}: Codable {\n${fs.map(([k, ty]) => `    let ${camel(k)}: ${ty}`).join('\n')}\n}` },
  { slug: 'json-to-kotlin-converter', title: 'JSON to Kotlin Converter', types: T('String', 'Long', 'Double', 'Boolean', 'List<Any>', 'Map<String, Any>', 'Any'),
    render: (n, fs) => `data class ${n}(\n${fs.map(([k, ty]) => `    val ${camel(k)}: ${ty}`).join(',\n')}\n)` },
  { slug: 'json-to-rust-converter', title: 'JSON to Rust Converter', types: T('String', 'i64', 'f64', 'bool', 'Vec<serde_json::Value>', 'serde_json::Value', 'serde_json::Value'),
    render: (n, fs) => `#[derive(serde::Serialize, serde::Deserialize)]\nstruct ${n} {\n${fs.map(([k, ty]) => `    ${snake(k)}: ${ty},`).join('\n')}\n}` },
  { slug: 'json-to-dart-converter', title: 'JSON to Dart Converter', types: T('String', 'int', 'double', 'bool', 'List<dynamic>', 'Map<String, dynamic>', 'dynamic'),
    render: (n, fs) => `class ${n} {\n${fs.map(([k, ty]) => `  final ${ty} ${camel(k)};`).join('\n')}\n  ${n}({${fs.map(([k]) => `required this.${camel(k)}`).join(', ')}});\n}` },
  { slug: 'json-to-cplusplus-converter', title: 'JSON to C++ Converter', types: T('std::string', 'long long', 'double', 'bool', 'std::vector<nlohmann::json>', 'nlohmann::json', 'nlohmann::json'),
    render: (n, fs) => `struct ${n} {\n${fs.map(([k, ty]) => `    ${ty} ${snake(k)};`).join('\n')}\n};` },
  { slug: 'json-to-scala-converter', title: 'JSON to Scala Converter', types: T('String', 'Long', 'Double', 'Boolean', 'List[Any]', 'Map[String, Any]', 'Any'),
    render: (n, fs) => `case class ${n}(\n${fs.map(([k, ty]) => `  ${camel(k)}: ${ty}`).join(',\n')}\n)` },
  { slug: 'json-to-haskell-converter', title: 'JSON to Haskell Converter', types: T('Text', 'Integer', 'Double', 'Bool', '[Value]', 'Value', 'Value'),
    render: (n, fs) => `data ${n} = ${n}\n  { ${fs.map(([k, ty]) => `${camel(k)} :: ${ty}`).join('\n  , ')}\n  } deriving (Show, Eq)` },
  { slug: 'json-to-elixir-converter', title: 'JSON to Elixir Converter', types: T('String.t()', 'integer()', 'float()', 'boolean()', 'list()', 'map()', 'term()'),
    render: (n, fs) => `defmodule ${n} do\n  defstruct [${fs.map(([k]) => `:${snake(k)}`).join(', ')}]\n  # types: ${fs.map(([k, ty]) => `${snake(k)}: ${ty}`).join(', ')}\nend` },
  { slug: 'json-to-erlang-converter', title: 'JSON to Erlang Converter', types: T('binary()', 'integer()', 'float()', 'boolean()', 'list()', 'map()', 'term()'),
    render: (n, fs) => `-record(${snake(n)}, {\n${fs.map(([k, ty]) => `    ${snake(k)} :: ${ty}`).join(',\n')}\n}).` },
  { slug: 'json-to-lua-converter', title: 'JSON to Lua Converter', types: T('string', 'integer', 'number', 'boolean', 'table', 'table', 'any'),
    render: (n, fs) => `---@class ${n}\n${fs.map(([k, ty]) => `---@field ${camel(k)} ${ty}`).join('\n')}\nlocal ${camel(n)} = {}\nreturn ${camel(n)}` },
  { slug: 'json-to-perl-converter', title: 'JSON to Perl Converter', types: T('Str', 'Int', 'Num', 'Bool', 'ArrayRef', 'HashRef', 'Any'),
    render: (n, fs) => `package ${n};\nuse Moose;\n${fs.map(([k, ty]) => `has '${snake(k)}' => (is => 'rw', isa => '${ty}');`).join('\n')}\n1;` },
  { slug: 'json-to-r-converter', title: 'JSON to R Converter', types: T('character', 'integer', 'numeric', 'logical', 'list', 'list', 'ANY'),
    render: (n, fs) => `${snake(n)} <- list(\n${fs.map(([k, ty]) => `  ${snake(k)} = ${ty === 'character' ? '""' : ty === 'logical' ? 'FALSE' : ty === 'list' ? 'list()' : '0'}  # ${ty}`).join(',\n')}\n)` },
  { slug: 'json-to-julia-converter', title: 'JSON to Julia Converter', types: T('String', 'Int64', 'Float64', 'Bool', 'Vector{Any}', 'Dict{String,Any}', 'Any'),
    render: (n, fs) => `struct ${n}\n${fs.map(([k, ty]) => `    ${snake(k)}::${ty}`).join('\n')}\nend` },
  { slug: 'json-to-matlab-converter', title: 'JSON to MATLAB Converter', types: T('string', 'int64', 'double', 'logical', 'cell', 'struct', 'any'),
    render: (n, fs) => `classdef ${n}\n    properties\n${fs.map(([k, ty]) => `        ${pascal(k)} ${ty}`).join('\n')}\n    end\nend` },
  { slug: 'json-to-objective-c-converter', title: 'JSON to Objective-C Converter', types: T('NSString *', 'NSInteger', 'double', 'BOOL', 'NSArray *', 'NSDictionary *', 'id'),
    render: (n, fs) => `@interface ${n} : NSObject\n${fs.map(([k, ty]) => `@property (nonatomic, strong) ${ty} ${camel(k)};`).join('\n')}\n@end` },
  { slug: 'json-to-groovy-converter', title: 'JSON to Groovy Converter', types: T('String', 'Long', 'Double', 'Boolean', 'List', 'Map', 'Object'),
    render: (n, fs) => `class ${n} {\n${fs.map(([k, ty]) => `    ${ty} ${camel(k)}`).join('\n')}\n}` },
  { slug: 'json-to-clojure-converter', title: 'JSON to Clojure Converter', types: T('string?', 'int?', 'double?', 'boolean?', 'vector?', 'map?', 'any?'),
    render: (n, fs) => `(defrecord ${n} [${fs.map(([k]) => snake(k).replace(/_/g, '-')).join(' ')}])\n;; spec: ${fs.map(([k, ty]) => `:${snake(k).replace(/_/g, '-')} ${ty}`).join(', ')}` },
  { slug: 'json-to-f-converter', title: 'JSON to F# Converter', types: T('string', 'int64', 'float', 'bool', 'obj list', 'Map<string, obj>', 'obj'),
    render: (n, fs) => `type ${n} =\n    { ${fs.map(([k, ty]) => `${pascal(k)}: ${ty}`).join('\n      ')} }` },
  { slug: 'json-to-vbdotnet-converter', title: 'JSON to VB.NET Converter', types: T('String', 'Long', 'Double', 'Boolean', 'List(Of Object)', 'Dictionary(Of String, Object)', 'Object'),
    render: (n, fs) => `Public Class ${n}\n${fs.map(([k, ty]) => `    Public Property ${pascal(k)} As ${ty}`).join('\n')}\nEnd Class` },
];
const SAMPLE_JSON = '{\n  "id": 42,\n  "name": "Zainab Fatima",\n  "price": 1499.5,\n  "active": true,\n  "tags": ["web", "ai"],\n  "address": { "city": "Lahore" }\n}';
export const developerMega: TextToolSpec[] = LANGS.map((lang) =>
  mk(lang.slug, lang.title, `Generate ${lang.title.replace('JSON to ', '').replace(' Converter', '')} type definitions from a JSON sample.`,
    [lang.title.toLowerCase(), 'json to code', 'json class generator'],
    [a('json', 'JSON sample (object or array of objects)', SAMPLE_JSON), t('name', 'Class / type name', 'Product')],
    ({ json, name }) => {
      let data: unknown;
      try { data = JSON.parse(req(json, 'JSON')); } catch { throw new Error('That is not valid JSON — check commas and quotes.'); }
      const rows = Array.isArray(data) ? data : [data];
      if (!rows.length || rows.some((x) => typeof x !== 'object' || x === null || Array.isArray(x)))
        throw new Error('Paste a JSON object, or an array of objects.');
      const seen = new Map<string, JType>();
      for (const row of rows as Record<string, unknown>[])
        for (const [k, v] of Object.entries(row)) {
          const ty = jtype(v);
          if (!seen.has(k) || seen.get(k) === 'any') seen.set(k, ty);
          else if (seen.get(k) === 'int' && ty === 'double') seen.set(k, 'double');
        }
      if (!seen.size) throw new Error('JSON object has no fields.');
      const fields: [string, string][] = [...seen.entries()].map(([k, ty]) => [k, lang.types[ty]]);
      const code = lang.render(pascal(req(name, 'Type name')), fields);
      return out(code, `${seen.size} field(s) inferred from ${rows.length} object(s) — nested objects/arrays use generic types, refine as needed`);
    }, 'Field types inferred from your JSON sample values'));

/* ---------- Design makers + palettes (12) ---------- */
function svgCard(w: number, h: number, bg: string, title: string, sub: string, accent: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n  <rect width="${w}" height="${h}" rx="24" fill="${bg}"/>\n  <rect x="0" y="${h - 14}" width="${w}" height="14" fill="${accent}"/>\n  <text x="50%" y="46%" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(w / 14)}" font-weight="bold" fill="#ffffff">${esc(title)}</text>\n  <text x="50%" y="60%" text-anchor="middle" font-family="Arial, sans-serif" font-size="${Math.round(w / 26)}" fill="#f3f4f6">${esc(sub)}</text>\n</svg>`;
}
const hexOk = (v: string | number, label: string): string => {
  const s = req(v, label);
  if (!/^#[0-9a-fA-F]{6}$/.test(s)) throw new Error(`${label} must be a hex colour like #14532d.`);
  return s.toLowerCase();
};
const maker = (slug: string, title: string, w: number, h: number, defTitle: string, defSub: string): TextToolSpec =>
  mk(slug, title, `Design a ${title.replace(' Maker', '').toLowerCase()} as ready-to-use SVG code.`,
    [title.toLowerCase(), 'svg maker', 'design banao'],
    [t('title', 'Main text', defTitle), t('sub', 'Second line', defSub), t('bg', 'Background colour (hex)', '#14532d'), t('accent', 'Accent colour (hex)', '#d4a017')],
    ({ title, sub, bg, accent }) => out(svgCard(w, h, hexOk(bg, 'Background'), req(title, 'Main text'), String(sub), hexOk(accent, 'Accent')),
      `Save as .svg and open in any browser/design tool — ${w}×${h}, fully editable text`),
    'SVG generated from your text and colours');
function hslToHex(h: number, s: number, l: number): string {
  h = ((h % 360) + 360) % 360; s /= 100; l /= 100;
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r1, g1, b1] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return '#' + [r1, g1, b1].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('');
}
function hexToHsl(hex: string): [number, number, number] {
  const r1 = parseInt(hex.slice(1, 3), 16) / 255, g1 = parseInt(hex.slice(3, 5), 16) / 255, b1 = parseInt(hex.slice(5, 7), 16) / 255;
  const max = Math.max(r1, g1, b1), min = Math.min(r1, g1, b1), l = (max + min) / 2;
  if (max === min) return [0, 0, l * 100];
  const d = max - min, s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  const h = max === r1 ? ((g1 - b1) / d + (g1 < b1 ? 6 : 0)) : max === g1 ? (b1 - r1) / d + 2 : (r1 - g1) / d + 4;
  return [h * 60, s * 100, l * 100];
}
const palette = (slug: string, title: string, offsets: number[], note: string): TextToolSpec =>
  mk(slug, title, `Generate a ${title.replace(' Palette Generator', '').toLowerCase()} colour palette from a base colour.`,
    [title.toLowerCase(), 'colour palette', 'rang palette'],
    [t('base', 'Base colour (hex)', '#14532d')],
    ({ base }) => {
      const hex = hexOk(base, 'Base colour');
      const [h, s, l] = hexToHsl(hex);
      const colours = offsets.map((o) => hslToHex(h + o, s, l));
      const css = colours.map((c, i) => `--colour-${i + 1}: ${c};`).join('\n');
      return out(`Palette from ${hex}:\n${colours.join('  ')}\n\nCSS variables:\n:root {\n${css}\n}`, note);
    }, 'Hues rotated on the colour wheel from your base colour');
export const designMega: TextToolSpec[] = [
  mk('emoji-maker', 'Emoji Maker', 'Make a custom emoji-style SVG face with your colours and expression.',
    ['emoji maker', 'emoji banao', 'custom emoji'],
    [t('face', 'Expression (happy, wink, love, cool, sleepy)', 'happy'), t('bg', 'Face colour (hex)', '#facc15')],
    ({ face, bg }) => {
      const kind = req(face, 'Expression').toLowerCase();
      const eyes: Record<string, string> = {
        happy: '<circle cx="35" cy="42" r="5" fill="#111"/><circle cx="65" cy="42" r="5" fill="#111"/>',
        wink: '<circle cx="35" cy="42" r="5" fill="#111"/><path d="M58 42h14" stroke="#111" stroke-width="4" stroke-linecap="round"/>',
        love: '<text x="26" y="50" font-size="18">❤️</text><text x="56" y="50" font-size="18">❤️</text>',
        cool: '<rect x="22" y="34" width="56" height="14" rx="7" fill="#111"/>',
        sleepy: '<path d="M28 42q7 6 14 0M58 42q7 6 14 0" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>',
      };
      if (!eyes[kind]) throw new Error(`Pick one of: ${Object.keys(eyes).join(', ')}.`);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 100 100">\n  <circle cx="50" cy="50" r="46" fill="${hexOk(bg, 'Face colour')}"/>\n  ${eyes[kind]}\n  <path d="M32 64q18 14 36 0" stroke="#111" stroke-width="4" fill="none" stroke-linecap="round"/>\n</svg>`;
      return out(svg, 'Save as .svg — scales to any size without blurring');
    }, 'SVG face from your expression and colour'),
  maker('sticker-maker', 'Sticker Maker', 512, 512, 'MashaAllah!', 'Alhamdulillah'),
  maker('flyer-maker', 'Flyer Maker', 794, 1123, 'Grand Opening', 'Visit us today — 50% off'),
  maker('invitation-card-maker', 'Invitation Card Maker', 1050, 600, 'You are Invited', 'Saturday, 7 PM — join us'),
  maker('greeting-card-maker', 'Greeting Card Maker', 1050, 750, 'Eid Mubarak', 'Wishing you joy and blessings'),
  maker('label-maker', 'Label Maker', 800, 400, 'Homemade Pickle', 'Made with love — 500g'),
  palette('monochrome-palette-generator', 'Monochrome Palette Generator', [0, 0, 0, 0, 0], 'One hue, five lightness steps — calm and safe'),
  palette('analogous-palette-generator', 'Analogous Palette Generator', [-40, -20, 0, 20, 40], 'Neighbouring hues — harmonious, low contrast'),
  palette('complementary-palette-generator', 'Complementary Palette Generator', [0, 180, 0, 180, 0], 'Opposite hues — maximum contrast'),
  palette('triadic-palette-generator', 'Triadic Palette Generator', [0, 120, 240, 0, 120], 'Three hues 120° apart — vibrant but balanced'),
  palette('split-complementary-palette-generator', 'Split-Complementary Palette Generator', [0, 150, 210, 0, 150], 'Base plus two neighbours of its opposite — softer contrast'),
  palette('tetradic-palette-generator', 'Tetradic Palette Generator', [0, 60, 180, 240, 0], 'Two complementary pairs — rich, use one as dominant'),
];
// Monochrome needs lightness steps, not hue rotation — patch its compute.
designMega[6] = mk('monochrome-palette-generator', 'Monochrome Palette Generator',
  'Generate a monochrome colour palette from a base colour.',
  ['monochrome palette generator', 'colour palette', 'rang palette'],
  [t('base', 'Base colour (hex)', '#14532d')],
  ({ base }) => {
    const hex = hexOk(base, 'Base colour');
    const [h, s] = hexToHsl(hex);
    const colours = [18, 32, 46, 62, 80].map((l) => hslToHex(h, s, l));
    return out(`Palette from ${hex}:\n${colours.join('  ')}\n\nCSS variables:\n:root {\n${colours.map((c, i) => `--colour-${i + 1}: ${c};`).join('\n')}\n}`,
      'One hue, five lightness steps — calm and safe');
  }, 'Same hue at five lightness levels');

/* ---------- Creator utilities (12) ---------- */
const MORSE: Record<string, string> = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.' };
const SMALL: Record<string, string> = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' };
export const creatorMega: TextToolSpec[] = [
  mk('twitch-bio-generator', 'Twitch Bio Generator', 'Write a streamer bio from your game, schedule and vibe.',
    ['twitch bio generator', 'streamer bio'],
    [t('name', 'Channel name', 'ZainabPlays'), t('game', 'Main game / content', 'Valorant and chill games'), t('schedule', 'Stream schedule', 'Fri–Sun, 8 PM PKT')],
    ({ name, game, schedule }) => out([
      `🎮 ${req(name, 'Channel name')} | ${req(game, 'Content')}`,
      `📅 Live ${req(schedule, 'Schedule')} — come say salaam!`,
      `💬 Urdu + English chat welcome · No toxicity, only good vibes`,
      `🎯 Goal: build a friendly community, one stream at a time`,
      `📩 Business: DM on Instagram @buildwithzainab_`,
    ].join('\n'), 'Paste into your Twitch About panel — keep schedule updated'),
    'Bio lines assembled from your channel details'),
  mk('discord-bio-generator', 'Discord Bio Generator', 'Write a Discord About Me from your interests and status.',
    ['discord bio generator', 'discord about me'],
    [t('name', 'Display name', 'Zainab'), t('interests', 'Interests (comma separated)', 'AI tools, web design, chai'), t('status', 'Status line', 'Building ToolKoraHub')],
    ({ name, interests, status }) => out([
      `✨ ${req(name, 'Name')} — ${req(status, 'Status')}`,
      `🌿 Into: ${req(interests, 'Interests')}`,
      `💬 DMs open for collabs · Be kind, no spam`,
      `🕐 PKT (UTC+5) · replies within a day, InshaAllah`,
    ].join('\n'), 'Fits the Discord About Me box'),
    'Bio lines assembled from your details'),
  mk('reddit-post-formatter', 'Reddit Post Formatter', 'Format a post with title, TL;DR and clean paragraphs for Reddit markdown.',
    ['reddit post formatter', 'reddit markdown'],
    [t('title', 'Post title', 'I built 4,500+ free browser tools — ask me anything'), a('body', 'Post body', 'I have been building free tools that run fully in the browser.\n\nNo uploads, no sign-up. Happy to answer questions about how it works.'), t('tldr', 'TL;DR (one line)', 'Free browser tools, zero uploads, AMA')],
    ({ title, body, tldr }) => out(`**${req(title, 'Title')}**\n\n${req(body, 'Body')}\n\n---\n\n**TL;DR:** ${req(tldr, 'TL;DR')}`,
      'Paste into Reddit markdown mode — bold title, rule, TL;DR at the end'),
    'Reddit markdown structure applied'),
  mk('quora-answer-formatter', 'Quora Answer Formatter', 'Structure an answer with a direct opening, steps and a closing line.',
    ['quora answer formatter', 'quora answer likho'],
    [t('question', 'Question', 'How can a small business get customers online?'), a('points', 'Your points, one per line', 'Make a clear page with prices\nAdd a WhatsApp button\nKeep Google profile updated')],
    ({ question, points }) => {
      const lines = req(points, 'Points').split('\n').map((s) => s.trim()).filter(Boolean);
      if (!lines.length) throw new Error('Add at least one point, one per line.');
      return out(`Short answer: it comes down to ${lines.length} things.\n\n${lines.map((p, i) => `${i + 1}. **${p}**`).join('\n\n')}\n\nStart with the first one today — small, clear steps beat a perfect plan.`,
        `Formatted for: ${req(question, 'Question')}`);
    }, 'Direct answer first, numbered points, practical close'),
  mk('medium-title-generator', 'Medium Title Generator', 'Generate headline options for a Medium story topic.',
    ['medium title generator', 'headline generator'],
    [t('topic', 'Story topic', 'building free tools in the browser'), t('audience', 'Audience', 'beginner developers')],
    ({ topic, audience }) => {
      const tp = req(topic, 'Topic'), au = req(audience, 'Audience');
      return out([
        `I Tried ${tp} — Here Is What Actually Worked`,
        `The Beginner-Friendly Guide to ${tp}`,
        `7 Lessons About ${tp} I Wish I Knew Earlier`,
        `Why ${au} Should Care About ${tp}`,
        `${tp}: A Practical Playbook, No Fluff`,
        `What Nobody Tells You About ${tp}`,
      ].join('\n'), 'Pick one, then make the subtitle promise the payoff');
    }, 'Proven headline patterns filled with your topic'),
  mk('small-text-generator', 'Small Text Generator', 'Convert text to small caps Unicode for bios and usernames.',
    ['small text generator', 'small caps text'],
    [t('text', 'Your text', 'Build With Zainab')],
    ({ text }) => out(req(text, 'Text').toLowerCase().split('').map((c) => SMALL[c] ?? c).join(''),
      'Unicode small caps — paste into bios, captions and usernames'),
    'Letter-by-letter Unicode small-caps mapping'),
  mk('morse-code-translator', 'Morse Code Translator', 'Translate text to Morse code, or Morse back to text.',
    ['morse code translator', 'morse code'],
    [t('text', 'Text or Morse (dots/dashes)', 'SOS HELP')],
    ({ text }) => {
      const s = req(text, 'Text');
      if (/^[.\-\s/]+$/.test(s)) {
        const rev = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));
        const decoded = s.split('/').map((word) => word.trim().split(/\s+/).map((code) => rev[code] ?? '?').join('')).join(' ');
        return out(decoded, 'Decoded from Morse — ? means an unknown code');
      }
      const encoded = s.toUpperCase().split(' ').map((word) =>
        word.split('').map((c) => MORSE[c] ?? '').filter(Boolean).join(' ')).join(' / ');
      if (!encoded.replace(/[/\s]/g, '')) throw new Error('Use letters A–Z and digits 0–9.');
      return out(encoded, 'International Morse — / separates words');
    }, 'International Morse code table, both directions'),
  mk('binary-translator', 'Binary Translator', 'Translate text to binary, or binary back to text.',
    ['binary translator', 'text to binary'],
    [t('text', 'Text or binary (0/1 groups)', 'Hi')],
    ({ text }) => {
      const s = req(text, 'Text');
      if (/^[01\s]+$/.test(s) && s.replace(/\s/g, '').length >= 8) {
        const bytes = s.trim().split(/\s+/).map((b) => parseInt(b, 2));
        if (bytes.some((b) => Number.isNaN(b) || b > 255)) throw new Error('Binary groups must be bytes (8 bits).');
        return out(new TextDecoder().decode(new Uint8Array(bytes)), 'Decoded UTF-8 bytes');
      }
      const bytes = new TextEncoder().encode(s);
      return out([...bytes].map((b) => b.toString(2).padStart(8, '0')).join(' '), 'UTF-8 bytes, 8 bits each');
    }, 'UTF-8 byte encoding, both directions'),
  mk('leet-speak-converter', 'Leet Speak Converter', 'Convert text to leet speak (1337) style.',
    ['leet speak converter', '1337 text'],
    [t('text', 'Your text', 'elite hacker')],
    ({ text }) => {
      const map: Record<string, string> = { a: '4', e: '3', g: '6', i: '1', l: '1', o: '0', s: '5', t: '7', z: '2' };
      return out(req(text, 'Text').split('').map((c) => map[c.toLowerCase()] ?? c).join(''),
        'Classic leet substitutions — still readable, mostly');
    }, 'Letter-to-number leet substitutions'),
  mk('yoda-speak-generator', 'Yoda Speak Generator', 'Rearrange a sentence into Yoda-style word order (playful heuristic).',
    ['yoda speak generator', 'yoda talk'],
    [t('text', 'Your sentence', 'You must learn patience')],
    ({ text }) => {
      const words = req(text, 'Sentence').replace(/[.!?]+$/, '').split(/\s+/);
      if (words.length < 3) throw new Error('Give a sentence of at least 3 words.');
      const mid = Math.ceil(words.length / 2);
      const reordered = [...words.slice(mid), ...words.slice(0, mid)];
      reordered[0] = reordered[0].charAt(0).toUpperCase() + reordered[0].slice(1);
      return out(`${reordered.join(' ')}, hmm.`, 'Playful word-order shuffle — Yoda grammar is an art, this is a toy');
    }, 'Object-first word order heuristic'),
  mk('shakespeare-insult-generator', 'Shakespeare Insult Generator', 'Generate a Shakespeare-style insult from period vocabulary.',
    ['shakespeare insult generator', 'funny insult'],
    [t('name', 'Who is it for? (optional name)', 'friend')],
    ({ name }) => {
      const adj = ['lily-livered', 'beef-witted', 'clapper-clawed', 'dizzy-eyed', 'elf-skinned', 'fen-sucked', 'goatish', 'horn-beast', 'idle-headed', 'knotty-pated', 'loggerheaded', 'motley-minded'];
      const adj2 = ['base-court', 'bat-fowling', 'beetle-headed', 'boil-brained', 'clotpole', 'dread-bolted', 'earth-vexing', 'flap-mouthed', 'folly-fallen', 'guts-griping', 'half-faced', 'hasty-witted'];
      const noun = ['apple-john', 'baggage', 'barnacle', 'bladder', 'boar-pig', 'bugbear', 'coxcomb', 'dewberry', 'flap-dragon', 'giglet', 'haggard', 'harpy', 'knave', 'maggot-pie', 'nuthook', 'pigeon-egg'];
      return out(`Thou ${pick(adj)}, ${pick(adj2)} ${pick(noun)}!`,
        `For ${String(name).trim() || 'friend'} — run again for a new one. All words are genuine Shakespeare-era insults`);
    }, 'Random period adjective + adjective + noun'),
  mk('pick-up-line-generator', 'Pick-Up Line Generator', 'Generate a light, respectful pick-up line around a topic.',
    ['pick up line generator', 'funny lines'],
    [t('topic', 'Topic (coffee, books, stars…)', 'coffee')],
    ({ topic }) => {
      const tp = req(topic, 'Topic');
      const lines = [
        `Are you ${tp}? Because my day gets better the moment you show up.`,
        `I was having an ordinary day — then ${tp} walked in. Hi, I'm glad you're here.`,
        `Quick question: is ${tp} always this interesting, or is it just you?`,
        `You must be ${tp}, because I keep finding reasons to come back.`,
        `If smiles were ${tp}, you'd owe me a refill.`,
      ];
      return out(pick(lines), 'Keep it kind and take no gracefully — run again for another');
    }, 'Template lines filled with your topic'),
];

/* ---------- Letter generators (7, text category) ---------- */
const letter = (slug: string, title: string, fields: Field[], body: (v: Record<string, string | number>) => string): TextToolSpec =>
  mk(slug, title, `Draft a professional ${title.replace(' Generator', '').toLowerCase()} ready to copy and sign.`,
    [title.toLowerCase(), 'letter likho', 'formal letter'], fields,
    (v) => out(body(v), 'Review names, dates and facts before sending — this is a draft, not legal advice'),
    'Formal letter structure with your details');
export const letterMega: TextToolSpec[] = [
  letter('termination-letter-generator', 'Termination Letter Generator',
    [t('employee', 'Employee name', 'Ali Raza'), t('role', 'Job title', 'Sales Assistant'), t('company', 'Company', 'ABC Traders'), t('date', 'Last working day', '31 December 2026'), t('reason', 'Reason (brief, factual)', 'repeated unexcused absences despite written warnings')],
    (v) => `Dear ${req(v.employee, 'Employee')},\n\nThis letter confirms that your employment as ${req(v.role, 'Role')} at ${req(v.company, 'Company')} will end on ${req(v.date, 'Date')}.\n\nReason: ${req(v.reason, 'Reason')}.\n\nYour final settlement, including any outstanding salary and accrued leave, will be processed as per company policy and applicable law. Please return all company property by your last working day.\n\nWe wish you well in your future endeavours.\n\nSincerely,\n[Your name]\n[Title], ${req(v.company, 'Company')}`),
  letter('promotion-letter-generator', 'Promotion Letter Generator',
    [t('employee', 'Employee name', 'Fatima Noor'), t('oldRole', 'Current title', 'Junior Designer'), t('newRole', 'New title', 'Senior Designer'), t('company', 'Company', 'ABC Studio'), t('date', 'Effective date', '1 January 2027')],
    (v) => `Dear ${req(v.employee, 'Employee')},\n\nWe are pleased to inform you that you have been promoted from ${req(v.oldRole, 'Current title')} to ${req(v.newRole, 'New title')} at ${req(v.company, 'Company')}, effective ${req(v.date, 'Date')}.\n\nThis promotion recognises your consistent performance and contribution. Your revised salary and benefits will be confirmed in a separate annexure.\n\nCongratulations — we look forward to your continued growth with us.\n\nSincerely,\n[Your name]\n[Title], ${req(v.company, 'Company')}`),
  letter('transfer-letter-generator', 'Transfer Letter Generator',
    [t('employee', 'Employee name', 'Usman Tariq'), t('role', 'Job title', 'Accounts Officer'), t('from', 'Current branch/department', 'Lahore Head Office'), t('to', 'New branch/department', 'Karachi Branch'), t('date', 'Reporting date', '5 January 2027')],
    (v) => `Dear ${req(v.employee, 'Employee')},\n\nYou are hereby transferred from ${req(v.from, 'Current branch')} to ${req(v.to, 'New branch')} in your role as ${req(v.role, 'Role')}. Please report to your new manager on ${req(v.date, 'Date')}.\n\nYour salary, grade and service record remain unchanged. Please complete handover of your current responsibilities before relieving.\n\nWe appreciate your flexibility and wish you success in the new assignment.\n\nSincerely,\n[Your name]\nHuman Resources`),
  letter('salary-increment-letter-generator', 'Salary Increment Letter Generator',
    [t('employee', 'Employee name', 'Ayesha Khan'), t('role', 'Job title', 'Content Writer'), t('oldSalary', 'Current monthly salary', 'Rs 80,000'), t('newSalary', 'New monthly salary', 'Rs 95,000'), t('date', 'Effective date', '1 January 2027')],
    (v) => `Dear ${req(v.employee, 'Employee')},\n\nIn recognition of your performance as ${req(v.role, 'Role')}, your monthly salary is revised from ${req(v.oldSalary, 'Current salary')} to ${req(v.newSalary, 'New salary')}, effective ${req(v.date, 'Date')}.\n\nAll other terms of your employment remain unchanged. The revised amount will reflect in your next payroll.\n\nThank you for your hard work — keep it up.\n\nSincerely,\n[Your name]\n[Title]`),
  letter('visa-request-letter-generator', 'Visa Request Letter Generator',
    [t('name', 'Applicant name', 'Zainab Fatima'), t('country', 'Country / embassy', 'United Arab Emirates'), t('purpose', 'Purpose of visit', 'tourism'), t('dates', 'Travel dates', '10–17 February 2027'), t('job', 'Your job / occupation', 'Web designer and content creator')],
    (v) => `To,\nThe Visa Officer\nEmbassy/Consulate of ${req(v.country, 'Country')}\n\nSubject: Request for visit visa\n\nRespected Sir/Madam,\n\nI, ${req(v.name, 'Name')}, respectfully request a visit visa for ${req(v.purpose, 'Purpose')} from ${req(v.dates, 'Dates')}. I work as a ${req(v.job, 'Occupation')} and will bear all travel and accommodation expenses myself. I have strong ties to my home country and will return before my visa expires.\n\nI shall be grateful for a favourable decision. Supporting documents are attached.\n\nYours faithfully,\n${req(v.name, 'Name')}\n[Phone] · [Email]`),
  letter('sponsorship-letter-generator', 'Sponsorship Letter Generator',
    [t('sponsor', 'Sponsor / company name', 'ABC Traders'), t('event', 'Event or person sponsored', 'City Tech Meetup 2027'), t('amount', 'Sponsorship amount / support', 'Rs 100,000'), t('benefit', 'What you expect in return', 'logo on banners and a speaking slot')],
    (v) => `Dear Organisers,\n\n${req(v.sponsor, 'Sponsor')} is pleased to sponsor ${req(v.event, 'Event')} with support of ${req(v.amount, 'Amount')}.\n\nIn return, we request ${req(v.benefit, 'Benefit')}. Please share the sponsorship agreement and payment details so we can proceed.\n\nWe look forward to a successful partnership.\n\nSincerely,\n[Your name]\n${req(v.sponsor, 'Sponsor')}`),
  letter('character-certificate-letter-generator', 'Character Certificate Letter Generator',
    [t('name', 'Person name', 'Bilal Ahmed'), t('known', 'Known since (years)', '5 years'), t('relation', 'Your relation (teacher, employer…)', 'employer'), t('qualities', 'Qualities (comma separated)', 'honest, punctual, hardworking')],
    (v) => `TO WHOM IT MAY CONCERN\n\nThis is to certify that ${req(v.name, 'Name')} is known to me for the past ${req(v.known, 'Known since')} in my capacity as ${req(v.relation, 'Relation')}.\n\nDuring this time I have found ${req(v.name, 'Name')} to be ${req(v.qualities, 'Qualities')}. To the best of my knowledge, ${req(v.name, 'Name')} bears a good moral character and has no record of misconduct.\n\nI wish ${req(v.name, 'Name')} every success in future.\n\n[Your name]\n[Title / Organisation]\n[Phone] · [Date]`),
];

/* ---------- File makers + barcodes (15, file category) ---------- */
type FF = FileToolSpec['fields'][number];
const ft = (name: string, labelEn: string, def: string): FF => ({ name, labelEn, kind: 'text', defaultValue: def });
const fa = (name: string, labelEn: string, def: string): FF => ({ name, labelEn, kind: 'textarea', defaultValue: def });
const enc = new TextEncoder();
function fmk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: FF[],
  run: FileToolSpec['run']): FileToolSpec {
  return { slug, titleEn, summaryEn, keywords, fields, run, noFile: true,
    methodText: 'Generated in your browser — 0 bytes uploaded' };
}
const dlText = (text: string, name: string, mime: string, result: string, detail: string) =>
  ({ formattedResult: result, detailText: detail, downloadBytes: enc.encode(text), downloadName: name, downloadMime: mime });
const svgMaker = (slug: string, title: string, w: number, h: number, defTitle: string, defSub: string): FileToolSpec =>
  fmk(slug, title, `Design a ${title.replace(' Maker', '').toLowerCase()} and download it as SVG.`,
    [title.toLowerCase(), 'svg download', 'design banao'],
    [ft('title', 'Main text', defTitle), ft('sub', 'Second line', defSub), ft('bg', 'Background colour (hex)', '#14532d'), ft('accent', 'Accent colour (hex)', '#d4a017')],
    (c) => {
      const svg = svgCard(w, h, hexOk(String(c.values.bg), 'Background'), req(c.values.title, 'Main text'),
        String(c.values.sub), hexOk(String(c.values.accent), 'Accent'));
      return dlText(svg, `${slug}.svg`, 'image/svg+xml', `${title} ready — SVG download below`, `${w}×${h} SVG, editable in any design tool`);
    });
// EAN-13 / UPC-A bar patterns (standard L/G/R codes)
const EAN_L = ['0001101', '0011001', '0010011', '0111101', '0100011', '0110001', '0101111', '0111011', '0110111', '0001011'];
const EAN_G = ['0100111', '0110011', '0011011', '0100001', '0011101', '0111001', '0000101', '0010001', '0001001', '0010111'];
const EAN_R = EAN_L.map((p) => p.split('').map((b) => (b === '1' ? '0' : '1')).join(''));
const EAN_PARITY = ['LLLLLL', 'LLGLGG', 'LLGGLG', 'LLGGGL', 'LGLLGG', 'LGGLLG', 'LGGGLL', 'LGLGLG', 'LGLGGL', 'LGGLGL'];
function ean13Svg(digits12: string): { code: string; svg: string } {
  const d = digits12.split('').map(Number);
  const check = (10 - (d.reduce((sum, x, i) => sum + x * (i % 2 ? 3 : 1), 0) % 10)) % 10;
  const code = digits12 + check;
  const parity = EAN_PARITY[d[0]];
  let bits = '101';
  for (let i = 1; i <= 6; i++) bits += parity[i - 1] === 'L' ? EAN_L[Number(code[i])] : EAN_G[Number(code[i])];
  bits += '01010';
  for (let i = 7; i <= 12; i++) bits += EAN_R[Number(code[i])];
  bits += '101';
  const bars = bits.split('').map((b, i) => (b === '1' ? `<rect x="${20 + i * 3}" y="10" width="3" height="80" fill="#111"/>` : '')).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${40 + bits.length * 3}" height="120"><rect width="100%" height="100%" fill="#ffffff"/>${bars}<text x="50%" y="112" text-anchor="middle" font-family="monospace" font-size="16">${code}</text></svg>`;
  return { code, svg };
}
export const fileMega: FileToolSpec[] = [
  svgMaker('ebook-cover-maker', 'Ebook Cover Maker', 1600, 2560, 'My First Ebook', 'By Zainab Fatima'),
  svgMaker('id-card-maker', 'ID Card Maker', 1012, 638, 'Zainab Fatima', 'Web Designer · ID 001'),
  svgMaker('badge-maker', 'Badge Maker', 600, 600, 'VIP', 'Guest Pass'),
  svgMaker('ticket-maker', 'Ticket Maker', 1200, 500, 'Tech Meetup 2027', 'Admit One · Row A Seat 12'),
  svgMaker('voucher-maker', 'Voucher Maker', 1200, 500, 'Rs 500 OFF', 'Valid till 31 Dec 2026'),
  svgMaker('coupon-maker', 'Coupon Maker', 1200, 500, '20% OFF', 'Code: TOOLKORAHUB20'),
  fmk('nda-generator', 'NDA Generator', 'Draft a mutual non-disclosure agreement as a text download.',
    ['nda generator', 'non disclosure agreement'],
    [ft('partyA', 'Party A (name/company)', 'Zainab Fatima'), ft('partyB', 'Party B (name/company)', 'ABC Traders'), ft('purpose', 'Purpose of sharing', 'discussing a website project'), ft('years', 'Confidentiality years', '2')],
    (c) => {
      const text = `MUTUAL NON-DISCLOSURE AGREEMENT\n\nBetween ${req(c.values.partyA, 'Party A')} and ${req(c.values.partyB, 'Party B')}.\n\n1. Purpose: ${req(c.values.purpose, 'Purpose')}.\n2. Each party agrees to keep the other's confidential information secret and use it only for the purpose above.\n3. This duty lasts ${req(c.values.years, 'Years')} year(s) from disclosure.\n4. Information already public, or received lawfully from a third party, is not confidential.\n5. Neither party may copy or share confidential material beyond people who need it for the purpose.\n\nSigned:\n${req(c.values.partyA, 'Party A')} ______________  Date ______\n${req(c.values.partyB, 'Party B')} ______________  Date ______\n\nDraft template — get legal advice before relying on it.`;
      return dlText(text, 'nda.txt', 'text/plain', text, 'Text download below — review with a lawyer before signing');
    }),
  fmk('business-plan-generator', 'Business Plan Generator', 'Outline a one-page business plan from your idea, customer and pricing.',
    ['business plan generator', 'business plan banao'],
    [ft('name', 'Business name', 'Glow Studio'), ft('offer', 'What you sell', 'salon services with online booking'), ft('customer', 'Target customer', 'women in the city who book on WhatsApp'), ft('price', 'Pricing', 'Rs 1,500 average ticket'), ft('goal', 'First-year goal', '300 regular customers')],
    (c) => {
      const text = `BUSINESS PLAN — ${req(c.values.name, 'Business name')}\n\n1. Offer: ${req(c.values.offer, 'Offer')}\n2. Customer: ${req(c.values.customer, 'Customer')}\n3. Pricing: ${req(c.values.price, 'Pricing')}\n4. Marketing: Instagram reels, Google profile, WhatsApp booking link\n5. Operations: bookings by WhatsApp, daily cash/UPI reconciliation\n6. First-year goal: ${req(c.values.goal, 'Goal')}\n7. Risks: slow months — counter with packages and referrals\n\nNext step: talk to 10 potential customers this week and note exact words they use.`;
      return dlText(text, 'business-plan.txt', 'text/plain', text, 'One-page plan download below — fill real numbers as you learn');
    }),
  fmk('letter-generator', 'Letter Generator', 'Draft a formal letter for any subject as a text download.',
    ['letter generator', 'formal letter'],
    [ft('to', 'Recipient', 'The Manager, ABC Bank'), ft('subject', 'Subject', 'Request for account statement'), fa('body', 'Letter body', 'I request a statement of my account for the last six months for documentation purposes. Kindly issue it at your earliest convenience.'), ft('from', 'Your name', 'Zainab Fatima')],
    (c) => {
      const text = `To,\n${req(c.values.to, 'Recipient')}\n\nSubject: ${req(c.values.subject, 'Subject')}\n\nRespected Sir/Madam,\n\n${req(c.values.body, 'Body')}\n\nThank you for your time and consideration.\n\nYours faithfully,\n${req(c.values.from, 'Your name')}\n[Phone] · [Date]`;
      return dlText(text, 'letter.txt', 'text/plain', text, 'Text download below — add date and signature');
    }),
  fmk('certificate-generator', 'Certificate Generator', 'Design an achievement certificate and download it as SVG.',
    ['certificate generator', 'certificate banao'],
    [ft('name', 'Recipient name', 'Ali Raza'), ft('course', 'Achievement / course', 'Web Design Basics'), ft('org', 'Issuing organisation', 'ToolKoraHub Academy')],
    (c) => {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="990" viewBox="0 0 1400 990">\n  <rect width="1400" height="990" fill="#fffdf5"/>\n  <rect x="40" y="40" width="1320" height="910" fill="none" stroke="#14532d" stroke-width="6"/>\n  <text x="50%" y="220" text-anchor="middle" font-family="Georgia, serif" font-size="72" fill="#14532d">Certificate of Achievement</text>\n  <text x="50%" y="360" text-anchor="middle" font-family="Arial" font-size="34" fill="#444">This is proudly presented to</text>\n  <text x="50%" y="470" text-anchor="middle" font-family="Georgia, serif" font-size="84" font-weight="bold" fill="#111">${esc(req(c.values.name, 'Name'))}</text>\n  <text x="50%" y="590" text-anchor="middle" font-family="Arial" font-size="36" fill="#444">for successfully completing ${esc(req(c.values.course, 'Course'))}</text>\n  <text x="50%" y="820" text-anchor="middle" font-family="Arial" font-size="32" fill="#14532d">${esc(req(c.values.org, 'Organisation'))}</text>\n</svg>`;
      return dlText(svg, 'certificate.svg', 'image/svg+xml', 'Certificate ready — SVG download below', 'Print-ready A4 landscape proportions');
    }),
  fmk('ean-barcode-generator', 'EAN Barcode Generator', 'Generate a real EAN-13 barcode SVG with correct check digit.',
    ['ean barcode generator', 'ean 13 barcode'],
    [ft('digits', 'First 12 digits', '590123412345')],
    (c) => {
      const d = req(c.values.digits, 'Digits').replace(/\s/g, '');
      if (!/^\d{12}$/.test(d)) throw new Error('Enter exactly 12 digits — the 13th check digit is calculated.');
      const { code, svg } = ean13Svg(d);
      return dlText(svg, `ean13-${code}.svg`, 'image/svg+xml', `EAN-13 code: ${code}\nCheck digit: ${code[12]}`, 'Standard L/G/R encoding — SVG download below');
    }),
  fmk('upc-barcode-generator', 'UPC Barcode Generator', 'Generate a real UPC-A barcode SVG with correct check digit.',
    ['upc barcode generator', 'upc a barcode'],
    [ft('digits', 'First 11 digits', '03600029145')],
    (c) => {
      const d = req(c.values.digits, 'Digits').replace(/\s/g, '');
      if (!/^\d{11}$/.test(d)) throw new Error('Enter exactly 11 digits — the 12th check digit is calculated.');
      const { code, svg } = ean13Svg('0' + d);
      return dlText(svg, `upca-${code.slice(1)}.svg`, 'image/svg+xml', `UPC-A code: ${code.slice(1)}\nCheck digit: ${code[12]}`, 'UPC-A is EAN-13 with a leading zero — SVG download below');
    }),
  fmk('isbn-generator', 'ISBN Generator', 'Complete an ISBN-13 with its correct check digit.',
    ['isbn generator', 'isbn 13 check digit'],
    [ft('prefix', 'First 12 digits (978/979…)', '978030640615')],
    (c) => {
      const d = req(c.values.prefix, 'Digits').replace(/[-\s]/g, '');
      if (!/^\d{12}$/.test(d)) throw new Error('Enter exactly 12 digits — the check digit is calculated.');
      const check = (10 - (d.split('').reduce((s, x, i) => s + Number(x) * (i % 2 ? 3 : 1), 0) % 10)) % 10;
      return { formattedResult: `ISBN-13: ${d}${check}`, detailText: 'Check digit computed by the ISBN-13 rule — official ISBNs are issued by your national agency' };
    }),
  fmk('issn-generator', 'ISSN Generator', 'Complete an ISSN with its correct check character.',
    ['issn generator', 'issn check digit'],
    [ft('prefix', 'First 7 digits', '2049363')],
    (c) => {
      const d = req(c.values.prefix, 'Digits').replace(/[-\s]/g, '');
      if (!/^\d{7}$/.test(d)) throw new Error('Enter exactly 7 digits — the check character is calculated.');
      const sum = d.split('').reduce((s, x, i) => s + Number(x) * (8 - i), 0);
      const rem = (11 - (sum % 11)) % 11;
      const check = rem === 10 ? 'X' : String(rem);
      return { formattedResult: `ISSN: ${d.slice(0, 4)}-${d.slice(4)}${check}`, detailText: 'Mod-11 check character — official ISSNs are issued by the ISSN Network' };
    }),
  fmk('doi-generator', 'DOI Generator', 'Format a DOI from your registrant prefix and suffix.',
    ['doi generator', 'doi format'],
    [ft('prefix', 'Registrant prefix (10.xxxx)', '10.1234'), ft('suffix', 'Suffix (your article id)', 'toolkorahub.2026.001')],
    (c) => {
      const prefix = req(c.values.prefix, 'Prefix');
      if (!/^10\.\d{4,9}$/.test(prefix)) throw new Error('Prefix must look like 10.1234 (your Crossref/DataCite prefix).');
      const suffix = req(c.values.suffix, 'Suffix').replace(/\s+/g, '-');
      return { formattedResult: `DOI: ${prefix}/${suffix}\nLink: https://doi.org/${prefix}/${suffix}`,
        detailText: 'Formatting only — a DOI resolves only after registration with Crossref/DataCite' };
    }),
];

/* ---------- Audio / video (6) ---------- */
const ACAT = { slug: 'audio-video-utilities', categoryId: 'cat-audio-video-utilities', filterGroup: 'audio-video-utilities', categoryName: AUDIO_VIDEO_UTILITIES_CATEGORY };
function amk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: FF[],
  run: FileToolSpec['run'], opts: Partial<FileToolSpec> = {}): FileToolSpec {
  return { slug, titleEn, summaryEn, keywords, fields, run, category: ACAT,
    methodText: 'Audio stays in your browser — 0 bytes uploaded', ...opts };
}
function makeWav(samples: Int16Array, rate = 22050): Uint8Array {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const dv = new DataView(bytes.buffer);
  const put = (o: number, s: string) => { for (let i = 0; i < s.length; i++) bytes[o + i] = s.charCodeAt(i); };
  put(0, 'RIFF'); dv.setUint32(4, 36 + samples.length * 2, true); put(8, 'WAVE'); put(12, 'fmt ');
  dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
  dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true);
  dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  put(36, 'data'); dv.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => dv.setInt16(44 + i * 2, s, true));
  return bytes;
}
function synthWav(seconds: number, fn: (t: number) => number): Uint8Array {
  const rate = 22050, n = Math.floor(seconds * rate), samples = new Int16Array(n);
  for (let i = 0; i < n; i++) samples[i] = Math.max(-32767, Math.min(32767, Math.round(fn(i / rate) * 32767)));
  return makeWav(samples, rate);
}
let seed = 246813579;
const noise = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x40000000 - 1; };
const soundGen = (slug: string, title: string, kind: string): FileToolSpec =>
  amk(slug, title, `Generate a ${kind} sound WAV for focus or sleep (synthesised, not a recording).`,
    [title.toLowerCase(), 'sleep sound', 'focus sound'],
    [{ name: 'seconds', labelEn: 'Seconds (max 120)', kind: 'number', defaultValue: 30 }],
    (c) => {
      const s = Math.min(120, Math.max(1, Number(c.values.seconds) || 30));
      seed = 135792468; let lp = 0, lp2 = 0, crackle = 0;
      const wav = synthWav(s, (t) => {
        const w = noise();
        lp += 0.05 * (w - lp); lp2 += 0.008 * (w - lp2);
        if (kind === 'forest') return lp * 1.1 + Math.sin(2 * Math.PI * (2400 + 600 * Math.sin(t * 0.7)) * t) * 0.03 * Math.max(0, Math.sin(t * 0.9));
        if (kind === 'fireplace') { crackle = Math.random() < 0.0006 ? (Math.random() - 0.5) * 1.6 : crackle * 0.82; return lp2 * 2.2 + crackle; }
        return lp * 1.8 + Math.sin(2 * Math.PI * 90 * t) * 0.05; // fan
      });
      return { formattedResult: `${title}: ${s}s WAV ready`, detailText: 'Synthesised in your browser — loop it in any player',
        downloadBytes: wav, downloadName: `${slug}.wav`, downloadMime: 'audio/wav' };
    }, { noFile: true });
export const audioMega: FileToolSpec[] = [
  soundGen('forest-sound-generator', 'Forest Sound Generator', 'forest'),
  soundGen('fireplace-sound-generator', 'Fireplace Sound Generator', 'fireplace'),
  soundGen('fan-sound-generator', 'Fan Sound Generator', 'fan'),
  amk('meditation-timer', 'Meditation Timer', 'Plan a meditation session with interval bells and download a start/end bell WAV.',
    ['meditation timer', 'dhyaan timer'],
    [{ name: 'minutes', labelEn: 'Session minutes', kind: 'number', defaultValue: 10 },
     { name: 'interval', labelEn: 'Bell every (minutes, 0 = none)', kind: 'number', defaultValue: 5 }],
    (c) => {
      const mins = Math.min(180, Math.max(1, Number(c.values.minutes) || 10));
      const every = Math.max(0, Number(c.values.interval) || 0);
      const bells: string[] = ['0:00 start bell'];
      if (every > 0) for (let m = every; m < mins; m += every) bells.push(`${m}:00 interval bell`);
      bells.push(`${mins}:00 end bell`);
      const wav = synthWav(4, (t) => Math.sin(2 * Math.PI * 528 * t) * 0.5 * Math.exp(-1.1 * t)
        + Math.sin(2 * Math.PI * 1056 * t) * 0.18 * Math.exp(-1.8 * t));
      return { formattedResult: `Session: ${mins} minutes\n${bells.join('\n')}`,
        detailText: 'Bell WAV download below — play at each mark, or loop a silent timer app',
        downloadBytes: wav, downloadName: 'meditation-bell.wav', downloadMime: 'audio/wav' };
    }, { noFile: true }),
  amk('audio-playlist-maker', 'Audio Playlist Maker', 'Build an M3U playlist file from a list of track names or URLs.',
    ['audio playlist maker', 'm3u playlist'],
    [fa('tracks', 'Tracks, one per line (name or URL)', 'Morning Nasheed.mp3\nFocus Rain.mp3\nhttps://example.com/song.mp3')],
    (c) => {
      const lines = req(c.values.tracks, 'Tracks').split('\n').map((s) => s.trim()).filter(Boolean);
      if (!lines.length) throw new Error('Add at least one track, one per line.');
      const m3u = '#EXTM3U\n' + lines.map((l) => `#EXTINF:-1,${l.replace(/\.[^.]+$/, '').split('/').pop()}\n${l}`).join('\n') + '\n';
      return dlText(m3u, 'playlist.m3u', 'audio/x-mpegurl', `${lines.length} track(s) in playlist`, 'M3U download below — opens in VLC and most players');
    }, { noFile: true }),
  amk('video-format-checker', 'Video Format Checker', 'Check a video file’s real container format from its header bytes.',
    ['video format checker', 'video format batao'], [],
    (c) => {
      const b = c.bytes;
      const tag = (o: number, n: number) => String.fromCharCode(...b.subarray(o, o + n));
      const hex = [...b.subarray(0, 4)].map((x) => x.toString(16).padStart(2, '0')).join('');
      let kind = 'Unknown — header not recognised';
      if (tag(4, 4) === 'ftyp') {
        const brand = tag(8, 4);
        kind = brand.startsWith('qt') ? 'MOV (QuickTime)' : brand.includes('M4V') ? 'M4V' : `MP4 (brand ${brand.trim()})`;
      } else if (hex === '1a45dfa3') kind = 'WebM / Matroska (MKV)';
      else if (tag(0, 4) === 'RIFF' && tag(8, 4) === 'AVI ') kind = 'AVI';
      else if (b[0] === 0x47) kind = 'MPEG-TS';
      else if (tag(0, 3) === 'FLV') kind = 'FLV';
      return { formattedResult: `${c.fileName}: ${kind}`,
        detailText: 'Detected from file contents, not the name — codec details need a media parser' };
    }),
];
