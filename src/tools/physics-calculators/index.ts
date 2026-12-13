import { createTextTool, PHYSICS_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { physicsDepth8 } from '../calculator-depth/specs8.ts';
import { physicsDepth } from '../calculator-depth/specs.ts';
import { physicsDepth3 } from '../calculator-depth/specs3.ts';
import { physicsDepth4 } from '../calculator-depth/specs4.ts';
import { physicsDepth5 } from '../calculator-depth/specs5.ts';
import { physicsDepth6 } from '../calculator-depth/specs6.ts';

// Step 66 mega expansion — 25 Physics calculators from verified CSV.
// SI units stated; constants pinned; browser-only (0 bytes uploaded).
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Physics)`, summaryEn,
    summaryUr: 'براؤزر میں مفت طبیعیات کیلکولیٹر — فارمولا اور اکائیاں نتیجے کے ساتھ لکھے ہیں۔',
    methodText, keywords, fields, compute };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
function num(v: string | number, label: string, min = -1e30, max = 1e30): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${label} must be between ${min} and ${max}.`);
  return n;
}
const pos = (v: string | number, label: string) => num(v, label, 1e-12);
const r = (x: number) => Number(x.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 });
const sci = (x: number) => x.toExponential(6);
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const G = 6.67430e-11, C = 299792458, H = 6.62607015e-34;

