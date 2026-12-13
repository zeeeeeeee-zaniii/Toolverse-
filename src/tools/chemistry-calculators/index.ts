import { createTextTool, CHEMISTRY_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { chemistryDepth8 } from '../calculator-depth/specs8.ts';
import { chemistryDepth } from '../calculator-depth/specs.ts';
import { chemistryDepth3 } from '../calculator-depth/specs3.ts';
import { chemistryDepth4 } from '../calculator-depth/specs4.ts';
import { chemistryDepth5 } from '../calculator-depth/specs5.ts';
import { chemistryDepth6 } from '../calculator-depth/specs6.ts';

// Step 67 mega expansion — 25 Chemistry calculators from verified CSV.
// Exact formulas, constants pinned, browser-only (0 bytes uploaded).
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Chemistry)`, summaryEn,
    summaryUr: 'براؤزر میں مفت کیمسٹری کیلکولیٹر — فارمولا نتیجے کے ساتھ لکھا ہے۔',
    methodText, keywords, fields, compute };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
function pos(v: string | number, label: string, max = 1e12): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0 and at most ${max}.`);
  return n;
}
function nonNeg(v: string | number, label: string, max = 1e12): number {
  const n = Number(v);
  if (!Number.isFinite(n) || n < 0 || n > max) throw new Error(`${label} must be 0 or more and at most ${max}.`);
  return n;
}
const r = (x: number) => Number(x.toPrecision(12)).toLocaleString('en-US', { maximumFractionDigits: 6 });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const NA = 6.02214076e23; // Avogadro constant, exact (SI)
const R = 8.314462618; // J/(mol·K)
const FARADAY = 96485.33212; // C/mol

