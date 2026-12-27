#!/usr/bin/env node
/**
 * Codemod: migrate React inline `style={{ ... }}` attributes to CSS
 * utility classes so the CSP can drop `style-src-attr 'unsafe-inline'`.
 *
 * What it converts (in src/**\/*.tsx):
 *   - static object literals        style={{ color: 'var(--tv-ink)' }}
 *   - ternary chains of statics     style={{ color: active ? 'var(--tv-sage-ink)' : 'var(--tv-alarm)' }}
 *     (branches may be string/number literals or `undefined`)
 * Both become classes appended to the element's className (created if
 * absent). Every distinct property+value pair gets one utility class in
 * src/styles/inline-utilities.css with the exact original declaration.
 *
 * What it deliberately does NOT convert (reported, left untouched):
 *   - genuinely dynamic values: template strings (`${pct}%`), theme
 *     object fields (cardTheme.primary), function calls, identifiers.
 *     Those use the CSSOM ref helper in src/lib/cssomStyle.ts instead.
 *
 * Utility selectors repeat the class three times
 * (.tv-c-gold-ink.tv-c-gold-ink.tv-c-gold-ink). That raises specificity
 * to approximate the precedence the inline style had — it beats
 * Tailwind's layered utilities, hover: variants and the single-class
 * .tv-* component rules in index.css, exactly as the inline style did —
 * without !important, so existing !important rules (mobile overrides)
 * and CSS animations still win exactly as they did before.
 *
 * Re-running is safe: already-converted code has no style attributes,
 * and the generated CSS is rebuilt from the classes actually in use
 * (plus any classes a previous run generated that are still referenced
 * by hand-written conditional classNames — see EXTRA_CLASSES below).
 *
 * Usage: node scripts/codemod-inline-styles.mjs [--check]
 *   --check  report counts only, write nothing.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');
const CSS_PATH = path.join(root, 'src/styles/inline-utilities.css');

// Classes referenced from hand-written code (not produced by a style
// attribute any more) that must stay in the generated stylesheet.
// [property, value] pairs; class names are derived the same way.
const EXTRA_CLASSES = [
  // AdminApp statusBadgeClass(): discrete status colours.
  ['color', 'var(--tv-sage-ink)'],
  ['color', 'var(--tv-gold-ink)'],
  ['color', 'var(--tv-alarm)'],
  ['color', 'var(--tv-ink-muted)'],
  // LocalesPanel progress bars: static background, dynamic width via cssomStyle.
  ['backgroundColor', 'var(--tv-gold)'],
  ['backgroundColor', 'var(--tv-sage)'],
  // TextDiffCheckerWorkspace / AdminApp badge: static border, dynamic colours.
  ['borderColor', 'var(--tv-hairline)'],
];

const PROP_ABBREV = {
  color: 'c',
  backgroundColor: 'bg',
  borderColor: 'bc',
  background: 'bgg',
  backgroundImage: 'bgi',
  backgroundSize: 'bgs',
  backgroundPosition: 'bgp',
  fontFamily: 'ff',
  fontSize: 'fs',
  lineHeight: 'lh',
  minHeight: 'mh',
  transform: 'tf',
  transformOrigin: 'tfo',
  willChange: 'wc',
  boxShadow: 'bs',
  border: 'bd',
  accentColor: 'ac',
  opacity: 'op',
  cursor: 'cur',
  outline: 'ol',
  outlineOffset: 'olo',
  textDecoration: 'td',
  width: 'w',
  height: 'h',
  animationDelay: 'ad',
};

// Properties whose numeric values are unitless in React/CSS.
const UNITLESS = new Set(['lineHeight', 'opacity', 'fontWeight', 'zIndex', 'flex', 'flexGrow', 'flexShrink', 'order']);

function hash6(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).padStart(6, '0').slice(0, 6);
}

function slugify(value) {
  const varMatch = /^var\(--tv-([a-z0-9-]+)\)$/.exec(value);
  if (varMatch) return varMatch[1];
  let slug = value
    .toLowerCase()
    .replace(/var\(--tv-/g, '')
    .replace(/#/g, '')
    .replace(/-(\d)/g, '-neg-$1')
    .replace(/\./g, 'p')
    .replace(/%/g, 'pct')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (slug.length > 44) slug = `${slug.slice(0, 38)}-${hash6(value)}`;
  return slug || hash6(value);
}

// className -> { prop, cssProp, cssValue }
const classRegistry = new Map();
const pairToClass = new Map();

function cssPropName(prop) {
  return prop.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`);
}

function classFor(prop, rawValue) {
  // rawValue: string literal contents, or a number.
  const cssValue =
    typeof rawValue === 'number'
      ? UNITLESS.has(prop)
        ? String(rawValue)
        : `${rawValue}px`
      : rawValue;
  const pairKey = `${prop}\n${cssValue}`;
  if (pairToClass.has(pairKey)) return pairToClass.get(pairKey);
  const abbrev = PROP_ABBREV[prop] ?? cssPropName(prop);
  let className = `tv-${abbrev}-${slugify(String(rawValue))}`;
  if (classRegistry.has(className)) {
    // Slug collision between different declarations: disambiguate.
    className = `${className}-${hash6(pairKey)}`;
  }
  classRegistry.set(className, { prop, cssProp: cssPropName(prop), cssValue });
  pairToClass.set(pairKey, className);
  return className;
}

/** Split on a top-level separator char, respecting strings/templates/brackets. */
function splitTopLevel(s, separator) {
  const parts = [];
  let depth = 0;
  let quote = null;
  let escaped = false;
  let current = '';
  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i];
    if (quote) {
      current += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === '(' || ch === '{' || ch === '[') depth += 1;
    else if (ch === ')' || ch === '}' || ch === ']') depth -= 1;
    if (ch === separator && depth === 0) {
      parts.push(current);
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim() !== '') parts.push(current);
  return parts;
}

