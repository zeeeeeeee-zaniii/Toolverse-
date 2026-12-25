import { createTextTool, EVERYDAY_CALCULATORS_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';
import { everydayDepth8 } from '../calculator-depth/specs8.ts';
import { everydayDepth } from '../calculator-depth/specs.ts';
import { dateTimeDepth } from '../calculator-depth/specs2.ts';
import { everydayDepth4 } from '../calculator-depth/specs4.ts';
import { everydayDepth5 } from '../calculator-depth/specs5.ts';
import { everydayDepth6 } from '../calculator-depth/specs6.ts';
import { everydayDepth7 } from '../calculator-depth/specs7.ts';

// Step 65 mega expansion — 25 Everyday & Health calculators from the
// verified CSV (TV-T-6599, 6622, 6924–6926, 6928, 6932–6933, 6937, 6940,
// 7088–7090, 7100–7102, 7104–7106, 7110–7112, 7127, 7129, 7131).
// Health tools carry plain disclaimers; estimates only.

type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت روزمرہ کیلکولیٹر — فارمولا نتیجے کے ساتھ لکھا ہے۔',
    methodText, keywords, fields, compute,
  };
}
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const dateField = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: `${label} (YYYY-MM-DD)`, labelUr: `${label} (YYYY-MM-DD)`, kind: 'text', defaultValue: def });
function num(value: string | number, label: string, min: number, max = 1e9): number {
  const n = Number(value);
  if (!Number.isFinite(n) || n < min || n > max) throw new Error(`${label} must be between ${min} and ${max}.`);
  return n;
}
function parseDate(value: string | number, label: string): Date {
  const raw = String(value).trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
  if (!m) throw new Error(`${label} must look like 2026-12-12.`);
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (d.getUTCFullYear() !== Number(m[1]) || d.getUTCMonth() !== Number(m[2]) - 1 || d.getUTCDate() !== Number(m[3])) {
    throw new Error(`${label} is not a real calendar date.`);
  }
  return d;
}
const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
const DAY = 86400000;