const specs: TextToolSpec[] = [
  mk('molarity-calculator', 'Molarity Calculator', 'Molarity from moles and solution volume.', ['molarity calculator', 'molar concentration'],
    [f('moles', 'Moles of solute (mol)', 0.5), f('volume', 'Solution volume (L)', 2)], ({ moles, volume }) => {
      const n = pos(moles,'Moles'), V = pos(volume,'Volume');
      return out(`Molarity M = n/V = ${r(n/V)} mol/L`, 'Volume is final solution volume, not solvent added'); }, 'M = n/V'),
  mk('dilution-calculator', 'Dilution Calculator', 'C1V1 = C2V2 dilution volumes.', ['dilution calculator', 'c1v1 c2v2'],
    [f('c1', 'Stock concentration C1 (mol/L)', 6), f('c2', 'Target concentration C2 (mol/L)', 0.5), f('v2', 'Target volume V2 (mL)', 250)], ({ c1, c2, v2 }) => {
      const C1 = pos(c1,'C1'), C2 = pos(c2,'C2'), V2 = pos(v2,'V2');
      if (C2 >= C1) throw new Error('Target concentration must be lower than stock concentration for a dilution.');
      const v1 = C2*V2/C1;
      return out(`Stock volume V1 = C2V2/C1 = ${r(v1)} mL\nDilute to ${r(V2)} mL total (add ≈ ${r(V2-v1)} mL solvent)`, 'Add stock then make up to final volume'); }, 'C1V1 = C2V2'),
  mk('ph-calculator', 'pH Calculator', 'pH from hydrogen ion concentration.', ['ph calculator'],
    [f('h', '[H⁺] concentration (mol/L)', 0.001)], ({ h }) => {
      const c = pos(h,'[H⁺]',1000);
      return out(`pH = −log10[H⁺] = ${r(-Math.log10(c))}\npOH = ${r(14+Math.log10(c))} (at 25 °C)`, 'Strong-acid approximation; pH + pOH = 14 at 25 °C'); }, 'pH = −log10[H⁺]'),
  mk('poh-calculator', 'pOH Calculator', 'pOH from hydroxide ion concentration.', ['poh calculator'],
    [f('oh', '[OH⁻] concentration (mol/L)', 0.01)], ({ oh }) => {
      const c = pos(oh,'[OH⁻]',1000);
      return out(`pOH = −log10[OH⁻] = ${r(-Math.log10(c))}\npH = ${r(14+Math.log10(c))} (at 25 °C)`, 'Strong-base approximation; pH + pOH = 14 at 25 °C'); }, 'pOH = −log10[OH⁻]'),
  mk('percent-yield-calculator', 'Percent Yield Calculator', 'Percent yield from actual and theoretical yield.', ['percent yield calculator'],
    [f('actual', 'Actual yield (g)', 8.5), f('theoretical', 'Theoretical yield (g)', 10)], ({ actual, theoretical }) => {
      const a = nonNeg(actual,'Actual yield'), t = pos(theoretical,'Theoretical yield');
      return out(`Percent yield = ${r(a/t*100)} %`, a > t ? 'Above 100% usually means wet/impure product or measurement error' : 'Actual ÷ theoretical × 100'); }, '% yield = actual/theoretical × 100'),
  mk('concentration-calculator', 'Concentration Calculator', 'Mass concentration and molarity from mass, molar mass, volume.', ['concentration calculator', 'solution concentration'],
    [f('mass', 'Solute mass (g)', 5.85), f('molarMass', 'Molar mass (g/mol)', 58.44), f('volume', 'Solution volume (L)', 0.5)], ({ mass, molarMass, volume }) => {
      const m = pos(mass,'Mass'), M = pos(molarMass,'Molar mass'), V = pos(volume,'Volume');
      return out(`Molarity = ${r(m/M/V)} mol/L\nMass concentration = ${r(m/V)} g/L`, 'Default example is NaCl (58.44 g/mol)'); }, 'M = mass ÷ (molar mass × volume)'),
  mk('titration-calculator', 'Titration Calculator', 'Unknown concentration from titration volumes (1:1 reaction).', ['titration calculator'],
    [f('cKnown', 'Known concentration (mol/L)', 0.1), f('vKnown', 'Known volume used (mL)', 25), f('vUnknown', 'Unknown volume (mL)', 20)], ({ cKnown, vKnown, vUnknown }) => {
      const c = pos(cKnown,'Known concentration'), vk = pos(vKnown,'Known volume'), vu = pos(vUnknown,'Unknown volume');
      return out(`Unknown concentration = ${r(c*vk/vu)} mol/L`, 'Assumes 1:1 mole ratio at endpoint; adjust for other ratios'); }, 'C₂ = C₁V₁/V₂ (1:1)'),
  mk('buffer-ph-calculator', 'Buffer pH Calculator', 'Henderson–Hasselbalch buffer pH.', ['buffer ph calculator', 'henderson hasselbalch'],
    [f('pka', 'pKa of acid', 4.76), f('base', '[Conjugate base] (mol/L)', 0.1), f('acid', '[Weak acid] (mol/L)', 0.1)], ({ pka, base, acid }) => {
      const pk = pos(pka,'pKa',30), b = pos(base,'Base concentration'), a = pos(acid,'Acid concentration');
      return out(`pH = pKa + log10([base]/[acid]) = ${r(pk+Math.log10(b/a))}`, 'Default pKa is acetic acid (4.76); best buffering near pH = pKa'); }, 'pH = pKa + log([A⁻]/[HA])'),
  mk('equilibrium-constant-calculator', 'Equilibrium Constant Calculator', 'Kc for A + B ⇌ C + D from equilibrium concentrations.', ['equilibrium constant calculator', 'kc calculator'],
    [f('a', '[A] at equilibrium (mol/L)', 0.2), f('b', '[B] at equilibrium (mol/L)', 0.2), f('c', '[C] at equilibrium (mol/L)', 0.8), f('d', '[D] at equilibrium (mol/L)', 0.8)], ({ a, b, c, d }) => {
      const A = pos(a,'[A]'), B = pos(b,'[B]'), C = pos(c,'[C]'), D = pos(d,'[D]');
      return out(`Kc = [C][D]/([A][B]) = ${r(C*D/(A*B))}`, 'For A + B ⇌ C + D with all coefficients 1'); }, 'Kc = [C][D]/[A][B]'),
  mk('enthalpy-calculator', 'Enthalpy Calculator', 'Heat absorbed/released q = mcΔT.', ['enthalpy calculator', 'heat calculator chemistry'],
    [f('mass', 'Mass (g)', 100), f('c', 'Specific heat c (J/g·°C)', 4.18), f('dt', 'Temperature change ΔT (°C)', 10)], ({ mass, c, dt }) => {
      const m = pos(mass,'Mass'), sh = pos(c,'Specific heat',1000), dT = Number(dt);
      if (!Number.isFinite(dT) || dT === 0 || Math.abs(dT) > 1e6) throw new Error('Temperature change must be a non-zero number.');
      const q = m*sh*dT;
      return out(`q = mcΔT = ${r(q)} J (${r(q/1000)} kJ)`, dT > 0 ? 'Positive: heat absorbed (endothermic direction)' : 'Negative: heat released (exothermic direction)'); }, 'q = mcΔT'),
  mk('entropy-calculator', 'Entropy Calculator', 'Entropy change for a reversible heat transfer.', ['entropy calculator'],
    [f('q', 'Reversible heat q_rev (J)', 1000), f('t', 'Temperature (K)', 298.15)], ({ q, t }) => {
      const Q = Number(q), T = pos(t,'Temperature',1e6);
      if (!Number.isFinite(Q) || Q === 0) throw new Error('Heat must be a non-zero number.');
      return out(`ΔS = q_rev/T = ${r(Q/T)} J/K`, 'Isothermal reversible transfer; sign follows heat direction'); }, 'ΔS = q_rev/T'),
  mk('gibbs-free-energy-calculator', 'Gibbs Free Energy Calculator', 'ΔG = ΔH − TΔS and spontaneity.', ['gibbs free energy calculator', 'delta g calculator'],
    [f('dh', 'ΔH (kJ/mol)', -100), f('ds', 'ΔS (J/mol·K)', -50), f('t', 'Temperature (K)', 298.15)], ({ dh, ds, t }) => {
      const H = Number(dh), S = Number(ds), T = pos(t,'Temperature',1e6);
      if (!Number.isFinite(H) || !Number.isFinite(S)) throw new Error('ΔH and ΔS must be numbers.');
      const g = H - T*S/1000;
      return out(`ΔG = ΔH − TΔS = ${r(g)} kJ/mol`, g < 0 ? 'ΔG < 0: spontaneous in forward direction (at constant T, P)' : g > 0 ? 'ΔG > 0: non-spontaneous forward; reverse is spontaneous' : 'ΔG = 0: at equilibrium'); }, 'ΔG = ΔH − TΔS'),
  mk('mole-calculator', 'Mole Calculator', 'Moles, particles and mass from any one value.', ['mole calculator', 'moles calculator'],
    [f('mass', 'Mass (g)', 18.02), f('molarMass', 'Molar mass (g/mol)', 18.02)], ({ mass, molarMass }) => {
      const m = pos(mass,'Mass'), M = pos(molarMass,'Molar mass');
      const n = m/M;
      return out(`Moles n = mass/molar mass = ${r(n)} mol\nParticles = ${n.toExponential(4)} × ... = ${(n*NA).toExponential(4)}`, 'Avogadro constant 6.02214076×10²³ /mol (exact)'); }, 'n = m/M'),
  mk('atoms-to-moles-calculator', 'Atoms to Moles Calculator', 'Convert number of atoms/particles to moles.', ['atoms to moles calculator'],
    [f('atoms', 'Number of atoms (×10²³)', 12.044)], ({ atoms }) => {
      const a = pos(atoms,'Atoms')*1e23;
      return out(`Moles = atoms ÷ Avogadro = ${r(a/NA)} mol`, 'Enter atoms in units of 10²³, e.g. 6.022 means 6.022×10²³'); }, 'n = N/Nₐ'),
  mk('grams-to-moles-calculator', 'Grams to Moles Calculator', 'Convert grams to moles using molar mass.', ['grams to moles calculator'],
    [f('grams', 'Mass (g)', 58.44), f('molarMass', 'Molar mass (g/mol)', 58.44)], ({ grams, molarMass }) => {
      const g = pos(grams,'Mass'), M = pos(molarMass,'Molar mass');
      return out(`Moles = ${r(g/M)} mol`, 'Default example is NaCl (58.44 g/mol)'); }, 'n = m/M'),
  mk('moles-to-grams-calculator', 'Moles to Grams Calculator', 'Convert moles to grams using molar mass.', ['moles to grams calculator'],
    [f('moles', 'Moles (mol)', 2), f('molarMass', 'Molar mass (g/mol)', 18.02)], ({ moles, molarMass }) => {
      const n = pos(moles,'Moles'), M = pos(molarMass,'Molar mass');
      return out(`Mass = ${r(n*M)} g`, 'Default example is water (18.02 g/mol)'); }, 'm = nM'),
  mk('percent-composition-calculator', 'Percent Composition Calculator', 'Mass percent of an element in a compound.', ['percent composition calculator'],
    [f('elementMass', 'Total mass of element in formula (g/mol)', 16), f('molarMass', 'Compound molar mass (g/mol)', 18.02)], ({ elementMass, molarMass }) => {
      const e = pos(elementMass,'Element mass'), M = pos(molarMass,'Molar mass');
      if (e > M) throw new Error('Element mass cannot exceed compound molar mass. For water, oxygen is 16 of 18.02.');
      return out(`Percent composition = ${r(e/M*100)} % by mass`, 'Example: oxygen in H₂O = 16/18.02 ≈ 88.8%'); }, '% = element mass ÷ molar mass × 100'),
  mk('gas-volume-calculator', 'Gas Volume Calculator', 'Ideal gas volume from moles, temperature and pressure.', ['gas volume calculator', 'ideal gas volume'],
    [f('moles', 'Moles of gas (mol)', 1), f('t', 'Temperature (K)', 273.15), f('p', 'Pressure (kPa)', 101.325)], ({ moles, t, p }) => {
      const n = pos(moles,'Moles'), T = pos(t,'Temperature',1e6), P = pos(p,'Pressure')*1000;
      const V = n*R*T/P;
      return out(`Volume V = nRT/P = ${r(V*1000)} L (${r(V)} m³)`, 'Ideal gas; 1 mol at STP (273.15 K, 101.325 kPa) ≈ 22.414 L'); }, 'V = nRT/P'),
  mk('partial-pressure-calculator', 'Partial Pressure Calculator', 'Dalton law partial pressure from mole fraction.', ['partial pressure calculator', 'dalton law'],
    [f('fraction', 'Mole fraction of gas', 0.21), f('total', 'Total pressure (kPa)', 101.325)], ({ fraction, total }) => {
      const x = pos(fraction,'Mole fraction',1), P = pos(total,'Total pressure');
      return out(`Partial pressure = x·P_total = ${r(x*P)} kPa`, 'Default is oxygen in dry air (0.21) at sea level'); }, 'p = x·P'),
  mk('mass-percent-calculator', 'Mass Percent Calculator', 'Mass percent of solute in a solution.', ['mass percent calculator'],
    [f('solute', 'Solute mass (g)', 10), f('solution', 'Solution mass (g)', 200)], ({ solute, solution }) => {
      const s = nonNeg(solute,'Solute mass'), sol = pos(solution,'Solution mass');
      if (s > sol) throw new Error('Solute mass cannot exceed solution mass.');
      return out(`Mass percent = ${r(s/sol*100)} % (w/w)\nSolvent mass = ${r(sol-s)} g`, 'Mass/mass percent'); }, '% = solute ÷ solution × 100'),
  mk('volume-percent-calculator', 'Volume Percent Calculator', 'Volume percent of a liquid mixture.', ['volume percent calculator'],
    [f('solute', 'Solute volume (mL)', 40), f('solution', 'Solution volume (mL)', 100)], ({ solute, solution }) => {
      const s = nonNeg(solute,'Solute volume'), sol = pos(solution,'Solution volume');
      if (s > sol) throw new Error('Solute volume cannot exceed solution volume.');
      return out(`Volume percent = ${r(s/sol*100)} % (v/v)`, 'Volumes are not always additive when mixed — measure final volume'); }, '% = solute ÷ solution × 100'),
  mk('mole-fraction-calculator', 'Mole Fraction Calculator', 'Mole fractions of a two-component mixture.', ['mole fraction calculator'],
    [f('a', 'Moles of A (mol)', 2), f('b', 'Moles of B (mol)', 8)], ({ a, b }) => {
      const A = nonNeg(a,'Moles of A'), B = nonNeg(b,'Moles of B');
      if (A+B <= 0) throw new Error('Total moles must be above 0.');
      return out(`x_A = ${r(A/(A+B))}\nx_B = ${r(B/(A+B))}`, 'Mole fractions always sum to 1'); }, 'x_A = n_A/(n_A+n_B)'),
  mk('molality-calculator', 'Molality Calculator', 'Molality from moles and solvent mass.', ['molality calculator'],
    [f('moles', 'Moles of solute (mol)', 0.5), f('solvent', 'Solvent mass (kg)', 1)], ({ moles, solvent }) => {
      const n = pos(moles,'Moles'), kg = pos(solvent,'Solvent mass');
      return out(`Molality = ${r(n/kg)} mol/kg`, 'Per kg of solvent (not solution) — temperature independent'); }, 'm = n ÷ kg solvent'),
  mk('arrhenius-equation-calculator', 'Arrhenius Equation Calculator', 'Rate constant from activation energy and temperature.', ['arrhenius equation calculator', 'activation energy rate'],
    [f('a', 'Pre-exponential factor A (1/s)', 1e13), f('ea', 'Activation energy Ea (kJ/mol)', 75), f('t', 'Temperature (K)', 298.15)], ({ a, ea, t }) => {
      const A = pos(a,'Factor A',1e30), Ea = pos(ea,'Activation energy',10000)*1000, T = pos(t,'Temperature',1e6);
      const k = A*Math.exp(-Ea/(R*T));
      return out(`Rate constant k = A·e^(−Ea/RT) = ${k.toExponential(4)} 1/s`, 'Units of k follow units of A; R = 8.314462618 J/mol·K'); }, 'k = A·e^(−Ea/RT)'),
  mk('faradays-law-calculator', 'Faraday Law Calculator', 'Mass deposited in electrolysis from charge passed.', ['faradays law calculator', 'electrolysis mass calculator'],
    [f('current', 'Current (A)', 2), f('time', 'Time (hours)', 1), f('molarMass', 'Molar mass of metal (g/mol)', 63.55), f('electrons', 'Electrons per ion (n)', 2)], ({ current, time, molarMass, electrons }) => {
      const I = pos(current,'Current'), hrs = pos(time,'Time'), M = pos(molarMass,'Molar mass'), n = pos(electrons,'Electrons',100);
      if (!Number.isInteger(n)) throw new Error('Electrons per ion must be a whole number.');
      const Q = I*hrs*3600, mass = Q*M/(n*FARADAY);
      return out(`Charge Q = I·t = ${r(Q)} C\nMass deposited = QM/(nF) = ${r(mass)} g`, 'Default is copper from Cu²⁺ (63.55 g/mol, n = 2); 100% current efficiency assumed'); }, 'm = QM/(nF)'),
];

export const tools = [...specs, ...chemistryDepth, ...chemistryDepth3, ...chemistryDepth4, ...chemistryDepth5, ...chemistryDepth6, ...chemistryDepth8].map((spec) => createTextTool(spec, {
  slug: 'chemistry-calculators', categoryId: 'cat-chemistry-calculators',
  filterGroup: 'chemistry-calculators', categoryName: CHEMISTRY_CALCULATORS_CATEGORY,
}));
export default tools;
