import type { TextToolSpec } from '../text-utilities/template.ts';
import { AUDIO_VIDEO_UTILITIES_CATEGORY, type FileToolSpec } from '../file-utilities/template.ts';
import type { ImageToolSpec } from '../image-utilities/template.ts';
import type { PdfToolSpec } from '../pdf-utilities/template.ts';
import { encodePng, resizeBilinear, crop, zipStore, type Raster } from '../../lib/imageTools.ts';
import { formatBytes } from '../../lib/pdfBytes.ts';

// Step 89 — research high-demand browser tools (owner order: browser wale 67).
// Real browser-side only, no fake/demo. Heavy libs (qrcode/jsqr/lamejs/pdf.js)
// are dynamic-imported inside the tool so they lazy-load only when opened.
// Partial tools state their limits inside the tool. Owner: Zainab Fatima.
type Field = TextToolSpec['fields'][number];
const t = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const a = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field => ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: TextToolSpec['compute'], methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Tool)`, summaryEn, summaryUr: 'براؤزر میں مفت ٹول — کچھ بھی اپلوڈ نہیں ہوتا، 0 بائٹس۔', methodText, keywords, fields, compute };
}
const req = (v: string | number, label: string) => { const s = String(v ?? '').trim(); if (!s) throw new Error(`${label} is required.`); return s; };
const num = (v: string | number, label: string, min = 0) => { const n = Number(v); if (!Number.isFinite(n) || n < min) throw new Error(`${label} must be a number ${min > 0 ? `of at least ${min}` : 'that is not negative'}.`); return n; };
const rs = (n: number) => `Rs ${Math.round(n).toLocaleString('en-PK')}`;
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ---------- stylish unicode fonts (real unicode maps, copy-paste) ---------- */
const FONT_MAPS: Record<string, string> = {
  bold: '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗',
  italic: '𝐴𝐵𝐶𝐷𝐸𝐹𝐺𝐻𝐼𝐽𝐾𝐿𝑀𝑁𝑂𝑃𝑄𝑅𝑆𝑇𝑈𝑉𝑊𝑋𝑌𝑍𝑎𝑏𝑐𝑑𝑒𝑓𝑔ℎ𝑖𝑗𝑘𝑙𝑚𝑛𝑜𝑝𝑞𝑟𝑠𝑡𝑢𝑣𝑤𝑥𝑦𝑧0123456789',
  script: '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏0123456789',
  fraktur: '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷0123456789',
  double: '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡',
  mono: '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿',
  circled: 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ⓪①②③④⑤⑥⑦⑧⑨',
  smallcaps: 'ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ0123456789',
};
const PLAIN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
function stylize(text: string, map: string): string {
  const glyphs = [...map];
  return [...text].map((ch) => { const i = PLAIN.indexOf(ch); return i >= 0 && glyphs[i] ? glyphs[i] : ch; }).join('');
}
const fontLines = (text: string) => Object.entries(FONT_MAPS).map(([name, map]) => `${name}: ${stylize(text, map)}`).join('\n');

/* ---------- Roman Urdu -> Urdu script (dictionary + rules, honest partial) ---------- */
const URDU_DICT: Record<string, string> = {
  assalam: 'السلام', alaikum: 'علیکم', salam: 'سلام', main: 'میں', mein: 'میں', mera: 'میرا', meri: 'میری', mere: 'میرے',
  tum: 'تم', aap: 'آپ', ap: 'آپ', hum: 'ہم', ham: 'ہم', hai: 'ہے', hain: 'ہیں', ho: 'ہو', tha: 'تھا', thi: 'تھی', thay: 'تھے',
  nahi: 'نہیں', nahin: 'نہیں', kya: 'کیا', kyun: 'کیوں', kaisay: 'کیسے', kaise: 'کیسے', kab: 'کب', kahan: 'کہاں', kon: 'کون', kaun: 'کون',
  aur: 'اور', or: 'اور', lekin: 'لیکن', magar: 'مگر', phir: 'پھر', abhi: 'ابھی', ab: 'اب', kal: 'کل', aaj: 'آج', aj: 'آج',
  boht: 'بہت', bohat: 'بہت', bahut: 'بہت', acha: 'اچھا', accha: 'اچھا', theek: 'ٹھیک', thik: 'ٹھیک', shukriya: 'شکریہ',
  dost: 'دوست', bhai: 'بھائی', behn: 'بہن', ammi: 'امی', abbu: 'ابو', ghar: 'گھر', school: 'اسکول', kitab: 'کتاب',
  kaam: 'کام', kam: 'کام', paisa: 'پیسہ', paisay: 'پیسے', khana: 'کھانا', pani: 'پانی', chai: 'چائے', mohabbat: 'محبت',
  dil: 'دل', zindagi: 'زندگی', waqt: 'وقت', din: 'دن', raat: 'رات', subah: 'صبح', shaam: 'شام', sham: 'شام',
  karna: 'کرنا', karo: 'کرو', kar: 'کر', raha: 'رہا', rahi: 'رہی', gaya: 'گیا', gayi: 'گئی', aaya: 'آیا', aya: 'آیا',
  chahiye: 'چاہیے', sakta: 'سکتا', sakti: 'سکتی', hoga: 'ہوگا', hogi: 'ہوگی', bhi: 'بھی', hi: 'ہی', to: 'تو', se: 'سے',
  ko: 'کو', ka: 'کا', ki: 'کی', ke: 'کے', par: 'پر', pe: 'پر', mein2: 'میں', liye: 'لیے', wala: 'والا', wali: 'والی',
  pakistan: 'پاکستان', urdu: 'اردو', english: 'انگلش', allah: 'اللہ', inshallah: 'ان شاء اللہ', mashallah: 'ماشاء اللہ',
  khuda: 'خدا', hafiz: 'حافظ', zaroor: 'ضرور', matlab: 'مطلب', baat: 'بات', bat: 'بات', naam: 'نام', nam: 'نام',
  sheher: 'شہر', mulk: 'ملک', log: 'لوگ', banda: 'بندہ', larka: 'لڑکا', larki: 'لڑکی', bacha: 'بچہ', bachay: 'بچے',
  parhna: 'پڑھنا', likhna: 'لکھنا', bolna: 'بولنا', sunna: 'سننا', dekhna: 'دیکھنا', jana: 'جانا', aana: 'آنا',
  khush: 'خوش', naraz: 'ناراض', pyar: 'پیار', pyaar: 'پیار', doston: 'دوستوں', sab: 'سب', kuch: 'کچھ', koi: 'کوئی',
  ye: 'یہ', yeh: 'یہ', wo: 'وہ', woh: 'وہ', is: 'اس', us: 'اس', iss: 'اس', uss: 'اس', apna: 'اپنا', apni: 'اپنی',
  pehle: 'پہلے', pehlay: 'پہلے', baad: 'بعد', bad: 'بعد', saath: 'ساتھ', sath: 'ساتھ', baghair: 'بغیر', bina: 'بنا',
};
function romanToUrduWord(w: string): string {
  const lower = w.toLowerCase();
  if (URDU_DICT[lower]) return URDU_DICT[lower];
  // phonetic fallback rules (approximate, stated in tool)
  let s = lower
    .replace(/kh/g, 'خ').replace(/gh/g, 'غ').replace(/chh/g, 'چھ').replace(/ch/g, 'چ')
    .replace(/sh/g, 'ش').replace(/zh/g, 'ژ').replace(/th/g, 'ٹھ').replace(/dh/g, 'ڈھ')
    .replace(/bh/g, 'بھ').replace(/ph/g, 'پھ').replace(/jh/g, 'جھ').replace(/rh/g, 'ڑھ')
    .replace(/aa/g, 'ا').replace(/ee/g, 'ی').replace(/oo/g, 'و').replace(/ai/g, 'ے').replace(/au/g, 'و')
    .replace(/a/g, 'ا').replace(/e/g, 'ے').replace(/i/g, 'ی').replace(/o/g, 'و').replace(/u/g, 'و')
    .replace(/b/g, 'ب').replace(/p/g, 'پ').replace(/t/g, 'ت').replace(/j/g, 'ج')
    .replace(/d/g, 'د').replace(/r/g, 'ر').replace(/z/g, 'ز').replace(/s/g, 'س')
    .replace(/f/g, 'ف').replace(/q/g, 'ق').replace(/k/g, 'ک').replace(/g/g, 'گ')
    .replace(/l/g, 'ل').replace(/m/g, 'م').replace(/n/g, 'ن').replace(/w/g, 'و')
    .replace(/h/g, 'ہ').replace(/y/g, 'ی').replace(/x/g, 'کس').replace(/c/g, 'ک').replace(/v/g, 'و');
  return s;
}

/* ---------- number to words (English + Urdu, lakh/crore system) ---------- */
const ONES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
function twoDigit(n: number): string { return n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]}${n % 10 ? '-' + ONES[n % 10] : ''}`; }
function wordsEn(n: number): string {
  if (n === 0) return 'zero';
  const parts: string[] = [];
  const crore = Math.floor(n / 1e7), lakh = Math.floor(n % 1e7 / 1e5), thou = Math.floor(n % 1e5 / 1e3), hund = Math.floor(n % 1e3 / 100), rest = n % 100;
  if (crore) parts.push(`${twoDigit(crore)} crore`);
  if (lakh) parts.push(`${twoDigit(lakh)} lakh`);
  if (thou) parts.push(`${twoDigit(thou)} thousand`);
  if (hund) parts.push(`${ONES[hund]} hundred`);
  if (rest) parts.push(twoDigit(rest));
  return parts.join(' ');
}
const UR_ONES = ['صفر', 'ایک', 'دو', 'تین', 'چار', 'پانچ', 'چھ', 'سات', 'آٹھ', 'نو', 'دس', 'گیارہ', 'بارہ', 'تیرہ', 'چودہ', 'پندرہ', 'سولہ', 'سترہ', 'اٹھارہ', 'انیس', 'بیس', 'اکیس', 'بائیس', 'تیئیس', 'چوبیس', 'پچیس', 'چھبیس', 'ستائیس', 'اٹھائیس', 'انتیس', 'تیس', 'اکتیس', 'بتیس', 'تینتیس', 'چونتیس', 'پینتیس', 'چھتیس', 'سینتیس', 'اڑتیس', 'انتالیس', 'چالیس', 'اکتالیس', 'بیالیس', 'تینتالیس', 'چوالیس', 'پینتالیس', 'چھیالیس', 'سینتالیس', 'اڑتالیس', 'انچاس', 'پچاس', 'اکیاون', 'باون', 'ترپن', 'چون', 'پچپن', 'چھپن', 'ستاون', 'اٹھاون', 'انسٹھ', 'ساٹھ', 'اکسٹھ', 'باسٹھ', 'ترسٹھ', 'چونسٹھ', 'پینسٹھ', 'چھیاسٹھ', 'سڑسٹھ', 'اڑسٹھ', 'انہتر', 'ستر', 'اکہتر', 'بہتر', 'تہتر', 'چوہتر', 'پچہتر', 'چھہتر', 'ستتر', 'اٹھہتر', 'اناسی', 'اسی', 'اکاسی', 'بیاسی', 'تراسی', 'چوراسی', 'پچاسی', 'چھیاسی', 'ستاسی', 'اٹھاسی', 'نواسی', 'نوے', 'اکانوے', 'بانوے', 'ترانوے', 'چورانوے', 'پچانوے', 'چھیانوے', 'ستانوے', 'اٹھانوے', 'ننانوے'];
function wordsUr(n: number): string {
  if (n === 0) return UR_ONES[0];
  const parts: string[] = [];
  const crore = Math.floor(n / 1e7), lakh = Math.floor(n % 1e7 / 1e5), thou = Math.floor(n % 1e5 / 1e3), hund = Math.floor(n % 1e3 / 100), rest = n % 100;
  if (crore) parts.push(`${UR_ONES[crore]} کروڑ`);
  if (lakh) parts.push(`${UR_ONES[lakh]} لاکھ`);
  if (thou) parts.push(`${UR_ONES[thou]} ہزار`);
  if (hund) parts.push(`${UR_ONES[hund]} سو`);
  if (rest) parts.push(UR_ONES[rest]);
  return parts.join(' ');
}
function lakhFormat(n: number): string {
  const s = String(Math.floor(Math.abs(n)));
  if (s.length <= 3) return s;
  const head = s.slice(0, -3), tail = s.slice(-3);
  return `${head.replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${tail}`;
}

