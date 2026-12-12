import { createTextTool, EVERYDAY_EDUCATION_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';

// Step 79 — 25 Health & Education mega tools from verified CSV.
// Formulas stated, health results carry not-medical-advice notes.
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Health/Education)`, summaryEn,
    summaryUr: 'براؤزر میں مفت صحت/تعلیمی ٹول — کچھ بھی اپلوڈ نہیں ہوتا۔', methodText, keywords, fields, compute };
}
const t = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const ta = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field => ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const req = (v: string | number, label: string) => { const s = String(v ?? '').trim(); if (!s) throw new Error(`Enter ${label.toLowerCase()} first.`); return s; };
const pos = (v: string | number, label: string, max = 1e9) => { const n = Number(v); if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0.`); return n; };
const r = (x: number) => Number(x.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 4 });
const list = (v: string | number) => String(v ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
function parseDate(v: string | number, label: string): Date {
  const s = req(v, label);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`${label}: use YYYY-MM-DD.`);
  const d = new Date(`${s}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s) throw new Error(`${label}: not a real calendar date.`);
  return d;
}
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86400000).toISOString().slice(0, 10);
const MED = 'Estimate only — not medical advice. Talk to a doctor for personal guidance';
const ELEMENTS = 'H Hydrogen,He Helium,Li Lithium,Be Beryllium,B Boron,C Carbon,N Nitrogen,O Oxygen,F Fluorine,Ne Neon,Na Sodium,Mg Magnesium,Al Aluminium,Si Silicon,P Phosphorus,S Sulfur,Cl Chlorine,Ar Argon,K Potassium,Ca Calcium,Sc Scandium,Ti Titanium,V Vanadium,Cr Chromium,Mn Manganese,Fe Iron,Co Cobalt,Ni Nickel,Cu Copper,Zn Zinc,Ga Gallium,Ge Germanium,As Arsenic,Se Selenium,Br Bromine,Kr Krypton,Rb Rubidium,Sr Strontium,Y Yttrium,Zr Zirconium,Nb Niobium,Mo Molybdenum,Tc Technetium,Ru Ruthenium,Rh Rhodium,Pd Palladium,Ag Silver,Cd Cadmium,In Indium,Sn Tin,Sb Antimony,Te Tellurium,I Iodine,Xe Xenon,Cs Caesium,Ba Barium,La Lanthanum,Ce Cerium,Pr Praseodymium,Nd Neodymium,Pm Promethium,Sm Samarium,Eu Europium,Gd Gadolinium,Tb Terbium,Dy Dysprosium,Ho Holmium,Er Erbium,Tm Thulium,Yb Ytterbium,Lu Lutetium,Hf Hafnium,Ta Tantalum,W Tungsten,Re Rhenium,Os Osmium,Ir Iridium,Pt Platinum,Au Gold,Hg Mercury,Tl Thallium,Pb Lead,Bi Bismuth,Po Polonium,At Astatine,Rn Radon,Fr Francium,Ra Radium,Ac Actinium,Th Thorium,Pa Protactinium,U Uranium,Np Neptunium,Pu Plutonium,Am Americium,Cm Curium,Bk Berkelium,Cf Californium,Es Einsteinium,Fm Fermium,Md Mendelevium,No Nobelium,Lr Lawrencium,Rf Rutherfordium,Db Dubnium,Sg Seaborgium,Bh Bohrium,Hs Hassium,Mt Meitnerium,Ds Darmstadtium,Rg Roentgenium,Cn Copernicium,Nh Nihonium,Fl Flerovium,Mc Moscovium,Lv Livermorium,Ts Tennessine,Og Oganesson'
  .split(',').map((x, i) => { const [sym, ...name] = x.split(' '); return { n: i + 1, sym, name: name.join(' ') }; });

const specs: TextToolSpec[] = [
  mk('calorie-burn-calculator', 'Calorie Burn Calculator', 'Calories burned from activity MET, weight and minutes.', ['calorie burn calculator', 'calories burned'],
    [f('met', 'Activity MET (walk 3.5, run 9.8, cycle 7.5)', 9.8), f('kg', 'Weight (kg)', 65), f('mins', 'Minutes', 30)],
    ({ met, kg, mins }) => out(`🔥 ≈ ${r(pos(met, 'MET', 30) * pos(kg, 'Weight', 500) * pos(mins, 'Minutes', 1440) / 60)} kcal burned`, `MET formula: MET × kg × hours. ${MED}`), 'kcal = MET × kg × hours'),
  mk('heart-rate-calculator', 'Heart Rate Calculator', 'Max heart rate and training zones from age.', ['heart rate calculator', 'heart rate zones'],
    [f('age', 'Age (years)', 28), f('rest', 'Resting heart rate (bpm)', 70)],
    ({ age, rest }) => { const max = 220 - pos(age, 'Age', 120), reserve = max - pos(rest, 'Resting HR', 200);
      const zone = (lo: number, hi: number) => `${Math.round(Number(rest) + reserve * lo)}–${Math.round(Number(rest) + reserve * hi)} bpm`;
      return out(`Max HR ≈ ${r(max)} bpm\nFat burn (50–60%): ${zone(0.5, 0.6)}\nCardio (70–80%): ${zone(0.7, 0.8)}\nPeak (85–95%): ${zone(0.85, 0.95)}`, `Karvonen zones from heart-rate reserve. ${MED}`); }, 'max = 220 − age, Karvonen zones'),
  mk('blood-pressure-checker', 'Blood Pressure Checker', 'Which BP category your reading falls in (AHA ranges).', ['blood pressure checker', 'bp check karo'],
    [f('sys', 'Systolic (top number)', 118), f('dia', 'Diastolic (bottom number)', 76)],
    ({ sys, dia }) => { const s = pos(sys, 'Systolic', 300), d = pos(dia, 'Diastolic', 200);
      const cat = s >= 180 || d >= 120 ? '🚨 Hypertensive crisis range — seek urgent care' : s >= 140 || d >= 90 ? 'Stage 2 hypertension range' : s >= 130 || d >= 80 ? 'Stage 1 hypertension range' : s >= 120 ? 'Elevated range' : 'Normal range';
      return out(`${r(s)}/${r(d)} mmHg — ${cat}`, `AHA categories from one reading; diagnosis needs repeated proper measurement. ${MED}`); }, 'AHA BP categories'),
  mk('period-calculator', 'Period Calculator', 'Next period dates from last period and cycle length.', ['period calculator', 'period date'],
    [t('last', 'Last period start (YYYY-MM-DD)', '2026-12-01'), f('cycle', 'Cycle length (days)', 28), f('length', 'Period length (days)', 5)],
    ({ last, cycle, length }) => { const d = parseDate(last, 'Last period'); const c = Math.round(pos(cycle, 'Cycle', 60)), l = Math.round(pos(length, 'Period length', 15));
      return out([1, 2, 3].map((i) => `Period ${i}: ${addDays(d, c * i)} → ${addDays(d, c * i + l - 1)}`).join('\n'), `Assumes a regular ${c}-day cycle. ${MED}`); }, 'last start + cycle × n'),
  mk('fertility-calculator', 'Fertility Calculator', 'Estimated ovulation and fertile window from cycle dates.', ['fertility calculator', 'ovulation calculator'],
    [t('last', 'Last period start (YYYY-MM-DD)', '2026-12-01'), f('cycle', 'Cycle length (days)', 28)],
    ({ last, cycle }) => { const d = parseDate(last, 'Last period'); const c = Math.round(pos(cycle, 'Cycle', 60));
      const ov = c - 14;
      return out(`Estimated ovulation: ${addDays(d, ov)}\nFertile window: ${addDays(d, ov - 5)} → ${addDays(d, ov + 1)}\nNext period ≈ ${addDays(d, c)}`, `Calendar estimate only, cycles vary. ${MED}`); }, 'ovulation ≈ cycle − 14 days'),
  mk('height-predictor', 'Height Predictor', 'Predicted adult height from parents’ heights (mid-parental method).', ['height predictor', 'height calculator'],
    [f('father', 'Father height (cm)', 172), f('mother', 'Mother height (cm)', 160), t('child', 'Child (boy/girl)', 'girl')],
    ({ father, mother, child }) => { const mid = (pos(father, 'Father', 250) + pos(mother, 'Mother', 250)) / 2;
      const c = req(child, 'Child').toLowerCase();
      if (!['boy', 'girl'].includes(c)) throw new Error('Enter boy or girl.');
      const pred = c === 'boy' ? mid + 6.5 : mid - 6.5;
      return out(`Predicted adult height ≈ ${r(pred)} cm (range ${r(pred - 8.5)}–${r(pred + 8.5)} cm)`, 'Mid-parental estimate ±8.5 cm — nutrition and health matter too'); }, '(father+mother)/2 ± 6.5 cm'),
  mk('metabolic-rate-calculator', 'Metabolic Rate Calculator', 'BMR and daily calories (Mifflin–St Jeor) with activity level.', ['metabolic rate calculator', 'bmr calculator'],
    [f('kg', 'Weight (kg)', 65), f('cm', 'Height (cm)', 165), f('age', 'Age', 28), t('sex', 'Sex (male/female)', 'female'), f('activity', 'Activity factor (1.2–1.9)', 1.55)],
    ({ kg, cm, age, sex, activity }) => { const s = req(sex, 'Sex').toLowerCase();
      if (!['male', 'female'].includes(s)) throw new Error('Enter male or female.');
      const bmr = 10 * pos(kg, 'Weight', 500) + 6.25 * pos(cm, 'Height', 250) - 5 * pos(age, 'Age', 120) + (s === 'male' ? 5 : -161);
      return out(`BMR ≈ ${r(bmr)} kcal/day\nDaily need (TDEE) ≈ ${r(bmr * pos(activity, 'Activity', 2.5))} kcal/day`, `Mifflin–St Jeor. ${MED}`); }, 'Mifflin–St Jeor × activity'),
  ...([['protein-calculator', 'Protein Calculator', 1.6, 'g protein/day', '1.6 g/kg suits active people; 0.8 g/kg is the basic minimum'],
    ['carb-calculator', 'Carb Calculator', 4, 'g carbs/day', 'About 45–65% of calories from carbs for most people'],
    ['fat-calculator', 'Fat Calculator', 1, 'g fat/day', 'About 20–35% of calories from fat; favour unsaturated fats'],
    ['iron-calculator', 'Iron Calculator', 0, 'mg iron/day', 'RDA: men 8 mg, women 18 mg (pregnancy 27 mg) — food first, supplements only on advice'],
    ['calcium-calculator', 'Calcium Calculator', 0, 'mg calcium/day', 'RDA about 1,000 mg for most adults, 1,200 mg for women over 50']] as const).map(([slug, title, perKg, unit, note]) =>
    mk(slug, title, `Daily ${title.split(' ')[0].toLowerCase()} target from weight and calories.`, [title.toLowerCase(), 'nutrition calculator'],
      [f('kg', 'Weight (kg)', 65), f('kcal', 'Daily calories', 2000)],
      ({ kg, kcal }) => { const w = pos(kg, 'Weight', 500), cal = pos(kcal, 'Calories', 10000);
        const val = slug === 'protein-calculator' ? perKg * w : slug === 'carb-calculator' ? cal * 0.5 / 4 : slug === 'fat-calculator' ? cal * 0.3 / 9 : slug === 'iron-calculator' ? 18 : 1000;
        return out(`Target ≈ ${r(val)} ${unit}`, `${note}. ${MED}`); }, 'standard RDA / macro-split estimate')),
  mk('breathing-exercise-tool', 'Breathing Exercise Tool', 'A guided box-breathing schedule with counts and total time.', ['breathing exercise', 'box breathing'],
    [f('count', 'Count per phase (seconds)', 4), f('rounds', 'Rounds', 6)],
    ({ count, rounds }) => { const c = Math.round(pos(count, 'Count', 20)), n = Math.round(pos(rounds, 'Rounds', 100));
      return out(`🫁 Box breathing ×${n} rounds\nInhale ${c}s → Hold ${c}s → Exhale ${c}s → Hold ${c}s\nTotal: ${r(c * 4 * n / 60)} minutes`,
        'Sit comfortably, breathe through the nose. Stop if dizzy'); }, 'equal-phase box breathing plan'),
  mk('stress-level-checker', 'Stress Level Checker', 'A quick 5-question stress self-check score.', ['stress level checker', 'stress test'],
    [ta('answers', 'Rate 0-3 each: sleep trouble, tension, irritability, focus trouble, body aches (one number per line)', '2\n2\n1\n2\n1')],
    ({ answers }) => { const vals = list(answers).map((x) => Number(x));
      if (vals.length !== 5 || vals.some((v) => !Number.isFinite(v) || v < 0 || v > 3)) throw new Error('Enter exactly 5 numbers, each 0–3, one per line.');
      const score = vals.reduce((a, b) => a + b, 0);
      const level = score <= 4 ? 'Low stress signs' : score <= 9 ? 'Moderate stress signs' : 'High stress signs — rest, talk to someone, consider professional help';
      return out(`Score: ${score}/15 — ${level}`, `Self-check only, not a diagnosis. ${MED}`); }, '5-item self-report score'),
  mk('habit-tracker', 'Habit Tracker', 'A 7-day habit tracker grid with completion percentage.', ['habit tracker', 'habit chart'],
    [ta('habits', 'Habits (one per line)', 'Study 1 hour\nWalk 20 min\nNo phone before sleep'), ta('done', 'Days done per habit, comma counts (e.g. 5,3,6)', '5,3,6')],
    ({ habits, done }) => { const hs = list(habits); const counts = req(done, 'Days done').split(',').map((x) => Number(x.trim()));
      if (!hs.length || counts.length !== hs.length || counts.some((v) => !Number.isFinite(v) || v < 0 || v > 7)) throw new Error('Give one 0–7 count per habit, comma separated.');
      const rows = hs.map((h, i) => `${h}: ${'✅'.repeat(counts[i])}${'⬜'.repeat(7 - counts[i])} ${counts[i]}/7`);
      const pct = counts.reduce((a, b) => a + b, 0) / (hs.length * 7) * 100;
      return out(`${rows.join('\n')}\n\nWeek completion: ${r(pct)}%`, 'Small daily wins beat perfect weeks — keep the streak alive'); }, 'weekly habit grid + completion %'),
  mk('periodic-table', 'Periodic Table', 'All 118 elements with atomic numbers and symbols.', ['periodic table', 'elements list'],
    [t('from', 'Show from atomic number', '1'), t('to', 'To atomic number', '20')],
    ({ from, to }) => { const a = Math.max(1, Math.round(pos(from, 'From', 118))), b = Math.min(118, Math.round(pos(to, 'To', 118)));
      if (b < a) throw new Error('“To” must be after “from”.');
      return out(ELEMENTS.slice(a - 1, b).map((e) => `${e.n}. ${e.sym} — ${e.name}`).join('\n'), '118 elements total; narrow the range to study a block'); }, 'element list by atomic number'),
  mk('element-finder', 'Element Finder', 'Find an element by symbol, name or atomic number.', ['element finder', 'element search'],
    [t('query', 'Symbol, name or number', 'Au')],
    ({ query }) => { const q = req(query, 'Query').toLowerCase();
      const hit = ELEMENTS.find((e) => e.sym.toLowerCase() === q || e.name.toLowerCase() === q || String(e.n) === q)
        ?? ELEMENTS.find((e) => e.name.toLowerCase().includes(q));
      if (!hit) throw new Error('No element matched — try Au, Gold or 79.');
      return out(`${hit.n}. ${hit.sym} — ${hit.name}`, 'Atomic number = number of protons'); }, 'lookup in 118-element table'),
  mk('chemical-equation-balancer', 'Chemical Equation Balancer', 'Balance a simple chemical equation like H2 + O2 -> H2O.', ['chemical equation balancer', 'equation balance karo'],
    [t('eq', 'Equation (use ->)', 'H2 + O2 -> H2O')],
    ({ eq }) => { const src = req(eq, 'Equation');
      const [lhs, rhs] = src.split(/->|=/).map((s) => s?.trim());
      if (!lhs || !rhs) throw new Error('Write it like: H2 + O2 -> H2O');
      const parse = (formula: string) => { const counts: Record<string, number> = {};
        for (const m of formula.matchAll(/([A-Z][a-z]?)(\d*)/g)) { if (m[1]) counts[m[1]] = (counts[m[1]] ?? 0) + (m[2] ? Number(m[2]) : 1); }
        return counts; };
      const left = lhs.split('+').map((s) => s.trim()), right = rhs.split('+').map((s) => s.trim());
      const species = [...left, ...right].map(parse);
      const elements = [...new Set(species.flatMap((s) => Object.keys(s)))];
      // brute-force small coefficients 1..6
      const coeffs = new Array(species.length).fill(1);
      const check = () => elements.every((el) => {
        const l = left.reduce((a, _, i) => a + coeffs[i] * (species[i][el] ?? 0), 0);
        const rr = right.reduce((a, _, i) => a + coeffs[left.length + i] * (species[left.length + i][el] ?? 0), 0);
        return l === rr; });
      let found = false;
      const search = (i: number): boolean => { if (i === species.length) return check();
        for (let v = 1; v <= 6; v++) { coeffs[i] = v; if (search(i + 1)) return true; } return false; };
      found = search(0);
      if (!found) throw new Error('Could not balance with coefficients up to 6 — check the formulas (parentheses not supported).');
      const fmtSide = (side: string[], offset: number) => side.map((s, i) => `${coeffs[offset + i] > 1 ? coeffs[offset + i] : ''}${s}`).join(' + ');
      return out(`${fmtSide(left, 0)} -> ${fmtSide(right, left.length)}`, 'Atoms of every element now match on both sides'); }, 'atom-count balancing search'),
  mk('unit-circle-calculator', 'Unit Circle Calculator', 'Sin, cos and tan for an angle, with quadrant and radians.', ['unit circle calculator', 'sin cos tan'],
    [f('deg', 'Angle (degrees)', 30)],
    ({ deg }) => { const d = Number(deg); if (!Number.isFinite(d)) throw new Error('Enter an angle in degrees.');
      const rad = d * Math.PI / 180, norm = ((d % 360) + 360) % 360;
      const quad = norm === 0 || norm === 90 || norm === 180 || norm === 270 ? 'on an axis' : norm < 90 ? 'Quadrant I' : norm < 180 ? 'Quadrant II' : norm < 270 ? 'Quadrant III' : 'Quadrant IV';
      const tan = Math.abs(Math.cos(rad)) < 1e-12 ? 'undefined' : r(Math.tan(rad));
      return out(`sin(${r(d)}°) = ${r(Math.sin(rad))}\ncos(${r(d)}°) = ${r(Math.cos(rad))}\ntan(${r(d)}°) = ${tan}\nRadians: ${r(rad)} · ${quad}`, 'Unit circle: point (cos θ, sin θ)'); }, 'trig values on unit circle'),
  mk('exam-countdown', 'Exam Countdown', 'Days left to your exam with a daily study target.', ['exam countdown', 'paper countdown'],
    [t('exam', 'Exam date (YYYY-MM-DD)', '2026-12-13'), f('chapters', 'Chapters left', 6)],
    ({ exam, chapters }) => { const d = parseDate(exam, 'Exam date');
      const now = new Date(); const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
      const days = Math.round((d.getTime() - today) / 86400000);
      const ch = pos(chapters, 'Chapters', 500);
      if (days < 0) return out('That exam date has passed.', 'Pick the next paper date');
      return out(`📚 ${days} day(s) left\nTarget: ${r(ch / Math.max(1, days))} chapter(s) per day`, days <= 1 ? 'Revision only now — sleep well tonight' : 'Keep the last day for revision only'); }, 'days left + chapters/day'),
  mk('revision-timer', 'Revision Timer', 'Revision rounds schedule using spaced repetition gaps.', ['revision timer', 'revision plan'],
    [t('topic', 'Topic', 'Professional Analysis'), t('start', 'Start date (YYYY-MM-DD)', '2026-12-12')],
    ({ topic, start }) => { const d = parseDate(start, 'Start date'); const name = req(topic, 'Topic');
      return out([0, 1, 3, 7, 14, 30].map((gap, i) => `Round ${i + 1}: ${addDays(d, gap)} — revise ${name}`).join('\n'),
        'Spaced repetition: gaps grow as memory strengthens'); }, 'spaced-repetition schedule'),
  mk('vocabulary-builder', 'Vocabulary Builder', 'Word list with meanings into a study set with a quick test.', ['vocabulary builder', 'words seekho'],
    [ta('words', 'Words (word | meaning, one per line)', 'Diligent | hard-working\nCurious | eager to learn\nBrave | not afraid')],
    ({ words }) => { const pairs = list(words).map((line) => { const [w, m] = line.split('|').map((s) => s.trim());
        if (!w || !m) throw new Error(`Line must be "word | meaning": ${line}`); return { w, m }; });
      if (!pairs.length) throw new Error('Add at least one word.');
      return out(`STUDY SET\n${pairs.map((x) => `• ${x.w} — ${x.m}`).join('\n')}\n\nQUICK TEST (say the meaning aloud)\n${pairs.map((x, i) => `${i + 1}. ${x.w} = ?`).join('\n')}`,
        `${pairs.length} word(s). Test yourself before looking back up`); }, 'study set + self-test'),
  mk('reading-level-checker', 'Reading Level Checker', 'Flesch reading ease and grade level of your text.', ['reading level checker', 'readability'],
    [ta('text', 'Your text', 'The cat sat on the mat. It was a sunny day. The children played in the garden and laughed with joy.')],
    ({ text }) => { const src = req(text, 'Text');
      const words = src.match(/[A-Za-z']+/g) ?? []; const sentences = Math.max(1, (src.match(/[.!?]+/g) ?? []).length);
      if (words.length < 10) throw new Error('Paste at least 10 words for a fair score.');
      const syll = words.reduce((a, w) => a + Math.max(1, (w.toLowerCase().match(/[aeiouy]+/g) ?? []).length), 0);
      const ease = 206.835 - 1.015 * (words.length / sentences) - 84.6 * (syll / words.length);
      const grade = 0.39 * (words.length / sentences) + 11.8 * (syll / words.length) - 15.59;
      return out(`Reading ease: ${r(ease)} (higher = easier)\nGrade level ≈ ${r(Math.max(0, grade))}\n${words.length} words · ${sentences} sentence(s)`, 'Flesch formulas; 60–70 is plain English for most readers'); }, 'Flesch reading ease + grade'),
  mk('typing-test', 'Typing Test', 'Typing speed and accuracy from target text, your typing and seconds.', ['typing test', 'typing speed'],
    [ta('target', 'Target text', 'The quick brown fox jumps over the lazy dog'), ta('typed', 'What you typed', 'The quick brown fox jumps over the lazy dog'), f('seconds', 'Seconds taken', 30)],
    ({ target, typed, seconds }) => { const a = req(target, 'Target'), b = String(typed ?? '');
      const sec = pos(seconds, 'Seconds', 3600);
      let correct = 0; for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] === b[i]) correct++;
      const acc = a.length ? correct / a.length * 100 : 0;
      const wpm = (b.trim().split(/\s+/).filter(Boolean).length) / (sec / 60);
      return out(`⌨️ Speed: ${r(wpm)} WPM\nAccuracy: ${r(acc)}% (${correct}/${a.length} characters)`, '40+ WPM with 95% accuracy is a strong everyday level'); }, 'WPM + character accuracy'),
  mk('multiplication-table-generator', 'Multiplication Table Generator', 'Times table for any number up to any limit.', ['multiplication table generator', 'table seekho', 'pahada'],
    [f('n', 'Number', 7), f('upto', 'Up to', 10)],
    ({ n, upto }) => { const base = pos(n, 'Number', 10000), limit = Math.min(100, Math.round(pos(upto, 'Up to', 100)));
      return out(Array.from({ length: limit }, (_, i) => `${r(base)} × ${i + 1} = ${r(base * (i + 1))}`).join('\n'), 'Read aloud daily to memorise'); }, 'times table rows'),
];

export const tools = specs.map((spec) => createTextTool(spec, {
  slug: 'everyday-education-utilities', categoryId: 'cat-everyday-education-utilities',
  filterGroup: 'everyday-education-utilities', categoryName: EVERYDAY_EDUCATION_UTILITIES_CATEGORY,
}));
export default tools;
