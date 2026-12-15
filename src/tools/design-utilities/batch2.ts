import { requireText, type TextToolSpec } from '../text-utilities/template.ts';

// Step 78 mega expansion — 25 more Design & Colour tools from the verified
// CSV (TV-T-7771–7772, 7778, 7794–7804, 7806, 7812, 7814–7818, 7821–7824,
// 7832). Real SVG/CSS generated in the browser (copyable code), 0 bytes
// uploaded, no new dependency — lightweight for SEO.

type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: Field[], compute: Compute,
  methodText = 'Real SVG/CSS generated in your browser — copy the code into your project'): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت ڈیزائن اوزار — کوڈ کاپی کر کے اپنے پروجیکٹ میں لگائیں۔',
    methodText, keywords, fields, compute,
  };
}
const txt = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const num = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const area = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function hex(value: string | number, label = 'Colour'): string {
  const raw = String(value).trim();
  const full = /^#?[0-9a-fA-F]{3}$/.test(raw)
    ? `#${raw.replace('#', '').split('').map((c) => c + c).join('')}` : raw;
  if (!/^#[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Enter ${label} as HEX like #0F766E.`);
  return full.toUpperCase();
}
function hslHex(h: number, s: number, l: number): string {
  const hn = (((h % 360) + 360) % 360) / 360; const sn = s / 100; const ln = l / 100;
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const f = (t: number) => {
    let tt = t; if (tt < 0) tt += 1; if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  const to = (v: number) => Math.round(v * 255).toString(16).padStart(2, '0').toUpperCase();
  return `#${to(f(hn + 1 / 3))}${to(f(hn))}${to(f(hn - 1 / 3))}`;
}
function hexHue(value: string): number {
  const r = parseInt(value.slice(1, 3), 16) / 255;
  const g = parseInt(value.slice(3, 5), 16) / 255;
  const b = parseInt(value.slice(5, 7), 16) / 255;
  const max = Math.max(r, g, b); const min = Math.min(r, g, b); const d = max - min;
  if (d === 0) return 0;
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  h *= 60; return h < 0 ? h + 360 : h;
}
function svgCard(w: number, h: number, bg: string, inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n  <rect width="${w}" height="${h}" fill="${bg}"/>\n${inner}\n</svg>`;
}
function lines(value: string | number, label: string): string[] {
  const out = requireText(value, label).split('\n').map((l) => l.trim()).filter(Boolean);
  if (out.length === 0) throw new Error(`Enter at least one line for ${label.toLowerCase()}.`);
  return out;
}

const FONT_PAIRS: Array<[string, string, string]> = [
  ['Playfair Display', 'Inter', 'Elegant headings, clean body'],
  ['Montserrat', 'Open Sans', 'Bold geometric headings, friendly body'],
  ['Lora', 'Source Sans 3', 'Warm serif headings, readable body'],
  ['Poppins', 'Roboto', 'Modern rounded headings, neutral body'],
  ['Merriweather', 'Work Sans', 'Editorial serif, practical sans'],
  ['Space Grotesk', 'Inter', 'Techy headings, clean body'],
  ['Fraunces', 'Public Sans', 'Characterful serif, civic sans'],
  ['Archivo', 'Archivo', 'One family, many weights — safe and strong'],
];

export const specsBatch2: TextToolSpec[] = [
  mk('font-pair-finder', 'Font Pair Finder', 'فونٹ جوڑا تلاش (Font Pair Finder)',
    'Find heading and body font pairs that work together.',
    ['font pair finder', 'font pairing', 'heading body fonts'],
    [txt('style', 'Style (elegant, modern, editorial…)', 'modern')],
    ({ style }) => {
      const s = requireText(style, 'Style').trim().toLowerCase();
      const ranked = [...FONT_PAIRS].sort((a, b) =>
        Number(b[2].toLowerCase().includes(s)) - Number(a[2].toLowerCase().includes(s)));
      return {
        formattedResult: ranked.slice(0, 5).map(([h, b, note], i) =>
          `${i + 1}. Headings: ${h} · Body: ${b}\n   ${note}`).join('\n'),
        detailText: `Pairs ranked for "${s}" — preview before committing`,
      };
    }, 'Curated heading/body pairs, ranked by your style word'),
  mk('google-fonts-pair-finder', 'Google Fonts Pair Finder', 'گوگل فونٹس جوڑا (Google Fonts Pair Finder)',
    'Google Fonts pairs with ready-to-paste CSS import.',
    ['google fonts pair finder', 'google fonts pairing css'],
    [txt('style', 'Style (elegant, modern, editorial…)', 'elegant')],
    ({ style }) => {
      const s = requireText(style, 'Style').trim().toLowerCase();
      const ranked = [...FONT_PAIRS].sort((a, b) =>
        Number(b[2].toLowerCase().includes(s)) - Number(a[2].toLowerCase().includes(s)));
      const [h, b, note] = ranked[0];
      const fam = (f: string) => f.replace(/\s/g, '+');
      return {
        formattedResult: `Headings: ${h}\nBody: ${b}\n${note}\n\n@import url('https://fonts.googleapis.com/css2?family=${fam(h)}:wght@600;700&family=${fam(b)}:wght@400;500&display=swap');\n\nh1, h2, h3 { font-family: '${h}', serif; }\nbody { font-family: '${b}', sans-serif; }`,
        detailText: 'Paste the @import at the top of your CSS',
      };
    }, 'Top pair for your style with Google Fonts CSS'),
  mk('favicon-generator', 'Favicon Generator', 'فیویکن جنریٹر (Favicon Generator)',
    'Generate an SVG favicon from a letter and colour.',
    ['favicon generator', 'svg favicon maker'],
    [txt('letter', 'Letter or emoji', 'T'), txt('bg', 'Background colour (HEX)', '#0F766E')],
    ({ letter, bg }) => {
      const l = esc(requireText(letter, 'Letter').trim().slice(0, 2));
      const colour = hex(bg, 'background colour');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${colour}"/><text x="32" y="44" font-family="Arial, sans-serif" font-size="36" font-weight="700" fill="#FFFFFF" text-anchor="middle">${l}</text></svg>`;
      return {
        formattedResult: `${svg}\n\n<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,${encodeURIComponent(svg)}">`,
        detailText: 'Save the SVG as favicon.svg or paste the link tag',
      };
    }),
  mk('business-card-maker', 'Business Card Maker', 'بزنس کارڈ میکر (Business Card Maker)',
    'Design a printable business card as SVG code.',
    ['business card maker', 'visiting card design'],
    [txt('name', 'Your name', 'Zainab Fatima'), txt('role', 'Role', 'Web Developer'), txt('contact', 'Phone / email', 'hello@example.com'), txt('bg', 'Background (HEX)', '#123332')],
    ({ name, role, contact, bg }) => {
      const colour = hex(bg, 'background colour');
      return {
        formattedResult: svgCard(1050, 600, colour,
          `  <text x="70" y="240" font-family="Georgia, serif" font-size="72" fill="#FFFFFF">${esc(title(name))}</text>\n  <text x="72" y="320" font-family="Arial, sans-serif" font-size="40" fill="#D9E8E2">${esc(title(role))}</text>\n  <text x="72" y="500" font-family="Arial, sans-serif" font-size="36" fill="#FFFFFF">${esc(String(contact).trim())}</text>`),
        detailText: '1050×600 SVG (3.5×2in at 300dpi) — save as .svg and print',
      };
    }),
  mk('logo-maker', 'Logo Maker', 'لوگو میکر (Logo Maker)',
    'Create a clean text logo as SVG code.',
    ['logo maker', 'text logo generator', 'logo banao'],
    [txt('brand', 'Brand name', 'ToolKoraHub'), txt('colour', 'Colour (HEX)', '#0F766E')],
    ({ brand, colour }) => {
      const b = requireText(brand, 'Brand name').trim();
      const c = hex(colour);
      const initial = esc(b[0].toUpperCase());
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="180" viewBox="0 0 640 180">\n  <rect x="10" y="30" width="120" height="120" rx="28" fill="${c}"/>\n  <text x="70" y="118" font-family="Arial, sans-serif" font-size="72" font-weight="700" fill="#FFFFFF" text-anchor="middle">${initial}</text>\n  <text x="160" y="118" font-family="Georgia, serif" font-size="64" fill="#1F2937">${esc(b)}</text>\n</svg>`,
        detailText: 'Save as .svg — scales to any size without blur',
      };
    }),
  mk('social-media-post-designer', 'Social Media Post Designer', 'سوشل میڈیا پوسٹ ڈیزائنر (Social Media Post Designer)',
    'Design a square social post as SVG code.',
    ['social media post designer', 'instagram post maker'],
    [area('text', 'Post text (one line per row)', 'New tools are live!\nFree forever'), txt('bg', 'Background (HEX)', '#123332')],
    ({ text, bg }) => {
      const ls = lines(text, 'Post text').slice(0, 4);
      const colour = hex(bg, 'background colour');
      const inner = ls.map((l, i) =>
        `  <text x="540" y="${430 + i * 110}" font-family="Arial, sans-serif" font-size="${i === 0 ? 84 : 56}" font-weight="${i === 0 ? 700 : 400}" fill="#FFFFFF" text-anchor="middle">${esc(l)}</text>`).join('\n');
      return { formattedResult: svgCard(1080, 1080, colour, inner), detailText: '1080×1080 SVG — open in a browser and screenshot or convert to PNG' };
    }),
  mk('youtube-thumbnail-maker', 'YouTube Thumbnail Maker', 'یوٹیوب تھمب نیل میکر (YouTube Thumbnail Maker)',
    'Design a bold YouTube thumbnail as SVG code.',
    ['youtube thumbnail maker', 'thumbnail design'],
    [txt('title', 'Big title (3–5 words)', 'FREE TOOLS!'), txt('bg', 'Background (HEX)', '#B91C1C')],
    ({ title: t, bg }) => {
      const words = requireText(t, 'Title').trim().split(/\s+/).slice(0, 6);
      const colour = hex(bg, 'background colour');
      const inner = words.map((w, i) =>
        `  <text x="70" y="${230 + i * 150}" font-family="Arial Black, Arial, sans-serif" font-size="130" font-weight="900" fill="#FFFFFF">${esc(w.toUpperCase())}</text>`).join('\n');
      return { formattedResult: svgCard(1280, 720, colour, inner), detailText: '1280×720 SVG — convert to PNG/JPG for upload' };
    }),
  mk('chart-maker', 'Chart Maker', 'چارٹ میکر (Chart Maker)',
    'Make a bar chart from labels and values as SVG.',
    ['chart maker', 'bar chart generator'],
    [area('data', 'Data, one per line: Label, value', 'Jan, 40\nFeb, 65\nMar, 52\nApr, 80')],
    ({ data }) => {
      const rows = lines(data, 'Data').map((l) => {
        const [label, v] = l.split(',').map((x) => x.trim());
        const value = Number(v);
        if (!label || !Number.isFinite(value) || value < 0) throw new Error(`Use "Label, value" per line (bad line: "${l}").`);
        return { label, value };
      }).slice(0, 12);
      const max = Math.max(...rows.map((r) => r.value), 1);
      const bw = Math.floor(760 / rows.length);
      const inner = rows.map((r, i) => {
        const h = Math.round((r.value / max) * 380);
        const x = 70 + i * bw;
        return `  <rect x="${x}" y="${460 - h}" width="${bw - 16}" height="${h}" fill="#0F766E"/>\n  <text x="${x + (bw - 16) / 2}" y="495" font-family="Arial" font-size="22" text-anchor="middle">${esc(r.label)}</text>\n  <text x="${x + (bw - 16) / 2}" y="${445 - h}" font-family="Arial" font-size="22" text-anchor="middle">${r.value}</text>`;
      }).join('\n');
      return { formattedResult: svgCard(900, 540, '#FFFFFF', inner), detailText: `${rows.length} bars, scaled to max ${max}` };
    }),
  mk('graph-maker', 'Graph Maker', 'گراف میکر (Graph Maker)',
    'Plot a line graph from numbers as SVG.',
    ['graph maker', 'line graph generator'],
    [txt('values', 'Values, comma separated', '10, 25, 18, 40, 35, 55')],
    ({ values }) => {
      const nums = requireText(values, 'Values').split(',').map((v) => Number(v.trim()));
      if (nums.length < 2 || nums.some((n) => !Number.isFinite(n))) throw new Error('Enter at least two numbers separated by commas.');
      const max = Math.max(...nums); const min = Math.min(...nums, 0);
      const range = max - min || 1;
      const pts = nums.map((n, i) => {
        const x = 70 + (i * 760) / (nums.length - 1);
        const y = 460 - ((n - min) / range) * 380;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      });
      const dots = pts.map((p) => {
        const [x, y] = p.split(',');
        return `  <circle cx="${x}" cy="${y}" r="6" fill="#B91C1C"/>`;
      }).join('\n');
      return {
        formattedResult: svgCard(900, 540, '#FFFFFF',
          `  <polyline points="${pts.join(' ')}" fill="none" stroke="#0F766E" stroke-width="4"/>\n${dots}`),
        detailText: `${nums.length} points, min ${min}, max ${max}`,
      };
    }),
  mk('diagram-maker', 'Diagram Maker', 'ڈایاگرام میکر (Diagram Maker)',
    'Turn steps into a simple box diagram as SVG.',
    ['diagram maker', 'box diagram generator'],
    [area('steps', 'Boxes, one per line', 'Idea\nBuild\nTest\nLaunch')],
    ({ steps }) => {
      const ls = lines(steps, 'Boxes').slice(0, 8);
      const inner = ls.map((l, i) => {
        const y = 40 + i * 105;
        const arrow = i < ls.length - 1
          ? `\n  <path d="M450 ${y + 70} L450 ${y + 100}" stroke="#374151" stroke-width="4" marker-end="url(#a)"/>` : '';
        return `  <rect x="250" y="${y}" width="400" height="70" rx="14" fill="#ECFDF5" stroke="#0F766E" stroke-width="3"/>\n  <text x="450" y="${y + 45}" font-family="Arial" font-size="30" text-anchor="middle">${esc(l)}</text>${arrow}`;
      }).join('\n');
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${80 + ls.length * 105}" viewBox="0 0 900 ${80 + ls.length * 105}">\n  <defs><marker id="a" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#374151"/></marker></defs>\n  <rect width="900" height="${80 + ls.length * 105}" fill="#FFFFFF"/>\n${inner}\n</svg>`,
        detailText: `${ls.length} boxes with arrows`,
      };
    }),
  mk('flowchart-maker', 'Flowchart Maker', 'فلو چارٹ میکر (Flowchart Maker)',
    'Make a flowchart with a decision diamond as SVG.',
    ['flowchart maker', 'flow chart generator'],
    [txt('start', 'Start step', 'Start'), txt('decision', 'Decision question', 'Working?'), txt('yes', 'If yes', 'Ship it'), txt('no', 'If no', 'Fix it')],
    ({ start, decision, yes, no }) => ({
      formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="640" viewBox="0 0 900 640">\n  <rect width="900" height="640" fill="#FFFFFF"/>\n  <rect x="330" y="30" width="240" height="70" rx="35" fill="#ECFDF5" stroke="#0F766E" stroke-width="3"/>\n  <text x="450" y="75" font-family="Arial" font-size="30" text-anchor="middle">${esc(String(start).trim())}</text>\n  <path d="M450 100 L450 170" stroke="#374151" stroke-width="4"/>\n  <polygon points="450,170 650,260 450,350 250,260" fill="#FFFBEB" stroke="#D97706" stroke-width="3"/>\n  <text x="450" y="270" font-family="Arial" font-size="30" text-anchor="middle">${esc(String(decision).trim())}</text>\n  <path d="M450 350 L450 430" stroke="#374151" stroke-width="4"/>\n  <text x="470" y="400" font-family="Arial" font-size="24">Yes</text>\n  <rect x="330" y="430" width="240" height="70" rx="14" fill="#ECFDF5" stroke="#0F766E" stroke-width="3"/>\n  <text x="450" y="475" font-family="Arial" font-size="30" text-anchor="middle">${esc(String(yes).trim())}</text>\n  <path d="M650 260 L800 260 L800 465 L570 465" fill="none" stroke="#B91C1C" stroke-width="4"/>\n  <text x="700" y="240" font-family="Arial" font-size="24">No: ${esc(String(no).trim())}</text>\n</svg>`,
      detailText: 'Start → decision → yes box, no loops back',
    })),
  mk('mind-map-maker', 'Mind Map Maker', 'مائنڈ میپ میکر (Mind Map Maker)',
    'Make a mind map with a centre and branches as SVG.',
    ['mind map maker', 'mindmap generator'],
    [txt('centre', 'Centre idea', 'ToolKoraHub'), area('branches', 'Branches, one per line', 'PDF tools\nImage tools\nLanguages\nSEO')],
    ({ centre, branches }) => {
      const c = requireText(centre, 'Centre idea').trim();
      const bs = lines(branches, 'Branches').slice(0, 8);
      const inner = bs.map((b, i) => {
        const angle = (i / bs.length) * Math.PI * 2 - Math.PI / 2;
        const x = 450 + Math.cos(angle) * 320;
        const y = 320 + Math.sin(angle) * 220;
        return `  <line x1="450" y1="320" x2="${x.toFixed(0)}" y2="${y.toFixed(0)}" stroke="#0F766E" stroke-width="3"/>\n  <rect x="${(x - 110).toFixed(0)}" y="${(y - 32).toFixed(0)}" width="220" height="64" rx="32" fill="#ECFDF5" stroke="#0F766E"/>\n  <text x="${x.toFixed(0)}" y="${(y + 8).toFixed(0)}" font-family="Arial" font-size="26" text-anchor="middle">${esc(b)}</text>`;
      }).join('\n');
      return {
        formattedResult: svgCard(900, 640, '#FFFFFF',
          `${inner}\n  <circle cx="450" cy="320" r="90" fill="#0F766E"/>\n  <text x="450" y="330" font-family="Arial" font-size="30" font-weight="700" fill="#FFFFFF" text-anchor="middle">${esc(c)}</text>`),
        detailText: `${bs.length} branches around "${c}"`,
      };
    }),
  mk('wireframe-maker', 'Wireframe Maker', 'وائر فریم میکر (Wireframe Maker)',
    'Sketch a web page wireframe as SVG.',
    ['wireframe maker', 'website wireframe'],
    [txt('title', 'Page title', 'My Website')],
    ({ title: t }) => {
      const name = esc(requireText(t, 'Page title').trim());
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="640" viewBox="0 0 900 640">\n  <rect width="900" height="640" fill="#FFFFFF"/>\n  <rect x="30" y="30" width="840" height="70" fill="#E5E7EB"/>\n  <text x="60" y="75" font-family="Arial" font-size="32" font-weight="700">${name}</text>\n  <rect x="30" y="130" width="840" height="220" fill="#D1FAE5"/>\n  <text x="450" y="250" font-family="Arial" font-size="36" text-anchor="middle">Hero section</text>\n  <rect x="30" y="380" width="260" height="180" fill="#E5E7EB"/>\n  <rect x="320" y="380" width="260" height="180" fill="#E5E7EB"/>\n  <rect x="610" y="380" width="260" height="180" fill="#E5E7EB"/>\n  <text x="450" y="610" font-family="Arial" font-size="24" text-anchor="middle">Footer</text>\n</svg>`,
        detailText: 'Header, hero, three cards, footer — a starting sketch',
      };
    }),
  mk('mockup-generator', 'Mockup Generator', 'موک اپ جنریٹر (Mockup Generator)',
    'Put your app name in a phone mockup as SVG.',
    ['mockup generator', 'phone mockup maker'],
    [txt('app', 'App name', 'ToolKoraHub'), txt('colour', 'Colour (HEX)', '#0F766E')],
    ({ app, colour }) => {
      const a = esc(requireText(app, 'App name').trim());
      const c = hex(colour);
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="820" viewBox="0 0 420 820">\n  <rect x="10" y="10" width="400" height="800" rx="48" fill="#111827"/>\n  <rect x="28" y="28" width="364" height="764" rx="36" fill="#FFFFFF"/>\n  <rect x="28" y="28" width="364" height="150" rx="36" fill="${c}"/>\n  <text x="210" y="118" font-family="Arial" font-size="44" font-weight="700" fill="#FFFFFF" text-anchor="middle">${a}</text>\n  <rect x="58" y="220" width="304" height="90" rx="18" fill="#F3F4F6"/>\n  <rect x="58" y="340" width="304" height="90" rx="18" fill="#F3F4F6"/>\n  <rect x="58" y="460" width="304" height="90" rx="18" fill="#F3F4F6"/>\n  <rect x="58" y="650" width="304" height="80" rx="40" fill="${c}"/>\n  <text x="210" y="700" font-family="Arial" font-size="34" fill="#FFFFFF" text-anchor="middle">Get Started</text>\n</svg>`,
        detailText: 'Phone frame with header, cards and button',
      };
    }),
  mk('texture-generator', 'Texture Generator', 'ٹیکسچر جنریٹر (Texture Generator)',
    'Generate a repeating dot/grid texture as CSS/SVG.',
    ['texture generator', 'background pattern css'],
    [txt('colour', 'Dot colour (HEX)', '#0F766E'), num('gap', 'Gap px (8–80)', 24)],
    ({ colour, gap }) => {
      const c = hex(colour);
      const g = Number(gap);
      if (!Number.isInteger(g) || g < 8 || g > 80) throw new Error('Gap must be a whole number from 8 to 80.');
      return {
        formattedResult: `/* CSS dot texture */\nbackground-color: #FFFFFF;\nbackground-image: radial-gradient(${c} 1.5px, transparent 1.5px);\nbackground-size: ${g}px ${g}px;\n\n<!-- SVG tile -->\n<svg xmlns="http://www.w3.org/2000/svg" width="${g}" height="${g}"><circle cx="2" cy="2" r="1.5" fill="${c}"/></svg>`,
        detailText: `Dots every ${g}px — lightweight, no image file`,
      };
    }),
  mk('button-hover-effect-generator', 'Button Hover Effect Generator', 'بٹن ہوور ایفیکٹ (Button Hover Effect Generator)',
    'Generate button CSS with a smooth hover effect.',
    ['button hover effect generator', 'css button hover'],
    [txt('colour', 'Button colour (HEX)', '#0F766E')],
    ({ colour }) => {
      const c = hex(colour);
      return {
        formattedResult: `.btn {\n  background: ${c};\n  color: #FFFFFF;\n  padding: 12px 28px;\n  border: none;\n  border-radius: 999px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: transform .2s ease, box-shadow .2s ease, filter .2s ease;\n}\n.btn:hover {\n  transform: translateY(-2px);\n  filter: brightness(1.08);\n  box-shadow: 0 10px 24px rgba(0,0,0,.18);\n}\n.btn:active { transform: translateY(0); }`,
        detailText: 'Transform/opacity-friendly hover — smooth and cheap',
      };
    }),
  mk('table-styler', 'Table Styler', 'ٹیبل اسٹائلر (Table Styler)',
    'Generate clean table CSS with zebra rows.',
    ['table styler', 'css table style generator'],
    [txt('colour', 'Header colour (HEX)', '#0F766E')],
    ({ colour }) => {
      const c = hex(colour);
      return {
        formattedResult: `table { width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; }\nth { background: ${c}; color: #FFFFFF; text-align: left; padding: 12px; }\ntd { padding: 12px; border-bottom: 1px solid #E5E7EB; }\ntr:nth-child(even) td { background: #F9FAFB; }\ntr:hover td { background: #ECFDF5; }`,
        detailText: 'Paste into your stylesheet',
      };
    }),
  mk('form-styler', 'Form Styler', 'فارم اسٹائلر (Form Styler)',
    'Generate friendly form input CSS.',
    ['form styler', 'css form style generator'],
    [txt('colour', 'Focus colour (HEX)', '#0F766E')],
    ({ colour }) => {
      const c = hex(colour);
      return {
        formattedResult: `label { display: block; font-weight: 600; margin: 16px 0 6px; }\ninput, textarea, select {\n  width: 100%; padding: 12px 14px;\n  border: 1.5px solid #D1D5DB; border-radius: 12px;\n  font: inherit; background: #FFFFFF;\n}\ninput:focus, textarea:focus, select:focus {\n  outline: 3px solid ${c}33;\n  border-color: ${c};\n}`,
        detailText: '44px+ touch targets, clear focus ring',
      };
    }),
  mk('pricing-table-generator', 'Pricing Table Generator', 'قیمت ٹیبل جنریٹر (Pricing Table Generator)',
    'Generate a pricing table as HTML + CSS.',
    ['pricing table generator', 'pricing plans html'],
    [area('plans', 'Plans, one per line: Name, price, feature', 'Basic, Rs 0, Core tools\nPro, Rs 999, Everything')],
    ({ plans }) => {
      const rows = lines(plans, 'Plans').map((l) => {
        const [name, price, feature] = l.split(',').map((x) => x.trim());
        if (!name || !price) throw new Error(`Use "Name, price, feature" per line (bad line: "${l}").`);
        return { name, price, feature: feature ?? '' };
      }).slice(0, 4);
      const cards = rows.map((r) =>
        `  <div class="plan"><h3>${esc(r.name)}</h3><p class="price">${esc(r.price)}</p><p>${esc(r.feature)}</p><button>Choose ${esc(r.name)}</button></div>`).join('\n');
      return {
        formattedResult: `<div class="pricing">\n${cards}\n</div>\n<style>\n.pricing{display:flex;gap:16px;flex-wrap:wrap;font-family:Arial,sans-serif}\n.plan{border:1.5px solid #E5E7EB;border-radius:16px;padding:24px;min-width:200px}\n.price{font-size:32px;font-weight:700}\n.plan button{background:#0F766E;color:#fff;border:none;padding:12px 24px;border-radius:999px;cursor:pointer}\n</style>`,
        detailText: `${rows.length} plan card(s) — paste into your page`,
      };
    }),
  mk('timeline-maker', 'Timeline Maker', 'ٹائم لائن میکر (Timeline Maker)',
    'Make a vertical timeline as SVG.',
    ['timeline maker', 'timeline generator'],
    [area('events', 'Events, one per line: Year — event', '2024 — Started\n2025 — First tools\n2026 — Launch')],
    ({ events }) => {
      const ls = lines(events, 'Events').slice(0, 8);
      const inner = ls.map((l, i) => {
        const y = 70 + i * 95;
        return `  <circle cx="120" cy="${y}" r="14" fill="#0F766E"/>\n  <text x="170" y="${y + 10}" font-family="Arial" font-size="30">${esc(l)}</text>`;
      }).join('\n');
      const h = 90 + ls.length * 95;
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${h}" viewBox="0 0 900 ${h}">\n  <rect width="900" height="${h}" fill="#FFFFFF"/>\n  <line x1="120" y1="50" x2="120" y2="${h - 40}" stroke="#0F766E" stroke-width="5"/>\n${inner}\n</svg>`,
        detailText: `${ls.length} events on one line`,
      };
    }),
  mk('avatar-generator', 'Avatar Generator', 'اوتار جنریٹر (Avatar Generator)',
    'Generate an initials avatar as SVG.',
    ['avatar generator', 'initials avatar maker'],
    [txt('name', 'Name', 'Zainab Fatima'), txt('colour', 'Background (HEX)', '#0F766E')],
    ({ name, colour }) => {
      const parts = requireText(name, 'Name').trim().split(/\s+/);
      const initials = esc((parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase());
      const c = hex(colour, 'background colour');
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><circle cx="128" cy="128" r="128" fill="${c}"/><text x="128" y="158" font-family="Arial, sans-serif" font-size="96" font-weight="700" fill="#FFFFFF" text-anchor="middle">${initials}</text></svg>`,
        detailText: `Initials "${initials}" — save as .svg for profile pictures`,
      };
    }),
  mk('wallpaper-generator', 'Wallpaper Generator', 'وال پیپر جنریٹر (Wallpaper Generator)',
    'Generate a gradient phone wallpaper as SVG.',
    ['wallpaper generator', 'gradient wallpaper maker'],
    [txt('from', 'From colour (HEX)', '#0F766E'), txt('to', 'To colour (HEX)', '#123332'), txt('word', 'Word on wallpaper (optional)', 'Breathe')],
    ({ from, to, word }) => {
      const a = hex(from, 'from colour'); const b = hex(to, 'to colour');
      const w = esc(String(word ?? '').trim());
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">\n  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>\n  <rect width="1080" height="1920" fill="url(#g)"/>\n  <circle cx="860" cy="360" r="300" fill="#FFFFFF" opacity="0.14"/>\n  <circle cx="180" cy="1560" r="380" fill="#FFFFFF" opacity="0.10"/>\n${w ? `  <text x="540" y="1000" font-family="Georgia, serif" font-size="110" fill="#FFFFFF" text-anchor="middle">${w}</text>\n` : ''}</svg>`,
        detailText: '1080×1920 SVG — convert to PNG for your phone',
      };
    }),
  mk('poster-maker', 'Poster Maker', 'پوسٹر میکر (Poster Maker)',
    'Design an event poster as SVG code.',
    ['poster maker', 'event poster design'],
    [txt('headline', 'Headline', 'Grand Opening'), txt('details', 'Date / place line', 'Saturday · Main Bazaar'), txt('bg', 'Background (HEX)', '#7C2D12')],
    ({ headline, details, bg }) => {
      const colour = hex(bg, 'background colour');
      return {
        formattedResult: svgCard(900, 1273, colour,
          `  <text x="450" y="420" font-family="Georgia, serif" font-size="110" font-weight="700" fill="#FFFFFF" text-anchor="middle">${esc(requireText(headline, 'Headline').trim())}</text>\n  <line x1="300" y1="500" x2="600" y2="500" stroke="#FDE68A" stroke-width="8"/>\n  <text x="450" y="620" font-family="Arial" font-size="52" fill="#FDE68A" text-anchor="middle">${esc(String(details).trim())}</text>`),
        detailText: 'A-ratio poster SVG — print or share',
      };
    }),
  mk('certificate-maker', 'Certificate Maker', 'سرٹیفکیٹ میکر (Certificate Maker)',
    'Create a certificate of achievement as SVG.',
    ['certificate maker', 'certificate generator'],
    [txt('name', 'Recipient name', 'Ali Hassan'), txt('award', 'For what?', 'Best Student'), txt('issuer', 'Issued by', 'ToolKoraHub Academy')],
    ({ name, award, issuer }) => ({
      formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="850" viewBox="0 0 1200 850">\n  <rect width="1200" height="850" fill="#FFFBEB"/>\n  <rect x="40" y="40" width="1120" height="770" fill="none" stroke="#B45309" stroke-width="6"/>\n  <text x="600" y="190" font-family="Georgia, serif" font-size="64" text-anchor="middle">Certificate of Achievement</text>\n  <text x="600" y="300" font-family="Arial" font-size="34" text-anchor="middle">This is proudly presented to</text>\n  <text x="600" y="420" font-family="Georgia, serif" font-size="84" font-weight="700" text-anchor="middle">${esc(title(name))}</text>\n  <text x="600" y="520" font-family="Arial" font-size="38" text-anchor="middle">for ${esc(requireText(award, 'Award').trim())}</text>\n  <text x="600" y="700" font-family="Arial" font-size="34" text-anchor="middle">${esc(title(issuer))}</text>\n</svg>`,
      detailText: 'Landscape certificate SVG — print at A4',
    })),
  mk('colour-scheme-generator', 'Colour Scheme Generator', 'رنگ اسکیم جنریٹر (Colour Scheme Generator)',
    'Build a full colour scheme from one base colour.',
    ['colour scheme generator', 'color scheme maker', 'rang scheme'],
    [txt('base', 'Base colour (HEX)', '#0F766E')],
    ({ base }) => {
      const c = hex(base, 'base colour');
      const h = hexHue(c);
      const scheme: Array<[string, string]> = [
        ['Base', c],
        ['Complementary', hslHex(h + 180, 65, 45)],
        ['Analogous A', hslHex(h + 30, 65, 50)],
        ['Analogous B', hslHex(h - 30, 65, 50)],
        ['Triadic A', hslHex(h + 120, 65, 50)],
        ['Triadic B', hslHex(h + 240, 65, 50)],
        ['Light tint', hslHex(h, 55, 88)],
        ['Deep shade', hslHex(h, 60, 22)],
      ];
      return {
        formattedResult: scheme.map(([n, v]) => `${n}: ${v}`).join('\n')
          + `\n\n:root {\n${scheme.map(([n, v]) => `  --${n.toLowerCase().replace(/\s/g, '-')}: ${v};`).join('\n')}\n}`,
        detailText: 'Harmonies computed from the base hue — CSS variables included',
      };
    }, 'Colour-wheel harmonies from your base colour'),
];

function title(value: string | number): string {
  return String(value ?? '').trim().replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