/* ---------- interactive test pages (real HTML the user opens) ---------- */
function testPage(title: string, body: string, script: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} — ToolKoraHub</title><style>body{font-family:system-ui;background:#0b2e23;color:#fdf6e3;text-align:center;padding:24px}button{font-size:18px;padding:14px 28px;border-radius:12px;border:0;background:#c98a4b;color:#fff;cursor:pointer}#box{margin:20px auto;max-width:640px;background:#123c2e;border-radius:16px;padding:24px;min-height:160px}video{max-width:100%;border-radius:12px}</style></head><body><h1>${title}</h1><div id="box">${body}</div><p>ToolKoraHub by Zainab Fatima — runs locally, nothing is uploaded.</p><script>${script}</script></body></html>`;
}

export const textResearch: TextToolSpec[] = [
  mk('font-generator', 'Font Generator', 'Turn text into stylish unicode fonts you can copy and paste anywhere.', ['font generator', 'stylish font', 'font style copy paste'], [t('text', 'Your text', 'Zainab Fatima')], (v) => out(fontLines(req(v.text, 'Text')), 'Real unicode glyphs — copy any line and paste it in Instagram, WhatsApp or games.'), 'unicode font maps'),
  mk('font-changer', 'Font Changer', 'Change plain text into Instagram-bio style fonts, copy-paste ready.', ['font changer', 'instagram bio font', 'bio style'], [a('text', 'Your bio text', 'Websites | AI Tools | SMM')], (v) => out(fontLines(req(v.text, 'Text')), 'Pick a style, copy, paste into your bio. Urdu script stays as-is; English letters change.'), 'unicode font maps'),
  mk('stylish-name-generator', 'Stylish Name Generator', 'Make stylish gaming and social-media names with symbols and fonts.', ['stylish name', 'gaming name generator', 'ff name style'], [t('name', 'Your name', 'Zainab')], (v) => { const n = req(v.name, 'Name'); const deco = ['꧁༺', '★彡', '『', '⚡', '♛', '꧂', '亗', '×͜×']; return out(deco.map((d, i) => `${d} ${stylize(n, Object.values(FONT_MAPS)[i % 8])} ${d}`).join('\n'), 'Copy any name into Free Fire, PUBG, Instagram or TikTok.'); }, 'unicode fonts + symbols'),
  mk('whatsapp-link-generator', 'WhatsApp Link Generator', 'Create a wa.me click-to-chat WhatsApp link with a ready message.', ['whatsapp link generator', 'wa.me link', 'whatsapp chat link banao'], [t('phone', 'WhatsApp number with country code', '923001234567'), t('message', 'Pre-filled message', 'Assalam-o-Alaikum, I want details')], (v) => { const phone = req(v.phone, 'Number').replace(/[^\d]/g, ''); if (phone.length < 10 || phone.length > 15) throw new Error('Enter the full number with country code, e.g. 923001234567.'); const link = `https://wa.me/${phone}${v.message ? `?text=${encodeURIComponent(String(v.message))}` : ''}`; return out(link, 'Share this link — tapping it opens WhatsApp chat with your message ready. No number needs saving.'); }, 'wa.me link format'),
  mk('roman-urdu-to-urdu-converter', 'Roman Urdu to Urdu Converter', 'Convert Roman Urdu text into Urdu script.', ['roman urdu to urdu', 'urdu converter', 'roman se urdu'], [a('text', 'Roman Urdu text', 'Assalam alaikum, mera naam Zainab hai aur main Pakistan se hoon')], (v) => { const src = req(v.text, 'Text'); const converted = src.split(/(\s+)/).map((w) => /^\s+$/.test(w) ? w : w.replace(/[A-Za-z]+/g, (m) => romanToUrduWord(m))).join(''); return out(converted, 'Dictionary + phonetic rules. Common words are exact; rare words are approximate — please proofread before publishing.'); }, 'dictionary + phonetic rules, approximate for rare words'),
  mk('urdu-typing-pad', 'Urdu Typing Pad', 'Type Roman Urdu and get Urdu script with an on-screen Urdu keyboard layout guide.', ['urdu typing pad', 'urdu keyboard online', 'urdu likho'], [a('text', 'Type Roman Urdu here', 'yeh mera ghar hai')], (v) => out(req(v.text, 'Text').split(/(\s+)/).map((w) => /^\s+$/.test(w) ? w : w.replace(/[A-Za-z]+/g, (m) => romanToUrduWord(m))).join(''), 'Copy the Urdu text anywhere. Keyboard rows: ق و ع ر ت ے ء ح ج / ا س د ف گ ہ ج ک ل / ز ش چ ط ب ن م ۔'), 'phonetic conversion + keyboard guide'),
  mk('cnic-formatter', 'CNIC Formatter', 'Format a 13-digit CNIC number with dashes: 35202-1234567-1.', ['cnic formatter', 'cnic format', 'shanakhti card number'], [t('cnic', 'CNIC digits', '3520212345671')], (v) => { const d = req(v.cnic, 'CNIC').replace(/\D/g, ''); if (d.length !== 13) throw new Error(`CNIC must be 13 digits — you entered ${d.length}.`); return out(`${d.slice(0, 5)}-${d.slice(5, 12)}-${d[12]}`, 'Format only — this does not verify the card with NADRA and nothing is sent anywhere.'); }, '5-7-1 dash format'),
  mk('cnic-checker', 'CNIC Checker', 'Check CNIC format: 13 digits, region code and gender digit.', ['cnic checker', 'cnic validate', 'cnic check karo'], [t('cnic', 'CNIC number', '35202-1234567-1')], (v) => { const d = req(v.cnic, 'CNIC').replace(/\D/g, ''); if (d.length !== 13) return out(`Invalid format: ${d.length} digits (CNIC has 13)`, 'Check the number and try again.'); const regions: Record<string, string> = { '1': 'Khyber Pakhtunkhwa', '2': 'FATA / merged districts', '3': 'Punjab', '4': 'Sindh', '5': 'Balochistan', '6': 'Islamabad', '7': 'Gilgit-Baltistan', '8': 'Azad Kashmir' }; return out(`Valid format: ${d.slice(0, 5)}-${d.slice(5, 12)}-${d[12]}\nRegion: ${regions[d[0]] ?? 'Unknown code'}\nLast digit ${d[12]}: ${Number(d[12]) % 2 ? 'odd (usually male)' : 'even (usually female)'}`, 'Format check only — not a NADRA verification. Nothing leaves your browser.'); }, 'format + region/gender digit'),
  mk('lakh-crore-formatter', 'Lakh Crore Formatter', 'Format numbers in Pakistani lakh/crore style: 1,00,000.', ['lakh crore format', 'pakistani number format'], [f('amount', 'Amount', 1500000)], (v) => { const n = num(v.amount, 'Amount'); return out(`${lakhFormat(n)}\n= ${wordsEn(Math.floor(n))}`, 'Pakistani grouping: thousand, lakh, crore.'); }, 'lakh/crore grouping'),
  mk('rupees-in-words-english', 'Rupees in Words (English)', 'Write a rupee amount in English words for cheques and forms.', ['rupees in words', 'amount in words cheque'], [f('amount', 'Amount (Rs)', 150000)], (v) => { const n = Math.floor(num(v.amount, 'Amount')); return out(`Rupees ${wordsEn(n)} only`, `For cheque: ${lakhFormat(n)} — ${wordsEn(n)} rupees only.`); }, 'lakh/crore words'),
  mk('rupees-in-words-urdu', 'Rupees in Words (Urdu)', 'Write a rupee amount in Urdu words for cheques and forms.', ['rupees in words urdu', 'raqam alfaz mein'], [f('amount', 'Amount (Rs)', 150000)], (v) => { const n = Math.floor(num(v.amount, 'Amount')); return out(`روپے ${wordsUr(n)} صرف`, `For cheque: ${lakhFormat(n)} — ${wordsUr(n)} روپے صرف۔`); }, 'urdu lakh/crore words'),
  mk('hijri-calendar-converter', 'Hijri Calendar Converter', 'Convert a Gregorian date to Hijri (Islamic) date and back.', ['hijri calendar', 'islamic date converter', 'hijri tareekh'], [t('date', 'Date (YYYY-MM-DD)', '2026-12-13')], (v) => { const s = req(v.date, 'Date'); const d = new Date(`${s}T12:00:00Z`); if (Number.isNaN(d.getTime())) throw new Error('Use date format YYYY-MM-DD, e.g. 2026-12-13.'); const hijri = new Intl.DateTimeFormat('en-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d); const ur = new Intl.DateTimeFormat('ur-u-ca-islamic', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d); return out(`${s} = ${hijri}\n${ur}`, 'Calculated Islamic calendar — actual moon sighting in Pakistan can differ by one day.'); }, 'Intl islamic calendar'),
  mk('text-summariser', 'Text Summariser', 'Summarise long text into its most important sentences (extractive).', ['text summariser', 'summarize text', 'khulasa banao'], [a('text', 'Paste long text', 'ToolKoraHub gives free browser tools. Tools run locally so files stay private. Privacy matters for documents. The site has thousands of tools in many languages. Users search for PDF and image tools every day. Free tools help students and small businesses.'), f('sentences', 'Summary sentences', 2)], (v) => { const src = req(v.text, 'Text'); const sents = src.match(/[^.!?]+[.!?]+/g)?.map((s) => s.trim()) ?? []; if (sents.length < 2) throw new Error('Paste at least two sentences.'); const freq = new Map<string, number>(); for (const w of src.toLowerCase().match(/[a-z]{3,}/g) ?? []) freq.set(w, (freq.get(w) ?? 0) + 1); const scored = sents.map((s, i) => ({ s, i, score: (s.toLowerCase().match(/[a-z]{3,}/g) ?? []).reduce((acc, w) => acc + (freq.get(w) ?? 0), 0) / Math.max(1, s.split(/\s+/).length) })); const keep = Math.min(sents.length, Math.max(1, Math.floor(num(v.sentences, 'Sentences', 1)))); const picked = [...scored].sort((x, y) => y.score - x.score).slice(0, keep).sort((x, y) => x.i - y.i); return out(picked.map((p) => p.s).join(' '), `Extractive summary: ${keep} of ${sents.length} sentences kept, chosen by word importance. It does not rewrite — sentences are from your text.`); }, 'extractive sentence ranking'),
  mk('youtube-thumbnail-downloader', 'YouTube Thumbnail Downloader', 'Get YouTube video thumbnail image links in all sizes from a video URL or ID.', ['youtube thumbnail downloader', 'thumbnail download', 'yt thumbnail'], [t('url', 'YouTube URL or video ID', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ')], (v) => { const s = req(v.url, 'URL'); const m = s.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/) ?? s.match(/^([A-Za-z0-9_-]{11})$/); if (!m) throw new Error('Paste a full YouTube link or the 11-character video ID.'); const id = m[1]; return out(['maxresdefault (1280×720)', 'sddefault (640×480)', 'hqdefault (480×360)', 'mqdefault (320×180)'].map((label) => `${label}: https://i.ytimg.com/vi/${id}/${label.split(' ')[0]}.jpg`).join('\n'), 'Open a link, right-click the image and save. Max-res may not exist for old videos — try hqdefault then.'); }, 'i.ytimg.com thumbnail URLs'),
];

const htmlTool = (slug: string, title: string, summary: string, kw: string[], page: string, note: string): TextToolSpec =>
  mk(slug, title, summary, kw, [t('name', 'Your name (shown on test page)', 'Zainab')], (v) => out(page.replaceAll('__NAME__', req(v.name, 'Name')), note), 'downloadable interactive HTML page — copy it, save as .html, open in browser');
export const everydayResearch: TextToolSpec[] = [
  htmlTool('cps-test', 'CPS Test', 'Clicks-per-second test page: how fast can you click in 5 seconds?', ['cps test', 'click speed test'], testPage('CPS Test', '<p>__NAME__, click the button as fast as you can for 5 seconds.</p><button id="b">Start / Click</button><h2 id="r"></h2>', "let n=0,t0=0;const b=document.getElementById('b'),r=document.getElementById('r');b.onclick=()=>{const now=Date.now();if(!t0){t0=now;n=0;r.textContent='Go!'}n++;const s=(now-t0)/1000;if(s>=5){r.textContent=n+' clicks in '+s.toFixed(1)+'s = '+(n/s).toFixed(1)+' CPS';t0=0}else r.textContent=n+' clicks…'};"), 'Copy the HTML, save as cps-test.html and open it. The test runs on your device.'),
  htmlTool('reaction-time-test', 'Reaction Time Test', 'Reaction time test page: click when the box turns green.', ['reaction time test', 'reflex test'], testPage('Reaction Time Test', '<p>__NAME__, wait for green, then click fast.</p><button id="b">Start</button><h2 id="r"></h2>', "const b=document.getElementById('b'),r=document.getElementById('r'),box=document.getElementById('box');let t0=0,ready=false;b.onclick=()=>{if(ready){r.textContent='Reaction: '+(Date.now()-t0)+' ms';ready=false;box.style.background='#123c2e';b.textContent='Start again';return}b.textContent='Wait for green…';setTimeout(()=>{box.style.background='#1d9e57';t0=Date.now();ready=true;b.textContent='CLICK!'},1000+Math.random()*3000)};"), 'Copy the HTML, save as reaction-test.html and open it.'),
  htmlTool('keyboard-tester', 'Keyboard Tester', 'Keyboard tester page: press keys and see them light up.', ['keyboard tester', 'keyboard test online'], testPage('Keyboard Tester', '<p>__NAME__, press any key.</p><h2 id="r">Waiting…</h2><p id="log"></p>', "const r=document.getElementById('r'),log=document.getElementById('log'),seen=new Set();addEventListener('keydown',e=>{e.preventDefault();seen.add(e.code);r.textContent=e.key+' ('+e.code+')';log.textContent=seen.size+' keys tested: '+[...seen].join(', ')});"), 'Copy the HTML, save as keyboard-test.html and open it, then press keys.'),
  htmlTool('mic-test', 'Mic Test', 'Microphone test page: check your mic level in the browser.', ['mic test', 'microphone test online'], testPage('Mic Test', '<p>__NAME__, allow microphone and speak.</p><button id="b">Start mic test</button><h2 id="r"></h2>', "document.getElementById('b').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({audio:true});const ctx=new AudioContext(),an=ctx.createAnalyser();ctx.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.frequencyBinCount);const tick=()=>{an.getByteFrequencyData(d);const v=Math.max(...d);document.getElementById('r').textContent='Mic level: '+v+' / 255 '+(v>10?'— mic is working':'— speak louder');requestAnimationFrame(tick)};tick()}catch(e){document.getElementById('r').textContent='Mic blocked: '+e.message}};"), 'Copy the HTML, save as mic-test.html, open it and allow the microphone. Audio never leaves your device.'),
  htmlTool('webcam-test', 'Webcam Test', 'Webcam test page: preview your camera in the browser.', ['webcam test', 'camera test online'], testPage('Webcam Test', '<p>__NAME__, allow camera to preview.</p><button id="b">Start camera</button><div><video id="v" autoplay playsinline></video></div><h2 id="r"></h2>', "document.getElementById('b').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({video:true});document.getElementById('v').srcObject=s;document.getElementById('r').textContent='Camera is working'}catch(e){document.getElementById('r').textContent='Camera blocked: '+e.message}};"), 'Copy the HTML, save as webcam-test.html, open it and allow the camera. Video never leaves your device.'),
  htmlTool('dead-pixel-test', 'Dead Pixel Test', 'Dead pixel test page: full-screen colours to spot dead pixels.', ['dead pixel test', 'screen pixel test'], testPage('Dead Pixel Test', '<p>__NAME__, click to cycle colours. Look for dots that stay black or one colour.</p><button id="b">Next colour</button>', "const cols=['#000','#fff','#f00','#0f0','#00f','#ff0','#0ff','#f0f'];let i=0;document.getElementById('b').onclick=()=>{document.body.style.background=cols[i++%cols.length]};"), 'Copy the HTML, save as pixel-test.html, open full-screen and cycle colours.'),
  htmlTool('speech-to-text', 'Speech to Text', 'Speech-to-text page using your browser voice recognition (Chrome).', ['speech to text', 'voice typing', 'bol kar likho'], testPage('Speech to Text', '<p>__NAME__, click and speak (Urdu or English).</p><button id="b">Start listening</button><h2 id="r"></h2>', "const R=window.SpeechRecognition||window.webkitSpeechRecognition;document.getElementById('b').onclick=()=>{if(!R){document.getElementById('r').textContent='This browser has no speech recognition — try Chrome.';return}const rec=new R();rec.lang='ur-PK';rec.interimResults=true;rec.onresult=e=>{document.getElementById('r').textContent=[...e.results].map(x=>x[0].transcript).join(' ')};rec.start()};"), 'Copy the HTML, save as speech.html, open in Chrome and allow the mic. Recognition is done by your browser.'),
  htmlTool('screen-recorder', 'Screen Recorder', 'Screen recorder page: record your screen in the browser and download the video.', ['screen recorder', 'record screen online'], testPage('Screen Recorder', '<p>__NAME__, click to record your screen.</p><button id="b">Start recording</button><h2 id="r"></h2>', "let rec,chunks=[];const b=document.getElementById('b'),r=document.getElementById('r');b.onclick=async()=>{if(rec&&rec.state==='recording'){rec.stop();b.textContent='Start recording';return}try{const s=await navigator.mediaDevices.getDisplayMedia({video:true,audio:true});rec=new MediaRecorder(s);chunks=[];rec.ondataavailable=e=>chunks.push(e.data);rec.onstop=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(chunks,{type:'video/webm'}));a.download='screen-recording.webm';a.textContent='Download recording';r.replaceChildren(a);s.getTracks().forEach(t=>t.stop())};rec.start();b.textContent='Stop recording'}catch(e){r.textContent='Blocked: '+e.message}};"), 'Copy the HTML, save as recorder.html and open it. Recording stays on your device.'),
];

export const financeResearch: TextToolSpec[] = [
  mk('pakistan-salary-tax-calculator', 'Pakistan Salary Tax Calculator', 'Estimate monthly salary tax in Pakistan using FY 2026-27 salaried slabs (Finance Act 2026).', ['salary tax calculator pakistan', 'income tax pakistan', 'tankhwah tax'], [f('monthly', 'Monthly salary (Rs)', 150000), f('exemptPct', 'Tax-free allowance % (editable)', 0)], (v) => { const monthly = num(v.monthly, 'Salary'); const exemptPct = num(v.exemptPct, 'Allowance'); if (exemptPct > 100) throw new Error('Tax-free allowance % cannot be over 100.'); const annual = monthly * 12 * (1 - exemptPct / 100); // FY 2026-27 salaried slabs, Finance Act 2026 (effective 1 Jul 2026),
    // last verified 2026-12-27 against FBR Finance Act 2026 reporting.
    const slabs: Array<[number, number, number]> = [[600000, 0, 0], [1200000, 0, 0.01], [2200000, 6000, 0.11], [3200000, 116000, 0.20], [4100000, 316000, 0.25], [5600000, 541000, 0.29], [7000000, 976000, 0.32], [Infinity, 1424000, 0.35]]; let prev = 0, tax = 0; for (const [cap, base, rate] of slabs) { if (annual <= cap) { tax = base + (annual - prev) * rate; break; } prev = cap; } return out(`Annual income: ${rs(annual)}\nEstimated annual tax: ${rs(tax)}\nMonthly tax: ${rs(tax / 12)}\nTake-home: ${rs(monthly - tax / 12)} / month`, 'Rates: FY 2026-27 salaried slabs (Finance Act 2026, from 1 Jul 2026; last verified 2026-12-27) — 0% to Rs 6 lakh, then 1%, 11%, 20%, 25%, 29%, 32%, 35% above Rs 70 lakh. Slabs are fixed by law (not editable here); only the tax-free allowance % is editable. Rates change every budget — confirm on fbr.gov.pk before filing. Estimate only, not tax advice.'); }, 'FY 2026-27 Finance Act 2026 slabs (verified 2026-12-27), estimate only'),
  mk('bijli-bill-calculator-pakistan', 'Bijli Bill Calculator Pakistan', 'Estimate a Pakistan electricity bill from units using residential slab rates (protected and unprotected), with editable charges.', ['bijli bill calculator', 'electricity bill pakistan', 'units bill', 'bijli ka bill'], [f('units', 'Units used (kWh)', 300), t('consumer', 'Consumer: protected or unprotected', 'unprotected'), f('fixed', 'Fixed charges (Rs, editable)', 500), f('taxPct', 'Taxes on energy+fixed % (editable)', 18), f('adjustments', 'FPA/QTA/other adjustments (Rs, editable)', 0)], (v) => {
    const u = num(v.units, 'Units');
    const consumer = req(v.consumer, 'Consumer type').toLowerCase();
    if (consumer !== 'protected' && consumer !== 'unprotected') throw new Error('Consumer must be protected or unprotected.');
    // Rates: NEPRA uniform domestic tariff notified as S.R.O. 279(I)/2026
    // (12 Feb 2026), last verified 2026-12-27. Protected = <=200 units in
    // each of the past 6 months: first 100 units at Rs 10.54, next 100 at
    // Rs 13.01. Unprotected: EVERY unit is charged at the rate of the slab
    // the month's total reaches (no slab benefit), which is why crossing
    // 200 units jumps the bill. Lifeline (<=100 units, 1kW) is a separate
    // category and is not modelled here. Above 200 protected is lost.
    const unprotectedSlabs: Array<[number, number]> = [[100, 22.44], [200, 28.91], [300, 33.10], [400, 36.46], [500, 38.95], [600, 40.22], [700, 41.85], [Infinity, 47.20]];
    let energy = 0; const lines: string[] = [];
    if (consumer === 'protected' && u <= 200) {
      const first = Math.min(u, 100); const rest = u - first;
      energy = first * 10.54 + rest * 13.01;
      lines.push(`1-100 units: ${first} x Rs 10.54 = ${rs(first * 10.54)}`);
      if (rest > 0) lines.push(`101-200 units: ${rest} x Rs 13.01 = ${rs(rest * 13.01)}`);
    } else {
      const slab = unprotectedSlabs.find(([cap]) => u <= cap) ?? unprotectedSlabs[unprotectedSlabs.length - 1];
      energy = u * slab[1];
      lines.push(`All ${u} units x Rs ${slab[1]} (slab rate reached, no slab benefit) = ${rs(energy)}`);
    }
    const fixed = num(v.fixed, 'Fixed charges');
    const tax = (energy + fixed) * num(v.taxPct, 'Tax %') / 100;
    const adj = Number(v.adjustments) || 0;
    const total = energy + fixed + tax + adj;
    const note = consumer === 'protected' && u > 200
      ? 'Note: above 200 units protected status is lost, so unprotected slabs were applied. '
      : '';
    return out(`Slab breakdown (${consumer}):\n${lines.join('\n')}\nEnergy charges: ${rs(energy)}\nFixed charges: ${rs(fixed)}\nTaxes: ${rs(tax)}\nAdjustments: ${rs(adj)}\nEstimated bill: ${rs(total)}`, `${note}Estimate only. Slab rates: S.R.O. 279(I)/2026 domestic tariff (12 Feb 2026), last verified 2026-12-27. Tariffs change (NEPRA/DISCO, FPA, QTA, duty, GST, TV fee) and fixed charges depend on sanctioned load — edit fixed/tax/adjustments to match your bill; the official bill amount is authoritative.`);
  }, 'S.R.O. 279(I)/2026 slab rates (verified 2026-12-27) + editable fixed/tax/adjustments'),
  mk('marla-kanal-acre-converter', 'Marla Kanal Acre Converter', 'Convert marla, kanal, acre, square feet and square yards (Pakistan land units).', ['marla to kanal', 'kanal converter', 'zameen converter'], [f('value', 'Value', 10), t('from', 'From: marla, kanal, acre, sqft or sqyd', 'marla')], (v) => { const value = num(v.value, 'Value'); const from = req(v.from, 'Unit').toLowerCase(); const sqftPer: Record<string, number> = { marla: 272.25, kanal: 5445, acre: 43560, sqft: 1, sqyd: 9 }; if (!(from in sqftPer)) throw new Error('From must be marla, kanal, acre, sqft or sqyd.'); const sqft = value * sqftPer[from]; return out(`${value} ${from} =\n${r2(sqft / 272.25)} marla\n${r2(sqft / 5445)} kanal\n${r2(sqft / 43560)} acre\n${lakhFormat(Math.round(sqft))} sq ft\n${r2(sqft / 9)} sq yd`, 'Assumption: 1 marla = 272.25 sq ft (standard Punjab), 1 kanal = 20 marla, 1 acre = 8 kanal. Some areas use 225 sq ft marla — confirm locally.'); }, '272.25 sq ft marla standard'),
  mk('mdcat-aggregate-calculator', 'MDCAT Aggregate Calculator', 'Calculate MDCAT aggregate: matric 10%, FSc 40%, MDCAT 50%.', ['mdcat aggregate', 'medical aggregate calculator'], [f('matric', 'Matric %', 90), f('fsc', 'FSc %', 88), f('mdcat', 'MDCAT %', 82)], (v) => { const m = num(v.matric, 'Matric'), fs = num(v.fsc, 'FSc'), md = num(v.mdcat, 'MDCAT'); for (const [x, l] of [[m, 'Matric'], [fs, 'FSc'], [md, 'MDCAT']] as const) if (x > 100) throw new Error(`${l} % cannot be over 100.`); const agg = m * 0.10 + fs * 0.40 + md * 0.50; return out(`Aggregate: ${r2(agg)}%\nMatric part: ${r2(m * 0.10)} · FSc part: ${r2(fs * 0.40)} · MDCAT part: ${r2(md * 0.50)}`, 'Assumption: PMDC formula matric 10% + FSc 40% + MDCAT 50%. Confirm the current year policy before applying.'); }, '10/40/50 formula'),
  mk('nust-aggregate-calculator', 'NUST Aggregate Calculator', 'Calculate NUST aggregate: NET 75%, FSc 15%, matric 10%.', ['nust aggregate', 'net aggregate calculator'], [f('net', 'NET %', 78), f('fsc', 'FSc %', 88), f('matric', 'Matric %', 90)], (v) => { const net = num(v.net, 'NET'), fs = num(v.fsc, 'FSc'), m = num(v.matric, 'Matric'); const agg = net * 0.75 + fs * 0.15 + m * 0.10; return out(`Aggregate: ${r2(agg)}%`, 'Assumption: NET 75% + FSc/A-level 15% + matric/O-level 10%. Confirm on nust.edu.pk for the current session.'); }, '75/15/10 formula'),
  mk('uet-aggregate-calculator', 'UET Aggregate Calculator', 'Calculate UET aggregate: ECAT 30%, FSc 70%.', ['uet aggregate', 'ecat aggregate calculator'], [f('ecat', 'ECAT %', 75), f('fsc', 'FSc %', 88)], (v) => { const e = num(v.ecat, 'ECAT'), fs = num(v.fsc, 'FSc'); return out(`Aggregate: ${r2(e * 0.30 + fs * 0.70)}%`, 'Assumption: ECAT 30% + FSc 70% (UET Lahore pattern). Confirm current policy before applying.'); }, '30/70 formula'),
  mk('zakat-calculator-pakistan', 'Zakat Calculator Pakistan', 'Calculate zakat at 2.5% on cash, gold and silver above nisab.', ['zakat calculator', 'zakat pakistan', 'nisab calculator'], [f('cash', 'Cash + bank (Rs)', 500000), f('goldTola', 'Gold (tola)', 3), f('goldRate', 'Gold rate per tola (Rs, editable example)', 386136), f('silverTola', 'Silver (tola)', 0), f('silverRate', 'Silver rate per tola (Rs, editable example)', 4752), f('debts', 'Debts to deduct (Rs)', 0)], (v) => { if (num(v.goldRate, 'Gold rate') <= 0 || num(v.silverRate, 'Silver rate') <= 0) throw new Error('Gold and silver rates must be above 0 — enter today rate.'); const total = Math.max(0, num(v.cash, 'Cash') + num(v.goldTola, 'Gold') * num(v.goldRate, 'Gold rate') + num(v.silverTola, 'Silver') * num(v.silverRate, 'Silver rate') - num(v.debts, 'Debts')); const nisabGold = 7.5 * num(v.goldRate, 'Gold rate'); const nisabSilver = 52.5 * num(v.silverRate, 'Silver rate'); const nisab = Math.min(nisabGold, nisabSilver); const due = total >= nisab ? total * 0.025 : 0; return out(`Zakatable wealth: ${rs(total)}\nNisab (lower of gold/silver): ${rs(nisab)}\nZakat due (2.5%): ${rs(due)}${due === 0 ? ' — below nisab' : ''}`, 'Assumption: nisab 7.5 tola gold / 52.5 tola silver, rate 2.5%. Default metal rates are an editable example only — gold Rs 386,136/tola and silver Rs 4,752/tola (All Pakistan Sarafa Gems & Jewellers Association, 26-27 Dec 2026; last verified 2026-12-27). Metal prices change daily: enter today rate before relying on the result. For your exact case, ask a trusted scholar.'); }, '2.5% above nisab'),
  mk('pta-mobile-tax-calculator', 'PTA Mobile Tax Calculator', 'Estimate PTA mobile registration tax from phone value with editable rate.', ['pta tax calculator', 'mobile tax pakistan', 'pta approval tax'], [f('value', 'Phone value (Rs)', 150000), f('ratePct', 'Tax rate % (editable)', 25)], (v) => { const value = num(v.value, 'Value'), rate = num(v.ratePct, 'Rate'); return out(`Estimated PTA tax: ${rs(value * rate / 100)}\nPhone + tax: ${rs(value + value * rate / 100)}`, 'Assumption: your editable rate (25% default is an example only, last reviewed 2026-12-27 — not an official slab). PTA tax depends on phone price bracket, passport/CNIC route and current FBR rates — check dirbs.pta.gov.pk for the exact amount. Estimate only.'); }, 'value × editable rate'),
  mk('tola-masha-ratti-converter', 'Tola Masha Ratti Converter', 'Convert tola, masha, ratti and grams for gold and silver.', ['tola to gram', 'masha ratti converter', 'sona tola'], [f('value', 'Value', 1), t('from', 'From: tola, masha, ratti or gram', 'tola')], (v) => { const value = num(v.value, 'Value'); const from = req(v.from, 'Unit').toLowerCase(); const gramsPer: Record<string, number> = { tola: 11.6638, masha: 0.97198, ratti: 0.1215, gram: 1 }; if (!(from in gramsPer)) throw new Error('From must be tola, masha, ratti or gram.'); const g = value * gramsPer[from]; return out(`${value} ${from} =\n${r2(g)} gram\n${r2(g / 11.6638)} tola\n${r2(g / 0.97198)} masha\n${r2(g / 0.1215)} ratti`, '1 tola = 11.6638 g, 1 tola = 12 masha, 1 masha = 8 ratti.'); }, 'standard tola weights'),
  mk('gold-value-calculator', 'Gold Value Calculator', 'Calculate gold value from tola/grams and today rate you enter.', ['gold value calculator', 'sona rate calculator', 'gold price pakistan'], [f('tola', 'Gold (tola)', 2.5), f('rate', 'Rate per tola (Rs, editable example)', 386136), f('making', 'Making charges % (editable)', 0)], (v) => { const tola = num(v.tola, 'Gold'), rate = num(v.rate, 'Rate'), making = num(v.making, 'Making'); const base = tola * rate; return out(`Gold value: ${rs(base)}\nMaking (${making}%): ${rs(base * making / 100)}\nTotal: ${rs(base * (1 + making / 100))}\nWeight: ${r2(tola * 11.6638)} gram`, 'Default Rs 386,136/tola is an editable example (All Pakistan Sarafa Gems & Jewellers Association, 26-27 Dec 2026; last verified 2026-12-27). Rates change daily and this tool does not fetch live prices — enter today market rate yourself.'); }, 'tola × editable rate'),
  mk('prayer-times-calculator', 'Prayer Times Calculator', 'Estimate prayer times from latitude, longitude and date (solar calculation).', ['prayer times', 'namaz time', 'prayer time calculator'], [f('lat', 'Latitude (Lahore 31.55)', 31.55), f('lng', 'Longitude (Lahore 74.34)', 74.34), f('tz', 'Timezone offset hours (PKT 5)', 5), t('date', 'Date (YYYY-MM-DD)', '2026-12-13')], (v) => { const lat = Number(v.lat), lng = Number(v.lng), tz = Number(v.tz); const d = new Date(`${req(v.date, 'Date')}T12:00:00Z`); if (!Number.isFinite(lat) || Math.abs(lat) > 66 || Number.isNaN(d.getTime())) throw new Error('Enter latitude between -66 and 66 and a valid date.'); const rad = Math.PI / 180; const day = Math.floor((d.getTime() - Date.UTC(d.getUTCFullYear(), 0, 0)) / 864e5); const decl = -23.44 * Math.cos(rad * 360 / 365 * (day + 10)); const noon = 12 - lng / 15 + tz; const hourAngle = (alt: number) => { const c = (Math.sin(rad * alt) - Math.sin(rad * lat) * Math.sin(rad * decl)) / (Math.cos(rad * lat) * Math.cos(rad * decl)); return Math.acos(Math.max(-1, Math.min(1, c))) / rad / 15; }; const fmt = (h: number) => { const hh = ((h % 24) + 24) % 24; const H = Math.floor(hh), M = Math.floor((hh - H) * 60); return `${String(H).padStart(2, '0')}:${String(M).padStart(2, '0')}`; }; const asrAlt = Math.atan(1 / (1 + Math.tan(rad * Math.abs(lat - decl)))) / rad; return out(`Fajr ≈ ${fmt(noon - hourAngle(-18))}\nSunrise ≈ ${fmt(noon - hourAngle(-0.833))}\nDhuhr ≈ ${fmt(noon)}\nAsr (Shafi) ≈ ${fmt(noon + hourAngle(asrAlt))}\nMaghrib ≈ ${fmt(noon + hourAngle(-0.833))}\nIsha ≈ ${fmt(noon + hourAngle(-17))}`, 'Solar estimate: Fajr 18°, Isha 17°, Asr Shafi. Local masjid timetables can differ by minutes — follow your masjid for jamaat.'); }, 'solar position estimate'),
];

/* ---------- image research tools ---------- */
import { encodeWithCanvas } from '../../lib/imageTools.ts';
const inum = (name: string, labelEn: string, def: number) => ({ name, labelEn, kind: 'number' as const, defaultValue: def });
const itext = (name: string, labelEn: string, def: string) => ({ name, labelEn, kind: 'text' as const, defaultValue: def });
async function jpegUnderKb(r: Raster, targetKb: number): Promise<{ bytes: Uint8Array; raster: Raster; quality: number }> {
  const target = targetKb * 1024;
  let cur = r;
  for (let attempt = 0; attempt < 8; attempt++) {
    let lo = 0.05, hi = 0.95, best: Uint8Array | null = null, bestQ = 0;
    for (let i = 0; i < 7; i++) {
      const q = (lo + hi) / 2;
      const bytes = await encodeWithCanvas(cur, 'image/jpeg', q);
      if (bytes.length <= target) { best = bytes; bestQ = q; lo = q; } else hi = q;
    }
    if (best) return { bytes: best, raster: cur, quality: bestQ };
    const scale = Math.sqrt(target / Math.max(1, (await encodeWithCanvas(cur, 'image/jpeg', 0.05)).length)) * 0.95;
    cur = resizeBilinear(cur, Math.max(16, Math.floor(cur.width * Math.min(0.9, scale))), Math.max(16, Math.floor(cur.height * Math.min(0.9, scale))));
  }
  throw new Error(`Could not reach ${targetKb} KB — try a larger target.`);
}
const centreCropTo = (r: Raster, w: number, h: number): Raster => {
  const scale = Math.max(w / r.width, h / r.height);
  const scaled = resizeBilinear(r, Math.ceil(r.width * scale), Math.ceil(r.height * scale));
  return crop(scaled, Math.floor((scaled.width - w) / 2), Math.floor((scaled.height - h) / 2), w, h);
};
export const imageResearch: ImageToolSpec[] = [
  { slug: 'image-resize-to-kb', titleEn: 'Image Resize to KB', summaryEn: 'Compress an image to an exact KB size like 50KB or 100KB for online forms.', keywords: ['image resize to kb', 'photo 50kb', 'compress image to 100kb', 'tasveer kb kam karo'], methodText: 'JPEG quality search + resize until under target KB', fields: [inum('targetKb', 'Target size (KB)', 50)],
    run: async (ctx) => { const target = num(ctx.values.targetKb, 'Target KB', 5); const r = await ctx.raster(); const res = await jpegUnderKb(r, target); return { formattedResult: `${formatBytes(ctx.bytes.length)} → ${formatBytes(res.bytes.length)} (under ${target} KB)`, detailText: `${res.raster.width}×${res.raster.height} JPEG at quality ${Math.round(res.quality * 100)}%. Processed locally, 0 bytes uploaded.`, downloadBytes: res.bytes, downloadName: 'image-under-' + target + 'kb.jpg', downloadMime: 'image/jpeg' }; } },
  { slug: 'photo-resizer-for-online-forms', titleEn: 'Photo Resizer for Online Forms', summaryEn: 'Resize a passport photo for NADRA, FPSC, PPSC and NTS form presets with KB limit.', keywords: ['photo resizer online form', 'passport photo size pakistan', 'fpsc photo size'], methodText: 'centre-crop to preset pixels, JPEG under KB limit', fields: [itext('preset', 'Preset: passport, fpsc, ppsc, nadra, nts or custom', 'passport'), inum('width', 'Custom width (px)', 413), inum('height', 'Custom height (px)', 531), inum('targetKb', 'Max size (KB)', 100)],
    run: async (ctx) => { const presets: Record<string, [number, number, number]> = { passport: [413, 531, 20], fpsc: [600, 600, 30], ppsc: [600, 600, 25], nadra: [350, 467, 50], nts: [600, 600, 30] }; const preset = String(ctx.values.preset).trim().toLowerCase(); if (preset !== 'custom' && !presets[preset]) throw new Error('Preset must be passport, fpsc, ppsc, nadra, nts or custom.'); const chosen = presets[preset]; const [w, h] = chosen ?? [Math.floor(num(ctx.values.width, 'Width', 16)), Math.floor(num(ctx.values.height, 'Height', 16))]; const target = chosen && Number(ctx.values.targetKb) === 100 ? chosen[2] : num(ctx.values.targetKb, 'Max KB', 5); const cropped = centreCropTo(await ctx.raster(), w, h); const res = await jpegUnderKb(cropped, target); return { formattedResult: `Photo ready ${res.raster.width}×${res.raster.height}px, ${formatBytes(res.bytes.length)}`, detailText: `Preset ${preset} (${w}×${h}px target${res.raster.width !== w || res.raster.height !== h ? `, shrunk to ${res.raster.width}×${res.raster.height}px to meet the KB limit — raise Max KB if the portal needs exact pixels` : ''}), centre-cropped. Check your form exact size/KB requirement — presets vary by department.`, downloadBytes: res.bytes, downloadName: 'form-photo.jpg', downloadMime: 'image/jpeg' }; } },
  { slug: 'signature-resizer-for-online-forms', titleEn: 'Signature Resizer for Online Forms', summaryEn: 'Resize a signature image to exact pixels and KB for online job forms.', keywords: ['signature resizer', 'signature size form', 'dastakhat resize'], methodText: 'resize to exact pixels, JPEG under KB limit', fields: [inum('width', 'Width (px)', 600), inum('height', 'Height (px)', 200), inum('targetKb', 'Max size (KB)', 50)],
    run: async (ctx) => { const w = Math.floor(num(ctx.values.width, 'Width', 16)), h = Math.floor(num(ctx.values.height, 'Height', 16)), target = num(ctx.values.targetKb, 'Max KB', 5); const resized = resizeBilinear(await ctx.raster(), w, h); const res = await jpegUnderKb(resized, target); return { formattedResult: `Signature ready ${res.raster.width}×${res.raster.height}px, ${formatBytes(res.bytes.length)}`, detailText: `${res.raster.width !== w || res.raster.height !== h ? `Shrunk from ${w}×${h}px to meet the KB limit — raise Max KB if exact pixels are required. ` : ''}White background scans work best. Check your form exact requirement.`, downloadBytes: res.bytes, downloadName: 'signature.jpg', downloadMime: 'image/jpeg' }; } },
  { slug: 'jpg-to-png-converter', titleEn: 'JPG to PNG Converter', summaryEn: 'Convert JPG image to PNG free in your browser.', keywords: ['jpg to png', 'jpeg to png converter'], methodText: 'decode JPG, encode PNG locally', fields: [],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = encodePng(r); return { formattedResult: `PNG ready — ${r.width}×${r.height}, ${formatBytes(bytes.length)}`, detailText: 'Converted locally, 0 bytes uploaded.', downloadBytes: bytes, downloadName: 'converted.png', downloadMime: 'image/png' }; } },
  { slug: 'png-to-jpg-converter', titleEn: 'PNG to JPG Converter', summaryEn: 'Convert PNG image to JPG with quality control, free in your browser.', keywords: ['png to jpg', 'png to jpeg converter'], methodText: 'browser canvas JPEG encode', fields: [inum('quality', 'Quality % (10-100)', 90)],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = await encodeWithCanvas(r, 'image/jpeg', Math.max(0.1, Math.min(1, num(ctx.values.quality, 'Quality') / 100))); return { formattedResult: `JPG ready — ${r.width}×${r.height}, ${formatBytes(bytes.length)}`, detailText: 'Transparency becomes black in JPG — flatten first if needed.', downloadBytes: bytes, downloadName: 'converted.jpg', downloadMime: 'image/jpeg' }; } },
  { slug: 'webp-to-jpg-converter', titleEn: 'WebP to JPG Converter', summaryEn: 'Convert WebP image to JPG free in your browser.', keywords: ['webp to jpg', 'webp converter jpg'], methodText: 'decode WebP, canvas JPEG encode', fields: [inum('quality', 'Quality % (10-100)', 90)],
    run: async (ctx) => { const r = await ctx.raster(); const bytes = await encodeWithCanvas(r, 'image/jpeg', Math.max(0.1, Math.min(1, num(ctx.values.quality, 'Quality') / 100))); return { formattedResult: `JPG ready — ${r.width}×${r.height}, ${formatBytes(bytes.length)}`, detailText: 'Converted locally, 0 bytes uploaded.', downloadBytes: bytes, downloadName: 'converted.jpg', downloadMime: 'image/jpeg' }; } },
  { slug: 'qr-code-scanner', titleEn: 'QR Code Scanner', summaryEn: 'Scan a QR code from an image file and read its text or link.', keywords: ['qr code scanner', 'scan qr from image', 'qr parho'], methodText: 'jsQR decoder, lazy-loaded only when this tool runs', fields: [],
    run: async (ctx) => { const r = await ctx.raster(); const jsQR = (await import('jsqr')).default; const found = jsQR(new Uint8ClampedArray(r.data), r.width, r.height); if (!found) throw new Error('No QR code found in this image — try a clearer, straight photo.'); return { formattedResult: found.data, detailText: 'Decoded locally from your image, 0 bytes uploaded.' }; } },
];

/* ---------- PDF research tools ---------- */
async function pdfPagesText(bytes: Uint8Array): Promise<string[]> {
  const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
  if (typeof window !== 'undefined' && !(pdfjs as any).GlobalWorkerOptions.workerSrc) {
    const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
    (pdfjs as any).GlobalWorkerOptions.workerSrc = (worker as any).default;
  }
  const pdf = await (pdfjs as any).getDocument({ data: bytes.slice() }).promise;
  const pages: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const tc = await page.getTextContent();
    let text = ''; let lastY: number | null = null;
    for (const item of tc.items) { const y = item.transform?.[5]; if (lastY !== null && y !== undefined && Math.abs(y - lastY) > 2) text += '\n'; text += item.str + ' '; lastY = y ?? lastY; }
    pages.push(text.replace(/[ \t]+/g, ' ').trim());
  }
  return pages;
}
const escXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const encT = new TextEncoder();
function docxBytes(pages: string[]): Uint8Array {
  const paras = pages.flatMap((p, pi) => [...p.split('\n').filter(Boolean).map((line) => `<w:p><w:r><w:t xml:space="preserve">${escXml(line)}</w:t></w:r></w:p>`), pi < pages.length - 1 ? '<w:p><w:r><w:br w:type="page"/></w:r></w:p>' : '']);
  const document = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${paras.join('')}</w:body></w:document>`;
  return zipStore([
    { name: '[Content_Types].xml', bytes: encT.encode('<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document+xml"/></Types>') },
    { name: '_rels/.rels', bytes: encT.encode('<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>') },
    { name: 'word/document.xml', bytes: encT.encode(document) },
  ]);
}
function pptxBytes(pages: string[]): Uint8Array {
  const slides = pages.map((p, i) => ({ name: `ppt/slides/slide${i + 1}.xml`, bytes: encT.encode(`<?xml version="1.0"?><p:sld xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><p:cSld><p:spTree><p:sp><p:txBody><a:bodyPr/><a:p><a:r><a:t>${escXml(p.slice(0, 4000))}</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:cSld></p:sld>`) }));
  const overrides = pages.map((_, i) => `<Override PartName="/ppt/slides/slide${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('');
  return zipStore([
    { name: '[Content_Types].xml', bytes: encT.encode(`<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/>${overrides}</Types>`) },
    { name: '_rels/.rels', bytes: encT.encode('<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>') },
    { name: 'ppt/presentation.xml', bytes: encT.encode(`<?xml version="1.0"?><p:presentation xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><p:sldIdLst>${pages.map((_, i) => `<p:sldId id="${256 + i}" r:id="rId${i + 1}"/>`).join('')}</p:sldIdLst></p:presentation>`) },
    { name: 'ppt/_rels/presentation.xml.rels', bytes: encT.encode(`<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${pages.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i + 1}.xml"/>`).join('')}</Relationships>`) },
    ...slides,
  ]);
}
const pnum = (name: string, label: string, def: number) => ({ name, labelEn: label, labelUr: label, kind: 'number' as const, defaultValue: def });
const ptext = (name: string, label: string, def: string) => ({ name, labelEn: label, labelUr: label, kind: 'text' as const, defaultValue: def });
function pdfSpec(slug: string, title: string, summary: string, kw: string[], fields: PdfToolSpec['fields'], run: PdfToolSpec['run'], method: string): PdfToolSpec {
  return { slug, titleEn: title, titleUr: `${title} (PDF)`, summaryEn: summary, summaryUr: 'فائل براؤزر میں ہی پروسیس ہوتی ہے — 0 بائٹس اپلوڈ۔', methodText: method, keywords: kw, fields, run };
}
export const pdfResearch: PdfToolSpec[] = [
  pdfSpec('compress-pdf-to-exact-size', 'Compress PDF to Exact Size', 'Compress a PDF under an exact size like 100KB, 1MB or 2MB for online forms.', ['compress pdf to exact size', 'pdf size kam karo', 'pdf target kb'], [pnum('targetKb', 'Target size (KB)', 100)], async (bytes, v, name) => {
    const target = num(v.targetKb, 'Target KB', 10) * 1024;
    const { compressPdf } = await import('../../lib/pdfTools.ts');
    let res = await compressPdf(bytes);
    if (res.bytes.length > target) {
      // rasterise pages at shrinking scale/quality via pdf.js + canvas, rebuild
      const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
      if (typeof window !== 'undefined' && !(pdfjs as any).GlobalWorkerOptions.workerSrc) { const w = await import('pdfjs-dist/build/pdf.worker.min.mjs?url'); (pdfjs as any).GlobalWorkerOptions.workerSrc = (w as any).default; }
      const { PDFDocument } = await import('pdf-lib');
      const src = await (pdfjs as any).getDocument({ data: bytes.slice() }).promise;
      let scale = 1.4, quality = 0.8, built: Uint8Array | null = null;
      for (let attempt = 0; attempt < 6 && !built; attempt++) {
        const doc = await PDFDocument.create();
        for (let i = 1; i <= src.numPages; i++) {
          const page = await src.getPage(i); const viewport = page.getViewport({ scale });
          const g = globalThis as any;
          if (typeof g.OffscreenCanvas !== 'function') throw new Error('Exact-size PDF compression needs a modern browser canvas.');
          const canvas = new g.OffscreenCanvas(Math.ceil(viewport.width), Math.ceil(viewport.height));
          await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
          const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality });
          const img = await doc.embedJpg(new Uint8Array(await blob.arrayBuffer()));
          const p = doc.addPage([viewport.width / scale, viewport.height / scale]);
          p.drawImage(img, { x: 0, y: 0, width: p.getWidth(), height: p.getHeight() });
        }
        const outBytes = await doc.save({ useObjectStreams: true });
        if (outBytes.length <= target) built = outBytes; else { scale *= 0.75; quality = Math.max(0.3, quality - 0.15); if (attempt === 5) built = outBytes; }
      }
      res = { bytes: built!, pages: src.numPages, before: bytes.length, after: built!.length };
    }
    const ok = res.bytes.length <= target;
    return { formattedResult: `${formatBytes(bytes.length)} → ${formatBytes(res.bytes.length)}${ok ? ` (under ${num(v.targetKb, 'Target')} KB)` : ' — still above target, try a larger target'}`, detailText: ok ? 'Done locally. Note: if pages were rasterised to reach the size, text is no longer selectable.' : 'This PDF could not reach that size without destroying readability.', downloadBytes: res.bytes, downloadName: name.replace(/\.pdf$/i, '') + '-compressed.pdf', downloadMime: 'application/pdf' };
  }, 'object-stream re-save, then page rasterise at shrinking quality if needed'),
  pdfSpec('pdf-editor', 'PDF Editor', 'Add text anywhere on a PDF page. Partial editor: adds new text, does not change existing text.', ['pdf editor', 'edit pdf online', 'pdf mein text likho'], [ptext('text', 'Text to add', 'Approved — Zainab Fatima'), pnum('page', 'Page number', 1), pnum('x', 'X position (points from left)', 72), pnum('y', 'Y position (points from bottom)', 720), pnum('size', 'Font size', 14)], async (bytes, v, name) => {
    const { PDFDocument, StandardFonts, rgb } = await import('pdf-lib');
    const doc = await PDFDocument.load(bytes);
    const pageNo = Math.min(doc.getPageCount(), Math.max(1, Math.floor(num(v.page, 'Page', 1))));
    const font = await doc.embedFont(StandardFonts.Helvetica);
    doc.getPage(pageNo - 1).drawText(req(v.text, 'Text'), { x: num(v.x, 'X'), y: num(v.y, 'Y'), size: num(v.size, 'Size', 6), font, color: rgb(0.08, 0.2, 0.14) });
    const outBytes = await doc.save();
    return { formattedResult: `Text added on page ${pageNo}`, detailText: 'Partial editor, honestly: this adds new text on top. It cannot change or delete text already inside the PDF.', downloadBytes: outBytes, downloadName: name.replace(/\.pdf$/i, '') + '-edited.pdf', downloadMime: 'application/pdf' };
  }, 'text overlay with pdf-lib (partial editor)'),
  pdfSpec('pdf-to-word-converter', 'PDF to Word Converter', 'Convert PDF text to a Word .docx file. Partial: text and pages kept, layout simplified.', ['pdf to word', 'pdf to docx converter'], [], async (bytes, _v, name) => {
    const pages = await pdfPagesText(bytes);
    if (!pages.some((p) => p.trim())) throw new Error('No selectable text in this PDF (it may be scanned images) — OCR would be needed.');
    const outBytes = docxBytes(pages);
    return { formattedResult: `Word file ready — ${pages.length} page(s), ${formatBytes(outBytes.length)}`, detailText: 'Partial conversion, honestly: text and page breaks are kept; fonts, tables and images are simplified. Full layout conversion needs a server.', downloadBytes: outBytes, downloadName: name.replace(/\.pdf$/i, '') + '.docx', downloadMime: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' };
  }, 'pdf.js text extraction to docx (partial)'),
  pdfSpec('pdf-to-excel-converter', 'PDF to Excel Converter', 'Extract PDF text lines into a spreadsheet file. Partial: rows from text lines.', ['pdf to excel', 'pdf to xls converter'], [], async (bytes, _v, name) => {
    const pages = await pdfPagesText(bytes);
    const rows = pages.flatMap((p) => p.split('\n').filter(Boolean).map((line) => line.split(/\s{2,}|\t/).map((c) => `<Cell><Data ss:Type="String">${escXml(c.trim())}</Data></Cell>`).join('')));
    if (!rows.length) throw new Error('No selectable text in this PDF (it may be scanned images).');
    const xml = `<?xml version="1.0"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Worksheet ss:Name="PDF"><Table>${rows.map((r) => `<Row>${r}</Row>`).join('')}</Table></Worksheet></Workbook>`;
    return { formattedResult: `Spreadsheet ready — ${rows.length} row(s)`, detailText: 'Partial conversion, honestly: each text line becomes a row; real table structure needs a server converter.', downloadBytes: encT.encode(xml), downloadName: name.replace(/\.pdf$/i, '') + '.xls', downloadMime: 'application/vnd.ms-excel' };
  }, 'text lines to SpreadsheetML (partial)'),
  pdfSpec('pdf-to-powerpoint-converter', 'PDF to PowerPoint Converter', 'Turn each PDF page text into a PowerPoint slide. Partial: text slides only.', ['pdf to powerpoint', 'pdf to ppt converter'], [], async (bytes, _v, name) => {
    const pages = await pdfPagesText(bytes);
    if (!pages.some((p) => p.trim())) throw new Error('No selectable text in this PDF (it may be scanned images).');
    const outBytes = pptxBytes(pages);
    return { formattedResult: `PowerPoint ready — ${pages.length} slide(s)`, detailText: 'Partial conversion, honestly: page text becomes slides; images and design are not carried over.', downloadBytes: outBytes, downloadName: name.replace(/\.pdf$/i, '') + '.pptx', downloadMime: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' };
  }, 'page text to pptx slides (partial)'),
];

/* ---------- file + audio research tools ---------- */
async function unzipText(bytes: Uint8Array): Promise<Map<string, string>> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const outMap = new Map<string, string>();
  let i = 0;
  while (i + 30 <= bytes.length) {
    if (view.getUint32(i, true) !== 0x04034b50) break;
    const method = view.getUint16(i + 8, true);
    const compSize = view.getUint32(i + 18, true);
    const nameLen = view.getUint16(i + 26, true);
    const extraLen = view.getUint16(i + 28, true);
    const name = new TextDecoder().decode(bytes.slice(i + 30, i + 30 + nameLen));
    const dataStart = i + 30 + nameLen + extraLen;
    const comp = bytes.slice(dataStart, dataStart + compSize);
    if (compSize > 0) {
      if (method === 0) outMap.set(name, new TextDecoder().decode(comp));
      else if (method === 8) {
        const stream = new Blob([comp as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
        outMap.set(name, await new Response(stream).text());
      }
    }
    i = dataStart + compSize;
  }
  if (!outMap.size) throw new Error('Could not read this file — is it a real .docx/.xlsx/.pptx (zip-based) file?');
  return outMap;
}
const xmlText = (xml: string) => xml.replace(/<w:tab[^>]*\/>/g, '\t').replace(/<\/w:p>/g, '\n').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
async function textToPdfBytes(title: string, text: string): Promise<Uint8Array> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  doc.setFontSize(11);
  const lines = doc.splitTextToSize(text || '(no text found)', 500) as string[];
  let y = 56;
  for (const line of lines) { if (y > 790) { doc.addPage(); y = 56; } doc.text(line, 48, y); y += 15; }
  doc.setProperties({ title, author: 'Zainab Fatima' });
  return new Uint8Array(doc.output('arraybuffer'));
}
const fnum = (name: string, labelEn: string, def: number) => ({ name, labelEn, kind: 'number' as const, defaultValue: def });
const ftext = (name: string, labelEn: string, def: string) => ({ name, labelEn, kind: 'text' as const, defaultValue: def });
function fileSpec(slug: string, title: string, summary: string, kw: string[], fields: FileToolSpec['fields'], run: FileToolSpec['run'], method: string, opts: Partial<FileToolSpec> = {}): FileToolSpec {
  return { slug, titleEn: title, summaryEn: summary, keywords: kw, fields, run, methodText: method, ...opts };
}
export const fileResearch: FileToolSpec[] = [
  fileSpec('qr-code-generator', 'QR Code Generator', 'Generate a QR code for a link, text, WhatsApp or Wi-Fi — download as SVG.', ['qr code generator', 'qr banao', 'qr code maker'], [ftext('text', 'Link or text for QR code', 'https://toolkorahub.example')], async (c) => {
    const text = req(c.values.text, 'Text');
    const QRCode = (await import('qrcode')).default;
    const svg = await QRCode.toString(text, { type: 'svg', margin: 2, width: 512 });
    return { formattedResult: `QR code ready for: ${text}`, detailText: 'SVG download — print it or share it. Generated locally, 0 bytes uploaded.', downloadBytes: encT.encode(svg), downloadName: 'qr-code.svg', downloadMime: 'image/svg+xml' };
  }, 'qrcode library, lazy-loaded only when this tool runs', { noFile: true }),
  fileSpec('word-to-pdf-converter', 'Word to PDF Converter', 'Convert a Word .docx file to PDF. Partial: text kept, layout simplified.', ['word to pdf', 'docx to pdf converter'], [], async (c) => {
    const entries = await unzipText(c.bytes);
    const xml = entries.get('word/document.xml');
    if (!xml) throw new Error('No word/document.xml inside — choose a .docx file (old .doc is not supported).');
    const text = xmlText(xml).replace(/\n{3,}/g, '\n\n').trim();
    const bytes = await textToPdfBytes(c.fileName, text);
    return { formattedResult: `PDF ready — ${formatBytes(bytes.length)}`, detailText: 'Partial conversion, honestly: text is kept in A4 pages; fonts, tables and images are simplified.', downloadBytes: bytes, downloadName: c.fileName.replace(/\.docx$/i, '') + '.pdf', downloadMime: 'application/pdf' };
  }, 'docx text extraction to PDF (partial)'),
  fileSpec('excel-to-pdf-converter', 'Excel to PDF Converter', 'Convert an Excel .xlsx sheet to PDF. Partial: cell text in rows.', ['excel to pdf', 'xlsx to pdf converter'], [], async (c) => {
    const entries = await unzipText(c.bytes);
    const shared = entries.get('xl/sharedStrings.xml') ?? '';
    const strings = [...shared.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) => xmlText(m[1]));
    const sheetName = [...entries.keys()].find((k) => /^xl\/worksheets\/sheet\d+\.xml$/.test(k));
    if (!sheetName) throw new Error('No worksheet found — choose a .xlsx file.');
    const sheet = entries.get(sheetName)!;
    const rows = [...sheet.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map((row) => [...row[1].matchAll(/<c\b([^>]*)>(?:<v>([^<]*)<\/v>)?/g)].map((cell) => /\st="s"/.test(cell[1]) ? (strings[Number(cell[2])] ?? '') : (cell[2] ?? '')).join('   ')); // DEC-148 attr-order-safe
    const bytes = await textToPdfBytes(c.fileName, rows.join('\n'));
    return { formattedResult: `PDF ready — ${rows.length} row(s), ${formatBytes(bytes.length)}`, detailText: 'Partial conversion, honestly: first sheet cell text in rows; formatting and formulas are not carried over.', downloadBytes: bytes, downloadName: c.fileName.replace(/\.xlsx$/i, '') + '.pdf', downloadMime: 'application/pdf' };
  }, 'xlsx first sheet to PDF (partial)'),
  fileSpec('powerpoint-to-pdf-converter', 'PowerPoint to PDF Converter', 'Convert PowerPoint .pptx slide text to PDF. Partial: text pages only.', ['powerpoint to pdf', 'pptx to pdf converter'], [], async (c) => {
    const entries = await unzipText(c.bytes);
    const slides = [...entries.keys()].filter((k) => /^ppt\/slides\/slide\d+\.xml$/.test(k)).sort();
    if (!slides.length) throw new Error('No slides found — choose a .pptx file.');
    const text = slides.map((k, i) => `Slide ${i + 1}\n${xmlText(entries.get(k)!)}`).join('\n\n');
    const bytes = await textToPdfBytes(c.fileName, text);
    return { formattedResult: `PDF ready — ${slides.length} slide(s), ${formatBytes(bytes.length)}`, detailText: 'Partial conversion, honestly: slide text becomes PDF pages; design and images are not carried over.', downloadBytes: bytes, downloadName: c.fileName.replace(/\.pptx$/i, '') + '.pdf', downloadMime: 'application/pdf' };
  }, 'pptx slide text to PDF (partial)'),
];

/* WAV helpers */
function parseWav(bytes: Uint8Array): { sampleRate: number; channels: number; bits: number; samples: Int16Array } {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (bytes.length < 44 || new TextDecoder().decode(bytes.slice(0, 4)) !== 'RIFF') throw new Error('Choose a WAV file for this tool.');
  let channels = 1, sampleRate = 44100, bits = 16, dataOff = -1, dataLen = 0;
  let i = 12;
  while (i + 8 <= bytes.length) {
    const id = new TextDecoder().decode(bytes.slice(i, i + 4));
    const size = view.getUint32(i + 4, true);
    if (id === 'fmt ') { channels = view.getUint16(i + 10, true); sampleRate = view.getUint32(i + 12, true); bits = view.getUint16(i + 22, true); }
    if (id === 'data') { dataOff = i + 8; dataLen = Math.min(size, bytes.length - dataOff); break; }
    i += 8 + size + (size % 2);
  }
  if (dataOff < 0 || bits !== 16) throw new Error('Only 16-bit PCM WAV is supported here.');
  const samples = new Int16Array(dataLen / 2);
  for (let s = 0; s < samples.length; s++) samples[s] = view.getInt16(dataOff + s * 2, true);
  return { sampleRate, channels, bits, samples };
}
function encodeWav(sampleRate: number, channels: number, samples: Int16Array): Uint8Array {
  const bytes = new Uint8Array(44 + samples.length * 2);
  const view = new DataView(bytes.buffer);
  const writeStr = (off: number, s: string) => { for (let i = 0; i < s.length; i++) bytes[off + i] = s.charCodeAt(i); };
  writeStr(0, 'RIFF'); view.setUint32(4, 36 + samples.length * 2, true); writeStr(8, 'WAVEfmt ');
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true); view.setUint32(28, sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true); view.setUint16(34, 16, true); writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);
  samples.forEach((s, i) => view.setInt16(44 + i * 2, s, true));
  return bytes;
}
function mp3Frames(bytes: Uint8Array): Array<{ start: number; length: number; duration: number }> {
  const bitrates = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
  const rates = [44100, 48000, 32000];
  const frames: Array<{ start: number; length: number; duration: number }> = [];
  let i = 0;
  const isId3 = bytes.length > 10 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33;
  if (!isId3 && !(bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0)) return [];
  if (bytes.length > 10 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) i = 10 + ((bytes[6] & 0x7f) << 21 | (bytes[7] & 0x7f) << 14 | (bytes[8] & 0x7f) << 7 | (bytes[9] & 0x7f));
  while (i + 4 <= bytes.length) {
    if (bytes[i] !== 0xff || (bytes[i + 1] & 0xe0) !== 0xe0) { i++; continue; }
    const brIdx = bytes[i + 2] >> 4, srIdx = (bytes[i + 2] >> 2) & 3, pad = (bytes[i + 2] >> 1) & 1;
    if (!brIdx || brIdx === 15 || srIdx === 3) { i++; continue; }
    const br = bitrates[brIdx] * 1000, sr = rates[srIdx];
    const length = Math.floor(144 * br / sr) + pad;
    if (length < 4 || i + length > bytes.length) break;
    frames.push({ start: i, length, duration: 1152 / sr });
    i += length;
  }
  return frames;
}
function cutMp3(bytes: Uint8Array, startSec: number, endSec: number): Uint8Array {
  const frames = mp3Frames(bytes);
  if (!frames.length) throw new Error('No MP3 frames found — choose an MP3 file.');
  let t = 0; const picked: Uint8Array[] = [];
  for (const fr of frames) { if (t + fr.duration > startSec && t < endSec) picked.push(bytes.slice(fr.start, fr.start + fr.length)); t += fr.duration; }
  if (!picked.length) throw new Error(`That time range is outside the file (length about ${Math.round(t)}s).`);
  const total = picked.reduce((acc, p) => acc + p.length, 0);
  const outBytes = new Uint8Array(total); let off = 0;
  for (const p of picked) { outBytes.set(p, off); off += p.length; }
  return outBytes;
}
const audioCat = { slug: 'audio-video-utilities', categoryId: 'cat-audio-video-utilities', filterGroup: 'audio-video-utilities', categoryName: AUDIO_VIDEO_UTILITIES_CATEGORY };
export const audioResearch: FileToolSpec[] = [
  fileSpec('mp3-cutter', 'MP3 Cutter', 'Cut an MP3 file between start and end seconds, free in your browser.', ['mp3 cutter', 'cut mp3 online', 'mp3 kato'], [fnum('start', 'Start (seconds)', 0), fnum('end', 'End (seconds)', 30)], (c) => {
    const start = num(c.values.start, 'Start'), end = num(c.values.end, 'End', 1);
    if (end <= start) throw new Error('End must be after start.');
    const bytes = cutMp3(c.bytes, start, end);
    return { formattedResult: `Cut ready ${start}s–${end}s, ${formatBytes(bytes.length)}`, detailText: 'Cut on MP3 frame boundaries, no re-encoding, quality unchanged.', downloadBytes: bytes, downloadName: 'cut.mp3', downloadMime: 'audio/mpeg' };
  }, 'MP3 frame-accurate cut', { category: audioCat }),
  fileSpec('ringtone-maker', 'Ringtone Maker', 'Make a ringtone from an MP3 or WAV clip (start + length in seconds).', ['ringtone maker', 'ringtone banao'], [fnum('start', 'Start (seconds)', 0), fnum('length', 'Length (seconds, max 40)', 30)], (c) => {
    const start = num(c.values.start, 'Start'), length = Math.min(40, num(c.values.length, 'Length', 1));
    if (new TextDecoder().decode(c.bytes.slice(0, 4)) === 'RIFF') {
      const wav = parseWav(c.bytes);
      const perSec = wav.sampleRate * wav.channels;
      const slice = wav.samples.slice(Math.floor(start * perSec), Math.floor((start + length) * perSec));
      if (!slice.length) throw new Error('That start time is outside the file.');
      const bytes = encodeWav(wav.sampleRate, wav.channels, slice);
      return { formattedResult: `Ringtone ready (${length}s WAV)`, detailText: 'Copy it to your phone ringtones folder.', downloadBytes: bytes, downloadName: 'ringtone.wav', downloadMime: 'audio/wav' };
    }
    const bytes = cutMp3(c.bytes, start, start + length);
    return { formattedResult: `Ringtone ready (${length}s MP3)`, detailText: 'Copy it to your phone ringtones folder.', downloadBytes: bytes, downloadName: 'ringtone.mp3', downloadMime: 'audio/mpeg' };
  }, 'clip cut from MP3/WAV', { category: audioCat }),
  fileSpec('wav-to-mp3-converter', 'WAV to MP3 Converter', 'Convert WAV audio to MP3 in your browser.', ['wav to mp3', 'wav mp3 converter'], [fnum('kbps', 'MP3 bitrate kbps (64-320)', 128)], async (c) => {
    const wav = parseWav(c.bytes);
    const kbps = Math.max(64, Math.min(320, Math.floor(num(c.values.kbps, 'Bitrate', 64))));
    const lame = await import('@breezystack/lamejs');
    const encoder = new (lame as any).Mp3Encoder(wav.channels, wav.sampleRate, kbps);
    const chunks: Uint8Array[] = [];
    const perChannel = Math.floor(wav.samples.length / wav.channels);
    for (let i = 0; i < perChannel; i += 1152) {
      const left = new Int16Array(1152), right = new Int16Array(1152);
      for (let s = 0; s < 1152 && i + s < perChannel; s++) { left[s] = wav.samples[(i + s) * wav.channels]; right[s] = wav.channels > 1 ? wav.samples[(i + s) * wav.channels + 1] : left[s]; }
      const data = wav.channels > 1 ? encoder.encodeBuffer(left, right) : encoder.encodeBuffer(left);
      if (data.length) chunks.push(new Uint8Array(data));
    }
    const end = encoder.flush(); if (end.length) chunks.push(new Uint8Array(end));
    const total = chunks.reduce((acc, p) => acc + p.length, 0);
    const bytes = new Uint8Array(total); let off = 0;
    for (const p of chunks) { bytes.set(p, off); off += p.length; }
    return { formattedResult: `MP3 ready — ${formatBytes(bytes.length)} at ${kbps} kbps`, detailText: 'Encoded locally; encoder lazy-loaded only for this tool.', downloadBytes: bytes, downloadName: 'converted.mp3', downloadMime: 'audio/mpeg' };
  }, 'lamejs encoder, lazy-loaded', { category: audioCat }),
  fileSpec('mp3-to-wav-converter', 'MP3 to WAV Converter', 'Convert MP3 audio to WAV using your browser audio decoder.', ['mp3 to wav', 'mp3 wav converter'], [], async (c) => {
    const g = globalThis as any;
    const Ctx = g.AudioContext || g.webkitAudioContext;
    if (!Ctx) throw new Error('MP3 decoding needs a browser audio decoder — open this tool in Chrome/Edge/Firefox.');
    const ctx = new Ctx();
    const buffer = await ctx.decodeAudioData(c.bytes.slice().buffer);
    const channels = Math.min(2, buffer.numberOfChannels);
    const samples = new Int16Array(buffer.length * channels);
    for (let ch = 0; ch < channels; ch++) { const data = buffer.getChannelData(ch); for (let i = 0; i < buffer.length; i++) samples[i * channels + ch] = Math.max(-32768, Math.min(32767, Math.round(data[i] * 32767))); }
    const bytes = encodeWav(buffer.sampleRate, channels, samples);
    return { formattedResult: `WAV ready — ${formatBytes(bytes.length)}, ${Math.round(buffer.duration)}s`, detailText: 'Decoded by your browser, 0 bytes uploaded.', downloadBytes: bytes, downloadName: 'converted.wav', downloadMime: 'audio/wav' };
  }, 'browser decodeAudioData to WAV', { category: audioCat }),
  fileSpec('voice-changer', 'Voice Changer', 'Change voice pitch in a WAV file: chipmunk, deep or custom speed.', ['voice changer', 'awaz badlo', 'chipmunk voice'], [fnum('pitch', 'Pitch % (50 deep — 200 chipmunk)', 150)], (c) => {
    const wav = parseWav(c.bytes);
    const pitch = Math.max(40, Math.min(250, num(c.values.pitch, 'Pitch', 40))) / 100;
    const frames = Math.floor(wav.samples.length / wav.channels);
    const outFrames = Math.floor(frames / pitch);
    const samples = new Int16Array(outFrames * wav.channels);
    for (let i = 0; i < outFrames; i++) { const src = Math.min(frames - 1, Math.floor(i * pitch)); for (let ch = 0; ch < wav.channels; ch++) samples[i * wav.channels + ch] = wav.samples[src * wav.channels + ch]; }
    const bytes = encodeWav(wav.sampleRate, wav.channels, samples);
    return { formattedResult: `Voice changed at ${Math.round(pitch * 100)}% pitch`, detailText: 'Resampling pitch shift — speed changes with pitch, like classic voice changers. WAV input only.', downloadBytes: bytes, downloadName: 'voice-changed.wav', downloadMime: 'audio/wav' };
  }, 'resample pitch shift', { category: audioCat }),
];