/**
 * If `expr` is a ternary chain whose leaves are static literals (or
 * undefined), return a JS expression string evaluating to the class
 * name(s). If it is a plain static literal, return { staticClass }.
 * Otherwise return null (genuinely dynamic — leave for cssomStyle).
 */
function classifyValue(prop, expr) {
  const trimmed = expr.trim();
  const staticMatch = /^'((?:[^'\\]|\\.)*)'$/.exec(trimmed) ?? /^"((?:[^"\\]|\\.)*)"$/.exec(trimmed);
  if (staticMatch) {
    return { staticClass: classFor(prop, staticMatch[1].replace(/\\(.)/g, '$1')) };
  }
  if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
    return { staticClass: classFor(prop, Number(trimmed)) };
  }
  // Ternary: find top-level `?` that is not `?.` or `??`.
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = 0; i < trimmed.length; i += 1) {
    const ch = trimmed[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') quote = ch;
    else if (ch === '(' || ch === '{' || ch === '[') depth += 1;
    else if (ch === ')' || ch === '}' || ch === ']') depth -= 1;
    else if (ch === '?' && depth === 0 && trimmed[i + 1] !== '.' && trimmed[i + 1] !== '?') {
      const condition = trimmed.slice(0, i).trim();
      const rest = trimmed.slice(i + 1);
      // Matching top-level ':' for this '?'.
      let d2 = 0;
      let q2 = null;
      let e2 = false;
      let nested = 0;
      for (let j = 0; j < rest.length; j += 1) {
        const c2 = rest[j];
        if (q2) {
          if (e2) e2 = false;
          else if (c2 === '\\') e2 = true;
          else if (c2 === q2) q2 = null;
          continue;
        }
        if (c2 === "'" || c2 === '"' || c2 === '`') q2 = c2;
        else if (c2 === '(' || c2 === '{' || c2 === '[') d2 += 1;
        else if (c2 === ')' || c2 === '}' || c2 === ']') d2 -= 1;
        else if (c2 === '?' && d2 === 0 && rest[j + 1] !== '.' && rest[j + 1] !== '?') nested += 1;
        else if (c2 === ':' && d2 === 0) {
          if (nested === 0) {
            const thenExpr = rest.slice(0, j);
            const elseExpr = rest.slice(j + 1);
            const thenPart = branchClass(prop, thenExpr);
            const elsePart = branchClass(prop, elseExpr);
            if (thenPart === null || elsePart === null) return null;
            return { dynamicExpr: `${condition} ? ${thenPart} : ${elsePart}` };
          }
          nested -= 1;
        }
      }
      return null;
    }
  }
  return null;
}

