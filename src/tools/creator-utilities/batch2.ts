import { createTextTool, CREATOR_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';

// Step 79 — 10 Creator mega tools from verified CSV. Size planners and
// pattern generators are stated as such; text transforms are exact.
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Creator)`, summaryEn,
    summaryUr: 'براؤزر میں مفت کریئیٹر ٹول — کچھ بھی اپلوڈ نہیں ہوتا۔', methodText, keywords, fields, compute };
}
const t = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const ta = (name: string, label: string, def: string): Field => ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const f = (name: string, label: string, def: number): Field => ({ name, labelEn: label, labelUr: label, kind: 'number', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
const req = (v: string | number, label: string) => { const s = String(v ?? '').trim(); if (!s) throw new Error(`Enter ${label.toLowerCase()} first.`); return s; };
const pos = (v: string | number, label: string, max = 1e9) => { const n = Number(v); if (!Number.isFinite(n) || n <= 0 || n > max) throw new Error(`${label} must be above 0.`); return n; };
const r = (x: number) => Number(x.toPrecision(10)).toLocaleString('en-US', { maximumFractionDigits: 4 });
function randBelow(n: number): number {
  const limit = Math.floor(0x100000000 / n) * n; const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % n;
}
const pick = <T,>(arr: T[]) => arr[randBelow(arr.length)];

const specs: TextToolSpec[] = [
  mk('social-post-resizer', 'Social Post Resizer', 'Exact pixel sizes for every social post type, with crop maths for your image.', ['social post resizer', 'post size', 'instagram post size'],
    [f('width', 'Your image width (px)', 1600), f('height', 'Your image height (px)', 1200)],
    ({ width, height }) => { const w = pos(width, 'Width', 100000), h = pos(height, 'Height', 100000);
      const targets: [string, number, number][] = [['Instagram square', 1080, 1080], ['Instagram portrait', 1080, 1350], ['Reel/Story/TikTok', 1080, 1920], ['YouTube thumbnail', 1280, 720], ['Facebook post', 1200, 630], ['X post', 1600, 900], ['Pinterest pin', 1000, 1500]];
      const rows = targets.map(([name, tw, th]) => {
        const scale = Math.max(tw / w, th / h);
        return `${name}: ${tw}×${th} — scale ×${r(scale)}, crop ${r(Math.max(0, w * scale - tw))}×${r(Math.max(0, h * scale - th))} px overflow`;
      });
      return out(rows.join('\n'), 'Sizes planner — use Image Resizer/Cropper tools to apply the crop for real'); }, 'cover-scale + crop overflow maths'),
  mk('story-maker', 'Story Maker', 'A 3-frame story script with hook, value and call to action.', ['story maker', 'instagram story ideas'],
    [t('topic', 'Topic / offer', 'New landing page service'), t('audience', 'For whom', 'salon owners')],
    ({ topic, audience }) => { const top = req(topic, 'Topic'), aud = req(audience, 'Audience');
      return out(`Frame 1 (Hook): “${aud}, rukain! 👀”\nFrame 2 (Value): ${top} — clear prices, one-tap WhatsApp booking.\nFrame 3 (CTA): Reply “START” and I will send details 💌`,
        'Pattern script — shoot faceless with text on screen, 1080×1920'); }, 'hook/value/CTA story pattern'),
  mk('reel-cover-maker', 'Reel Cover Maker', 'Reel cover title layout: big words, safe zones and colours.', ['reel cover maker', 'reel cover design'],
    [t('title', 'Cover title', 'Pehle 2 Second!'), t('style', 'Style (dark/light/bold)', 'dark')],
    ({ title, style }) => { const ti = req(title, 'Title'); const words = ti.split(/\s+/);
      const styles: Record<string, string> = { dark: 'Dark green/black background, cream + gold bold words', light: 'Cream background, dark bold words, one accent colour', bold: 'One bright colour background, huge white words' };
      const s = styles[req(style, 'Style').toLowerCase()];
      if (!s) throw new Error('Pick dark, light or bold.');
      return out(`🖼️ 1080×1920 cover\nTitle lines:\n${words.map((w) => w.toUpperCase()).join('\n')}\nStyle: ${s}\nSafe zone: keep title in middle 1080×1080 square so grid crop does not cut it`,
        'Layout plan — build it in Canva/your editor; grid shows the centre square'); }, 'cover layout + safe-zone plan'),
  mk('pinterest-pin-maker', 'Pinterest Pin Maker', 'Pin title, description and size plan for Pinterest.', ['pinterest pin maker', 'pin design'],
    [t('topic', 'Pin topic', 'Small business website ideas'), t('keyword', 'Main keyword', 'business website')],
    ({ topic, keyword }) => { const top = req(topic, 'Topic'), kw = req(keyword, 'Keyword');
      return out(`📌 Size: 1000×1500 (2:3)\nTitle: ${top} — ${kw} guide\nDescription: Save this ${kw} guide for later. Simple steps, clear prices, one-tap contact. Follow for more ${kw} tips!\nBoard idea: ${kw} tips`,
        'Keyword in title + description helps Pinterest search'); }, 'pin copy + size plan'),
  mk('kaomoji-generator', 'Kaomoji Generator', 'Cute Japanese-style text faces by mood.', ['kaomoji generator', 'cute faces'],
    [t('mood', 'Mood (happy/love/sad/angry/surprised)', 'happy')],
    ({ mood }) => { const sets: Record<string, string[]> = {
        happy: ['(＾▽＾)', '(◕‿◕)', '٩(◕‿◕)۶', '(≧▽≦)'],
        love: ['(♡˙︶˙♡)', '(´∀｀)♡', '(◍•ᴗ•◍)❤'],
        sad: ['(╥﹏╥)', '(；′⌒`)', '(｡•́︿•̀｡)'],
        angry: ['(╬ಠ益ಠ)', '(¬_¬)', '٩(╬ʘ益ʘ╬)۶'],
        surprised: ['(⊙_⊙)', 'Σ(°△°|||)', '(O_O)'] };
      const set = sets[req(mood, 'Mood').toLowerCase()];
      if (!set) throw new Error(`Pick one of: ${Object.keys(sets).join(', ')}.`);
      return out(set.join('  '), 'Plain Unicode text — copy and paste anywhere'); }, 'curated kaomoji sets'),
  mk('fancy-text-generator', 'Fancy Text Generator', 'Your text in several fancy Unicode styles at once.', ['fancy text generator', 'stylish text', 'fancy naam'],
    [t('text', 'Your text', 'Zainab')],
    ({ text }) => { const src = req(text, 'Text');
      const map = (upper: number, lower: number) => [...src].map((ch) => {
        const c = ch.charCodeAt(0);
        if (c >= 65 && c <= 90) return String.fromCodePoint(upper + c - 65);
        if (c >= 97 && c <= 122) return String.fromCodePoint(lower + c - 97);
        return ch; }).join('');
      return out([
        `Bold: ${map(0x1d400, 0x1d41a)}`, `Italic: ${map(0x1d434, 0x1d44e)}`,
        `Script: ${map(0x1d49c, 0x1d4b6)}`, `Fraktur: ${map(0x1d504, 0x1d51e)}`,
        `Double-struck: ${map(0x1d538, 0x1d552)}`, `Monospace: ${map(0x1d670, 0x1d68a)}`,
        `Fullwidth: ${[...src].map((ch) => { const c = ch.charCodeAt(0); return c >= 33 && c <= 126 ? String.fromCharCode(c + 0xfee0) : ch; }).join('')}`,
      ].join('\n'), 'Unicode styles paste into bios/captions; screen readers may struggle — keep important text plain'); }, 'Unicode mathematical alphabets'),
  mk('pig-latin-translator', 'Pig Latin Translator', 'Translate English text to Pig Latin and back-ish wordplay.', ['pig latin translator'],
    [ta('text', 'English text', 'hello world this is fun')],
    ({ text }) => { const src = req(text, 'Text');
      const outText = src.replace(/[A-Za-z]+/g, (word) => {
        const lower = word.toLowerCase();
        const m = lower.match(/^([^aeiou]+)(.*)$/);
        const pig = /^[aeiou]/.test(lower) ? `${lower}way` : m ? `${m[2]}${m[1]}ay` : lower;
        return word[0] === word[0].toUpperCase() ? pig[0].toUpperCase() + pig.slice(1) : pig;
      });
      return out(outText, 'Rule: vowel-start adds “way”; consonant cluster moves to the end + “ay”'); }, 'pig latin word rules'),
  mk('compliment-generator', 'Compliment Generator', 'A kind compliment to send someone today.', ['compliment generator', 'tareef'],
    [t('name', 'Their name (optional)', 'Sara')],
    ({ name }) => { const n = String(name ?? '').trim();
      const lines = ['You make hard days feel lighter just by being around.', 'Your hard work shows, even when nobody says it out loud.',
        'You have a calm strength that people trust.', 'Talking to you always leaves people feeling better.',
        'You are proof that kindness and ambition can live in one person.'];
      return out(`${n ? `${n}, ` : ''}${pick(lines)}`, 'Pattern compliment — make it real by adding one true detail'); }, 'curated compliment lines'),
  mk('excuse-generator', 'Excuse Generator', 'A light, believable excuse for small delays.', ['excuse generator', 'bahana'],
    [t('situation', 'Situation (late/homework/meeting)', 'late')],
    ({ situation }) => { const sets: Record<string, string[]> = {
        late: ['Traffic was standing still and my phone battery died on the way.', 'The rickshaw broke down halfway — I walked the rest.'],
        homework: ['I finished it, then my notebook got soaked in the rain on the way.', 'Our electricity went for hours and the file would not open.'],
        meeting: ['A family matter came up suddenly; can we shift by one hour?', 'My internet dropped right before the call and took time to return.'] };
      const set = sets[req(situation, 'Situation').toLowerCase()];
      if (!set) throw new Error(`Pick one of: ${Object.keys(sets).join(', ')}.`);
      return out(pick(set), 'For small things only — honesty wins for anything important'); }, 'curated light excuses'),
  mk('joke-generator', 'Joke Generator', 'A clean short joke to share.', ['joke generator', 'latifa', 'funny joke'],
    [t('type', 'Type (tech/school/food)', 'tech')],
    ({ type }) => { const sets: Record<string, string[]> = {
        tech: ['Why do programmers prefer dark mode? Because light attracts bugs.', 'I told my computer I needed a break — now it will not stop sending KitKat ads.'],
        school: ['Why did the maths book look sad? It had too many problems.', 'What did the pen say to the pencil? You are looking sharp today.'],
        food: ['Why did the tomato blush? It saw the salad dressing.', 'What room has no doors? A mushroom.'] };
      const set = sets[req(type, 'Type').toLowerCase()];
      if (!set) throw new Error(`Pick one of: ${Object.keys(sets).join(', ')}.`);
      return out(pick(set), 'Clean jokes, safe to share anywhere'); }, 'curated clean jokes'),
];

export const tools = specs.map((spec) => createTextTool(spec, {
  slug: 'creator-utilities', categoryId: 'cat-creator-utilities',
  filterGroup: 'creator-utilities', categoryName: CREATOR_UTILITIES_CATEGORY,
}));
export default tools;
