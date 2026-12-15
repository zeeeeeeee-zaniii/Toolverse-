import { tools as batch2Tools } from './batch2.ts';
import { educationDepth } from '../calculator-depth/specs2.ts';
import { educationDepth5 } from '../calculator-depth/specs5.ts';
import { everydayMega2 } from '../mega-depth/specs2.ts';
import { everydayMega3 } from '../mega-depth/specs3.ts';
import { everydayMega4 } from '../mega-depth/specs4.ts';
import { everydayResearch } from '../mega-depth/specs5.ts';
import { createTextTool, EVERYDAY_EDUCATION_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';

// Step 72 mega expansion — 25 Everyday & Education tools from verified CSV
// (incl. security policy/TOTP/JWT). Real date/math/crypto logic, stated
// limits (timers produce schedules — this shell has no live clock widget).
// Browser-only, no new dependency (lightweight for SEO).
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Everyday)`, summaryEn,
    summaryUr: 'براؤزر میں مفت روزمرہ/تعلیمی ٹول — کچھ بھی اپلوڈ نہیں ہوتا۔',
    methodText, keywords, fields, compute };
}
const t = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const ta = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
function req(v: string | number, label: string): string {
  const s = String(v ?? '').trim();
  if (!s) throw new Error(`Enter ${label.toLowerCase()} first.`);
  return s;
}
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
const list = (v: string | number) => String(v ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
function parseDate(v: string | number, label: string): Date {
  const s = req(v, label);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(`${label}: use YYYY-MM-DD.`);
  const d = new Date(`${s}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s) throw new Error(`${label}: not a real calendar date.`);
  return d;
}
const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
function randBelow(n: number): number {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % n;
}
const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

