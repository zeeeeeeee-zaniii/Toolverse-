import { createTextTool, GEOMETRY_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { geometryDepth8 } from '../calculator-depth/specs8.ts';
import { geometryDepth } from '../calculator-depth/specs.ts';
import { geometryDepth4 } from '../calculator-depth/specs4.ts';
import { geometryDepth7 } from '../calculator-depth/specs7.ts';

// Step 66 mega expansion — 25 Geometry calculators from verified CSV.
// Exact formulas, units stated, browser-only (0 bytes uploaded).
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Geometry)`, summaryEn,
    summaryUr: 'براؤزر میں مفت جیومیٹری کیلکولیٹر — فارمولا نتیجے کے ساتھ لکھا ہے۔',
    methodText, keywords, fields, compute };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
function pos(v: string | number, label: string, max = 1e7): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0 and at most ${max}.`);
  return n;
}
function anyNum(v: string | number, label: string): number {
  const n = Number(v);
  if (!Number.isFinite(n) || Math.abs(n) > 1e7) throw new Error(`${label} must be a number.`);
  return n;
}
const r = (x: number) => Number(x.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });

const specs: TextToolSpec[] = [
  mk('area-of-a-circle-calculator', 'Area of a Circle Calculator', 'Circle area and circumference from radius.', ['circle area calculator', 'dairay ka raqba'],
    [f('radius', 'Radius', 7)], ({ radius }) => { const x = pos(radius, 'Radius');
      return out(`Area = πr² = ${r(Math.PI * x * x)} square units\nCircumference = 2πr = ${r(2 * Math.PI * x)} units`, 'Same unit as radius; area is square units'); }, 'A = πr²'),
  mk('area-of-a-triangle-calculator', 'Area of a Triangle Calculator', 'Triangle area from base and height, plus Heron from three sides.', ['triangle area calculator', 'musallas ka raqba'],
    [f('base', 'Base', 10), f('height', 'Height', 6)], ({ base, height }) => {
      const b = pos(base, 'Base'), h = pos(height, 'Height');
      return out(`Area = ½ × base × height = ${r(b * h / 2)} square units`, 'Height must be perpendicular to the base'); }, 'A = ½bh'),
  mk('area-of-a-trapezoid-calculator', 'Area of a Trapezoid Calculator', 'Trapezoid area from two parallel sides and height.', ['trapezoid area calculator'],
    [f('a', 'Parallel side a', 8), f('b', 'Parallel side b', 12), f('height', 'Height', 5)], ({ a, b, height }) => {
      return out(`Area = ½(a+b)h = ${r((pos(a,'Side a') + pos(b,'Side b')) / 2 * pos(height,'Height'))} square units`, 'a and b are the two parallel sides'); }, 'A = ½(a+b)h'),
  mk('area-of-a-ellipse-calculator', 'Area of an Ellipse Calculator', 'Ellipse area from semi-major and semi-minor axes.', ['ellipse area calculator'],
    [f('a', 'Semi-major axis a', 10), f('b', 'Semi-minor axis b', 6)], ({ a, b }) => {
      return out(`Area = πab = ${r(Math.PI * pos(a,'Axis a') * pos(b,'Axis b'))} square units`, 'Use half of each full axis length'); }, 'A = πab'),
  mk('area-of-a-sector-calculator', 'Area of a Sector Calculator', 'Circular sector area and arc length from radius and angle.', ['sector area calculator', 'arc length sector'],
    [f('radius', 'Radius', 10), f('angle', 'Angle (degrees)', 90)], ({ radius, angle }) => {
      const x = pos(radius, 'Radius'), deg = pos(angle, 'Angle', 360);
      return out(`Sector area = ${r(Math.PI * x * x * deg / 360)} square units\nArc length = ${r(2 * Math.PI * x * deg / 360)} units`, 'Angle in degrees, up to 360'); }, 'A = πr²θ/360'),
  mk('area-of-a-annulus-calculator', 'Area of an Annulus Calculator', 'Ring (annulus) area from outer and inner radius.', ['annulus area calculator', 'ring area calculator'],
    [f('outer', 'Outer radius', 10), f('inner', 'Inner radius', 6)], ({ outer, inner }) => {
      const o = pos(outer, 'Outer radius'), i = pos(inner, 'Inner radius');
      if (i >= o) throw new Error('Inner radius must be smaller than outer radius.');
      return out(`Ring area = π(R²−r²) = ${r(Math.PI * (o*o - i*i))} square units`, 'Area between the two circles'); }, 'A = π(R²−r²)'),
  mk('area-of-a-pentagon-calculator', 'Area of a Pentagon Calculator', 'Regular pentagon area and perimeter from side length.', ['pentagon area calculator'],
    [f('side', 'Side length', 6)], ({ side }) => { const s = pos(side, 'Side');
      return out(`Area = ${r(0.25 * Math.sqrt(5 * (5 + 2 * Math.sqrt(5))) * s * s)} square units\nPerimeter = ${r(5 * s)} units`, 'Regular pentagon: all sides and angles equal'); }, 'A = ¼√(5(5+2√5))s²'),
  mk('area-of-a-hexagon-calculator', 'Area of a Hexagon Calculator', 'Regular hexagon area and perimeter from side length.', ['hexagon area calculator'],
    [f('side', 'Side length', 6)], ({ side }) => { const s = pos(side, 'Side');
      return out(`Area = (3√3/2)s² = ${r(3 * Math.sqrt(3) / 2 * s * s)} square units\nPerimeter = ${r(6 * s)} units`, 'Regular hexagon: all sides equal'); }, 'A = (3√3/2)s²'),
  mk('area-of-a-octagon-calculator', 'Area of an Octagon Calculator', 'Regular octagon area and perimeter from side length.', ['octagon area calculator'],
    [f('side', 'Side length', 6)], ({ side }) => { const s = pos(side, 'Side');
      return out(`Area = 2(1+√2)s² = ${r(2 * (1 + Math.sqrt(2)) * s * s)} square units\nPerimeter = ${r(8 * s)} units`, 'Regular octagon: all sides equal'); }, 'A = 2(1+√2)s²'),
  mk('volume-of-a-cube-calculator', 'Volume of a Cube Calculator', 'Cube volume and surface area from edge length.', ['cube volume calculator'],
    [f('edge', 'Edge length', 5)], ({ edge }) => { const s = pos(edge, 'Edge');
      return out(`Volume = s³ = ${r(s**3)} cubic units\nSurface area = 6s² = ${r(6*s*s)} square units`, 'All edges equal'); }, 'V = s³'),
  mk('volume-of-a-cuboid-calculator', 'Volume of a Cuboid Calculator', 'Box volume and surface area from length, width, height.', ['cuboid volume calculator', 'box volume calculator'],
    [f('l', 'Length', 10), f('w', 'Width', 6), f('h', 'Height', 4)], ({ l, w, h }) => {
      const L = pos(l,'Length'), W = pos(w,'Width'), H = pos(h,'Height');
      return out(`Volume = l×w×h = ${r(L*W*H)} cubic units\nSurface area = ${r(2*(L*W+W*H+H*L))} square units`, 'Rectangular box'); }, 'V = lwh'),
  mk('volume-of-a-cylinder-calculator', 'Volume of a Cylinder Calculator', 'Cylinder volume and surface area from radius and height.', ['cylinder volume calculator'],
    [f('radius', 'Radius', 5), f('height', 'Height', 12)], ({ radius, height }) => {
      const x = pos(radius,'Radius'), h = pos(height,'Height');
      return out(`Volume = πr²h = ${r(Math.PI*x*x*h)} cubic units\nTotal surface area = ${r(2*Math.PI*x*(x+h))} square units`, 'Closed cylinder, both caps included'); }, 'V = πr²h'),
  mk('volume-of-a-sphere-calculator', 'Volume of a Sphere Calculator', 'Sphere volume and surface area from radius.', ['sphere volume calculator'],
    [f('radius', 'Radius', 6)], ({ radius }) => { const x = pos(radius,'Radius');
      return out(`Volume = 4⁄3πr³ = ${r(4/3*Math.PI*x**3)} cubic units\nSurface area = 4πr² = ${r(4*Math.PI*x*x)} square units`, 'Perfect sphere'); }, 'V = 4⁄3πr³'),
  mk('volume-of-a-cone-calculator', 'Volume of a Cone Calculator', 'Cone volume, slant height and surface area.', ['cone volume calculator'],
    [f('radius', 'Base radius', 5), f('height', 'Height', 12)], ({ radius, height }) => {
      const x = pos(radius,'Radius'), h = pos(height,'Height'), slant = Math.hypot(x, h);
      return out(`Volume = ⅓πr²h = ${r(Math.PI*x*x*h/3)} cubic units\nSlant height = ${r(slant)} units\nTotal surface area = ${r(Math.PI*x*(x+slant))} square units`, 'Right circular cone'); }, 'V = ⅓πr²h'),
  mk('volume-of-a-pyramid-calculator', 'Volume of a Pyramid Calculator', 'Square pyramid volume from base side and height.', ['pyramid volume calculator'],
    [f('side', 'Base side', 10), f('height', 'Height', 12)], ({ side, height }) => {
      const s = pos(side,'Base side'), h = pos(height,'Height');
      return out(`Volume = ⅓ × base area × height = ${r(s*s*h/3)} cubic units`, 'Square base; height is vertical, not slant'); }, 'V = ⅓s²h'),
  mk('volume-of-a-torus-calculator', 'Volume of a Torus Calculator', 'Torus (donut) volume and surface area.', ['torus volume calculator'],
    [f('major', 'Major radius R (centre to tube centre)', 10), f('minor', 'Minor radius r (tube)', 3)], ({ major, minor }) => {
      const R = pos(major,'Major radius'), x = pos(minor,'Minor radius');
      if (x >= R) throw new Error('Tube radius must be smaller than major radius for a ring torus.');
      return out(`Volume = 2π²Rr² = ${r(2*Math.PI**2*R*x*x)} cubic units\nSurface area = 4π²Rr = ${r(4*Math.PI**2*R*x)} square units`, 'Ring torus'); }, 'V = 2π²Rr²'),
  mk('volume-of-a-hemisphere-calculator', 'Volume of a Hemisphere Calculator', 'Hemisphere volume and surface area from radius.', ['hemisphere volume calculator'],
    [f('radius', 'Radius', 6)], ({ radius }) => { const x = pos(radius,'Radius');
      return out(`Volume = ⅔πr³ = ${r(2/3*Math.PI*x**3)} cubic units\nTotal surface area (with base) = 3πr² = ${r(3*Math.PI*x*x)} square units`, 'Half of a sphere, flat base included'); }, 'V = ⅔πr³'),
  mk('volume-of-a-capsule-calculator', 'Volume of a Capsule Calculator', 'Capsule volume from radius and cylinder length.', ['capsule volume calculator'],
    [f('radius', 'Radius', 3), f('length', 'Cylinder length (between caps)', 10)], ({ radius, length }) => {
      const x = pos(radius,'Radius'), L = pos(length,'Length');
      return out(`Volume = πr²L + 4⁄3πr³ = ${r(Math.PI*x*x*L + 4/3*Math.PI*x**3)} cubic units\nTotal length = ${r(L + 2*x)} units`, 'Cylinder with two hemispherical caps'); }, 'V = πr²L + 4⁄3πr³'),
  mk('volume-of-a-frustum-calculator', 'Volume of a Frustum Calculator', 'Conical frustum volume from two radii and height.', ['frustum volume calculator', 'truncated cone volume'],
    [f('big', 'Bottom radius R', 8), f('small', 'Top radius r', 5), f('height', 'Height', 9)], ({ big, small, height }) => {
      const R = pos(big,'Bottom radius'), x = pos(small,'Top radius'), h = pos(height,'Height');
      return out(`Volume = ⅓πh(R²+Rr+r²) = ${r(Math.PI*h*(R*R+R*x+x*x)/3)} cubic units`, 'Truncated cone'); }, 'V = ⅓πh(R²+Rr+r²)'),
  mk('distance-between-two-points-calculator', 'Distance Between Two Points Calculator', 'Straight-line distance between two coordinate points.', ['distance between two points', 'coordinate distance calculator'],
    [f('x1','x₁',0), f('y1','y₁',0), f('x2','x₂',3), f('y2','y₂',4)], ({ x1, y1, x2, y2 }) => {
      const dx = anyNum(x2,'x₂') - anyNum(x1,'x₁'), dy = anyNum(y2,'y₂') - anyNum(y1,'y₁');
      return out(`Distance = √(Δx²+Δy²) = ${r(Math.hypot(dx, dy))} units`, `Δx = ${r(dx)}, Δy = ${r(dy)}`); }, 'd = √((x₂−x₁)²+(y₂−y₁)²)'),
  mk('midpoint-calculator', 'Midpoint Calculator', 'Midpoint of two coordinate points.', ['midpoint calculator'],
    [f('x1','x₁',2), f('y1','y₁',4), f('x2','x₂',8), f('y2','y₂',10)], ({ x1, y1, x2, y2 }) => {
      return out(`Midpoint = (${r((anyNum(x1,'x₁')+anyNum(x2,'x₂'))/2)}, ${r((anyNum(y1,'y₁')+anyNum(y2,'y₂'))/2)})`, 'Average of the coordinates'); }, 'M = ((x₁+x₂)/2, (y₁+y₂)/2)'),
  mk('slope-calculator', 'Slope Calculator', 'Slope, angle and line equation from two points.', ['slope calculator', 'gradient calculator'],
    [f('x1','x₁',1), f('y1','y₁',2), f('x2','x₂',5), f('y2','y₂',10)], ({ x1, y1, x2, y2 }) => {
      const X1 = anyNum(x1,'x₁'), Y1 = anyNum(y1,'y₁'), dx = anyNum(x2,'x₂') - X1, dy = anyNum(y2,'y₂') - Y1;
      if (dx === 0) return out('Slope is undefined — vertical line', `Line equation: x = ${r(X1)}`);
      const m = dy / dx, c = Y1 - m * X1;
      return out(`Slope m = Δy/Δx = ${r(m)}\nAngle = ${r(Math.atan(m) * 180 / Math.PI)}°\nLine: y = ${r(m)}x ${c < 0 ? '−' : '+'} ${r(Math.abs(c))}`, 'Angle measured from positive x-axis'); }, 'm = (y₂−y₁)/(x₂−x₁)'),
  mk('arc-length-calculator', 'Arc Length Calculator', 'Arc length and chord from radius and central angle.', ['arc length calculator'],
    [f('radius', 'Radius', 10), f('angle', 'Central angle (degrees)', 60)], ({ radius, angle }) => {
      const x = pos(radius,'Radius'), deg = pos(angle,'Angle',360), rad = deg * Math.PI / 180;
      return out(`Arc length = rθ = ${r(x * rad)} units\nChord length = ${r(2 * x * Math.sin(rad/2))} units`, 'θ converted to radians'); }, 's = rθ'),
  mk('chord-length-calculator', 'Chord Length Calculator', 'Chord length from radius and distance from centre.', ['chord length calculator'],
    [f('radius', 'Radius', 10), f('distance', 'Distance from centre to chord', 6)], ({ radius, distance }) => {
      const x = pos(radius,'Radius'), d = anyNum(distance,'Distance');
      if (d < 0 || d >= x) throw new Error('Distance must be 0 or more and less than the radius.');
      return out(`Chord length = 2√(r²−d²) = ${r(2 * Math.sqrt(x*x - d*d))} units`, 'Perpendicular distance from centre'); }, 'c = 2√(r²−d²)'),
  mk('polygon-area-calculator', 'Regular Polygon Area Calculator', 'Area, perimeter and apothem of a regular polygon.', ['regular polygon area calculator', 'polygon area calculator'],
    [f('sides', 'Number of sides', 6), f('side', 'Side length', 5)], ({ sides, side }) => {
      const n = Number(sides), s = pos(side,'Side');
      if (!Number.isInteger(n) || n < 3 || n > 1000) throw new Error('Number of sides must be a whole number from 3 to 1000.');
      const apothem = s / (2 * Math.tan(Math.PI / n));
      return out(`Area = ${r(n * s * apothem / 2)} square units\nPerimeter = ${r(n * s)} units\nApothem = ${r(apothem)} units\nInterior angle = ${r((n-2)*180/n)}°`, 'Regular polygon: all sides and angles equal'); }, 'A = n·s·a/2'),
];

export const tools = [...specs, ...geometryDepth, ...geometryDepth4, ...geometryDepth7, ...geometryDepth8].map((spec) => createTextTool(spec, {
  slug: 'geometry-calculators', categoryId: 'cat-geometry-calculators',
  filterGroup: 'geometry-calculators', categoryName: GEOMETRY_CALCULATORS_CATEGORY,
}));
export default tools;