function branchClass(prop, expr) {
  const trimmed = expr.trim();
  if (trimmed === 'undefined' || trimmed === 'null') return `''`;
  const classified = classifyValue(prop, trimmed);
  if (!classified) return null;
  if (classified.staticClass) return `'${classified.staticClass}'`;
  return `(${classified.dynamicExpr})`;
}

/** Parse a style object literal body into entries, or null. */
function parseStyleObject(expr) {
  const trimmed = expr.trim();
  if (!trimmed.startsWith('{') || !trimmed.endsWith('}')) return null;
  const inner = trimmed.slice(1, -1).trim();
  if (inner === '') return [];
  const entries = [];
  for (const part of splitTopLevel(inner, ',')) {
    const match = /^\s*(?:'([^']+)'|"([^"]+)"|([A-Za-z_$][\w$]*))\s*:\s*([\s\S]+?)\s*$/.exec(part);
    if (!match) return null;
    entries.push({ key: match[1] ?? match[2] ?? match[3], value: match[4] });
  }
  return entries;
}

/**
 * Scan a file for JSX opening tags and return those carrying a style
 * attribute: { tagStart, attrs: [{name, start, end, valueStart, valueEnd, kind}] }
 * Attribute spans cover `name=...` (not leading whitespace).
 */
function findStyledTags(source) {
  const tags = [];
  const tagRe = /<([A-Za-z][\w.]*)/g;
  let match;
  while ((match = tagRe.exec(source)) !== null) {
    let i = tagRe.lastIndex;
    const attrs = [];
    let ok = true;
    let closed = false;
    while (i < source.length) {
      // Skip whitespace.
      while (i < source.length && /\s/.test(source[i])) i += 1;
      if (source.startsWith('/>', i)) {
        i += 2;
        closed = true;
        break;
      }
      if (source[i] === '>') {
        i += 1;
        closed = true;
        break;
      }
      if (source[i] === '{') {
        // Spread attribute {...expr}
        const end = scanBalanced(source, i);
        if (end === -1) { ok = false; break; }
        attrs.push({ name: null, start: i, end });
        i = end;
        continue;
      }
      const nameMatch = /^[A-Za-z_][\w-]*/.exec(source.slice(i, i + 64));
      if (!nameMatch) { ok = false; break; }
      const name = nameMatch[0];
      const attrStart = i;
      i += name.length;
      // Optional = value (allow spaces around =).
      let j = i;
      while (j < source.length && /\s/.test(source[j])) j += 1;
      if (source[j] === '=') {
        j += 1;
        while (j < source.length && /\s/.test(source[j])) j += 1;
        if (source[j] === '"' || source[j] === "'") {
          const quote = source[j];
          const close = source.indexOf(quote, j + 1);
          if (close === -1) { ok = false; break; }
          attrs.push({ name, start: attrStart, end: close + 1, kind: 'string', valueStart: j + 1, valueEnd: close });
          i = close + 1;
        } else if (source[j] === '{') {
          const end = scanBalanced(source, j);
          if (end === -1) { ok = false; break; }
          attrs.push({ name, start: attrStart, end, kind: 'expr', valueStart: j + 1, valueEnd: end - 1 });
          i = end;
        } else {
          ok = false;
          break;
        }
      } else {
        attrs.push({ name, start: attrStart, end: i, kind: 'boolean' });
      }
    }
    if (!ok || !closed) continue;
    const styleAttr = attrs.find((a) => a.name === 'style');
    if (styleAttr) {
      tags.push({ tagName: match[1], tagStart: match.index, attrs, styleAttr });
      tagRe.lastIndex = i;
    }
  }
  return tags;
}