const specs: TextToolSpec[] = [
  mk('age-calculator', 'Age Calculator', 'عمر کیلکولیٹر (Age Calculator)',
    'Exact age in years, months and days from date of birth.',
    ['age calculator', 'umar calculator', 'date of birth age'],
    [dateField('dob', 'Date of birth', '2000-01-15'), dateField('on', 'Age on date', '2026-12-12')],
    ({ dob, on }) => {
      const birth = parseDate(dob, 'Date of birth'); const at = parseDate(on, 'Age on date');
      if (at < birth) throw new Error('Age-on date is before the date of birth.');
      let years = at.getUTCFullYear() - birth.getUTCFullYear();
      let months = at.getUTCMonth() - birth.getUTCMonth();
      let days = at.getUTCDate() - birth.getUTCDate();
      if (days < 0) {
        months -= 1;
        days += new Date(Date.UTC(at.getUTCFullYear(), at.getUTCMonth(), 0)).getUTCDate();
      }
      if (months < 0) { years -= 1; months += 12; }
      const totalDays = Math.round((at.getTime() - birth.getTime()) / DAY);
      return {
        formattedResult: `Age: ${years} years, ${months} months, ${days} days\nTotal days lived: ${totalDays.toLocaleString('en-US')}`,
        detailText: 'Calendar-exact age, leap years handled',
      };
    },
    'Calendar subtraction with month borrowing'),

  mk('date-difference-calculator', 'Date Difference Calculator', 'تاریخ فرق کیلکولیٹر (Date Difference)',
    'Days, weeks and months between two dates.',
    ['days between dates', 'date difference calculator'],
    [dateField('from', 'Start date', '2026-01-01'), dateField('to', 'End date', '2026-12-31')],
    ({ from, to }) => {
      const a = parseDate(from, 'Start date'); const b = parseDate(to, 'End date');
      const days = Math.round((b.getTime() - a.getTime()) / DAY);
      return {
        formattedResult: `${days} days\n${(days / 7).toFixed(1)} weeks · about ${(days / 30.4375).toFixed(1)} months`,
        detailText: days < 0 ? 'End date is before start date (negative result)' : 'End date not counted; add 1 for inclusive count',
      };
    },
    'Difference in UTC days'),

  mk('business-days-calculator', 'Business Days Calculator', 'کاروباری دن کیلکولیٹر (Business Days)',
    'Working days between two dates, weekends excluded.',
    ['business days calculator', 'working days between dates'],
    [dateField('from', 'Start date', '2026-12-01'), dateField('to', 'End date', '2026-12-31')],
    ({ from, to }) => {
      const a = parseDate(from, 'Start date'); const b = parseDate(to, 'End date');
      if (b < a) throw new Error('End date is before start date.');
      let business = 0; let weekend = 0;
      for (let t = a.getTime(); t <= b.getTime(); t += DAY) {
        const day = new Date(t).getUTCDay();
        if (day === 0 || day === 6) weekend += 1; else business += 1;
      }
      return {
        formattedResult: `${business} business days\n${weekend} weekend days · ${business + weekend} days total`,
        detailText: 'Saturday/Sunday excluded; public holidays not included',
      };
    },
    'Counts Mon–Fri days inclusive of both dates'),

  mk('grade-calculator', 'Grade Calculator', 'گریڈ کیلکولیٹر (Grade Calculator)',
    'Percentage and letter grade from marks obtained.',
    ['grade calculator', 'marks percentage calculator'],
    [f('obtained', 'Marks obtained', 425), f('total', 'Total marks', 500)],
    ({ obtained, total }) => {
      const o = num(obtained, 'Marks obtained', 0); const t = num(total, 'Total marks', 1);
      if (o > t) throw new Error('Marks obtained cannot exceed total marks.');
      const pct = o / t * 100;
      const grade = pct >= 90 ? 'A+' : pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= 50 ? 'D' : pct >= 40 ? 'E' : 'F';
      return {
        formattedResult: `${pct.toFixed(2)}% — Grade ${grade}`,
        detailText: 'Common 90/80/70/60/50/40 scale — your board may differ',
      };
    },
    'Percentage = obtained / total × 100'),

  mk('gpa-calculator', 'GPA Calculator', 'جی پی اے کیلکولیٹر (GPA Calculator)',
    'GPA from subject grade points and credit hours.',
    ['gpa calculator', 'cgpa calculator'],
    [{ name: 'subjects', labelEn: 'One subject per line: grade point, credit hours', labelUr: 'ہر لائن: گریڈ پوائنٹ، کریڈٹ آورز', kind: 'textarea', defaultValue: '4.0, 3\n3.7, 3\n3.3, 4\n3.0, 2' }],
    ({ subjects }) => {
      const lines = String(subjects).split('\n').map((l) => l.trim()).filter(Boolean);
      if (lines.length === 0) throw new Error('Enter at least one subject line.');
      let points = 0; let credits = 0;
      for (const line of lines) {
        const parts = line.split(/[,\s]+/).filter(Boolean).map(Number);
        if (parts.length !== 2 || parts.some((p) => !Number.isFinite(p))) {
          throw new Error(`Line "${line}" must look like: 3.7, 3`);
        }
        const [gp, cr] = parts;
        if (gp < 0 || gp > 4 || cr <= 0) throw new Error('Grade point must be 0–4.0 and credit hours above 0.');
        points += gp * cr; credits += cr;
      }
      return {
        formattedResult: `GPA: ${(points / credits).toFixed(2)} / 4.00\nTotal credit hours: ${credits}`,
        detailText: 'Credit-weighted average on a 4.0 scale',
      };
    },
    'GPA = Σ(grade point × credits) / Σcredits'),

  mk('final-grade-calculator', 'Final Grade Calculator', 'فائنل گریڈ کیلکولیٹر (Final Grade)',
    'Marks needed in the final exam to reach your target grade.',
    ['final grade calculator', 'marks needed in final'],
    [f('current', 'Current grade %', 72), f('target', 'Target final grade %', 80), f('weight', 'Final exam weight %', 40)],
    ({ current, target, weight }) => {
      const c = num(current, 'Current grade', 0, 100); const t = num(target, 'Target', 0, 100);
      const w = num(weight, 'Final weight', 1, 100) / 100;
      const needed = (t - c * (1 - w)) / w;
      return {
        formattedResult: needed <= 0
          ? 'Target already secured even with 0 in the final.'
          : needed > 100
            ? `You would need ${needed.toFixed(1)}% — above 100, target not reachable this term.`
            : `Score at least ${needed.toFixed(1)}% in the final exam`,
        detailText: `Final counts for ${weight}% of the grade`,
      };
    },
    'Needed = (target − current × (1 − weight)) / weight'),

  mk('attendance-calculator', 'Attendance Calculator', 'حاضری کیلکولیٹر (Attendance Calculator)',
    'Attendance percentage and classes you can still miss.',
    ['attendance calculator', 'attendance percentage'],
    [f('attended', 'Classes attended', 86), f('total', 'Classes held', 100), f('required', 'Required %', 75)],
    ({ attended, total, required }) => {
      const a = num(attended, 'Attended', 0); const t = num(total, 'Total classes', 1);
      if (a > t) throw new Error('Attended cannot exceed classes held.');
      const req = num(required, 'Required %', 1, 100) / 100;
      const pct = a / t * 100;
      const canMiss = Math.floor(a / req - t);
      const mustAttend = Math.ceil((req * t - a) / (1 - req));
      return {
        formattedResult: `Attendance: ${pct.toFixed(1)}%\n${pct >= req * 100
          ? `You can miss ${Math.max(0, canMiss)} more class(es) and stay at ${required}%`
          : `Attend the next ${Math.max(0, mustAttend)} class(es) in a row to reach ${required}%`}`,
        detailText: 'Assumes no classes are cancelled',
      };
    },
    'Percentage = attended / held × 100'),

  mk('reading-time-calculator', 'Reading Time Calculator', 'پڑھنے کا وقت کیلکولیٹر (Reading Time)',
    'How long a text takes to read or speak aloud.',
    ['reading time calculator', 'speech time calculator'],
    [{ name: 'text', labelEn: 'Your text', labelUr: 'آپ کا متن', kind: 'textarea', defaultValue: 'Paste your article or script here to estimate reading and speaking time.' },
     f('wpm', 'Reading speed (words/min)', 200)],
    ({ text, wpm }) => {
      const words = String(text).trim().split(/\s+/).filter(Boolean).length;
      const speed = num(wpm, 'Reading speed', 50, 600);
      const read = words / speed; const speak = words / 130;
      const fmt = (mins: number) => mins < 1 ? `${Math.round(mins * 60)} seconds` : `${Math.floor(mins)} min ${Math.round((mins % 1) * 60)} sec`;
      return {
        formattedResult: `${words} words\nReading silently: ${fmt(read)}\nSpeaking aloud: ${fmt(speak)}`,
        detailText: `Silent reading at ${speed} wpm; speaking at about 130 wpm`,
      };
    },
    'Time = words / words-per-minute'),

  mk('typing-speed-calculator', 'Typing Speed Calculator', 'ٹائپنگ اسپیڈ کیلکولیٹر (Typing Speed)',
    'Words per minute and accuracy from a typing test.',
    ['typing speed calculator', 'wpm calculator'],
    [f('chars', 'Characters typed', 1250), f('minutes', 'Time taken (minutes)', 5), f('errors', 'Errors', 18)],
    ({ chars, minutes, errors }) => {
      const c = num(chars, 'Characters', 0); const m = num(minutes, 'Minutes', 0.1, 600);
      const e = num(errors, 'Errors', 0);
      const gross = c / 5 / m;
      const net = Math.max(0, gross - e / m);
      return {
        formattedResult: `Gross speed: ${gross.toFixed(1)} WPM\nNet speed: ${net.toFixed(1)} WPM\nAccuracy: ${c === 0 ? 0 : Math.max(0, (1 - e / c) * 100).toFixed(1)}%`,
        detailText: 'One word = 5 characters (standard typing-test rule)',
      };
    },
    'WPM = (characters / 5) / minutes'),

  mk('paint-calculator', 'Paint Calculator', 'پینٹ کیلکولیٹر (Paint Calculator)',
    'Litres of paint needed for a room or wall.',
    ['paint calculator', 'how much paint needed'],
    [f('area', 'Wall area to paint (sq m)', 40), f('coats', 'Coats', 2), f('coverage', 'Coverage (sq m per litre)', 10)],
    ({ area, coats, coverage }) => {
      const litres = num(area, 'Area', 0.1) * num(coats, 'Coats', 1, 5) / num(coverage, 'Coverage', 1, 30);
      return {
        formattedResult: `Paint needed: ${litres.toFixed(1)} litres\nBuy about ${Math.ceil(litres)} litres to be safe`,
        detailText: 'Typical coverage 8–12 sq m/litre per coat; check the tin',
      };
    },
    'Litres = area × coats / coverage'),

  mk('tile-calculator', 'Tile Calculator', 'ٹائل کیلکولیٹر (Tile Calculator)',
    'Number of tiles needed for a floor or wall, with wastage.',
    ['tile calculator', 'tiles needed calculator'],
    [f('length', 'Room length (m)', 4), f('width', 'Room width (m)', 3),
     f('tileLength', 'Tile length (cm)', 60), f('tileWidth', 'Tile width (cm)', 60),
     f('wastage', 'Wastage %', 10)],
    ({ length, width, tileLength, tileWidth, wastage }) => {
      const room = num(length, 'Length', 0.1, 200) * num(width, 'Width', 0.1, 200);
      const tile = num(tileLength, 'Tile length', 1, 300) / 100 * (num(tileWidth, 'Tile width', 1, 300) / 100);
      const exact = room / tile;
      const withWaste = exact * (1 + num(wastage, 'Wastage', 0, 50) / 100);
      return {
        formattedResult: `Area: ${room.toFixed(2)} sq m\nTiles: ${Math.ceil(withWaste)} (exact ${exact.toFixed(1)} + ${wastage}% wastage)`,
        detailText: 'Wastage covers cuts and breakage',
      };
    },
    'Tiles = room area / tile area × (1 + wastage)'),

  mk('flooring-calculator', 'Flooring Calculator', 'فرش کیلکولیٹر (Flooring Calculator)',
    'Flooring packs needed for a room.',
    ['flooring calculator', 'laminate flooring packs'],
    [f('length', 'Room length (m)', 5), f('width', 'Room width (m)', 4),
     f('pack', 'Coverage per pack (sq m)', 2.2), f('wastage', 'Wastage %', 8)],
    ({ length, width, pack, wastage }) => {
      const area = num(length, 'Length', 0.1, 200) * num(width, 'Width', 0.1, 200);
      const needed = area * (1 + num(wastage, 'Wastage', 0, 50) / 100);
      return {
        formattedResult: `Room area: ${area.toFixed(2)} sq m\nWith wastage: ${needed.toFixed(2)} sq m\nPacks to buy: ${Math.ceil(needed / num(pack, 'Pack coverage', 0.1, 20))}`,
        detailText: 'Keep one spare pack for future repairs if budget allows',
      };
    },
    'Packs = area × (1 + wastage) / pack coverage, rounded up'),

  mk('fuel-cost-calculator', 'Fuel Cost Calculator', 'ایندھن خرچ کیلکولیٹر (Fuel Cost)',
    'Trip fuel cost from distance, mileage and fuel price.',
    ['fuel cost calculator', 'petrol cost trip calculator'],
    [f('distance', 'Distance (km)', 350), f('mileage', 'Mileage (km per litre)', 14), f('price', 'Fuel price per litre', 280)],
    ({ distance, mileage, price }) => {
      const litres = num(distance, 'Distance', 0) / num(mileage, 'Mileage', 1, 60);
      return {
        formattedResult: `Fuel needed: ${litres.toFixed(1)} litres\nTrip cost: ${(litres * num(price, 'Price', 0)).toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
        detailText: 'Enter the current pump price — it changes often',
      };
    },
    'Litres = distance / mileage; cost = litres × price'),

  mk('electricity-bill-calculator', 'Electricity Bill Calculator', 'بجلی بل کیلکولیٹر (Electricity Bill)',
    'Estimate an electricity bill anywhere from units and a flat rate. For Pakistan slab rates, use the Bijli Bill Calculator Pakistan.',
    ['electricity bill calculator', 'electric bill estimate', 'kwh cost calculator'],
    [f('units', 'Units used (kWh)', 320), f('rate', 'Rate per unit', 42), f('fixed', 'Fixed charges + taxes', 850)],
    ({ units, rate, fixed }) => {
      const energy = num(units, 'Units', 0) * num(rate, 'Rate', 0);
      return {
        formattedResult: `Energy charges: ${energy.toLocaleString('en-US', { maximumFractionDigits: 0 })}\nFixed charges/taxes: ${num(fixed, 'Fixed charges', 0).toLocaleString('en-US')}\nEstimated bill: ${(energy + num(fixed, 'Fixed charges', 0)).toLocaleString('en-US', { maximumFractionDigits: 0 })}`,
        detailText: 'Estimate only — real bills use slab rates, fuel adjustment and taxes; enter your average rate',
      };
    },
    'Bill ≈ units × your average rate + fixed charges'),

  mk('data-usage-calculator', 'Data Usage Calculator', 'ڈیٹا استعمال کیلکولیٹر (Data Usage)',
    'How long your data pack lasts with daily usage.',
    ['data usage calculator', 'internet package calculator'],
    [f('pack', 'Data pack (GB)', 50), f('daily', 'Daily use (GB)', 1.8)],
    ({ pack, daily }) => {
      const days = num(pack, 'Data pack', 0.1) / num(daily, 'Daily use', 0.01, 100);
      return {
        formattedResult: `Your pack lasts about ${days.toFixed(1)} days\nWeekly use: ${(num(daily, 'Daily use', 0.01, 100) * 7).toFixed(1)} GB · Monthly: ${(num(daily, 'Daily use', 0.01, 100) * 30).toFixed(1)} GB`,
        detailText: 'Video streaming uses roughly 1–3 GB per hour',
      };
    },
    'Days = pack size / daily use'),

  mk('bmi-calculator', 'BMI Calculator', 'بی ایم آئی کیلکولیٹر (BMI Calculator)',
    'Body Mass Index from height and weight.',
    ['bmi calculator', 'body mass index'],
    [f('weight', 'Weight (kg)', 68), f('height', 'Height (cm)', 170)],
    ({ weight, height }) => {
      const w = num(weight, 'Weight', 10, 400); const h = num(height, 'Height', 80, 250) / 100;
      const bmi = w / (h * h);
      const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obese range';
      return {
        formattedResult: `BMI: ${bmi.toFixed(1)} — ${cat}`,
        detailText: 'General guide only, not medical advice — muscle and age affect BMI',
      };
    },
    'BMI = weight kg / (height m)²'),

  mk('bmr-calculator', 'BMR Calculator', 'بی ایم آر کیلکولیٹر (BMR Calculator)',
    'Basal metabolic rate — calories your body burns at rest.',
    ['bmr calculator', 'basal metabolic rate'],
    [f('weight', 'Weight (kg)', 68), f('height', 'Height (cm)', 170), f('age', 'Age (years)', 28),
     { name: 'sex', labelEn: 'Sex (male or female)', labelUr: 'جنس (male یا female)', kind: 'text', defaultValue: 'female' }],
    ({ weight, height, age, sex }) => {
      const w = num(weight, 'Weight', 10, 400); const h = num(height, 'Height', 80, 250);
      const a = num(age, 'Age', 5, 110);
      const s = String(sex).trim().toLowerCase();
      if (!['male', 'female'].includes(s)) throw new Error('Enter male or female.');
      const bmr = 10 * w + 6.25 * h - 5 * a + (s === 'male' ? 5 : -161);
      return {
        formattedResult: `BMR: ${Math.round(bmr).toLocaleString('en-US')} calories/day at rest`,
        detailText: 'Mifflin–St Jeor equation; estimate only, not medical advice',
      };
    },
    'Mifflin–St Jeor: 10W + 6.25H − 5A + 5 (male) / −161 (female)'),

  mk('tdee-calculator', 'TDEE Calculator', 'ٹی ڈی ای ای کیلکولیٹر (TDEE Calculator)',
    'Daily calorie needs from BMR and activity level.',
    ['tdee calculator', 'daily calorie needs'],
    [f('bmr', 'Your BMR (calories)', 1450),
     { name: 'activity', labelEn: 'Activity (sedentary, light, moderate, active, athlete)', labelUr: 'سرگرمی کی سطح', kind: 'text', defaultValue: 'moderate' }],
    ({ bmr, activity }) => {
      const factors: Record<string, number> = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, athlete: 1.9 };
      const key = String(activity).trim().toLowerCase();
      if (!factors[key]) throw new Error('Choose: sedentary, light, moderate, active or athlete.');
      const tdee = num(bmr, 'BMR', 500, 5000) * factors[key];
      return {
        formattedResult: `TDEE: ${Math.round(tdee).toLocaleString('en-US')} calories/day\nLose weight: about ${Math.round(tdee - 500).toLocaleString('en-US')} · Gain: about ${Math.round(tdee + 300).toLocaleString('en-US')}`,
        detailText: `Activity factor ${factors[key]}; estimate only, not medical advice`,
      };
    },
    'TDEE = BMR × activity factor'),

  mk('macro-calculator', 'Macro Calculator', 'میکرو کیلکولیٹر (Macro Calculator)',
    'Protein, carbs and fat grams for a calorie target.',
    ['macro calculator', 'protein carbs fat grams'],
    [f('calories', 'Daily calories', 2200), f('protein', 'Protein %', 30), f('carbs', 'Carbs %', 40), f('fat', 'Fat %', 30)],
    ({ calories, protein, carbs, fat }) => {
      const cal = num(calories, 'Calories', 500, 10000);
      const p = num(protein, 'Protein %', 0, 100); const c = num(carbs, 'Carbs %', 0, 100); const fa = num(fat, 'Fat %', 0, 100);
      if (Math.abs(p + c + fa - 100) > 0.5) throw new Error(`Percentages must add to 100 (yours add to ${p + c + fa}).`);
      return {
        formattedResult: `Protein: ${Math.round(cal * p / 100 / 4)} g\nCarbs: ${Math.round(cal * c / 100 / 4)} g\nFat: ${Math.round(cal * fa / 100 / 9)} g`,
        detailText: 'Protein/carbs 4 cal/g, fat 9 cal/g; general guide, not medical advice',
      };
    },
    'Grams = calories × % / calories-per-gram'),

  mk('water-intake-calculator', 'Water Intake Calculator', 'پانی کی مقدار کیلکولیٹر (Water Intake)',
    'Daily water intake guide from body weight.',
    ['water intake calculator', 'how much water daily'],
    [f('weight', 'Weight (kg)', 68), f('exercise', 'Exercise minutes today', 30)],
    ({ weight, exercise }) => {
      const base = num(weight, 'Weight', 10, 400) * 35;
      const extra = num(exercise, 'Exercise minutes', 0, 600) / 30 * 350;
      return {
        formattedResult: `About ${((base + extra) / 1000).toFixed(1)} litres per day (${Math.round((base + extra) / 250)} glasses of 250 ml)`,
        detailText: '35 ml per kg plus exercise top-up; thirst and weather matter — general guide only',
      };
    },
    'Water ≈ 35 ml × weight kg + 350 ml per 30 min exercise'),

  mk('heart-rate-zone-calculator', 'Heart Rate Zone Calculator', 'دل کی دھڑکن زون (Heart Rate Zones)',
    'Training heart-rate zones from your age.',
    ['heart rate zone calculator', 'target heart rate zones'],
    [f('age', 'Age (years)', 28)],
    ({ age }) => {
      const max = 220 - num(age, 'Age', 5, 110);
      const zone = (lo: number, hi: number) => `${Math.round(max * lo)}–${Math.round(max * hi)} bpm`;
      return {
        formattedResult: `Estimated max heart rate: ${max} bpm\nZone 1 (recovery): ${zone(0.5, 0.6)}\nZone 2 (fat burn): ${zone(0.6, 0.7)}\nZone 3 (aerobic): ${zone(0.7, 0.8)}\nZone 4 (threshold): ${zone(0.8, 0.9)}\nZone 5 (max): ${zone(0.9, 1)}`,
        detailText: '220 − age estimate; see a doctor before intense training',
      };
    },
    'Max HR ≈ 220 − age; zones are % of max'),

  mk('sleep-cycle-calculator', 'Sleep Cycle Calculator', 'نیند سائیکل کیلکولیٹر (Sleep Cycle)',
    'Best wake-up times based on 90-minute sleep cycles.',
    ['sleep cycle calculator', 'best time to wake up'],
    [{ name: 'bedtime', labelEn: 'Bedtime (HH:MM, 24h)', labelUr: 'سونے کا وقت (HH:MM)', kind: 'text', defaultValue: '23:00' }],
    ({ bedtime }) => {
      const m = /^(\d{1,2}):(\d{2})$/.exec(String(bedtime).trim());
      if (!m) throw new Error('Enter bedtime like 23:00.');
      const start = Number(m[1]) * 60 + Number(m[2]) + 14;
      if (Number(m[1]) > 23 || Number(m[2]) > 59) throw new Error('Enter a valid 24-hour time.');
      const fmt = (mins: number) => {
        const t = ((mins % 1440) + 1440) % 1440;
        return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
      };
      const options = [4, 5, 6].map((cycles) => `${fmt(start + cycles * 90)} (${cycles} cycles, ${(cycles * 1.5).toFixed(1)}h sleep)`);
      return {
        formattedResult: `Wake at:\n${options.join('\n')}`,
        detailText: 'Allows 14 minutes to fall asleep; cycles average 90 minutes',
      };
    },
    'Wake time = bedtime + 14 min + cycles × 90 min'),

  mk('pregnancy-due-date-calculator', 'Pregnancy Due Date Calculator', 'حمل مقررہ تاریخ (Pregnancy Due Date)',
    'Estimated due date from last menstrual period.',
    ['pregnancy due date calculator', 'due date lmp'],
    [dateField('lmp', 'First day of last period', '2026-01-01')],
    ({ lmp }) => {
      const start = parseDate(lmp, 'Last period date');
      const due = new Date(start.getTime() + 280 * DAY);
      return {
        formattedResult: `Estimated due date: ${fmtDate(due)}\n(40 weeks from last period)`,
        detailText: 'Estimate only — confirm with your doctor or midwife and ultrasound dating',
      };
    },
    "Naegele's rule: LMP + 280 days"),

  mk('pythagorean-theorem-calculator', 'Pythagorean Theorem Calculator', 'فیثاغورث کیلکولیٹر (Pythagorean Theorem)',
    'Hypotenuse and area of a right triangle.',
    ['pythagorean theorem calculator', 'hypotenuse calculator'],
    [f('a', 'Side a', 3), f('b', 'Side b', 4)],
    ({ a, b }) => {
      const x = num(a, 'Side a', 0.0001); const y = num(b, 'Side b', 0.0001);
      const hyp = Math.hypot(x, y);
      return {
        formattedResult: `Hypotenuse c = √(a² + b²) = ${hyp.toLocaleString('en-US', { maximumFractionDigits: 6 })}\nArea: ${(x * y / 2).toLocaleString('en-US', { maximumFractionDigits: 6 })}\nPerimeter: ${(x + y + hyp).toLocaleString('en-US', { maximumFractionDigits: 6 })}`,
        detailText: 'For right-angled triangles only',
      };
    },
    'c = √(a² + b²)'),

  mk('concrete-volume-calculator', 'Concrete Volume Calculator', 'کنکریٹ حجم کیلکولیٹر (Concrete Volume)',
    'Concrete volume and bags needed for a slab.',
    ['concrete calculator', 'concrete bags needed'],
    [f('length', 'Slab length (m)', 6), f('width', 'Slab width (m)', 4), f('thickness', 'Thickness (cm)', 10)],
    ({ length, width, thickness }) => {
      const volume = num(length, 'Length', 0.1, 200) * num(width, 'Width', 0.1, 200) * (num(thickness, 'Thickness', 1, 200) / 100);
      const bags = volume / 0.015;
      return {
        formattedResult: `Concrete volume: ${volume.toFixed(2)} cubic metres\nAbout ${Math.ceil(bags)} × 40 kg bags of premix (yield ≈0.015 m³ each)`,
        detailText: 'Add 5–10% extra for spillage and uneven ground; bag yield varies by brand',
      };
    },
    'Volume = length × width × thickness'),
];

export const tools = [...specs, ...everydayDepth, ...dateTimeDepth, ...everydayDepth4, ...everydayDepth5, ...everydayDepth6, ...everydayDepth7, ...everydayDepth8].map((spec) => createTextTool(spec, {
  slug: 'everyday-calculators',
  categoryId: 'cat-everyday-calculators',
  filterGroup: 'everyday-calculators',
  categoryName: EVERYDAY_CALCULATORS_CATEGORY,
}));
export default tools;