const specs: TextToolSpec[] = [
  mk('pomodoro-timer', 'Pomodoro Timer', 'Pomodoro focus schedule: work blocks, breaks and finish time from a start time.', ['pomodoro timer', 'focus timer', 'study timer'],
    [t('start', 'Start time (HH:MM, 24h)', '16:00'), f('sessions', 'Focus sessions', 4), f('work', 'Work minutes', 25), f('rest', 'Break minutes', 5)],
    ({ start, sessions, work, rest }) => {
      const m = req(start, 'Start time').match(/^(\d{1,2}):(\d{2})$/);
      if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) throw new Error('Start time must be HH:MM (24-hour).');
      const n = Math.floor(pos(sessions, 'Sessions', 24)), w = pos(work, 'Work minutes', 240), b = nonNeg(rest, 'Break minutes', 120);
      let mins = Number(m[1]) * 60 + Number(m[2]);
      const clock = (x: number) => `${String(Math.floor(x / 60) % 24).padStart(2, '0')}:${String(Math.floor(x % 60)).padStart(2, '0')}`;
      const rows: string[] = [];
      for (let i = 1; i <= n; i++) {
        rows.push(`🍅 Session ${i}: ${clock(mins)} – ${clock(mins + w)}`);
        mins += w;
        if (i < n) { rows.push(`☕ Break: ${clock(mins)} – ${clock(mins + b)}`); mins += b; }
      }
      return out(`${rows.join('\n')}\n🏁 Finish: ${clock(mins)}`, `${r(n * w)} focus minutes total. This builds your schedule — set phone alarms for each block`);
    }, 'work/break block schedule from start time'),
  mk('countdown-maker', 'Countdown Maker', 'Days, hours and minutes until your event date and time.', ['countdown maker', 'countdown timer', 'days left'],
    [t('event', 'Event name', 'Paper'), t('date', 'Event date (YYYY-MM-DD)', '2026-12-13'), t('time', 'Event time (HH:MM)', '09:00')],
    ({ event, date, time }) => {
      const d = parseDate(date, 'Event date');
      const m = req(time, 'Event time').match(/^(\d{1,2}):(\d{2})$/);
      if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) throw new Error('Event time must be HH:MM (24-hour).');
      const target = d.getTime() + (Number(m[1]) * 60 + Number(m[2])) * 60000;
      const diff = target - Date.now();
      const name = req(event, 'Event name');
      if (diff <= 0) return out(`${name} time has passed (${fmtDate(d)} ${time}).`, 'Pick a future date to count down');
      const days = Math.floor(diff / 86400000), hours = Math.floor(diff % 86400000 / 3600000), mins = Math.floor(diff % 3600000 / 60000);
      return out(`⏳ ${name}: ${days} day(s), ${hours} hour(s), ${mins} minute(s) left`, 'Counted from right now on this device');
    }, 'target datetime minus now'),
  mk('world-clock', 'World Clock', 'Current time in major cities using your device clock and time zones.', ['world clock', 'time in cities', 'duniya ka waqt'],
    [t('cities', 'Cities (comma separated, IANA names work best)', 'Karachi, Dubai, London, New York, Tokyo')],
    ({ cities }) => {
      const zoneMap: Record<string, string> = {
        karachi: 'Asia/Karachi', lahore: 'Asia/Karachi', islamabad: 'Asia/Karachi', dubai: 'Asia/Dubai',
        london: 'Europe/London', 'new york': 'America/New_York', tokyo: 'Asia/Tokyo', delhi: 'Asia/Kolkata',
        mumbai: 'Asia/Kolkata', dhaka: 'Asia/Dhaka', riyadh: 'Asia/Riyadh', toronto: 'America/Toronto',
        sydney: 'Australia/Sydney', paris: 'Europe/Paris', istanbul: 'Europe/Istanbul', beijing: 'Asia/Shanghai',
      };
      const names = req(cities, 'Cities').split(',').map((s) => s.trim()).filter(Boolean);
      if (!names.length) throw new Error('Enter at least one city.');
      const rows = names.map((name) => {
        const zone = zoneMap[name.toLowerCase()] ?? name;
        try {
          const time = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', weekday: 'short', day: 'numeric', month: 'short' }).format(new Date());
          return `${cap(name)}: ${time}`;
        } catch { return `${cap(name)}: unknown time zone — try an IANA name like Asia/Karachi`; }
      });
      return out(rows.join('\n'), 'Uses real IANA time zones including daylight saving, from your device clock');
    }, 'Intl time-zone formatting'),
  mk('birthday-countdown', 'Birthday Countdown', 'Days until the next birthday and the age turning.', ['birthday countdown', 'birthday days left'],
    [t('birth', 'Date of birth (YYYY-MM-DD)', '2004-05-20')],
    ({ birth }) => {
      const b = parseDate(birth, 'Date of birth');
      const now = new Date();
      const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
      let next = Date.UTC(now.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate());
      if (next < todayUtc) next = Date.UTC(now.getUTCFullYear() + 1, b.getUTCMonth(), b.getUTCDate());
      const days = Math.round((next - todayUtc) / 86400000);
      const turning = new Date(next).getUTCFullYear() - b.getUTCFullYear();
      return out(days === 0 ? `🎂 Birthday is today — turning ${turning}!` : `🎂 ${days} day(s) to go — turning ${turning} on ${fmtDate(new Date(next))}`,
        'Leap-day birthdays (29 Feb) roll to 1 Mar in non-leap years in this count');
    }, 'next anniversary minus today'),
  mk('work-hours-calculator', 'Work Hours Calculator', 'Weekly hours and pay from daily start/end and hourly rate.', ['work hours calculator', 'hours calculator'],
    [t('start', 'Start time (HH:MM)', '09:00'), t('end', 'End time (HH:MM)', '17:30'), f('breakMins', 'Break minutes per day', 30), f('days', 'Days per week', 5), f('rate', 'Hourly rate (0 if none)', 500)],
    ({ start, end, breakMins, days, rate }) => {
      const parse = (v: string | number, label: string) => {
        const m = req(v, label).match(/^(\d{1,2}):(\d{2})$/);
        if (!m || Number(m[1]) > 23 || Number(m[2]) > 59) throw new Error(`${label} must be HH:MM (24-hour).`);
        return Number(m[1]) * 60 + Number(m[2]);
      };
      let span = parse(end, 'End time') - parse(start, 'Start time');
      if (span <= 0) span += 1440; // night shift
      const paid = span - nonNeg(breakMins, 'Break minutes', 720);
      if (paid <= 0) throw new Error('Break is longer than the shift.');
      const d = pos(days, 'Days per week', 7), rateN = nonNeg(rate, 'Hourly rate');
      const weekly = paid / 60 * d;
      return out(
        `Paid hours/day = ${r(paid / 60)}\nWeekly hours = ${r(weekly)}${rateN > 0 ? `\nWeekly pay = ${r(weekly * rateN)}\nMonthly (×52÷12) ≈ ${r(weekly * rateN * 52 / 12)}` : ''}`,
        'Night shifts crossing midnight are handled; overtime rules not included');
    }, '(end − start − break) × days'),
  mk('bill-splitter', 'Bill Splitter', 'Split a bill with tip equally or by custom shares.', ['bill splitter', 'bill split', 'hisaab bantna'],
    [f('bill', 'Bill total', 4500), f('people', 'People', 4), f('tip', 'Tip (%)', 10)],
    ({ bill, people, tip }) => {
      const b = pos(bill, 'Bill'), p = Math.floor(pos(people, 'People', 1000)), tp = nonNeg(tip, 'Tip', 500);
      const total = b * (1 + tp / 100);
      return out(`Tip = ${r(b * tp / 100)}\nTotal = ${r(total)}\nEach person pays = ${r(total / p)}`, 'Equal split; round up per person so the bill is fully covered');
    }, 'bill × (1+tip) ÷ people'),
  mk('tip-splitter', 'Tip Splitter', 'Tip amount and per-person share for a table.', ['tip calculator', 'tip splitter'],
    [f('bill', 'Bill total', 3200), f('tip', 'Tip (%)', 15), f('people', 'People sharing', 3)],
    ({ bill, tip, people }) => {
      const b = pos(bill, 'Bill'), tp = nonNeg(tip, 'Tip', 500), p = Math.floor(pos(people, 'People', 1000));
      const tipAmt = b * tp / 100;
      return out(`Tip = ${r(tipAmt)} (${r(tp)}%)\nTotal with tip = ${r(b + tipAmt)}\nTip per person = ${r(tipAmt / p)}\nTotal per person = ${r((b + tipAmt) / p)}`,
        'Common range is 10–20% where tipping is customary');
    }, 'tip = bill × percent, split equally'),
  mk('recipe-scaler', 'Recipe Scaler', 'Scale ingredient quantities from one serving count to another.', ['recipe scaler', 'recipe scale'],
    [ta('ingredients', 'Ingredients (quantity + name, one per line)', '200 g flour\n2 eggs\n100 ml milk\n1 tsp baking powder'), f('from', 'Original servings', 4), f('to', 'New servings', 6)],
    ({ ingredients, from, to }) => {
      const factor = pos(to, 'New servings', 10000) / pos(from, 'Original servings', 10000);
      const rows = list(ingredients).map((line) => {
        const m = line.match(/^([\d.]+(?:\/\d+)?)\s*(.*)$/);
        if (!m) return `${line} (no quantity found — scale by eye)`;
        const qty = m[1].includes('/') ? Number(m[1].split('/')[0]) / Number(m[1].split('/')[1]) : Number(m[1]);
        return `${r(qty * factor)} ${m[2]}`.trim();
      });
      if (!rows.length) throw new Error('Add ingredients, one per line, starting with the quantity.');
      return out(rows.join('\n'), `Scaled ×${r(factor)}. Salt, spices and baking time do not scale perfectly linearly — taste and check`);
    }, 'quantity × new÷original servings'),
  mk('meal-planner', 'Meal Planner', 'A simple 7-day meal plan from your dish list, no repeats until the list cycles.', ['meal planner', 'weekly meal plan', 'khana plan'],
    [ta('dishes', 'Dishes you like (one per line)', 'Daal chawal\nChicken karahi\nAloo paratha\nBiryani\nSabzi roti\nPasta\nKhichdi\nOmelette toast')],
    ({ dishes }) => {
      const pool = list(dishes);
      if (pool.length < 3) throw new Error('Add at least 3 dishes, one per line.');
      const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
      const shuffled = [...pool];
      for (let i = shuffled.length - 1; i > 0; i--) { const j = randBelow(i + 1); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]; }
      return out(days.map((d, i) => `${d}: ${shuffled[i % shuffled.length]}`).join('\n'),
        'Random rotation from your own list — run again for a different week');
    }, 'crypto-shuffled weekly rotation'),
  mk('grocery-list-maker', 'Grocery List Maker', 'Clean grocery list grouped and deduplicated from messy notes.', ['grocery list maker', 'shopping list'],
    [ta('items', 'Items (one per line, duplicates ok)', 'milk\neggs\nMilk\nbread\nrice\neggs\ntea')],
    ({ items }) => {
      const raw = list(items);
      if (!raw.length) throw new Error('Add items, one per line.');
      const counts = new Map<string, { name: string; n: number }>();
      for (const item of raw) {
        const key = item.toLowerCase();
        counts.set(key, { name: cap(item), n: (counts.get(key)?.n ?? 0) + 1 });
      }
      const sorted = [...counts.values()].sort((a, b) => a.name.localeCompare(b.name));
      return out(sorted.map((x) => `☐ ${x.name}${x.n > 1 ? ` ×${x.n}` : ''}`).join('\n'),
        `${sorted.length} unique items from ${raw.length} lines; duplicates merged as quantities`);
    }, 'dedupe + count + sort checklist'),
  mk('packing-list-maker', 'Packing List Maker', 'Packing checklist by trip type and days.', ['packing list maker', 'packing checklist'],
    [t('type', 'Trip type (beach, business, winter, general)', 'general'), f('days', 'Days', 3)],
    ({ type, days }) => {
      const d = Math.floor(pos(days, 'Days', 365));
      const base = ['ID/passport', 'Phone + charger', 'Wallet/cards', 'Medicines', 'Toothbrush + toiletries', `${d}× underwear`, `${Math.ceil(d / 2)}× tops`, `${Math.ceil(d / 3)}× bottoms`, 'Sleepwear', 'Comfortable shoes'];
      const extra: Record<string, string[]> = {
        beach: ['Swimsuit', 'Sunscreen', 'Sunglasses', 'Beach towel', 'Sandals'],
        business: ['Formal outfit', 'Laptop + charger', 'Notebook', 'Business cards'],
        winter: ['Warm coat', 'Gloves + hat', 'Thermal layers', 'Lip balm'],
        general: ['Reusable water bottle', 'Snacks', 'Power bank'],
      };
      const key = req(type, 'Trip type').toLowerCase();
      if (!extra[key]) throw new Error(`Pick one of: ${Object.keys(extra).join(', ')}.`);
      return out([...base, ...extra[key]].map((x) => `☐ ${x}`).join('\n'), `Clothes scaled for ${d} day(s); adjust for laundry access`);
    }, 'base list + trip-type extras, scaled by days'),
  mk('invoice-generator', 'Invoice Generator', 'A clean text invoice with line items, tax and total.', ['invoice generator', 'invoice banao'],
    [t('from', 'Your business', 'Build With Zainab'), t('client', 'Client name', 'Glow Studio'), ta('items', 'Items (name, qty, price per line)', 'Landing page, 1, 15000\nGoogle profile setup, 1, 3000'), f('tax', 'Tax (%)', 0)],
    ({ from, client, items, tax }) => {
      const rows = list(items).map((line) => {
        const parts = line.split(',').map((s) => s.trim());
        if (parts.length !== 3) throw new Error(`Item line must be "name, qty, price": ${line}`);
        const qty = pos(parts[1], 'Quantity'), price = nonNeg(parts[2], 'Price');
        return { name: parts[0], qty, price, total: qty * price };
      });
      if (!rows.length) throw new Error('Add at least one item.');
      const subtotal = rows.reduce((a, x) => a + x.total, 0);
      const taxAmt = subtotal * nonNeg(tax, 'Tax', 500) / 100;
      return out(
        `INVOICE\nFrom: ${req(from, 'Your business')}\nTo: ${req(client, 'Client')}\nDate: ${fmtDate(new Date())}\n\n${rows.map((x) => `${x.name} × ${r(x.qty)} @ ${r(x.price)} = ${r(x.total)}`).join('\n')}\n\nSubtotal: ${r(subtotal)}\nTax: ${r(taxAmt)}\nTOTAL DUE: ${r(subtotal + taxAmt)}`,
        'Copy into email/WhatsApp or print; add your payment details before sending');
    }, 'line totals + tax'),
  mk('receipt-maker', 'Receipt Maker', 'A simple payment receipt with amount in words.', ['receipt maker', 'receipt generator'],
    [t('from', 'Received from', 'Glow Studio'), f('amount', 'Amount', 7500), t('purpose', 'For', '50% advance — landing page'), t('by', 'Received by', 'Zainab Fatima')],
    ({ from, amount, purpose, by }) => {
      const amt = pos(amount, 'Amount');
      const ones = ['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
      const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
      const wordsFor = (n: number): string => {
        if (n < 20) return ones[n];
        if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? `-${ones[n % 10]}` : '');
        if (n < 1000) return `${ones[Math.floor(n / 100)]} hundred${n % 100 ? ` ${wordsFor(n % 100)}` : ''}`;
        if (n < 100000) return `${wordsFor(Math.floor(n / 1000))} thousand${n % 1000 ? ` ${wordsFor(n % 1000)}` : ''}`;
        return String(n);
      };
      return out(
        `RECEIPT\nDate: ${fmtDate(new Date())}\nReceived from: ${req(from, 'Received from')}\nAmount: ${r(amt)} (${cap(wordsFor(Math.floor(amt)))} only)\nFor: ${req(purpose, 'Purpose')}\nReceived by: ${req(by, 'Received by')}`,
        'Amount in words covers whole numbers up to 99,999; check before issuing');
    }, 'receipt with amount in words'),
  mk('secret-santa-generator', 'Secret Santa Generator', 'Random gift-exchange pairings where nobody draws themselves.', ['secret santa generator', 'secret santa'],
    [ta('names', 'Names (one per line)', 'Ali\nSara\nUsman\nFatima\nHassan')],
    ({ names }) => {
      const pool = list(names);
      if (pool.length < 3) throw new Error('Add at least 3 names.');
      if (new Set(pool.map((n) => n.toLowerCase())).size !== pool.length) throw new Error('Names must be unique.');
      let receivers = [...pool];
      for (let attempt = 0; attempt < 200; attempt++) {
        receivers = [...pool];
        for (let i = receivers.length - 1; i > 0; i--) { const j = randBelow(i + 1); [receivers[i], receivers[j]] = [receivers[j], receivers[i]]; }
        if (receivers.every((x, i) => x !== pool[i])) break;
      }
      return out(pool.map((giver, i) => `${giver} → gifts → ${receivers[i]}`).join('\n'),
        'Derangement shuffle: nobody draws themselves. Send each line privately');
    }, 'derangement (no self-draw) shuffle'),
  mk('privacy-policy-generator', 'Privacy Policy Generator', 'A starter privacy policy draft for a website or app.', ['privacy policy generator', 'privacy policy'],
    [t('site', 'Website / app name', 'ToolKoraHub'), t('email', 'Contact email', 'hello@example.com'), t('collects', 'What you collect', 'basic analytics only; tools run in the browser')],
    ({ site, email, collects }) => {
      const s = req(site, 'Site name'), e = req(email, 'Email'), c = req(collects, 'What you collect');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('Enter a valid contact email.');
      return out(
        `Privacy Policy — ${s}\nLast updated: ${fmtDate(new Date())}\n\n1. What we collect\n${cap(c)}.\n\n2. How we use it\nOnly to run and improve ${s}. We do not sell personal data.\n\n3. Cookies\nWe may use essential cookies for basic functionality.\n\n4. Your rights\nYou may ask what data we hold about you and request deletion.\n\n5. Contact\nQuestions: ${e}`,
        'Starter draft only — not legal advice. Have a professional review it for your country and data use');
    }, 'privacy policy template draft'),
  mk('terms-generator', 'Terms Generator', 'Starter terms of service draft for a website.', ['terms generator', 'terms and conditions generator'],
    [t('site', 'Website name', 'ToolKoraHub'), t('email', 'Contact email', 'hello@example.com')],
    ({ site, email }) => {
      const s = req(site, 'Site name'), e = req(email, 'Email');
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)) throw new Error('Enter a valid contact email.');
      return out(
        `Terms of Service — ${s}\nLast updated: ${fmtDate(new Date())}\n\n1. Using ${s}\nBy using this site you agree to these terms. Tools are provided free, as-is.\n\n2. Acceptable use\nDo not misuse the site, attempt to break it, or use it for unlawful purposes.\n\n3. Liability\nWe work hard to keep tools accurate but cannot guarantee results; verify important outputs.\n\n4. Changes\nWe may update these terms; continued use means acceptance.\n\n5. Contact\n${e}`,
        'Starter draft only — not legal advice; get professional review before relying on it');
    }, 'terms template draft'),
  mk('cookie-policy-generator', 'Cookie Policy Generator', 'Cookie policy draft listing cookie types you use.', ['cookie policy generator'],
    [t('site', 'Website name', 'ToolKoraHub'), t('types', 'Cookie types used', 'essential and analytics')],
    ({ site, types }) => {
      const s = req(site, 'Site name'), ty = req(types, 'Cookie types');
      return out(
        `Cookie Policy — ${s}\nLast updated: ${fmtDate(new Date())}\n\n${s} uses ${ty} cookies.\n\n• Essential cookies keep the site working and cannot be switched off.\n• Analytics cookies help us understand visits in aggregate.\n\nYou can block or delete cookies in your browser settings; some features may stop working.`,
        'Starter draft only — match it to the cookies you actually set');
    }, 'cookie policy template draft'),
  mk('gdpr-checklist', 'GDPR Checklist', 'Score your site against a practical GDPR readiness checklist.', ['gdpr checklist', 'gdpr ready'],
    [ta('done', 'What you already have (one per line)', 'privacy policy\ncookie notice\ncontact email')],
    ({ done }) => {
      const have = list(done).map((x) => x.toLowerCase());
      const items: [string, string[]][] = [
        ['Privacy policy published', ['privacy']],
        ['Cookie notice/consent', ['cookie']],
        ['Lawful basis documented', ['lawful', 'legal basis']],
        ['Data minimisation (collect only what you need)', ['minimis', 'minimiz']],
        ['User rights process (access/delete requests)', ['rights', 'deletion', 'access request']],
        ['Data breach response plan', ['breach']],
        ['Processor agreements (hosting/analytics vendors)', ['processor', 'dpa']],
        ['Contact point for privacy questions', ['contact', 'email', 'dpo']],
      ];
      const rows = items.map(([label, keys]) => ({ label, ok: keys.some((k) => have.some((h) => h.includes(k))) }));
      const score = rows.filter((x) => x.ok).length;
      return out(`${rows.map((x) => `${x.ok ? '✅' : '⬜'} ${x.label}`).join('\n')}\n\nScore: ${score}/${items.length}`,
        'Self-check guide, not legal advice or certification');
    }, 'keyword-matched GDPR readiness score'),
  mk('two-factor-code-generator', 'Two-Factor Code Generator', 'Real TOTP code from a base32 secret (RFC 6238, 30-second window).', ['two factor code generator', 'totp generator', '2fa code'],
    [t('secret', 'Base32 secret key', 'JBSWY3DPEHPK3PXP')],
    async ({ secret }) => {
      const clean = req(secret, 'Secret').toUpperCase().replace(/[\s=-]/g, '');
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
      const bytes: number[] = [];
      let bits = 0, value = 0;
      for (const ch of clean) {
        const idx = alphabet.indexOf(ch);
        if (idx === -1) throw new Error('Secret must be base32 (A–Z, 2–7).');
        value = (value << 5) | idx; bits += 5;
        if (bits >= 8) { bytes.push((value >>> (bits - 8)) & 0xff); bits -= 8; }
      }
      if (bytes.length < 10) throw new Error('Secret is too short — check you pasted the full base32 key.');
      const counter = Math.floor(Date.now() / 30000);
      const msg = new Uint8Array(8);
      new DataView(msg.buffer).setUint32(4, counter >>> 0);
      const key = await crypto.subtle.importKey('raw', new Uint8Array(bytes), { name: 'HMAC', hash: 'SHA-1' }, false, ['sign']);
      const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, msg));
      const offset = sig[sig.length - 1] & 0x0f;
      const code = (((sig[offset] & 0x7f) << 24) | (sig[offset + 1] << 16) | (sig[offset + 2] << 8) | sig[offset + 3]) % 1000000;
      const left = 30 - Math.floor(Date.now() / 1000) % 30;
      return out(`🔐 Code: ${String(code).padStart(6, '0')}\nValid for ~${left} more second(s)`,
        'Computed locally from your secret — nothing is sent anywhere. Never share your secret key');
    }, 'RFC 6238 TOTP (HMAC-SHA1, 30s)'),
  mk('jwt-generator', 'JWT Generator', 'Create a signed HS256 JWT with your secret, entirely in the browser.', ['jwt generator', 'create jwt', 'jwt maker'],
    [ta('payload', 'Payload JSON', '{"sub":"123","name":"Zainab","role":"admin"}'), t('secret', 'HS256 secret', 'my-secret-key')],
    async ({ payload, secret }) => {
      let data: unknown;
      try { data = JSON.parse(req(payload, 'Payload')); } catch { throw new Error('Payload must be valid JSON.'); }
      if (typeof data !== 'object' || data === null || Array.isArray(data)) throw new Error('Payload must be a JSON object.');
      const enc = new TextEncoder();
      const header = b64url(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
      const body = b64url(enc.encode(JSON.stringify(data)));
      const key = await crypto.subtle.importKey('raw', enc.encode(req(secret, 'Secret')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const sig = new Uint8Array(await crypto.subtle.sign('HMAC', key, enc.encode(`${header}.${body}`)));
      return out(`${header}.${body}.${b64url(sig)}`,
        'HS256 signed locally. Anyone with the secret can forge tokens — keep it private, add exp for real use');
    }, 'HS256 JWT signing (Web Crypto)'),
  mk('quiz-maker', 'Quiz Maker', 'Turn question/answer lines into a shuffled quiz with answer key.', ['quiz maker', 'quiz generator'],
    [ta('qa', 'Questions (question | answer, one per line)', 'Capital of Pakistan? | Islamabad\n2 + 2 = ? | 4\nWater formula? | H2O')],
    ({ qa }) => {
      const pairs = list(qa).map((line) => {
        const [q, a] = line.split('|').map((s) => s.trim());
        if (!q || !a) throw new Error(`Line must be "question | answer": ${line}`);
        return { q, a };
      });
      if (!pairs.length) throw new Error('Add at least one question.');
      const order = [...pairs];
      for (let i = order.length - 1; i > 0; i--) { const j = randBelow(i + 1); [order[i], order[j]] = [order[j], order[i]]; }
      return out(
        `QUIZ\n${order.map((x, i) => `${i + 1}. ${x.q}`).join('\n')}\n\nANSWER KEY\n${order.map((x, i) => `${i + 1}. ${x.a}`).join('\n')}`,
        'Shuffled each run; print questions and keep the key separate');
    }, 'shuffle Q&A into quiz + key'),
  mk('flashcard-maker', 'Flashcard Maker', 'Front/back flashcards from term and definition lines.', ['flashcard maker', 'flashcards'],
    [ta('cards', 'Cards (term | definition, one per line)', 'Photosynthesis | Plants make food from sunlight\nMitochondria | Powerhouse of the cell')],
    ({ cards }) => {
      const pairs = list(cards).map((line) => {
        const [front, back] = line.split('|').map((s) => s.trim());
        if (!front || !back) throw new Error(`Line must be "term | definition": ${line}`);
        return { front, back };
      });
      if (!pairs.length) throw new Error('Add at least one card.');
      return out(pairs.map((x, i) => `🃏 Card ${i + 1}\nFront: ${x.front}\nBack: ${x.back}`).join('\n\n'),
        `${pairs.length} card(s). Study front-first, say the answer aloud, then check`);
    }, 'term/definition flashcard set'),
  mk('citation-generator', 'Citation Generator', 'APA and MLA citations from author, title, year and source.', ['citation generator', 'apa citation', 'mla citation'],
    [t('author', 'Author (Last, First)', 'Khan, Ayesha'), t('title', 'Title', 'Learning with AI Tools'), t('year', 'Year', '2025'), t('source', 'Journal / publisher / site', 'Tech Education Journal')],
    ({ author, title, year, source }) => {
      const a = req(author, 'Author'), ti = req(title, 'Title'), y = req(year, 'Year'), s = req(source, 'Source');
      if (!/^\d{4}$/.test(y)) throw new Error('Year must be four digits, e.g. 2025.');
      const lastFirst = a.includes(',') ? a : a.split(' ').slice(-1)[0] + ', ' + a.split(' ').slice(0, -1).join(' ');
      const initials = lastFirst.split(',')[1]?.trim().split(/\s+/).map((w) => `${w[0]}.`).join(' ') ?? '';
      return out(
        `APA: ${lastFirst.split(',')[0]}, ${initials} (${y}). ${ti}. ${s}.\n\nMLA: ${lastFirst}. "${ti}." ${s}, ${y}.`,
        'Basic formats — check your institution guide for URLs, DOIs and page numbers');
    }, 'APA + MLA citation formats'),
  mk('bibliography-generator', 'Bibliography Generator', 'Sorted bibliography from author/title/year lines.', ['bibliography generator', 'reference list'],
    [ta('refs', 'References (Author | Title | Year, one per line)', 'Khan, Ayesha | Learning with AI Tools | 2025\nAli, Bilal | Web Design Basics | 2023')],
    ({ refs }) => {
      const rows = list(refs).map((line) => {
        const [author, title, year] = line.split('|').map((s) => s.trim());
        if (!author || !title || !/^\d{4}$/.test(year ?? '')) throw new Error(`Line must be "Author | Title | Year": ${line}`);
        return { author, title, year };
      });
      if (!rows.length) throw new Error('Add at least one reference.');
      rows.sort((a, b) => a.author.localeCompare(b.author));
      return out(rows.map((x) => `${x.author} (${x.year}). ${x.title}.`).join('\n\n'),
        'Alphabetical by author, APA-style hanging list');
    }, 'sorted APA-style bibliography'),
  mk('study-planner', 'Study Planner', 'Split subjects across your available days before the exam.', ['study planner', 'study plan', 'parhai plan'],
    [ta('subjects', 'Subjects (one per line)', 'Professional Analysis\nEnglish\nComputer Science'), f('days', 'Days until exam', 3), f('hours', 'Study hours per day', 4)],
    ({ subjects, days, hours }) => {
      const subs = list(subjects);
      if (!subs.length) throw new Error('Add at least one subject, one per line.');
      const d = Math.floor(pos(days, 'Days', 365)), h = pos(hours, 'Hours per day', 16);
      const perSubject = d * h / subs.length;
      const rows: string[] = [];
      for (let day = 1; day <= d; day++) {
        const todays = subs.filter((_, i) => i % d === (day - 1) % d || subs.length <= d);
        const focus = todays.length ? todays : [subs[(day - 1) % subs.length]];
        rows.push(`Day ${day}: ${focus.join(' + ')} (${r(h)}h, with breaks)`);
      }
      return out(`${rows.join('\n')}\n\nTotal: ${r(d * h)}h · about ${r(perSubject)}h per subject`,
        'Last day: only revision and past papers. Sleep properly the night before');
    }, 'subjects rotated across available days'),
];

export const tools = [...specs.map((spec) => createTextTool(spec, {
  slug: 'everyday-education-utilities', categoryId: 'cat-everyday-education-utilities',
  filterGroup: 'everyday-education-utilities', categoryName: EVERYDAY_EDUCATION_UTILITIES_CATEGORY,
})), ...batch2Tools, ...[...everydayMega2, ...everydayMega3, ...everydayMega4, ...everydayResearch].map((spec) => createTextTool(spec, {
  slug: 'everyday-education-utilities', categoryId: 'cat-everyday-education-utilities',
  filterGroup: 'everyday-education-utilities', categoryName: EVERYDAY_EDUCATION_UTILITIES_CATEGORY,
})), ...[...educationDepth, ...educationDepth5].map((spec) => createTextTool(spec, {
  slug: 'everyday-education-utilities', categoryId: 'cat-everyday-education-utilities',
  filterGroup: 'everyday-education-utilities', categoryName: EVERYDAY_EDUCATION_UTILITIES_CATEGORY,
}))];
export default tools;
