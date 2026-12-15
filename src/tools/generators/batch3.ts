import { requireText, type TextToolSpec } from '../text-utilities/template.ts';

// Step 78 mega expansion — 25 more Generators from the verified CSV
// (TV-T-7973–7977, 7979–7981, 7984–7986, 7988–7989, 8016, 8018,
// 8020–8021, 8023, 8028–8033, 8035–8036). Pattern-based idea generators,
// stated in-tool; crypto randomness, browser-only, no new dependency.

type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: Field[], compute: Compute,
  methodText = 'Pattern-based ideas generated in your browser — check availability/trademark before using'): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت خیالات بنائیں — استعمال سے پہلے دستیابی ضرور جانچیں۔',
    methodText, keywords, fields, compute,
  };
}
const kw = (def: string, label = 'Keyword or niche'): Field =>
  ({ name: 'keyword', labelEn: label, labelUr: 'کلیدی لفظ', kind: 'text', defaultValue: def });
const txt = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });

function rand(maxExclusive: number): number {
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  do { globalThis.crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % maxExclusive;
}
function pick<T>(items: readonly T[]): T { return items[rand(items.length)]; }
function title(s: string): string {
  return s.trim().replace(/\s+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
function ideas(keyword: string, starts: string[], ends: string[], count = 10): string[] {
  const base = title(requireText(keyword, 'Keyword'));
  const out = new Set<string>();
  let guard = 0;
  while (out.size < count && guard < 300) {
    guard += 1;
    const p = rand(4);
    out.add(p === 0 ? `${base} ${pick(ends)}`
      : p === 1 ? `${pick(starts)} ${base}`
        : p === 2 ? `${pick(starts)}${base.replace(/\s/g, '')}`
          : `${base} ${pick(starts)} ${pick(ends)}`);
  }
  return [...out];
}
function nameTool(slug: string, titleEn: string, titleUr: string, def: string,
  starts: string[], ends: string[], extraKw: string[] = []): TextToolSpec {
  return mk(slug, titleEn, titleUr,
    `Generate ${titleEn.replace(' Generator', '').toLowerCase()} ideas from your keyword.`,
    [titleEn.toLowerCase(), 'name ideas', 'naam banao', ...extraKw], [kw(def)],
    ({ keyword }) => ({
      formattedResult: ideas(String(keyword ?? ''), starts, ends).join('\n'),
      detailText: '10 ideas — check trademark and availability before using',
    }));
}

const PRE = ['Nova', 'Golden', 'Swift', 'Bright', 'Urban', 'Royal', 'Prime', 'Echo', 'Luna', 'Velvet', 'Crystal', 'Metro', 'Summit', 'Willow', 'Aero', 'Pixel'];
const SUF = ['Nest', 'Hub', 'Works', 'Studio', 'Labs', 'Point', 'Wave', 'Forge', 'Bloom', 'Craft', 'House', 'Line', 'Garden', 'Market'];

export const specsBatch3: TextToolSpec[] = [
  nameTool('product-name-generator', 'Product Name Generator', 'پروڈکٹ نام جنریٹر (Product Name Generator)', 'water bottle', PRE, ['Pro', 'Max', 'Lite', 'Plus', 'Go', 'Air', 'One', 'X']),
  nameTool('app-name-generator', 'App Name Generator', 'ایپ نام جنریٹر (App Name Generator)', 'fitness tracker', PRE, ['App', 'Go', 'ly', 'Hub', 'Now', 'Pal', 'Mate', 'Sync']),
  nameTool('cafe-name-generator', 'Cafe Name Generator', 'کیفے نام جنریٹر (Cafe Name Generator)', 'coffee', ['Cozy', 'Golden', 'Little', 'Urban', 'Velvet', 'Morning', 'Amber', 'Willow'], ['Cafe', 'Coffee House', 'Corner', 'Beans', 'Brew', 'Roastery']),
  nameTool('salon-name-generator', 'Salon Name Generator', 'سیلون نام جنریٹر (Salon Name Generator)', 'glow', ['Glow', 'Velvet', 'Golden', 'Luxe', 'Bloom', 'Silk', 'Pearl', 'Radiant'], ['Salon', 'Beauty Studio', 'Lounge', 'Spa', 'Parlour']),
  nameTool('gym-name-generator', 'Gym Name Generator', 'جم نام جنریٹر (Gym Name Generator)', 'iron', ['Iron', 'Power', 'Alpha', 'Forge', 'Titan', 'Beast', 'Prime', 'Apex'], ['Fitness', 'Gym', 'Strength Club', 'Athletics', 'Training']),
  nameTool('course-name-generator', 'Course Name Generator', 'کورس نام جنریٹر (Course Name Generator)', 'web design', ['Complete', 'Master', 'Ultimate', 'Practical', 'Modern', 'Essential'], ['Bootcamp', 'Masterclass', 'Course', 'Workshop', 'Blueprint', 'Academy']),
  nameTool('event-name-generator', 'Event Name Generator', 'تقریب نام جنریٹر (Event Name Generator)', 'tech summit', ['Grand', 'Annual', 'Global', 'Future', 'Bright', 'United'], ['Summit', 'Expo', 'Fest', 'Conference', 'Meetup', 'Gala']),
  nameTool('tournament-name-generator', 'Tournament Name Generator', 'ٹورنامنٹ نام جنریٹر (Tournament Name Generator)', 'cricket', ['Champion', 'Golden', 'Royal', 'Premier', 'Victory', 'Heroes'], ['Cup', 'Trophy', 'League', 'Championship', 'Shield', 'Series']),
  mk('character-generator', 'Character Generator', 'کردار جنریٹر (Character Generator)',
    'Generate a story character with name, trait, goal and flaw.',
    ['character generator', 'story character ideas', 'kirdar banao'],
    [txt('genre', 'Genre (fantasy, modern, sci-fi…)', 'fantasy')],
    ({ genre }) => {
      const g = title(requireText(genre, 'Genre'));
      const first = ['Aria', 'Bilal', 'Cora', 'Dante', 'Elif', 'Farhan', 'Gaia', 'Hassan', 'Iris', 'Jamal', 'Kira', 'Liam', 'Mina', 'Noor', 'Omar', 'Priya'];
      const last = ['Vale', 'Khan', 'Rook', 'Marsh', 'Stone', 'Reyes', 'Hale', 'Qureshi', 'Frost', 'Aziz', 'Wilde', 'Saber'];
      const trait = ['quietly brave', 'sharp-tongued but loyal', 'endlessly curious', 'calm under pressure', 'mischievous', 'stubbornly kind', 'a careful planner', 'recklessly generous'];
      const goal = ['protect their home town', 'find a lost sibling', 'prove everyone wrong', 'master a forbidden skill', 'repay an old debt', 'build something that lasts', 'earn a second chance'];
      const flaw = ['trusts too easily', 'hides fear behind jokes', 'never asks for help', 'holds grudges', 'acts before thinking', 'fears being ordinary'];
      const name = `${pick(first)} ${pick(last)}`;
      return {
        formattedResult: `Name: ${name}\nGenre: ${g}\nTrait: ${pick(trait)}\nGoal: to ${pick(goal)}\nFlaw: ${pick(flaw)}\nAge: ${16 + rand(45)}`,
        detailText: 'A starting point — run again for a new character',
      };
    }),
  nameTool('world-name-generator', 'World Name Generator', 'دنیا نام جنریٹر (World Name Generator)', 'ember', ['Astra', 'Elder', 'Ember', 'Frost', 'Golden', 'Hidden', 'Lost', 'Silent'], ['Realm', 'World', 'Lands', 'Kingdoms', 'Isles', 'Reach']),
  nameTool('city-name-generator', 'City Name Generator', 'شہر نام جنریٹر (City Name Generator)', 'river', ['Port', 'Fort', 'Lake', 'Mount', 'New', 'San', 'Grand', 'Fair'], ['ville', 'ton', 'burg', 'ford', 'haven', 'mouth', 'field']),
  nameTool('planet-name-generator', 'Planet Name Generator', 'سیارہ نام جنریٹر (Planet Name Generator)', 'kepler', ['Kepler', 'Nova', 'Astra', 'Vega', 'Orion', 'Lyra', 'Cygnus', 'Atlas'], ['Prime', 'Minor', 'Major', 'IX', 'IV', 'B', 'C']),
  nameTool('ship-name-generator', 'Ship Name Generator', 'جہاز نام جنریٹر (Ship Name Generator)', 'ocean', ['SS', 'MV', 'HMS', 'Star', 'Wave', 'Wind', 'Sea', 'Storm'], ['Voyager', 'Pearl', 'Runner', 'Queen', 'Spirit', 'Wanderer', 'Horizon']),
  mk('inspirational-quote-generator', 'Inspirational Quote Generator', 'حوصلہ افزا قول جنریٹر (Inspirational Quote Generator)',
    'Generate an original inspirational quote for your day or post.',
    ['inspirational quote generator', 'motivational quotes', 'hosla afzai quote'],
    [kw('success', 'Theme')],
    ({ keyword }) => {
      const theme = requireText(keyword, 'Theme').trim().toLowerCase();
      const lines = [
        `Small steps toward ${theme} every day beat one giant leap once a year.`,
        `You do not need permission to begin your ${theme}.`,
        `Doubt kills more ${theme} than failure ever will.`,
        `Discipline is choosing ${theme} even on the hard days.`,
        `Your future self is watching what you do for ${theme} today.`,
        `Progress in ${theme} is still progress, however slow.`,
        `The best time to start ${theme} was yesterday; the second best is now.`,
        `Courage is not the absence of fear on the road to ${theme}.`,
      ];
      return { formattedResult: pick(lines), detailText: 'Original quote — run again for another' };
    }),
  mk('love-quote-generator', 'Love Quote Generator', 'محبت قول جنریٹر (Love Quote Generator)',
    'Generate an original love quote for a card or caption.',
    ['love quote generator', 'romantic quotes', 'mohabbat quote'],
    [txt('name', 'Their name (optional)', 'Fatima')],
    ({ name }) => {
      const n = String(name ?? '').trim();
      const lines = [
        'In a world of billions, my favourite place is still next to you.',
        'You are the calm my heart was always looking for.',
        'Every love story is beautiful, but ours is my favourite.',
        'Home was never a place; it was always you.',
        'I fall for you a little more in every ordinary moment.',
        'Your hand in mine is my favourite promise.',
      ];
      const q = pick(lines);
      return {
        formattedResult: n ? `${q}\n— for ${title(n)}` : q,
        detailText: 'Original quote — run again for another',
      };
    }),
  mk('thank-you-note-generator', 'Thank You Note Generator', 'شکریہ نوٹ جنریٹر (Thank You Note Generator)',
    'Write a warm thank-you note in seconds.',
    ['thank you note generator', 'thank you message', 'shukriya note'],
    [txt('name', 'Who are you thanking?', 'Ahmed'), txt('reason', 'What for?', 'helping me with my project')],
    ({ name, reason }) => {
      const n = title(requireText(name, 'Name'));
      const r = requireText(reason, 'Reason').trim();
      return {
        formattedResult: `Dear ${n},\n\nThank you so much for ${r}. I truly appreciate your time and kindness, and I will not forget it. Please let me know if I can ever return the favour.\n\nWith gratitude`,
        detailText: 'Edit the tone before sending',
      };
    }),
  mk('apology-letter-generator', 'Apology Letter Generator', 'معذرت نامہ جنریٹر (Apology Letter Generator)',
    'Draft a sincere apology letter you can edit.',
    ['apology letter generator', 'sorry letter', 'mazrat nama'],
    [txt('name', 'Who is it to?', 'Manager'), txt('reason', 'What happened?', 'missing the deadline')],
    ({ name, reason }) => {
      const n = title(requireText(name, 'Name'));
      const r = requireText(reason, 'Reason').trim();
      return {
        formattedResult: `Dear ${n},\n\nI sincerely apologise for ${r}. I take full responsibility and understand the inconvenience it caused. I have taken steps to make sure it does not happen again, and I appreciate your patience.\n\nKind regards`,
        detailText: 'A draft — make it personal before sending',
      };
    }),
  mk('resume-summary-generator', 'Resume Summary Generator', 'ریزیومے خلاصہ جنریٹر (Resume Summary Generator)',
    'Generate a professional resume summary from your role and skills.',
    ['resume summary generator', 'cv summary', 'profile summary'],
    [txt('role', 'Your role', 'Web Developer'), txt('skills', 'Key skills (comma separated)', 'HTML, CSS, JavaScript'), txt('years', 'Years of experience', '2')],
    ({ role, skills, years }) => {
      const r = title(requireText(role, 'Role'));
      const s = requireText(skills, 'Skills').trim();
      const y = String(years ?? '').trim() || '2';
      return {
        formattedResult: `Dedicated ${r} with ${y} years of experience specialising in ${s}. Known for clean work, meeting deadlines and learning fast. Looking to bring strong practical skills and a problem-solving mindset to a growing team.`,
        detailText: 'Tailor it to each job you apply for',
      };
    }),
  mk('vision-statement-generator', 'Vision Statement Generator', 'ویژن بیان جنریٹر (Vision Statement Generator)',
    'Generate a clear vision statement for your business.',
    ['vision statement generator', 'business vision'],
    [kw('online tools for everyone', 'What your business does')],
    ({ keyword }) => {
      const v = requireText(keyword, 'Business').trim().toLowerCase();
      const lines = [
        `To make ${v} simple, free and accessible to every person, everywhere.`,
        `A world where ${v} empowers people to do more with less.`,
        `To be the most trusted name in ${v}, known for quality and care.`,
        `To bring ${v} to every home, in every language.`,
      ];
      return { formattedResult: pick(lines), detailText: 'Run again for another angle' };
    }),
  mk('value-proposition-generator', 'Value Proposition Generator', 'قدر تجویز جنریٹر (Value Proposition Generator)',
    'State clearly why customers should choose you.',
    ['value proposition generator', 'unique selling point'],
    [txt('product', 'Product or service', 'ToolKoraHub'), txt('audience', 'For whom?', 'students and small businesses'), txt('benefit', 'Main benefit', 'free tools in their own language')],
    ({ product, audience, benefit }) => {
      const p = title(requireText(product, 'Product'));
      const a = requireText(audience, 'Audience').trim();
      const b = requireText(benefit, 'Benefit').trim();
      return {
        formattedResult: `${p} helps ${a} get ${b} — without cost, without complexity, and without compromise.`,
        detailText: 'One clear sentence for your homepage or pitch',
      };
    }),
  mk('elevator-pitch-generator', 'Elevator Pitch Generator', 'مختصر تعارف جنریٹر (Elevator Pitch Generator)',
    'A 30-second pitch for your idea or business.',
    ['elevator pitch generator', '30 second pitch'],
    [txt('product', 'Product or idea', 'ToolKoraHub'), txt('audience', 'For whom?', 'anyone who needs online tools'), txt('benefit', 'Main benefit', 'hundreds of free tools in 30 languages')],
    ({ product, audience, benefit }) => {
      const p = title(requireText(product, 'Product'));
      const a = requireText(audience, 'Audience').trim();
      const b = requireText(benefit, 'Benefit').trim();
      return {
        formattedResult: `Hi, I built ${p}. It is made for ${a} who want ${b}. Unlike paid alternatives, it is free, fast and private — everything runs in the browser. I would love to show you a quick demo.`,
        detailText: 'About 30 seconds spoken aloud',
      };
    }),
  mk('press-release-generator', 'Press Release Generator', 'پریس ریلیز جنریٹر (Press Release Generator)',
    'Draft a press release for your launch or announcement.',
    ['press release generator', 'press release template'],
    [txt('company', 'Company / project', 'ToolKoraHub'), txt('news', 'The news', 'launches free tools in 30 languages'), txt('city', 'City', 'Mandi Bahauddin')],
    ({ company, news, city }) => {
      const c = title(requireText(company, 'Company'));
      const n = requireText(news, 'News').trim();
      const place = title(String(city ?? ''));
      return {
        formattedResult: `FOR IMMEDIATE RELEASE\n\n${place ? `${place} — ` : ''}${c} ${n}.\n\nThe announcement marks an important step for ${c} and the people it serves. "We built this for our users, and we are just getting started," the team said.\n\nFor more information, contact ${c}.`,
        detailText: 'Add date, quotes and contact details before sending',
      };
    }),
  mk('speech-generator', 'Speech Generator', 'تقریر جنریٹر (Speech Generator)',
    'Draft a short speech for any occasion.',
    ['speech generator', 'short speech', 'taqreer'],
    [txt('occasion', 'Occasion', 'school annual day'), txt('topic', 'Topic', 'the power of hard work')],
    ({ occasion, topic }) => {
      const o = requireText(occasion, 'Occasion').trim();
      const t = requireText(topic, 'Topic').trim();
      return {
        formattedResult: `Assalam-o-Alaikum and good day everyone.\n\nOn this ${o}, I want to speak about ${t}. It is something that touches every one of us, whether we notice it or not. When we give our best with honesty and patience, results follow — slowly, but surely.\n\nLet us promise ourselves today to keep learning, keep trying, and never give up.\n\nThank you.`,
        detailText: 'About one minute spoken — expand with your own examples',
      };
    }),
  mk('wedding-vow-generator', 'Wedding Vow Generator', 'شادی عہد جنریٹر (Wedding Vow Generator)',
    'Draft heartfelt wedding vows with your names.',
    ['wedding vow generator', 'shaadi vows'],
    [txt('name1', 'Your name', 'Ali'), txt('name2', 'Partner name', 'Fatima')],
    ({ name1, name2 }) => {
      const a = title(requireText(name1, 'Your name'));
      const b = title(requireText(name2, 'Partner name'));
      return {
        formattedResult: `${b}, from today I promise to stand beside you in ease and in hardship, to listen before I speak, to laugh with you often and forgive quickly. I choose you today, tomorrow, and every day after.\n\n— ${a}`,
        detailText: 'Make it yours with a personal memory',
      };
    }),
  mk('poem-generator', 'Poem Generator', 'نظم جنریٹر (Poem Generator)',
    'Generate a short original poem on your theme.',
    ['poem generator', 'nazm generator'],
    [kw('the moon', 'Theme')],
    ({ keyword }) => {
      const t = requireText(keyword, 'Theme').trim().toLowerCase();
      const stanzas = [
        [`I found a quiet light in ${t},`, 'it stayed when days were long,', 'it taught my heart to carry hope', 'and turn the wait to song.'],
        [`O ${t}, you come without a sound,`, 'yet change the air I breathe,', 'you leave a little gold behind', 'in everything I keep.'],
        [`When roads were dark I thought of ${t},`, 'and walked a little more,', 'for every ending hides a door', 'we have not seen before.'],
      ];
      return { formattedResult: pick(stanzas).join('\n'), detailText: 'Original short poem — run again for another' };
    }),
  mk('haiku-generator', 'Haiku Generator', 'ہائیکو جنریٹر (Haiku Generator)',
    'Generate a 5-7-5 syllable haiku on your theme.',
    ['haiku generator', '5 7 5 poem'],
    [kw('rain', 'Theme')],
    ({ keyword }) => {
      const t = requireText(keyword, 'Theme').trim().toLowerCase();
      const haikus = [
        `soft ${t} at dawn (5)\nwhispers through the quiet street (7)\nday begins again (5)`,
        `old ${t} returning (5)\ncarries stories from far hills (7)\nheart learns to listen (5)`,
        `brief ${t} in evening (5)\ngold light fading on the wall (7)\nnight holds its promise (5)`,
      ];
      return {
        formattedResult: pick(haikus),
        detailText: '5-7-5 syllables — check your theme word keeps the count',
      };
    }),
];