/** Given index of '{', return index just past the matching '}'. */
function scanBalanced(source, start) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  for (let i = start; i < source.length; i += 1) {
    const ch = source[i];
    if (quote) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') quote = ch;
    else if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

function listTsxFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listTsxFiles(full));
    else if (entry.name.endsWith('.tsx')) out.push(full);
  }
  return out.sort();
}

let totalBefore = 0;
let converted = 0;
const manual = [];
const filesChanged = [];

for (const file of listTsxFiles(path.join(root, 'src'))) {
  const source = fs.readFileSync(file, 'utf8');
  const tags = findStyledTags(source);
  if (tags.length === 0) continue;
  totalBefore += tags.length;
  const edits = []; // {start, end, text}

  for (const tag of tags) {
    const styleExpr = source.slice(tag.styleAttr.valueStart, tag.styleAttr.valueEnd);
    const entries = tag.styleAttr.kind === 'expr' ? parseStyleObject(styleExpr) : null;
    const line = source.slice(0, tag.styleAttr.start).split('\n').length;
    if (!entries || entries.length === 0) {
      manual.push(`${path.relative(root, file)}:${line} <${tag.tagName}> non-object style`);
      continue;
    }
    const staticClasses = [];
    const dynamicExprs = [];
    let convertible = true;
    for (const entry of entries) {
      if (entry.key.startsWith('--')) { convertible = false; break; }
      const classified = classifyValue(entry.key, entry.value);
      if (!classified) { convertible = false; break; }
      if (classified.staticClass) staticClasses.push(classified.staticClass);
      else dynamicExprs.push(classified.dynamicExpr);
    }
    if (!convertible) {
      manual.push(`${path.relative(root, file)}:${line} <${tag.tagName}> dynamic value`);
      continue;
    }

    const classAttr = tag.attrs.find((a) => a.name === 'className');
    // Text appended to the class list.
    const appendStatic = staticClasses.join(' ');
    const appendDynamic = dynamicExprs.map((e) => `\${${e}}`).join(' ');

    if (!classAttr) {
      // Replace the style attribute with a className in its place.
      const replacement =
        dynamicExprs.length === 0
          ? `className="${appendStatic}"`
          : `className={\`${appendStatic}${appendStatic && appendDynamic ? ' ' : ''}${appendDynamic}\`}`;
      edits.push({ start: tag.styleAttr.start, end: tag.styleAttr.end, text: replacement });
    } else if (classAttr.kind === 'string') {
      if (dynamicExprs.length === 0) {
        const needsSpace = classAttr.valueEnd > classAttr.valueStart && !/\s$/.test(source.slice(classAttr.valueStart, classAttr.valueEnd));
        edits.push({
          start: classAttr.valueEnd,
          end: classAttr.valueEnd,
          text: `${needsSpace ? ' ' : ''}${appendStatic}`,
        });
      } else {
        const original = source.slice(classAttr.valueStart, classAttr.valueEnd);
        if (original.includes('`') || original.includes('${')) {
          manual.push(`${path.relative(root, file)}:${line} className string not template-safe`);
          continue;
        }
        edits.push({
          start: classAttr.start,
          end: classAttr.end,
          text: `className={\`${original}${original && !/\s$/.test(original) ? ' ' : ''}${appendStatic}${appendStatic ? ' ' : ''}${appendDynamic}\`}`,
        });
      }
      // Remove style attribute plus its leading whitespace.
      let removeStart = tag.styleAttr.start;
      while (removeStart > 0 && /[ \t]/.test(source[removeStart - 1])) removeStart -= 1;
      if (source[removeStart - 1] === '\n') removeStart -= 1;
      edits.push({ start: removeStart, end: tag.styleAttr.end, text: '' });
    } else if (classAttr.kind === 'expr') {
      const classExpr = source.slice(classAttr.valueStart, classAttr.valueEnd).trim();
      if (!classExpr.startsWith('`') || !classExpr.endsWith('`')) {
        manual.push(`${path.relative(root, file)}:${line} className expression form unsupported`);
        continue;
      }
      // Insert before the closing backtick of the template literal.
      const rawExpr = source.slice(classAttr.valueStart, classAttr.valueEnd);
      const insertAt = classAttr.valueStart + rawExpr.lastIndexOf('`');
      const before = rawExpr.slice(0, rawExpr.lastIndexOf('`'));
      const needsSpace = before.length > 1 && !/\s$/.test(before);
      const insertion = `${needsSpace ? ' ' : ''}${appendStatic}${appendStatic && appendDynamic ? ' ' : ''}${appendDynamic}`;
      edits.push({ start: insertAt, end: insertAt, text: insertion });
      let removeStart = tag.styleAttr.start;
      while (removeStart > 0 && /[ \t]/.test(source[removeStart - 1])) removeStart -= 1;
      if (source[removeStart - 1] === '\n') removeStart -= 1;
      edits.push({ start: removeStart, end: tag.styleAttr.end, text: '' });
    } else {
      manual.push(`${path.relative(root, file)}:${line} className boolean form unsupported`);
      continue;
    }
    converted += 1;
  }

  if (edits.length > 0) {
    filesChanged.push(path.relative(root, file));
    if (!checkOnly) {
      let next = source;
      for (const edit of edits.sort((a, b) => b.start - a.start)) {
        next = next.slice(0, edit.start) + edit.text + next.slice(edit.end);
      }
      fs.writeFileSync(file, next);
    }
  }
}