const specs: TextToolSpec[] = [
  mk('velocity-calculator', 'Velocity Calculator', 'Velocity, distance and time (v = d/t).', ['velocity calculator', 'speed distance time'],
    [f('distance', 'Distance (m)', 500), f('time', 'Time (s)', 25)], ({ distance, time }) => {
      const v = num(distance,'Distance',0) / pos(time,'Time');
      return out(`Velocity = d/t = ${r(v)} m/s\n= ${r(v*3.6)} km/h`, 'Average velocity, straight line'); }, 'v = d/t'),
  mk('acceleration-calculator', 'Acceleration Calculator', 'Acceleration from velocity change over time.', ['acceleration calculator'],
    [f('u', 'Initial velocity u (m/s)', 0), f('v', 'Final velocity v (m/s)', 30), f('time', 'Time (s)', 6)], ({ u, v, time }) => {
      const a = (num(v,'Final velocity') - num(u,'Initial velocity')) / pos(time,'Time');
      return out(`Acceleration a = (v−u)/t = ${r(a)} m/s²`, 'Constant acceleration assumed'); }, 'a = (v−u)/t'),
  mk('force-calculator', 'Force Calculator', 'Force from mass and acceleration (F = ma).', ['force calculator', 'newtons second law'],
    [f('mass', 'Mass (kg)', 10), f('accel', 'Acceleration (m/s²)', 4.5)], ({ mass, accel }) => {
      return out(`Force F = ma = ${r(pos(mass,'Mass') * num(accel,'Acceleration'))} N`, 'Net force, Newton second law'); }, 'F = ma'),
  mk('kinetic-energy-calculator', 'Kinetic Energy Calculator', 'Kinetic energy ½mv² and momentum.', ['kinetic energy calculator'],
    [f('mass', 'Mass (kg)', 2), f('velocity', 'Velocity (m/s)', 10)], ({ mass, velocity }) => {
      const m = pos(mass,'Mass'), v = num(velocity,'Velocity');
      return out(`Kinetic energy = ½mv² = ${r(0.5*m*v*v)} J\nMomentum = ${r(m*v)} kg·m/s`, 'Classical, non-relativistic'); }, 'KE = ½mv²'),
  mk('potential-energy-calculator', 'Potential Energy Calculator', 'Gravitational potential energy mgh.', ['potential energy calculator'],
    [f('mass', 'Mass (kg)', 5), f('height', 'Height (m)', 20), f('g', 'Gravity g (m/s²)', 9.80665)], ({ mass, height, g }) => {
      return out(`Potential energy = mgh = ${r(pos(mass,'Mass') * pos(g,'Gravity') * num(height,'Height',0))} J`,
        'g pinned to standard 9.80665 unless changed'); }, 'PE = mgh'),
  mk('momentum-calculator', 'Momentum Calculator', 'Momentum p = mv and impulse note.', ['momentum calculator'],
    [f('mass', 'Mass (kg)', 1500), f('velocity', 'Velocity (m/s)', 20)], ({ mass, velocity }) => {
      return out(`Momentum p = mv = ${r(pos(mass,'Mass') * num(velocity,'Velocity'))} kg·m/s`, 'Direction follows velocity sign'); }, 'p = mv'),
  mk('work-calculator', 'Work Calculator', 'Work done by a force over distance and angle.', ['work calculator physics'],
    [f('force', 'Force (N)', 100), f('distance', 'Distance (m)', 15), f('angle', 'Angle between force and motion (°)', 0)], ({ force, distance, angle }) => {
      const deg = num(angle,'Angle',0,180);
      return out(`Work W = F·d·cosθ = ${r(num(force,'Force',0) * num(distance,'Distance',0) * Math.cos(deg*Math.PI/180))} J`,
        'θ = 0° means force fully along motion'); }, 'W = Fd cosθ'),
  mk('power-calculator', 'Power Calculator (Physics)', 'Power from work and time, in watts and horsepower.', ['power calculator watts'],
    [f('work', 'Work / energy (J)', 360000), f('time', 'Time (s)', 60)], ({ work, time }) => {
      const p = num(work,'Work',0) / pos(time,'Time');
      return out(`Power = W/t = ${r(p)} W = ${r(p/1000)} kW\n= ${r(p/745.699872)} hp (mechanical)`, 'Average power'); }, 'P = W/t'),
  mk('pressure-calculator', 'Pressure Calculator', 'Pressure from force and area (P = F/A).', ['pressure calculator physics'],
    [f('force', 'Force (N)', 1000), f('area', 'Area (m²)', 0.5)], ({ force, area }) => {
      const p = num(force,'Force',0) / pos(area,'Area');
      return out(`Pressure = F/A = ${r(p)} Pa = ${r(p/1000)} kPa\n= ${r(p/101325)} atm`, '1 atm = 101,325 Pa exactly'); }, 'P = F/A'),
  mk('density-calculator', 'Density Calculator', 'Density, mass and volume (ρ = m/V).', ['density calculator'],
    [f('mass', 'Mass (kg)', 7.8), f('volume', 'Volume (m³)', 0.001)], ({ mass, volume }) => {
      const d = pos(mass,'Mass') / pos(volume,'Volume');
      return out(`Density ρ = m/V = ${r(d)} kg/m³ = ${r(d/1000)} g/cm³`, 'Water is about 1,000 kg/m³'); }, 'ρ = m/V'),
  mk('ohms-law-calculator', "Ohm's Law Calculator", 'Voltage, current, resistance and power (V = IR).', ['ohms law calculator', 'voltage current resistance'],
    [f('current', 'Current I (A)', 2), f('resistance', 'Resistance R (Ω)', 12)], ({ current, resistance }) => {
      const i = num(current,'Current',0), res = pos(resistance,'Resistance'), v = i * res;
      return out(`Voltage V = IR = ${r(v)} V\nPower P = VI = ${r(v*i)} W`, 'DC / resistive load'); }, 'V = IR, P = VI'),
  mk('capacitance-calculator', 'Capacitance Calculator', 'Capacitance, charge and stored energy.', ['capacitance calculator', 'capacitor energy'],
    [f('charge', 'Charge Q (coulombs)', 0.001), f('voltage', 'Voltage V (V)', 12)], ({ charge, voltage }) => {
      const q = num(charge,'Charge',0), v = pos(voltage,'Voltage'), c = q / v;
      return out(`Capacitance C = Q/V = ${sci(c)} F = ${r(c*1e6)} µF\nStored energy = ½CV² = ${r(0.5*c*v*v)} J`, 'Ideal capacitor'); }, 'C = Q/V'),
  mk('gravitational-force-calculator', 'Gravitational Force Calculator', 'Newton gravity between two masses.', ['gravitational force calculator'],
    [f('m1', 'Mass 1 (kg)', 70), f('m2', 'Mass 2 (kg)', 5.972e24), f('distance', 'Distance between centres (m)', 6.371e6)], ({ m1, m2, distance }) => {
      const force = G * pos(m1,'Mass 1') * pos(m2,'Mass 2') / pos(distance,'Distance') ** 2;
      return out(`F = G·m₁m₂/r² = ${r(force)} N`, 'G = 6.67430×10⁻¹¹ (CODATA); defaults: person on Earth surface'); }, 'F = Gm₁m₂/r²'),
  mk('escape-velocity-calculator', 'Escape Velocity Calculator', 'Escape velocity from a planet or body.', ['escape velocity calculator'],
    [f('mass', 'Body mass (kg)', 5.972e24), f('radius', 'Body radius (m)', 6.371e6)], ({ mass, radius }) => {
      const v = Math.sqrt(2 * G * pos(mass,'Mass') / pos(radius,'Radius'));
      return out(`Escape velocity = √(2GM/r) = ${r(v)} m/s = ${r(v*3.6)} km/h`, 'Defaults are Earth; ignores atmosphere and rotation'); }, 'v = √(2GM/r)'),
  mk('centripetal-force-calculator', 'Centripetal Force Calculator', 'Centripetal force and acceleration in circular motion.', ['centripetal force calculator'],
    [f('mass', 'Mass (kg)', 2), f('velocity', 'Speed (m/s)', 10), f('radius', 'Radius (m)', 5)], ({ mass, velocity, radius }) => {
      const m = pos(mass,'Mass'), v = num(velocity,'Speed',0), rad = pos(radius,'Radius');
      return out(`Centripetal force = mv²/r = ${r(m*v*v/rad)} N\nCentripetal acceleration = ${r(v*v/rad)} m/s²`, 'Directed toward the centre'); }, 'F = mv²/r'),
  mk('projectile-motion-calculator', 'Projectile Motion Calculator', 'Range, max height and flight time of a projectile.', ['projectile motion calculator'],
    [f('speed', 'Launch speed (m/s)', 40), f('angle', 'Launch angle (°)', 45), f('g', 'Gravity g (m/s²)', 9.80665)], ({ speed, angle, g }) => {
      const v = pos(speed,'Speed'), deg = num(angle,'Angle',0,90), grav = pos(g,'Gravity'), rad = deg*Math.PI/180;
      return out(`Range = ${r(v*v*Math.sin(2*rad)/grav)} m\nMax height = ${r((v*Math.sin(rad))**2/(2*grav))} m\nFlight time = ${r(2*v*Math.sin(rad)/grav)} s`,
        'Flat ground, no air resistance'); }, 'Range = v²sin2θ/g'),
  mk('free-fall-calculator', 'Free Fall Calculator', 'Fall time and impact speed from a height.', ['free fall calculator'],
    [f('height', 'Drop height (m)', 45), f('g', 'Gravity g (m/s²)', 9.80665)], ({ height, g }) => {
      const h = num(height,'Height',0), grav = pos(g,'Gravity');
      return out(`Fall time = √(2h/g) = ${r(Math.sqrt(2*h/grav))} s\nImpact speed = ${r(Math.sqrt(2*grav*h))} m/s = ${r(Math.sqrt(2*grav*h)*3.6)} km/h`,
        'Dropped from rest, no air resistance'); }, 't = √(2h/g)'),
  mk('friction-calculator', 'Friction Calculator', 'Friction force from coefficient and normal force.', ['friction calculator'],
    [f('mu', 'Coefficient of friction μ', 0.4), f('normal', 'Normal force (N)', 500)], ({ mu, normal }) => {
      return out(`Friction force = μN = ${r(num(mu,'Coefficient',0,10) * num(normal,'Normal force',0))} N`,
        'Maximum static / kinetic model; μ depends on surfaces'); }, 'F = μN'),
  mk('pendulum-period-calculator', 'Pendulum Period Calculator', 'Simple pendulum period and frequency.', ['pendulum period calculator'],
    [f('length', 'Pendulum length (m)', 1), f('g', 'Gravity g (m/s²)', 9.80665)], ({ length, g }) => {
      const period = 2 * Math.PI * Math.sqrt(pos(length,'Length') / pos(g,'Gravity'));
      return out(`Period T = 2π√(L/g) = ${r(period)} s\nFrequency = ${r(1/period)} Hz`, 'Small swing angles only'); }, 'T = 2π√(L/g)'),
  mk('doppler-effect-calculator', 'Doppler Effect Calculator', 'Observed frequency for a moving source (sound).', ['doppler effect calculator'],
    [f('freq', 'Source frequency (Hz)', 440), f('sourceSpeed', 'Source speed toward observer (m/s)', 20), f('soundSpeed', 'Speed of sound (m/s)', 343)], ({ freq, sourceSpeed, soundSpeed }) => {
      const vs = num(sourceSpeed,'Source speed',-1000,1000), c = pos(soundSpeed,'Speed of sound');
      if (vs >= c) throw new Error('Source speed must be below the speed of sound for this formula.');
      const observed = pos(freq,'Frequency') * c / (c - vs);
      return out(`Observed frequency = ${r(observed)} Hz`, 'Positive speed = approaching (higher pitch); negative = receding. Sound in air ≈343 m/s at 20 °C'); }, 'f′ = f·c/(c−vₛ)'),
  mk('ideal-gas-law-calculator', 'Ideal Gas Law Calculator', 'Pressure from PV = nRT.', ['ideal gas law calculator', 'pv nrt calculator'],
    [f('moles', 'Amount n (mol)', 1), f('temp', 'Temperature (K)', 298.15), f('volume', 'Volume (m³)', 0.024)], ({ moles, temp, volume }) => {
      const p = pos(moles,'Moles') * 8.314462618 * pos(temp,'Temperature') / pos(volume,'Volume');
      return out(`Pressure P = nRT/V = ${r(p)} Pa = ${r(p/1000)} kPa = ${r(p/101325)} atm`,
        'R = 8.314462618 J/(mol·K); temperature in kelvin'); }, 'PV = nRT'),
  mk('buoyancy-calculator', 'Buoyancy Calculator', 'Buoyant force from displaced fluid volume.', ['buoyancy calculator', 'archimedes calculator'],
    [f('density', 'Fluid density (kg/m³)', 1000), f('volume', 'Displaced volume (m³)', 0.05), f('g', 'Gravity g (m/s²)', 9.80665)], ({ density, volume, g }) => {
      const force = pos(density,'Density') * num(volume,'Volume',0) * pos(g,'Gravity');
      return out(`Buoyant force = ρVg = ${r(force)} N\nCan support about ${r(force/pos(g,'Gravity'))} kg`, 'Archimedes principle; water ≈1,000 kg/m³'); }, 'F = ρVg'),
  mk('photon-energy-calculator', 'Photon Energy Calculator', 'Photon energy from wavelength.', ['photon energy calculator'],
    [f('wavelength', 'Wavelength (nm)', 550)], ({ wavelength }) => {
      const lambda = pos(wavelength,'Wavelength') * 1e-9, energy = H * C / lambda;
      return out(`Energy E = hc/λ = ${sci(energy)} J\n= ${r(energy / 1.602176634e-19)} eV\nFrequency = ${sci(C/lambda)} Hz`,
        'h and c are exact SI constants'); }, 'E = hc/λ'),
  mk('snells-law-calculator', "Snell's Law Calculator", 'Refraction angle between two media.', ['snells law calculator', 'refraction calculator'],
    [f('n1', 'Refractive index n₁', 1), f('angle1', 'Incident angle (°)', 45), f('n2', 'Refractive index n₂', 1.33)], ({ n1, angle1, n2 }) => {
      const sin2 = pos(n1,'n₁') * Math.sin(num(angle1,'Incident angle',0,90)*Math.PI/180) / pos(n2,'n₂');
      if (sin2 > 1) return out('Total internal reflection — no refracted ray', 'Incident angle is beyond the critical angle');
      return out(`Refracted angle θ₂ = ${r(Math.asin(sin2)*180/Math.PI)}°`, 'Angles measured from the normal'); }, 'n₁sinθ₁ = n₂sinθ₂'),
  mk('lens-equation-calculator', 'Lens Equation Calculator', 'Image distance and magnification of a thin lens.', ['lens equation calculator', 'thin lens calculator'],
    [f('focal', 'Focal length f (cm)', 10), f('object', 'Object distance (cm)', 30)], ({ focal, object }) => {
      const foc = num(focal,'Focal length'), obj = pos(object,'Object distance');
      if (foc === 0) throw new Error('Focal length cannot be 0.');
      const denom = 1/foc - 1/obj;
      if (denom === 0) return out('Image forms at infinity', 'Object is at the focal point');
      const image = 1/denom;
      return out(`Image distance = ${r(image)} cm\nMagnification = ${r(-image/obj)}×`,
        'Thin-lens sign convention: positive image distance = real image on far side'); }, '1/f = 1/dₒ + 1/dᵢ'),
];

export const tools = [...specs, ...physicsDepth, ...physicsDepth3, ...physicsDepth4, ...physicsDepth5, ...physicsDepth6, ...physicsDepth8].map((spec) => createTextTool(spec, {
  slug: 'physics-calculators', categoryId: 'cat-physics-calculators',
  filterGroup: 'physics-calculators', categoryName: PHYSICS_CALCULATORS_CATEGORY,
}));
export default tools;
