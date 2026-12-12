import { designMega } from '../mega-depth/specs.ts';
import { designMega3 } from '../mega-depth/specs3.ts';
import { designMega4 } from '../mega-depth/specs4.ts';
import { createTextTool, DESIGN_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { specsBatch2 } from './batch2.ts';

// Step 65 mega expansion — 25 Design & Colour tools from the verified CSV
// (TV-T-7766–7768, 7770, 7773–7777, 7779, 7786–7792, 7805, 7807–7811,
// 7813, 7828). Real CSS/colour computation in the browser, 0 bytes uploaded.
// File-based design tools (palette from image, meme, watermark) skipped —
// they need the file shell decision, not faked.

type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: Field[], compute: Compute,
  methodText = 'Computed in your browser — copy the CSS or values into your project'): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت ڈیزائن اوزار — نتیجہ کاپی کر کے اپنے پروجیکٹ میں لگائیں۔',
    methodText, keywords, fields, compute,
  };
}
const hexField = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: `${label} (HEX)`, labelUr: `${label} (HEX)`, kind: 'text', defaultValue: def });
const numField = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const textField = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });

interface Rgb { r: number; g: number; b: number }
function parseHex(value: string | number): Rgb {
  const raw = String(value).trim().replace(/^#/, '');
  const full = /^[0-9a-fA-F]{3}$/.test(raw) ? raw.split('').map((c) => c + c).join('') : raw;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) throw new Error(`Enter a HEX colour like #0F766E (got "${String(value)}").`);
  return { r: parseInt(full.slice(0, 2), 16), g: parseInt(full.slice(2, 4), 16), b: parseInt(full.slice(4, 6), 16) };
}
function toHex({ r, g, b }: Rgb): string {
  return `#${[r, g, b].map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}
function rgbToHsl({ r, g, b }: Rgb): { h: number; s: number; l: number } {
  const rn = r / 255; const gn = g / 255; const bn = b / 255;
  const max = Math.max(rn, gn, bn); const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2; const d = max - min;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  return { h, s: s * 100, l: l * 100 };
}
function hslToRgb(h: number, s: number, l: number): Rgb {
  const hn = (((h % 360) + 360) % 360) / 360; const sn = s / 100; const ln = l / 100;
  if (sn === 0) { const v = ln * 255; return { r: v, g: v, b: v }; }
  const q = ln < 0.5 ? ln * (1 + sn) : ln + sn - ln * sn;
  const p = 2 * ln - q;
  const hue = (t: number) => {
    let tt = t; if (tt < 0) tt += 1; if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  return { r: hue(hn + 1 / 3) * 255, g: hue(hn) * 255, b: hue(hn - 1 / 3) * 255 };
}
function luminance({ r, g, b }: Rgb): number {
  const f = (v: number) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
function num(value: string | number, label: string, min: number, max: number): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${label} must be between ${min} and ${max}.`);
  return n;
}
function describe(c: Rgb): string {
  const { h, s, l } = rgbToHsl(c);
  return `${toHex(c)} · rgb(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}) · hsl(${Math.round(h)}, ${Math.round(s)}%, ${Math.round(l)}%)`;
}
const NAMED: [string, string][] = [
  ['black', '#000000'], ['white', '#FFFFFF'], ['red', '#FF0000'], ['green', '#008000'],
  ['blue', '#0000FF'], ['yellow', '#FFFF00'], ['orange', '#FFA500'], ['purple', '#800080'],
  ['pink', '#FFC0CB'], ['brown', '#A52A2A'], ['gray', '#808080'], ['teal', '#008080'],
  ['navy', '#000080'], ['maroon', '#800000'], ['olive', '#808000'], ['lime', '#00FF00'],
  ['aqua', '#00FFFF'], ['fuchsia', '#FF00FF'], ['silver', '#C0C0C0'], ['gold', '#FFD700'],
  ['coral', '#FF7F50'], ['salmon', '#FA8072'], ['khaki', '#F0E68C'], ['beige', '#F5F5DC'],
  ['ivory', '#FFFFF0'], ['turquoise', '#40E0D0'], ['violet', '#EE82EE'], ['indigo', '#4B0082'],
  ['crimson', '#DC143C'], ['tomato', '#FF6347'], ['orchid', '#DA70D6'], ['plum', '#DDA0DD'],
  ['slateblue', '#6A5ACD'], ['skyblue', '#87CEEB'], ['seagreen', '#2E8B57'], ['forestgreen', '#228B22'],
  ['darkgreen', '#006400'], ['chocolate', '#D2691E'], ['peru', '#CD853F'], ['tan', '#D2B48C'],
  ['wheat', '#F5DEB3'], ['snow', '#FFFAFA'], ['mintcream', '#F5FFFA'], ['azure', '#F0FFFF'],
  ['lavender', '#E6E6FA'], ['mistyrose', '#FFE4E1'], ['peachpuff', '#FFDAB9'], ['steelblue', '#4682B4'],
];