for (const [prop, value] of EXTRA_CLASSES) classFor(prop, value);

if (!checkOnly) {
  // Preserve rules from a previous run whose classes are still
  // referenced, so re-running after the migration (when no style
  // attributes remain to regenerate them from) does not wipe the file.
  const preserved = new Map();
  if (fs.existsSync(CSS_PATH)) {
    const referenced = new Set();
    for (const file of listTsxFiles(path.join(root, 'src'))) {
      for (const token of fs.readFileSync(file, 'utf8').matchAll(/tv-[a-z]+-[a-z0-9-]+/g)) {
        referenced.add(token[0]);
      }
    }
    for (const line of fs.readFileSync(CSS_PATH, 'utf8').split('\n')) {
      const ruleMatch = /^\.(tv-[a-z0-9-]+)\.\1\.\1 \{ ([a-z-]+): (.+); \}$/.exec(line.trim());
      if (ruleMatch && referenced.has(ruleMatch[1]) && !classRegistry.has(ruleMatch[1])) {
        preserved.set(ruleMatch[1], { cssProp: ruleMatch[2], cssValue: ruleMatch[3] });
      }
    }
  }
  const allClasses = new Map([...preserved, ...classRegistry]);
  const rules = [...allClasses.entries()]
    .sort(([aName, a], [bName, b]) => a.cssProp.localeCompare(b.cssProp) || aName.localeCompare(bName))
    .map(([name, { cssProp, cssValue }]) => `.${name}.${name}.${name} { ${cssProp}: ${cssValue}; }`);
  const css = `/* GENERATED by scripts/codemod-inline-styles.mjs — do not hand-edit.
 *
 * Utility classes that replaced React inline style attributes so the
 * CSP can use style-src-attr 'none' (no 'unsafe-inline'). Each rule
 * carries the exact declaration the inline style had.
 *
 * The class is repeated three times on purpose: that specificity
 * approximates the precedence inline styles had (beating Tailwind's
 * layered utilities, hover: variants and single-class .tv-* rules,
 * just as the inline style did) without !important, so existing
 * !important mobile overrides and CSS animations still win exactly
 * as they did before the migration.
 *
 * Genuinely dynamic values (progress widths, theme colours, picked
 * colours) are not here; they go through src/lib/cssomStyle.ts.
 */

${rules.join('\n')}
`;
  fs.writeFileSync(CSS_PATH, css);
}

console.log(`style attributes found: ${totalBefore}`);
console.log(`converted to classes:   ${converted}`);
console.log(`left for manual/cssom:  ${manual.length}`);
for (const item of manual) console.log(`  manual: ${item}`);
console.log(`utility classes:        ${classRegistry.size} new/extra (preserved rules kept on re-run)`);
console.log(`files changed:          ${filesChanged.length}`);
