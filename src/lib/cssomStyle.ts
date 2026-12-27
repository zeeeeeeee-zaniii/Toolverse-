/**
 * CSP-safe replacement for the React `style` prop for values that are
 * genuinely dynamic (progress widths, user-picked colours, theme-object
 * colours, animation delays, background-icon positions).
 *
 * Why not `style={{ ... }}`? The site CSP sets `style-src-attr 'none'`,
 * so no element may carry a style *attribute* in markup. Writing through
 * the CSSOM (`element.style.setProperty`) is not governed by
 * `style-src-attr` — the same mechanism the scroll-progress, tilt and
 * gauge effects in this codebase already use — so these values keep
 * working with the strict policy.
 *
 * Static and discrete (ternary) values do NOT belong here: they are
 * utility classes in `src/styles/inline-utilities.css` (see
 * `scripts/codemod-inline-styles.mjs`).
 *
 * Usage: `<div ref={cssomStyle({ width: `${pct}%` })} />`
 *
 * The returned callback is recreated each render, so React calls the old
 * one with `null` and the new one with the element after every update;
 * setting the same properties again is idempotent and picks up changed
 * values. Pass `undefined`/`null` for a property to remove it (keys
 * must stay present across renders for removal to happen).
 */

export type CssomStyleProps = Record<string, string | number | undefined | null>;

// Properties React treats as unitless when given a number.
const UNITLESS = new Set([
  'animationIterationCount',
  'flex',
  'flexGrow',
  'flexShrink',
  'fontWeight',
  'lineHeight',
  'opacity',
  'order',
  'zIndex',
  'zoom',
]);

function toCssProperty(name: string): string {
  if (name.startsWith('--')) return name;
  return name.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`);
}

export function cssomStyle<T extends Element & { style: CSSStyleDeclaration }>(
  props: CssomStyleProps,
): (element: T | null) => void {
  return (element) => {
    if (!element) return;
    for (const [name, value] of Object.entries(props)) {
      const property = toCssProperty(name);
      if (value === undefined || value === null || value === '') {
        element.style.removeProperty(property);
      } else if (typeof value === 'number') {
        element.style.setProperty(
          property,
          UNITLESS.has(name) || property.startsWith('--') ? String(value) : `${value}px`,
        );
      } else {
        element.style.setProperty(property, value);
      }
    }
  };
}