const specs: TextToolSpec[] = [
  mk('colour-picker', 'Colour Picker', 'رنگ چننے والا (Colour Picker)',
    'Pick a colour and get HEX, RGB, HSL, shades and tints.',
    ['color picker', 'colour picker online', 'hex rgb hsl', 'rang picker'],
    [hexField('colour', 'Colour', '#0F766E')],
    ({ colour }) => {
      const c = parseHex(colour); const { h, s, l } = rgbToHsl(c);
      const shades = [90, 70, 50, 30, 10].map((p) => toHex({ r: c.r * p / 100, g: c.g * p / 100, b: c.b * p / 100 }));
      const tints = [10, 30, 50, 70, 90].map((p) => toHex({ r: c.r + (255 - c.r) * p / 100, g: c.g + (255 - c.g) * p / 100, b: c.b + (255 - c.b) * p / 100 }));
      return {
        formattedResult: `${describe(c)}\nShades: ${shades.join('  ')}\nTints:  ${tints.join('  ')}\nComplementary: ${toHex(hslToRgb(h + 180, s, l))}`,
        detailText: 'Shades mix toward black, tints mix toward white',
      };
    }),

  mk('gradient-generator', 'Gradient Generator', 'گریڈینٹ جنریٹر (Gradient Generator)',
    'Generate CSS linear gradient code from two colours.',
    ['css gradient generator', 'linear gradient maker'],
    [hexField('from', 'Start colour', '#0F766E'), hexField('to', 'End colour', '#F59E0B'),
     numField('angle', 'Angle (degrees)', 135)],
    ({ from, to, angle }) => {
      const a = toHex(parseHex(from)); const b = toHex(parseHex(to));
      const deg = num(angle, 'Angle', -360, 360);
      return {
        formattedResult: `background: linear-gradient(${deg}deg, ${a}, ${b});`,
        detailText: `Linear gradient ${a} → ${b} at ${deg}°`,
      };
    }),

  mk('palette-generator', 'Palette Generator', 'رنگ پیلیٹ جنریٹر (Palette Generator)',
    'Generate a 5-colour palette from a base colour.',
    ['color palette generator', 'colour scheme palette'],
    [hexField('base', 'Base colour', '#0F766E')],
    ({ base }) => {
      const { h, s, l } = rgbToHsl(parseHex(base));
      const palette = [
        hslToRgb(h, s, Math.max(12, l - 24)), hslToRgb(h, s, l),
        hslToRgb(h + 30, Math.min(100, s + 8), Math.min(72, l + 14)),
        hslToRgb(h + 180, s, l), hslToRgb(h + 210, Math.max(20, s - 12), Math.min(80, l + 24)),
      ];
      return {
        formattedResult: palette.map(describe).join('\n'),
        detailText: 'Base, darker shade, warm neighbour, complementary and soft accent',
      };
    }),

  mk('contrast-checker', 'Contrast Checker', 'کنٹراسٹ چیکر (Contrast Checker)',
    'Check WCAG contrast ratio between text and background colours.',
    ['wcag contrast checker', 'colour contrast ratio', 'accessibility contrast'],
    [hexField('text', 'Text colour', '#111827'), hexField('bg', 'Background colour', '#FFFFFF')],
    ({ text, bg }) => {
      const ratio = contrast(parseHex(text), parseHex(bg));
      const verdict = (need: number) => (ratio >= need ? 'PASS' : 'FAIL');
      return {
        formattedResult: `Contrast ratio: ${ratio.toFixed(2)} : 1\nAA normal text (4.5:1): ${verdict(4.5)}\nAA large text (3:1): ${verdict(3)}\nAAA normal text (7:1): ${verdict(7)}`,
        detailText: 'WCAG 2.1 relative-luminance formula',
      };
    }, 'WCAG 2.1 relative luminance: (L1 + 0.05) / (L2 + 0.05)'),

  mk('box-shadow-generator', 'Box Shadow Generator', 'باکس شیڈو جنریٹر (Box Shadow Generator)',
    'Generate CSS box-shadow code with your offsets, blur and colour.',
    ['css box shadow generator', 'shadow maker css'],
    [numField('x', 'X offset (px)', 0), numField('y', 'Y offset (px)', 10),
     numField('blur', 'Blur (px)', 24), numField('spread', 'Spread (px)', 0),
     hexField('colour', 'Shadow colour', '#000000'), numField('opacity', 'Opacity % (0–100)', 18)],
    ({ x, y, blur, spread, colour, opacity }) => {
      const c = parseHex(colour); const o = num(opacity, 'Opacity', 0, 100) / 100;
      return {
        formattedResult: `box-shadow: ${num(x, 'X offset', -200, 200)}px ${num(y, 'Y offset', -200, 200)}px ${num(blur, 'Blur', 0, 400)}px ${num(spread, 'Spread', -100, 100)}px rgba(${c.r}, ${c.g}, ${c.b}, ${o.toFixed(2)});`,
        detailText: 'Paste into your CSS rule',
      };
    }),

  mk('border-radius-preview', 'Border Radius Preview', 'بارڈر ریڈیس (Border Radius Preview)',
    'Generate CSS border-radius code for rounded corners.',
    ['css border radius generator', 'rounded corners css'],
    [numField('tl', 'Top-left (px)', 24), numField('tr', 'Top-right (px)', 24),
     numField('br', 'Bottom-right (px)', 24), numField('bl', 'Bottom-left (px)', 24)],
    ({ tl, tr, br, bl }) => ({
      formattedResult: `border-radius: ${num(tl, 'Top-left', 0, 500)}px ${num(tr, 'Top-right', 0, 500)}px ${num(br, 'Bottom-right', 0, 500)}px ${num(bl, 'Bottom-left', 0, 500)}px;`,
      detailText: 'Order: top-left, top-right, bottom-right, bottom-left',
    })),

  mk('css-button-maker', 'CSS Button Maker', 'سی ایس ایس بٹن میکر (CSS Button Maker)',
    'Generate ready CSS for a styled button with hover state.',
    ['css button generator', 'button maker css'],
    [hexField('bg', 'Button colour', '#0F766E'), hexField('fg', 'Text colour', '#FFFFFF'),
     numField('radius', 'Corner radius (px)', 12), numField('padY', 'Vertical padding (px)', 12),
     numField('padX', 'Horizontal padding (px)', 24), numField('font', 'Font size (px)', 16)],
    ({ bg, fg, radius, padY, padX, font }) => {
      const b = parseHex(bg); const ratio = contrast(parseHex(fg), b);
      const { h, s, l } = rgbToHsl(b);
      const hover = toHex(hslToRgb(h, s, Math.max(0, l - 8)));
      return {
        formattedResult: `.btn {\n  background: ${toHex(b)};\n  color: ${toHex(parseHex(fg))};\n  padding: ${num(padY, 'Vertical padding', 0, 80)}px ${num(padX, 'Horizontal padding', 0, 120)}px;\n  border: none;\n  border-radius: ${num(radius, 'Radius', 0, 100)}px;\n  font-size: ${num(font, 'Font size', 8, 48)}px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.btn:hover { background: ${hover}; }`,
        detailText: `Text contrast ${ratio.toFixed(2)}:1 ${ratio >= 4.5 ? '(AA pass)' : '(below AA 4.5:1 — consider darker background or text)'}`,
      };
    }),

  mk('css-gradient-text-generator', 'CSS Gradient Text Generator', 'گریڈینٹ متن (CSS Gradient Text)',
    'Generate CSS for gradient-coloured heading text.',
    ['gradient text css', 'css gradient text generator'],
    [hexField('from', 'Start colour', '#7C3AED'), hexField('to', 'End colour', '#DB2777'),
     numField('angle', 'Angle (degrees)', 90)],
    ({ from, to, angle }) => ({
      formattedResult: `.gradient-text {\n  background: linear-gradient(${num(angle, 'Angle', -360, 360)}deg, ${toHex(parseHex(from))}, ${toHex(parseHex(to))});\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}`,
      detailText: 'Works in modern browsers; keep a solid fallback colour for very old ones',
    })),

  mk('image-placeholder-generator', 'Image Placeholder Generator', 'تصویر پلیس ہولڈر (Image Placeholder)',
    'Generate an SVG placeholder image (data URI) at any size.',
    ['placeholder image generator', 'dummy image svg'],
    [numField('width', 'Width (px)', 800), numField('height', 'Height (px)', 450),
     hexField('bg', 'Background colour', '#E5E7EB'), textField('label', 'Label text', '800 × 450')],
    ({ width, height, bg, label }) => {
      const w = Math.round(num(width, 'Width', 10, 4000)); const h = Math.round(num(height, 'Height', 10, 4000));
      const safe = String(label).replace(/[<>&"]/g, '').slice(0, 60) || `${w} × ${h}`;
      const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><rect width='100%' height='100%' fill='${toHex(parseHex(bg))}'/><text x='50%' y='50%' font-family='sans-serif' font-size='${Math.max(14, Math.round(w / 20))}' fill='#6B7280' text-anchor='middle' dominant-baseline='middle'>${safe}</text></svg>`;
      return {
        formattedResult: `data:image/svg+xml,${encodeURIComponent(svg)}`,
        detailText: `${w}×${h} SVG placeholder — use as an <img> src, no file needed`,
      };
    }),

  mk('favicon-preview', 'Favicon Preview', 'فیویکون پریویو (Favicon Preview)',
    'Generate favicon link tags and the sizes every site needs.',
    ['favicon sizes', 'favicon html code'],
    [textField('file', 'Icon file name', 'favicon.png'), hexField('theme', 'Theme colour', '#0F766E')],
    ({ file, theme }) => {
      const name = String(file).trim().replace(/[<>"\s]/g, '') || 'favicon.png';
      const base = name.replace(/\.[^.]+$/, '');
      return {
        formattedResult: `<link rel="icon" type="image/png" sizes="32x32" href="/${base}-32x32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/${base}-16x16.png">\n<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">\n<meta name="theme-color" content="${toHex(parseHex(theme))}">`,
        detailText: 'Export your icon at 16, 32, 180, 192 and 512 px for full coverage',
      };
    }),

  mk('colour-blindness-simulator', 'Colour Blindness Simulator', 'رنگ اندھا پن سمیولیٹر (Colour Blindness Simulator)',
    'See how a colour looks with common colour-vision types.',
    ['color blindness simulator', 'colour vision deficiency'],
    [hexField('colour', 'Colour', '#DC2626')],
    ({ colour }) => {
      const c = parseHex(colour);
      const sim = (m: number[]) => toHex({
        r: m[0] * c.r + m[1] * c.g + m[2] * c.b,
        g: m[3] * c.r + m[4] * c.g + m[5] * c.b,
        b: m[6] * c.r + m[7] * c.g + m[8] * c.b,
      });
      return {
        formattedResult: `Original: ${toHex(c)}\nProtanopia (no red): ${sim([0.567, 0.433, 0, 0.558, 0.442, 0, 0, 0.242, 0.758])}\nDeuteranopia (no green): ${sim([0.625, 0.375, 0, 0.7, 0.3, 0, 0, 0.3, 0.7])}\nTritanopia (no blue): ${sim([0.95, 0.05, 0, 0, 0.433, 0.567, 0, 0.475, 0.525])}\nAchromatopsia (no colour): ${sim([0.299, 0.587, 0.114, 0.299, 0.587, 0.114, 0.299, 0.587, 0.114])}`,
        detailText: 'Standard simulation matrices — approximate, for design checking',
      };
    }, 'Brettel-style simulation matrices applied to the colour'),

  mk('palette-contrast-report', 'Palette Contrast Report', 'پیليٹ کنٹراسٹ رپورٹ (Palette Contrast Report)',
    'Check every pair in your palette for WCAG contrast.',
    ['palette accessibility check', 'colour palette contrast'],
    [{ name: 'colours', labelEn: 'HEX colours, comma separated', labelUr: 'HEX رنگ، کاما سے الگ', kind: 'textarea', defaultValue: '#111827, #FFFFFF, #0F766E, #F59E0B' }],
    ({ colours }) => {
      const list = String(colours).split(/[,\s]+/).filter(Boolean).slice(0, 8).map(parseHex);
      if (list.length < 2) throw new Error('Enter at least two HEX colours.');
      const lines: string[] = [];
      for (let i = 0; i < list.length; i += 1) {
        for (let j = i + 1; j < list.length; j += 1) {
          const ratio = contrast(list[i], list[j]);
          lines.push(`${toHex(list[i])} vs ${toHex(list[j])}: ${ratio.toFixed(2)}:1 ${ratio >= 4.5 ? 'AA ✓' : ratio >= 3 ? 'large text only' : 'too low ✗'}`);
        }
      }
      return { formattedResult: lines.join('\n'), detailText: `${list.length} colours, ${lines.length} pairs checked` };
    }),

  mk('css-clip-path-generator', 'CSS Clip-Path Generator', 'کلپ پاتھ جنریٹر (CSS Clip-Path)',
    'Generate CSS clip-path polygons: triangle, hexagon, star and more.',
    ['css clip path generator', 'polygon clip path'],
    [textField('shape', 'Shape (triangle, hexagon, pentagon, diamond, star, arrow)', 'hexagon')],
    ({ shape }) => {
      const shapes: Record<string, string> = {
        triangle: 'polygon(50% 0%, 0% 100%, 100% 100%)',
        hexagon: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
        pentagon: 'polygon(50% 0%, 100% 38%, 81% 100%, 19% 100%, 0% 38%)',
        diamond: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        star: 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)',
        arrow: 'polygon(0% 20%, 60% 20%, 60% 0%, 100% 50%, 60% 100%, 60% 80%, 0% 80%)',
      };
      const key = String(shape).trim().toLowerCase();
      if (!shapes[key]) throw new Error('Choose: triangle, hexagon, pentagon, diamond, star or arrow.');
      return { formattedResult: `clip-path: ${shapes[key]};`, detailText: `${key} clip-path — apply to any element` };
    }),

  mk('css-grid-generator', 'CSS Grid Generator', 'سی ایس ایس گرڈ جنریٹر (CSS Grid Generator)',
    'Generate CSS grid layout code with columns, rows and gap.',
    ['css grid generator', 'grid layout maker'],
    [numField('cols', 'Columns (1–12)', 3), numField('rows', 'Rows (1–12)', 2), numField('gap', 'Gap (px)', 16)],
    ({ cols, rows, gap }) => {
      const c = Math.round(num(cols, 'Columns', 1, 12)); const r = Math.round(num(rows, 'Rows', 1, 12));
      return {
        formattedResult: `.grid {\n  display: grid;\n  grid-template-columns: repeat(${c}, 1fr);\n  grid-template-rows: repeat(${r}, auto);\n  gap: ${num(gap, 'Gap', 0, 100)}px;\n}`,
        detailText: `${c} columns × ${r} rows, equal-width columns`,
      };
    }),

  mk('flexbox-generator', 'Flexbox Generator', 'فلیکسباکس جنریٹر (Flexbox Generator)',
    'Generate CSS flexbox code for direction, alignment and gap.',
    ['css flexbox generator', 'flex layout maker'],
    [textField('direction', 'Direction (row or column)', 'row'),
     textField('justify', 'Justify (start, center, end, between, around)', 'between'),
     textField('align', 'Align (start, center, end, stretch)', 'center'),
     numField('gap', 'Gap (px)', 16)],
    ({ direction, justify, align, gap }) => {
      const dir = String(direction).trim().toLowerCase();
      if (!['row', 'column'].includes(dir)) throw new Error('Direction must be row or column.');
      const jMap: Record<string, string> = { start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between', around: 'space-around' };
      const aMap: Record<string, string> = { start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch' };
      const j = jMap[String(justify).trim().toLowerCase()]; const a = aMap[String(align).trim().toLowerCase()];
      if (!j) throw new Error('Justify must be start, center, end, between or around.');
      if (!a) throw new Error('Align must be start, center, end or stretch.');
      return {
        formattedResult: `.flex {\n  display: flex;\n  flex-direction: ${dir};\n  justify-content: ${j};\n  align-items: ${a};\n  gap: ${num(gap, 'Gap', 0, 100)}px;\n}`,
        detailText: 'Modern flexbox with gap support',
      };
    }),

  mk('css-animation-generator', 'CSS Animation Generator', 'سی ایس ایس اینیمیشن جنریٹر (CSS Animation)',
    'Generate CSS keyframe animation: fade, slide, bounce, pulse, spin.',
    ['css animation generator', 'keyframes maker'],
    [textField('effect', 'Effect (fade, slide-up, bounce, pulse, spin)', 'fade'),
     numField('duration', 'Duration (seconds)', 1)],
    ({ effect, duration }) => {
      const d = num(duration, 'Duration', 0.1, 10);
      const frames: Record<string, string> = {
        fade: 'from { opacity: 0; }\n  to { opacity: 1; }',
        'slide-up': 'from { opacity: 0; transform: translateY(24px); }\n  to { opacity: 1; transform: translateY(0); }',
        bounce: '0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-16px); }',
        pulse: '0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.06); }',
        spin: 'from { transform: rotate(0deg); }\n  to { transform: rotate(360deg); }',
      };
      const key = String(effect).trim().toLowerCase();
      if (!frames[key]) throw new Error('Choose: fade, slide-up, bounce, pulse or spin.');
      const name = key.replace('-', '');
      const repeat = ['bounce', 'pulse', 'spin'].includes(key) ? ' infinite' : ' both';
      return {
        formattedResult: `@keyframes ${name} {\n  ${frames[key]}\n}\n.animated {\n  animation: ${name} ${d}s ease${repeat};\n}`,
        detailText: 'Transform/opacity only — smooth and cheap to render',
      };
    }),

  mk('svg-icon-maker', 'SVG Icon Maker', 'ایس وی جی آئیکن میکر (SVG Icon Maker)',
    'Generate a simple SVG icon: circle, square, triangle, star, heart.',
    ['svg icon generator', 'simple svg shapes'],
    [textField('shape', 'Shape (circle, square, triangle, star, heart)', 'star'),
     hexField('colour', 'Fill colour', '#F59E0B'), numField('size', 'Size (px)', 64)],
    ({ shape, colour, size }) => {
      const fill = toHex(parseHex(colour)); const s = Math.round(num(size, 'Size', 8, 512));
      const paths: Record<string, string> = {
        circle: `<circle cx="50" cy="50" r="42" fill="${fill}"/>`,
        square: `<rect x="10" y="10" width="80" height="80" rx="12" fill="${fill}"/>`,
        triangle: `<polygon points="50,8 92,88 8,88" fill="${fill}"/>`,
        star: `<polygon points="50,4 61,38 97,38 68,59 79,93 50,71 21,93 32,59 3,38 39,38" fill="${fill}"/>`,
        heart: `<path d="M50 86 C20 62 8 44 8 29 C8 15 19 6 31 6 C40 6 47 11 50 18 C53 11 60 6 69 6 C81 6 92 15 92 29 C92 44 80 62 50 86 Z" fill="${fill}"/>`,
      };
      const key = String(shape).trim().toLowerCase();
      if (!paths[key]) throw new Error('Choose: circle, square, triangle, star or heart.');
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 100 100">${paths[key]}</svg>`,
        detailText: 'Save as .svg or paste inline in HTML',
      };
    }),

  mk('pattern-generator', 'Pattern Generator', 'پیٹرن جنریٹر (Pattern Generator)',
    'Generate a CSS background pattern: dots, grid, stripes, checker.',
    ['css pattern generator', 'background pattern css'],
    [textField('pattern', 'Pattern (dots, grid, stripes, checker)', 'dots'),
     hexField('colour', 'Pattern colour', '#0F766E'), numField('size', 'Tile size (px)', 24)],
    ({ pattern, colour, size }) => {
      const c = toHex(parseHex(colour)); const s = Math.round(num(size, 'Tile size', 4, 200));
      const css: Record<string, string> = {
        dots: `background-image: radial-gradient(${c} 1.5px, transparent 1.5px);\n  background-size: ${s}px ${s}px;`,
        grid: `background-image: linear-gradient(${c}33 1px, transparent 1px), linear-gradient(90deg, ${c}33 1px, transparent 1px);\n  background-size: ${s}px ${s}px;`,
        stripes: `background: repeating-linear-gradient(45deg, ${c} 0 8px, transparent 8px ${s}px);`,
        checker: `background: repeating-conic-gradient(${c} 0% 25%, transparent 0% 50%) 0 0 / ${s * 2}px ${s * 2}px;`,
      };
      const key = String(pattern).trim().toLowerCase();
      if (!css[key]) throw new Error('Choose: dots, grid, stripes or checker.');
      return { formattedResult: `.pattern {\n  ${css[key]}\n}`, detailText: 'Pure CSS pattern, no image file' };
    }),

  mk('blob-generator', 'Blob Generator', 'بلاب جنریٹر (Blob Generator)',
    'Generate an organic blob shape with CSS border-radius.',
    ['blob shape generator', 'css blob maker'],
    [numField('seed', 'Variation (1–999)', 42), hexField('colour', 'Blob colour', '#A7F3D0')],
    ({ seed, colour }) => {
      let state = Math.round(num(seed, 'Variation', 1, 999)) * 2654435761 % 4294967296;
      const rand = () => { state = (state * 1664525 + 1013904223) % 4294967296; return state / 4294967296; };
      const v = () => Math.round(30 + rand() * 40);
      const radius = `${v()}% ${100 - v()}% ${v()}% ${100 - v()}% / ${v()}% ${v()}% ${100 - v()}% ${100 - v()}%`;
      return {
        formattedResult: `.blob {\n  width: 280px;\n  height: 280px;\n  background: ${toHex(parseHex(colour))};\n  border-radius: ${radius};\n}`,
        detailText: 'Same variation number always makes the same blob',
      };
    }),

  mk('wave-generator', 'Wave Generator', 'ویو جنریٹر (Wave Generator)',
    'Generate an SVG wave divider for section backgrounds.',
    ['svg wave generator', 'wave divider svg'],
    [hexField('colour', 'Wave colour', '#0F766E'), numField('height', 'Wave height (20–200)', 80)],
    ({ colour, height }) => {
      const h = Math.round(num(height, 'Wave height', 20, 200));
      const mid = Math.round(h / 2);
      return {
        formattedResult: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 ${h}" preserveAspectRatio="none"><path fill="${toHex(parseHex(colour))}" d="M0,${mid} C240,${h} 480,0 720,${mid} C960,${h} 1200,0 1440,${mid} L1440,${h} L0,${h} Z"/></svg>`,
        detailText: 'Stretch full width with CSS width:100%',
      };
    }),

  mk('glassmorphism-generator', 'Glassmorphism Generator', 'گلاس مورفزم جنریٹر (Glassmorphism)',
    'Generate frosted-glass CSS with blur and transparency.',
    ['glassmorphism css generator', 'frosted glass css'],
    [numField('blur', 'Blur (px)', 14), numField('opacity', 'White opacity % (0–100)', 18),
     numField('radius', 'Corner radius (px)', 20)],
    ({ blur, opacity, radius }) => ({
      formattedResult: `.glass {\n  background: rgba(255, 255, 255, ${(num(opacity, 'Opacity', 0, 100) / 100).toFixed(2)});\n  backdrop-filter: blur(${num(blur, 'Blur', 0, 60)}px);\n  -webkit-backdrop-filter: blur(${num(blur, 'Blur', 0, 60)}px);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  border-radius: ${num(radius, 'Radius', 0, 80)}px;\n}`,
      detailText: 'Place over a colourful background for the glass effect',
    })),

  mk('neumorphism-generator', 'Neumorphism Generator', 'نیو مورفزم جنریٹر (Neumorphism)',
    'Generate soft neumorphic shadow CSS from a background colour.',
    ['neumorphism css generator', 'soft ui shadow'],
    [hexField('bg', 'Background colour', '#E0E5EC'), numField('distance', 'Shadow distance (px)', 9),
     numField('radius', 'Corner radius (px)', 24)],
    ({ bg, distance, radius }) => {
      const c = parseHex(bg); const { h, s, l } = rgbToHsl(c);
      const dark = toHex(hslToRgb(h, s, Math.max(0, l - 14)));
      const light = toHex(hslToRgb(h, s, Math.min(100, l + 10)));
      const d = Math.round(num(distance, 'Distance', 1, 40));
      return {
        formattedResult: `.soft {\n  background: ${toHex(c)};\n  border-radius: ${num(radius, 'Radius', 0, 80)}px;\n  box-shadow: ${d}px ${d}px ${d * 2}px ${dark}, -${d}px -${d}px ${d * 2}px ${light};\n}`,
        detailText: 'Element and page must share the same background colour',
      };
    }),

  mk('css-loader-generator', 'CSS Loader Generator', 'سی ایس ایس لوڈر جنریٹر (CSS Loader)',
    'Generate a spinning CSS loading indicator.',
    ['css loader generator', 'spinner css code'],
    [hexField('colour', 'Spinner colour', '#0F766E'), numField('size', 'Size (px)', 44),
     numField('speed', 'Seconds per spin', 0.8)],
    ({ colour, size, speed }) => {
      const s = Math.round(num(size, 'Size', 12, 160));
      return {
        formattedResult: `.loader {\n  width: ${s}px;\n  height: ${s}px;\n  border-radius: 50%;\n  border: ${Math.max(2, Math.round(s / 9))}px solid ${toHex(parseHex(colour))}33;\n  border-top-color: ${toHex(parseHex(colour))};\n  animation: spin ${num(speed, 'Speed', 0.2, 5)}s linear infinite;\n}\n@keyframes spin { to { transform: rotate(360deg); } }`,
        detailText: 'Pure CSS spinner, no image or JavaScript',
      };
    }),

  mk('scrollbar-styler', 'Scrollbar Styler', 'اسکرول بار اسٹائلر (Scrollbar Styler)',
    'Generate CSS to style the page scrollbar.',
    ['css scrollbar generator', 'custom scrollbar css'],
    [hexField('thumb', 'Thumb colour', '#0F766E'), hexField('track', 'Track colour', '#E5E7EB'),
     numField('width', 'Width (px)', 10)],
    ({ thumb, track, width }) => {
      const w = Math.round(num(width, 'Width', 4, 30));
      return {
        formattedResult: `::-webkit-scrollbar { width: ${w}px; }\n::-webkit-scrollbar-track { background: ${toHex(parseHex(track))}; }\n::-webkit-scrollbar-thumb { background: ${toHex(parseHex(thumb))}; border-radius: ${Math.round(w / 2)}px; }\nhtml { scrollbar-width: thin; scrollbar-color: ${toHex(parseHex(thumb))} ${toHex(parseHex(track))}; }`,
        detailText: 'WebKit rules plus Firefox scrollbar-color fallback',
      };
    }),

  mk('colour-name-finder', 'Colour Name Finder', 'رنگ کا نام تلاش (Colour Name Finder)',
    'Find the nearest named web colour for any HEX value.',
    ['colour name finder', 'hex to colour name', 'rang ka naam'],
    [hexField('colour', 'Colour', '#12836F')],
    ({ colour }) => {
      const c = parseHex(colour);
      let best = NAMED[0]; let bestDist = Infinity;
      for (const entry of NAMED) {
        const n = parseHex(entry[1]);
        const dist = (c.r - n.r) ** 2 + (c.g - n.g) ** 2 + (c.b - n.b) ** 2;
        if (dist < bestDist) { bestDist = dist; best = entry; }
      }
      return {
        formattedResult: `Nearest named colour: ${best[0]} (${best[1]})\nYour colour: ${describe(c)}`,
        detailText: bestDist === 0 ? 'Exact match' : 'Nearest match from common web colour names',
      };
    }, 'Nearest by RGB distance among common CSS colour names'),
];

export const tools = [...specs, ...specsBatch2, ...designMega, ...designMega3, ...designMega4].map((spec) => createTextTool(spec, {
  slug: 'design-utilities',
  categoryId: 'cat-design-utilities',
  filterGroup: 'design-utilities',
  categoryName: DESIGN_UTILITIES_CATEGORY,
}));
export default tools;
