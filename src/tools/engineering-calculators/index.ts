import { createTextTool, ENGINEERING_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { engineeringDepth8 } from '../calculator-depth/specs8.ts';
import { engineeringDepth } from '../calculator-depth/specs.ts';
import { engineeringDepth3 } from '../calculator-depth/specs3.ts';
import { engineeringDepth4 } from '../calculator-depth/specs4.ts';

// Step 67 mega expansion — 25 Engineering calculators from verified CSV.
// Exact formulas, units/assumptions stated, browser-only (0 bytes uploaded).
// Estimates only — not a substitute for a qualified engineer's design check.
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Engineering)`, summaryEn,
    summaryUr: 'براؤزر میں مفت انجینئرنگ کیلکولیٹر — فارمولا اور مفروضے نتیجے کے ساتھ لکھے ہیں۔',
    methodText, keywords, fields, compute };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
function pos(v: string | number, label: string, max = 1e9): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0 and at most ${max}.`);
  return n;
}
function nonNeg(v: string | number, label: string, max = 1e9): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > max) throw new Error(`${label} must be 0 or more and at most ${max}.`);
  return n;
}
const r = (x: number) => Number(x.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const NOTE = 'Estimate only — verify with a qualified engineer before construction or manufacture.';

const specs: TextToolSpec[] = [
  mk('beam-deflection-calculator', 'Beam Deflection Calculator', 'Simply supported beam, centre point load: deflection and reactions.', ['beam deflection calculator', 'beam jhukao'],
    [f('load', 'Centre load P (N)', 10000), f('span', 'Span L (m)', 6), f('e', 'Young modulus E (GPa)', 200), f('i', 'Second moment I (cm⁴)', 5000)], ({ load, span, e, i }) => {
      const P = pos(load,'Load'), L = pos(span,'Span'), E = pos(e,'E')*1e9, I = pos(i,'I')*1e-8;
      const d = P*L**3/(48*E*I);
      return out(`Max deflection δ = PL³/48EI = ${r(d*1000)} mm\nEach reaction = ${r(P/2)} N\nMax bending moment = PL/4 = ${r(P*L/4)} N·m`, `Simply supported, single centre load, linear elastic. ${NOTE}`); }, 'δ = PL³/48EI'),
  mk('gear-ratio-calculator', 'Gear Ratio Calculator', 'Gear ratio, output speed and output torque.', ['gear ratio calculator'],
    [f('driver', 'Driver teeth', 20), f('driven', 'Driven teeth', 60), f('rpm', 'Input speed (rpm)', 1500), f('torque', 'Input torque (N·m)', 50)], ({ driver, driven, rpm, torque }) => {
      const a = pos(driver,'Driver teeth',1e6), b = pos(driven,'Driven teeth',1e6), n = pos(rpm,'Input speed'), t = pos(torque,'Input torque');
      const ratio = b/a;
      return out(`Gear ratio = ${r(ratio)} : 1\nOutput speed = ${r(n/ratio)} rpm\nOutput torque (ideal, no losses) = ${r(t*ratio)} N·m`, 'Ideal gears — real efficiency is below 100%'); }, 'ratio = driven ÷ driver'),
  mk('bolt-torque-calculator', 'Bolt Torque Calculator', 'Tightening torque from bolt size, preload and friction factor.', ['bolt torque calculator'],
    [f('diameter', 'Bolt diameter (mm)', 12), f('preload', 'Target preload (kN)', 40), f('k', 'Nut factor K (0.15–0.25 typical)', 0.2)], ({ diameter, preload, k }) => {
      const d = pos(diameter,'Diameter',1000)/1000, F = pos(preload,'Preload')*1000, K = pos(k,'Nut factor',2);
      return out(`Torque T = K·F·d = ${r(K*F*d)} N·m`, `K depends on lubrication/surface; 0.20 is a common dry-steel estimate. ${NOTE}`); }, 'T = KFd'),
  mk('bearing-life-calculator', 'Bearing Life Calculator', 'Ball bearing L10 life in millions of revolutions and hours.', ['bearing life calculator', 'l10 life'],
    [f('c', 'Dynamic load rating C (kN)', 30), f('p', 'Equivalent load P (kN)', 10), f('rpm', 'Speed (rpm)', 1500)], ({ c, p, rpm }) => {
      const C = pos(c,'Rating C'), P = pos(p,'Load P'), n = pos(rpm,'Speed');
      const l10 = (C/P)**3;
      return out(`L10 = (C/P)³ = ${r(l10)} million revolutions\nL10 hours = ${r(l10*1e6/(60*n))} hours`, 'Ball bearings (exponent 3). L10 = life 90% of bearings reach or exceed'); }, 'L10 = (C/P)³'),
  mk('spring-rate-calculator', 'Spring Rate Calculator', 'Helical compression spring rate from wire/coil geometry.', ['spring rate calculator'],
    [f('g', 'Shear modulus G (GPa, steel ≈79)', 79), f('wire', 'Wire diameter d (mm)', 4), f('coil', 'Mean coil diameter D (mm)', 32), f('coils', 'Active coils n', 8)], ({ g, wire, coil, coils }) => {
      const G = pos(g,'G')*1e9, d = pos(wire,'Wire diameter',1000)/1000, D = pos(coil,'Coil diameter',10000)/1000, n = pos(coils,'Active coils',10000);
      if (D <= d) throw new Error('Mean coil diameter must be larger than wire diameter.');
      const k = G*d**4/(8*D**3*n);
      return out(`Spring rate k = Gd⁴/(8D³n) = ${r(k/1000)} N/mm (${r(k)} N/m)\nSpring index C = D/d = ${r(D/d)}`, 'Round-wire helical spring, active coils only'); }, 'k = Gd⁴/(8D³n)'),
  mk('voltage-drop-calculator', 'Voltage Drop Calculator', 'DC/single-phase voltage drop in a copper cable run.', ['voltage drop calculator', 'wire voltage drop'],
    [f('current', 'Current (A)', 20), f('length', 'One-way length (m)', 30), f('area', 'Cable area (mm²)', 4)], ({ current, length, area }) => {
      const I = pos(current,'Current'), L = pos(length,'Length'), A = pos(area,'Cable area',10000);
      const rho = 0.0175; // ohm·mm²/m copper at 20°C
      const drop = 2*I*L*rho/A;
      return out(`Voltage drop = ${r(drop)} V (go + return)\nResistance of run = ${r(2*L*rho/A)} Ω`, 'Copper resistivity 0.0175 Ω·mm²/m at 20 °C; hotter cable drops more'); }, 'ΔV = 2·I·L·ρ/A'),
  mk('pipe-flow-calculator', 'Pipe Flow Calculator', 'Flow rate and velocity in a full circular pipe.', ['pipe flow calculator'],
    [f('diameter', 'Inner diameter (mm)', 100), f('velocity', 'Mean velocity (m/s)', 1.5)], ({ diameter, velocity }) => {
      const d = pos(diameter,'Diameter',100000)/1000, v = pos(velocity,'Velocity',1000);
      const q = Math.PI*d*d/4*v;
      return out(`Flow Q = A·v = ${r(q*1000)} L/s (${r(q*3600)} m³/h)\nCross-section area = ${r(Math.PI*d*d/4*1e4)} cm²`, 'Pipe flowing full, mean velocity'); }, 'Q = Av'),
  mk('pump-power-calculator', 'Pump Power Calculator', 'Hydraulic and shaft power to lift water.', ['pump power calculator', 'pump hp calculator'],
    [f('flow', 'Flow (L/s)', 20), f('head', 'Total head (m)', 30), f('eff', 'Pump efficiency (%)', 70)], ({ flow, head, eff }) => {
      const q = pos(flow,'Flow')/1000, h = pos(head,'Head'), eta = pos(eff,'Efficiency',100)/100;
      const hyd = 1000*9.80665*q*h;
      return out(`Hydraulic power = ρgQH = ${r(hyd/1000)} kW\nShaft power at ${r(eta*100)}% efficiency = ${r(hyd/eta/1000)} kW (${r(hyd/eta/745.7)} hp)`, 'Water density 1000 kg/m³, g = 9.80665 m/s²'); }, 'P = ρgQH/η'),
  mk('stress-calculator', 'Stress Calculator', 'Axial stress from force and cross-section area.', ['stress calculator', 'axial stress'],
    [f('force', 'Axial force (kN)', 50), f('area', 'Cross-section area (mm²)', 500)], ({ force, area }) => {
      const F = pos(force,'Force')*1000, A = pos(area,'Area');
      return out(`Stress σ = F/A = ${r(F/A)} MPa (N/mm²)`, 'Uniform axial stress; compare with material yield/allowable stress'); }, 'σ = F/A'),
  mk('strain-calculator', 'Strain Calculator', 'Engineering strain from change in length.', ['strain calculator'],
    [f('original', 'Original length (mm)', 1000), f('change', 'Change in length (mm)', 2)], ({ original, change }) => {
      const L = pos(original,'Original length'), dL = nonNeg(change,'Change in length');
      return out(`Strain ε = ΔL/L = ${r(dL/L)} mm/mm\n= ${r(dL/L*1e6)} microstrain (µε)\n= ${r(dL/L*100)} %`, 'Engineering (small) strain'); }, 'ε = ΔL/L'),
  mk('youngs-modulus-calculator', 'Young Modulus Calculator', 'Young modulus from stress and strain.', ['youngs modulus calculator', 'elastic modulus'],
    [f('stress', 'Stress (MPa)', 200), f('strain', 'Strain (mm/mm)', 0.001)], ({ stress, strain }) => {
      const s = pos(stress,'Stress'), e = pos(strain,'Strain',10);
      return out(`E = σ/ε = ${r(s/e/1000)} GPa`, 'Linear elastic region only (steel ≈ 200 GPa)'); }, 'E = σ/ε'),
  mk('section-modulus-calculator', 'Section Modulus Calculator', 'Rectangular section modulus and second moment of area.', ['section modulus calculator'],
    [f('b', 'Width b (mm)', 100), f('h', 'Depth h (mm)', 200)], ({ b, h }) => {
      const B = pos(b,'Width',100000), H = pos(h,'Depth',100000);
      return out(`Section modulus Z = bh²/6 = ${r(B*H*H/6/1000)} cm³\nSecond moment I = bh³/12 = ${r(B*H**3/12/1e4)} cm⁴`, 'Solid rectangle, bending about strong axis'); }, 'Z = bh²/6'),
  mk('buckling-calculator', 'Buckling Calculator', 'Euler critical buckling load for a column.', ['buckling calculator', 'euler buckling'],
    [f('e', 'Young modulus E (GPa)', 200), f('i', 'Second moment I (cm⁴)', 1000), f('length', 'Column length L (m)', 4), f('k', 'Effective length factor K (1 = pinned-pinned)', 1)], ({ e, i, length, k }) => {
      const E = pos(e,'E')*1e9, I = pos(i,'I')*1e-8, L = pos(length,'Length'), K = pos(k,'K factor',10);
      const pcr = Math.PI**2*E*I/(K*L)**2;
      return out(`Critical load Pcr = π²EI/(KL)² = ${r(pcr/1000)} kN`, `Slender elastic column only; stocky columns yield first. ${NOTE}`); }, 'Pcr = π²EI/(KL)²'),
  mk('belt-length-calculator', 'Belt Length Calculator', 'Open belt length for two pulleys.', ['belt length calculator'],
    [f('big', 'Large pulley diameter (mm)', 300), f('small', 'Small pulley diameter (mm)', 150), f('centre', 'Centre distance (mm)', 800)], ({ big, small, centre }) => {
      const D = pos(big,'Large pulley',100000), d = pos(small,'Small pulley',100000), C = pos(centre,'Centre distance');
      if (C <= Math.abs(D-d)/2) throw new Error('Centre distance is too small for these pulleys.');
      const L = 2*C + Math.PI*(D+d)/2 + (D-d)**2/(4*C);
      return out(`Belt length ≈ ${r(L)} mm (${r(L/1000)} m)\nSpeed ratio = ${r(D/d)} : 1`, 'Open belt approximation; allow take-up adjustment'); }, 'L = 2C + π(D+d)/2 + (D−d)²/4C'),
  mk('pulley-ratio-calculator', 'Pulley Ratio Calculator', 'Pulley speed ratio and driven speed.', ['pulley ratio calculator'],
    [f('driver', 'Driver pulley diameter (mm)', 150), f('driven', 'Driven pulley diameter (mm)', 300), f('rpm', 'Driver speed (rpm)', 1440)], ({ driver, driven, rpm }) => {
      const a = pos(driver,'Driver diameter',100000), b = pos(driven,'Driven diameter',100000), n = pos(rpm,'Driver speed');
      return out(`Ratio = ${r(b/a)} : 1\nDriven speed = ${r(n*a/b)} rpm`, 'No belt slip assumed'); }, 'n₂ = n₁·d₁/d₂'),
  mk('hydraulic-pressure-calculator', 'Hydraulic Pressure Calculator', 'Cylinder force from pressure and bore.', ['hydraulic pressure calculator', 'hydraulic cylinder force'],
    [f('pressure', 'Pressure (bar)', 160), f('bore', 'Cylinder bore (mm)', 80)], ({ pressure, bore }) => {
      const p = pos(pressure,'Pressure',10000)*1e5, d = pos(bore,'Bore',10000)/1000;
      const force = p*Math.PI*d*d/4;
      return out(`Push force = p·A = ${r(force/1000)} kN (${r(force/9.80665/1000)} tonne-force)\nPiston area = ${r(Math.PI*d*d/4*1e4)} cm²`, 'Cap end (full bore); rod side force is lower'); }, 'F = pA'),
  mk('duct-sizing-calculator', 'Duct Sizing Calculator', 'Rectangular duct size for airflow at a chosen velocity.', ['duct sizing calculator', 'hvac duct size'],
    [f('flow', 'Airflow (m³/h)', 3600), f('velocity', 'Air velocity (m/s)', 5), f('width', 'Duct width (mm)', 400)], ({ flow, velocity, width }) => {
      const q = pos(flow,'Airflow')/3600, v = pos(velocity,'Velocity',100), w = pos(width,'Width',100000)/1000;
      const area = q/v;
      return out(`Required area = Q/v = ${r(area*1e4)} cm²\nDepth at ${r(w*1000)} mm width = ${r(area/w*1000)} mm`, 'Velocity method only; friction/pressure drop not checked'); }, 'A = Q/v'),
  mk('lighting-calculator', 'Lighting Calculator', 'Lumens and fittings needed for a room (lumen method).', ['lighting calculator', 'lumens calculator', 'lux calculator'],
    [f('area', 'Room area (m²)', 20), f('lux', 'Target illuminance (lux)', 300), f('lumens', 'Lumens per fitting', 3000), f('uf', 'Utilisation factor (0.4–0.8)', 0.6)], ({ area, lux, lumens, uf }) => {
      const A = pos(area,'Area'), E = pos(lux,'Lux',100000), lm = pos(lumens,'Lumens per fitting'), u = pos(uf,'Utilisation factor',1);
      const total = E*A/u;
      return out(`Total lumens needed = E·A/UF = ${r(total)} lm\nFittings = ${Math.ceil(total/lm)} × ${r(lm)} lm`, 'Maintenance factor not included; typical office target 300–500 lux'); }, 'lumens = lux × area ÷ UF'),
  mk('sound-level-calculator', 'Sound Level Calculator', 'Combined level of two equal/unequal sound sources.', ['sound level calculator', 'decibel addition'],
    [f('l1', 'Source 1 (dB)', 80), f('l2', 'Source 2 (dB)', 80)], ({ l1, l2 }) => {
      const a = nonNeg(l1,'Source 1',300), b = nonNeg(l2,'Source 2',300);
      const total = 10*Math.log10(10**(a/10)+10**(b/10));
      return out(`Combined level = ${r(total)} dB`, 'Incoherent sources; two equal sources add ≈3 dB'); }, 'L = 10·log10(10^(L1/10)+10^(L2/10))'),
  mk('shaft-diameter-calculator', 'Shaft Diameter Calculator', 'Solid shaft diameter for torque at an allowable shear stress.', ['shaft diameter calculator'],
    [f('torque', 'Torque (N·m)', 500), f('shear', 'Allowable shear stress (MPa)', 40)], ({ torque, shear }) => {
      const T = pos(torque,'Torque'), tau = pos(shear,'Allowable shear stress',10000)*1e6;
      const d = Math.cbrt(16*T/(Math.PI*tau));
      return out(`Required diameter d = ∛(16T/πτ) = ${r(d*1000)} mm\nRound up to a standard size`, `Pure torsion, solid shaft; bending/keyway not included. ${NOTE}`); }, 'd = ∛(16T/πτ)'),
  mk('cantilever-beam-calculator', 'Cantilever Beam Calculator', 'Cantilever with end point load: deflection and fixed-end moment.', ['cantilever beam calculator'],
    [f('load', 'End load P (N)', 5000), f('span', 'Length L (m)', 3), f('e', 'Young modulus E (GPa)', 200), f('i', 'Second moment I (cm⁴)', 2000)], ({ load, span, e, i }) => {
      const P = pos(load,'Load'), L = pos(span,'Length'), E = pos(e,'E')*1e9, I = pos(i,'I')*1e-8;
      return out(`Tip deflection δ = PL³/3EI = ${r(P*L**3/(3*E*I)*1000)} mm\nFixed-end moment = PL = ${r(P*L)} N·m`, `Linear elastic, small deflections. ${NOTE}`); }, 'δ = PL³/3EI'),
  mk('simply-supported-beam-calculator', 'Simply Supported Beam Calculator', 'Uniform load: reactions, max moment and deflection.', ['simply supported beam calculator', 'udl beam calculator'],
    [f('w', 'Uniform load w (kN/m)', 10), f('span', 'Span L (m)', 6), f('e', 'Young modulus E (GPa)', 200), f('i', 'Second moment I (cm⁴)', 8000)], ({ w, span, e, i }) => {
      const W = pos(w,'Uniform load')*1000, L = pos(span,'Span'), E = pos(e,'E')*1e9, I = pos(i,'I')*1e-8;
      return out(`Each reaction = wL/2 = ${r(W*L/2/1000)} kN\nMax moment = wL²/8 = ${r(W*L*L/8/1000)} kN·m\nMax deflection = 5wL⁴/384EI = ${r(5*W*L**4/(384*E*I)*1000)} mm`, `Full-span uniform load. ${NOTE}`); }, 'M = wL²/8, δ = 5wL⁴/384EI'),
  mk('concrete-mix-calculator', 'Concrete Mix Calculator', 'Cement, sand and aggregate for a concrete volume (nominal mix).', ['concrete mix calculator', 'cement sand aggregate calculator'],
    [f('volume', 'Wet concrete volume (m³)', 1), f('cement', 'Mix ratio — cement parts', 1), f('sand', 'Mix ratio — sand parts', 2), f('agg', 'Mix ratio — aggregate parts', 4)], ({ volume, cement, sand, agg }) => {
      const V = pos(volume,'Volume'), c = pos(cement,'Cement parts',100), s = pos(sand,'Sand parts',100), a = pos(agg,'Aggregate parts',100);
      const dry = V*1.54, parts = c+s+a;
      const cementVol = dry*c/parts, bags = cementVol*1440/50;
      return out(`Dry volume (×1.54) = ${r(dry)} m³\nCement = ${r(cementVol)} m³ ≈ ${r(bags)} bags (50 kg)\nSand = ${r(dry*s/parts)} m³\nAggregate = ${r(dry*a/parts)} m³`, 'Nominal mix estimate; wastage and moisture not included'); }, 'dry volume = wet × 1.54'),
  mk('steel-weight-calculator', 'Steel Weight Calculator', 'Steel plate/bar weight from dimensions.', ['steel weight calculator', 'sariya weight calculator'],
    [f('length', 'Length (m)', 6), f('width', 'Width (mm)', 100), f('thickness', 'Thickness (mm)', 10)], ({ length, width, thickness }) => {
      const L = pos(length,'Length'), W = pos(width,'Width',100000)/1000, T = pos(thickness,'Thickness',100000)/1000;
      const kg = L*W*T*7850;
      return out(`Weight = volume × 7850 kg/m³ = ${r(kg)} kg\nPer metre = ${r(kg/L)} kg/m`, 'Mild steel density 7850 kg/m³, rectangular section'); }, 'm = L·W·T·7850'),
  mk('cubic-yard-calculator', 'Cubic Yard Calculator', 'Volume in cubic yards from feet dimensions.', ['cubic yard calculator'],
    [f('length', 'Length (ft)', 30), f('width', 'Width (ft)', 10), f('depth', 'Depth (in)', 4)], ({ length, width, depth }) => {
      const L = pos(length,'Length'), W = pos(width,'Width'), D = pos(depth,'Depth',10000)/12;
      const yd = L*W*D/27;
      return out(`Volume = ${r(yd)} cubic yards\n= ${r(yd*0.764555)} m³`, 'Depth entered in inches; add wastage for ordering'); }, 'yd³ = L×W×D(ft) ÷ 27'),
];

export const tools = [...specs, ...engineeringDepth, ...engineeringDepth3, ...engineeringDepth4, ...engineeringDepth8].map((spec) => createTextTool(spec, {
  slug: 'engineering-calculators', categoryId: 'cat-engineering-calculators',
  filterGroup: 'engineering-calculators', categoryName: ENGINEERING_CALCULATORS_CATEGORY,
}));
export default tools;
