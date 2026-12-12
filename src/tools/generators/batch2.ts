import { requireText, textField, type TextToolSpec } from '../text-utilities/template.ts';

// Step 64 mega expansion — 25 more Generators from the verified CSV
// (TV-T-7957, 7961–7963, 7967–7969, 7971–7972, 7978, 7982–7983, 7987,
// 7996, 7998, 8002–8003, 8006, 8009, 8015, 8017, 8019, 8022, 8024, 8027).
// Pattern-based idea generators; crypto randomness throughout.

type Compute = TextToolSpec['compute'];
function mk(
  slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: TextToolSpec['fields'], compute: Compute,
  methodText = 'Crypto-random picks from built-in word banks — run again for more',
): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت استعمال کریں — ہر بار نئے خیالات ملیں گے۔',
    methodText, keywords, fields, compute,
  };
}
function randomInt(maxExclusive: number): number {
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  const buf = new Uint32Array(1);
  do { globalThis.crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % maxExclusive;
}
function pick<T>(items: readonly T[]): T { return items[randomInt(items.length)]; }
function picks<T>(items: readonly T[], count: number): T[] {
  const out = new Set<T>();
  let guard = 0;
  while (out.size < Math.min(count, items.length) && guard < 300) { guard += 1; out.add(pick(items)); }
  return [...out];
}
function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = randomInt(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
const keywordField = (def: string, label = 'Keyword or topic'): TextToolSpec['fields'][number] =>
  ({ name: 'keyword', labelEn: label, labelUr: 'موضوع (Keyword)', kind: 'text', defaultValue: def });
function titled(keyword: string | number): string {
  const base = String(keyword).trim().replace(/\s+/g, ' ');
  if (!base) throw new Error('Enter a keyword or topic first.');
  return base.replace(/\b\w/g, (c) => c.toUpperCase());
}

const ADJ = ['Golden', 'Swift', 'Bright', 'Urban', 'Royal', 'Prime', 'Echo', 'Luna', 'Velvet', 'Crystal', 'Metro', 'Summit', 'Willow', 'Nova', 'Pixel', 'Aero', 'Silent', 'Cosmic', 'Amber', 'Scarlet'];
const NOUN = ['Nest', 'Hub', 'Works', 'Studio', 'Labs', 'Point', 'Wave', 'Forge', 'Bloom', 'Craft', 'Sphere', 'Bridge', 'Garden', 'Market', 'House', 'Line', 'Peak', 'Vault', 'Harbour', 'Meadow'];

function nameGen(slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], defKeyword: string, patterns: ((kw: string) => string)[]): TextToolSpec {
  return mk(slug, titleEn, titleUr, summaryEn, keywords, [keywordField(defKeyword)], ({ keyword }) => {
    const kw = titled(keyword);
    const ideas = new Set<string>();
    let guard = 0;
    while (ideas.size < 8 && guard < 200) { guard += 1; ideas.add(pick(patterns)(kw)); }
    return {
      formattedResult: [...ideas].join('\n'),
      detailText: '8 ideas — check name availability and trademarks before use',
    };
  });
}

export const specsBatch2: TextToolSpec[] = [
  nameGen('youtube-channel-name-generator', 'YouTube Channel Name Generator', 'یوٹیوب چینل نام جنریٹر (YouTube Name)',
    'Generate YouTube channel name ideas from your topic.',
    ['youtube channel name ideas', 'channel name banao'], 'Tech Tips',
    [(kw) => `${kw} ${pick(['Hub', 'Lab', 'Daily', 'World', 'Studio', 'Zone'])}`,
     (kw) => `The ${kw} ${pick(['Show', 'Channel', 'Files', 'Club'])}`,
     (kw) => `${pick(ADJ)} ${kw}`,
     (kw) => `${kw} with ${pick(['Zainab', 'Ali', 'Sara', 'Usman', 'Ayesha'])}`]),

  mk('pet-name-generator', 'Pet Name Generator', 'پالتو جانور کا نام (Pet Name Generator)',
    'Generate cute pet name ideas.',
    ['pet name ideas', 'cat name generator', 'dog name generator'],
    [keywordField('cat', 'Pet type (cat, dog, bird…)')],
    ({ keyword }) => {
      const names = ['Milo', 'Luna', 'Simba', 'Bella', 'Coco', 'Rocky', 'Mimi', 'Leo', 'Ruby', 'Max',
        'Chintu', 'Guddu', 'Motu', 'Pinky', 'Sheru', 'Billi', 'Kalu', 'Raja', 'Noor', 'Ziggy',
        'Pepper', 'Cookie', 'Mango', 'Snowy', 'Tiger', 'Oreo', 'Brownie', 'Cherry', 'Panda', 'Lucky'];
      return {
        formattedResult: picks(names, 10).join('\n'),
        detailText: `10 name ideas for your ${String(keyword).trim() || 'pet'} — run again for more`,
      };
    }),

  mk('baby-name-generator', 'Baby Name Generator', 'بچے کا نام جنریٹر (Baby Name Generator)',
    'Generate baby name ideas with meanings.',
    ['baby name ideas', 'muslim baby names'],
    [keywordField('girl', 'Boy or girl')],
    ({ keyword }) => {
      const girl = /girl|female|beti/i.test(String(keyword));
      const names = girl
        ? ['Fatima — one who abstains', 'Ayesha — living, prosperous', 'Maryam — beloved', 'Zainab — fragrant flower',
           'Noor — light', 'Hira — diamond', 'Mahnoor — moonlight', 'Amina — trustworthy',
           'Khadija — early baby', 'Iqra — read', 'Anaya — care', 'Zoya — life']
        : ['Muhammad — praiseworthy', 'Ali — exalted', 'Ahmed — most praised', 'Usman — wise',
           'Hassan — handsome', 'Hussain — little handsome', 'Bilal — moistening', 'Hamza — lion',
           'Yusuf — God increases', 'Ibrahim — father of nations', 'Omar — flourishing', 'Zaid — growth'];
      return {
        formattedResult: picks(names, 8).join('\n'),
        detailText: `8 ${girl ? 'girl' : 'boy'} name ideas with meanings — verify meanings before choosing`,
      };
    }),

  nameGen('fantasy-name-generator', 'Fantasy Name Generator', 'فینٹسی نام جنریٹر (Fantasy Name)',
    'Generate fantasy character and place names.',
    ['fantasy name ideas', 'elf name generator'], 'Kingdom',
    [() => `${pick(['Aer', 'Thal', 'El', 'Mor', 'Gal', 'Sil', 'Val', 'Aer'])}${pick(['ion', 'dor', 'mir', 'thas', 'wyn', 'nor', 'las', 'fin'])}`,
     () => `${pick(['Shadow', 'Storm', 'Ember', 'Frost', 'Thorn', 'Raven'])}${pick(['fall', 'hold', 'mere', 'gard', 'spire', 'wood'])}`,
     (kw) => `${kw} of ${pick(['the Vale', 'Embers', 'Thorns', 'the Deep', 'Stars'])}`]),

  nameGen('superhero-name-generator', 'Superhero Name Generator', 'سپر ہیرو نام جنریٹر (Superhero Name)',
    'Generate superhero name ideas from a power or keyword.',
    ['superhero name ideas'], 'Lightning',
    [(kw) => `Captain ${kw}`, (kw) => `The ${kw} ${pick(['Guardian', 'Sentinel', 'Avenger', 'Protector'])}`,
     (kw) => `${kw}${pick(['strike', 'wave', 'born', 'fist', 'wing'])}`,
     () => `${pick(ADJ)} ${pick(['Falcon', 'Viper', 'Comet', 'Titan', 'Phantom'])}`]),

  nameGen('rap-name-generator', 'Rap Name Generator', 'ریپ نام جنریٹر (Rap Name Generator)',
    'Generate rap stage name ideas.',
    ['rap name ideas', 'rapper name generator'], 'Flow',
    [(kw) => `Lil ${kw}`, (kw) => `${pick(['MC', 'DJ', 'Young', 'King', 'Queen'])} ${kw}`,
     (kw) => `${kw} ${pick(['Beats', 'Bars', 'Rhymes', 'Verse'])}`,
     () => `${pick(['Nova', 'Echo', 'Rico', 'Zane', 'Kira'])} ${pick(['Flow', 'Beats', 'Verse', 'Wave'])}`]),

  nameGen('band-name-generator', 'Band Name Generator', 'بینڈ نام جنریٹر (Band Name Generator)',
    'Generate band name ideas from a keyword.',
    ['band name ideas', 'music band names'], 'Midnight',
    [(kw) => `The ${kw} ${pick(['Hearts', 'Wolves', 'Echoes', 'Signals', 'Roses'])}`,
     (kw) => `${kw} ${pick(['Avenue', 'Static', 'Parade', 'Theory', 'Season'])}`,
     () => `${pick(ADJ)} ${pick(['Static', 'Harbour', 'Velvet', 'Compass', 'Lantern'])}`]),

  nameGen('book-title-generator', 'Book Title Generator', 'کتاب کا عنوان جنریٹر (Book Title)',
    'Generate book title ideas from your topic.',
    ['book title ideas', 'novel title generator'], 'Forgotten City',
    [(kw) => `The ${kw}`, (kw) => `${kw}: ${pick(['A Novel', 'A Story of Hope', 'The Beginning', 'Book One'])}`,
     (kw) => `${pick(['Beyond', 'Beneath', 'Inside', 'After'])} the ${kw}`,
     (kw) => `The Last ${kw}`]),

  mk('story-plot-generator', 'Story Plot Generator', 'کہانی پلاٹ جنریٹر (Story Plot)',
    'Generate a story plot outline with hero, goal, obstacle and twist.',
    ['story plot ideas', 'plot generator'],
    [keywordField('adventure', 'Genre')],
    ({ keyword }) => {
      const hero = pick(['a young mapmaker', 'a retired teacher', 'a street musician', 'a shy inventor', 'a night-shift nurse', 'a small-town baker']);
      const goal = pick(['find a missing sibling', 'save the family shop', 'win a life-changing competition', 'deliver a mysterious package', 'rebuild a broken friendship', 'protect a secret garden']);
      const obstacle = pick(['a rival who plays dirty', 'a storm that cuts off the town', 'a secret from the past', 'a deadline of three days', 'a map with a missing piece', 'a promise that cannot be broken']);
      const twist = pick(['the helper was the rival all along', 'the treasure was at home', 'the enemy becomes a friend', 'the letter was written by the hero', 'the town already knew the secret', 'the smallest character saves everyone']);
      return {
        formattedResult: `Genre: ${String(keyword).trim() || 'adventure'}\nHero: ${hero}\nGoal: to ${goal}\nObstacle: ${obstacle}\nTwist: ${twist}`,
        detailText: 'Run again for a new plot outline',
      };
    }),

  nameGen('team-name-generator', 'Team Name Generator', 'ٹیم نام جنریٹر (Team Name Generator)',
    'Generate team name ideas for sports, school or work.',
    ['team name ideas', 'group name generator'], 'Falcons',
    [(kw) => `${pick(ADJ)} ${kw}`, (kw) => `Team ${kw}`,
     (kw) => `${kw} ${pick(['United', 'Squad', 'Crew', 'Legends', 'Warriors'])}`]),

  nameGen('startup-name-generator', 'Startup Name Generator', 'اسٹارٹ اپ نام جنریٹر (Startup Name)',
    'Generate startup name ideas from your keyword.',
    ['startup name ideas', 'company name generator'], 'Pay',
    [(kw) => `${kw}${pick(['ly', 'hub', 'base', 'flow', 'stack', 'wise'])}`,
     (kw) => `${pick(['Get', 'Go', 'Try', 'Use'])}${kw.replace(/\s/g, '')}`,
     (kw) => `${pick(ADJ)}${kw.replace(/\s/g, '')}`]),

  nameGen('restaurant-name-generator', 'Restaurant Name Generator', 'ریسٹورنٹ نام جنریٹر (Restaurant Name)',
    'Generate restaurant and café name ideas.',
    ['restaurant name ideas', 'cafe name generator'], 'Spice',
    [(kw) => `The ${kw} ${pick(['Kitchen', 'Table', 'House', 'Corner', 'Garden'])}`,
     (kw) => `${kw} ${pick(['Bites', 'Flavours', 'Dastarkhwan', 'Café', 'Grill'])}`,
     () => `${pick(['Golden', 'Velvet', 'Amber', 'Olive', 'Saffron'])} ${pick(['Fork', 'Plate', 'Oven', 'Leaf', 'Spoon'])}`]),

  nameGen('podcast-name-generator', 'Podcast Name Generator', 'پوڈکاسٹ نام جنریٹر (Podcast Name)',
    'Generate podcast name ideas from your topic.',
    ['podcast name ideas'], 'Money',
    [(kw) => `${kw} ${pick(['Talks', 'Diaries', 'Sessions', 'Stories', 'Decoded'])}`,
     (kw) => `The ${kw} Podcast`,
     (kw) => `${pick(['Beyond', 'Inside', 'Real'])} ${kw}`]),

  mk('random-date-generator', 'Random Date Generator', 'بے ترتیب تاریخ جنریٹر (Random Date)',
    'Generate random dates between two years.',
    ['random date picker'],
    [{ name: 'from', labelEn: 'From year', labelUr: 'سال سے', kind: 'number', defaultValue: 2020 },
     { name: 'to', labelEn: 'To year', labelUr: 'سال تک', kind: 'number', defaultValue: 2026 },
     { name: 'count', labelEn: 'How many (1–20)', labelUr: 'کتنی', kind: 'number', defaultValue: 5 }],
    ({ from, to, count }) => {
      const f = Number(from); const t = Number(to); const n = Number(count);
      if (!Number.isInteger(f) || !Number.isInteger(t) || f < 1900 || t > 2200 || f > t) {
        throw new Error('Enter years from 1900 to 2200, with From not after To.');
      }
      if (!Number.isInteger(n) || n < 1 || n > 20) throw new Error('Count must be a whole number from 1 to 20.');
      const start = Date.UTC(f, 0, 1); const end = Date.UTC(t, 11, 31);
      const days = Math.floor((end - start) / 86400000);
      const dates = Array.from({ length: n }, () => {
        const d = new Date(start + randomInt(days + 1) * 86400000);
        return d.toISOString().slice(0, 10);
      });
      return { formattedResult: dates.join('\n'), detailText: `${n} random date(s) between ${f} and ${t}` };
    }),

  mk('random-emoji-generator', 'Random Emoji Generator', 'بے ترتیب ایموجی جنریٹر (Random Emoji)',
    'Generate a random set of emojis to copy.',
    ['random emoji picker'],
    [{ name: 'count', labelEn: 'How many (1–30)', labelUr: 'کتنے', kind: 'number', defaultValue: 10 }],
    ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 30) throw new Error('Count must be a whole number from 1 to 30.');
      const emojis = '😀😂😍🤩😎🥳🤔🙌👍🔥⭐🌙☀️🌈🍕🍔☕⚽🎸📱💻🚗✈️🏠❤️💡🎉🐶🐱🦄🌸'.match(/./gu) ?? [];
      const result = Array.from({ length: n }, () => pick(emojis)).join(' ');
      return { formattedResult: result, detailText: `${n} random emoji(s) — run again for more` };
    }),

  mk('random-team-generator', 'Random Team Generator', 'بے ترتیب ٹیم جنریٹر (Random Teams)',
    'Split a list of names into random balanced teams.',
    ['team splitter', 'random group generator'],
    [textField('Ali\nFatima\nHassan\nAyesha\nBilal\nNoor\nUsman\nHira'),
     { name: 'teams', labelEn: 'Number of teams (2–10)', labelUr: 'ٹیمیں', kind: 'number', defaultValue: 2 }],
    ({ text, teams }) => {
      const names = requireText(text, 'Names').split('\n').map((s) => s.trim()).filter(Boolean);
      const t = Number(teams);
      if (!Number.isInteger(t) || t < 2 || t > 10) throw new Error('Teams must be a whole number from 2 to 10.');
      if (names.length < t) throw new Error('Enter at least as many names as teams.');
      const groups: string[][] = Array.from({ length: t }, () => []);
      shuffle(names).forEach((name, i) => groups[i % t].push(name));
      return {
        formattedResult: groups.map((g, i) => `Team ${i + 1}: ${g.join(', ')}`).join('\n'),
        detailText: `${names.length} people into ${t} balanced teams`,
      };
    }),

  mk('random-order-generator', 'Random Order Generator', 'بے ترتیب ترتیب جنریٹر (Random Order)',
    'Shuffle a list into a random order — fair turns for everyone.',
    ['shuffle list', 'random order picker'],
    [textField('Ali\nFatima\nHassan\nAyesha\nBilal')],
    ({ text }) => {
      const items = requireText(text, 'List').split('\n').map((s) => s.trim()).filter(Boolean);
      if (items.length < 2) throw new Error('Enter at least two lines.');
      return {
        formattedResult: shuffle(items).map((item, i) => `${i + 1}. ${item}`).join('\n'),
        detailText: `${items.length} item(s) shuffled — run again for a new order`,
      };
    }),

  mk('spin-the-wheel', 'Spin the Wheel', 'وہیل گھمائیں (Spin the Wheel)',
    'Pick a random winner from your list of options.',
    ['wheel spinner', 'random winner picker'],
    [textField('Pizza\nBurger\nBiryani\nPasta\nSalad')],
    ({ text }) => {
      const options = requireText(text, 'Options').split('\n').map((s) => s.trim()).filter(Boolean);
      if (options.length < 2) throw new Error('Enter at least two options, one per line.');
      return {
        formattedResult: `🎡 ${pick(options)}`,
        detailText: `Picked fairly from ${options.length} options — spin again anytime`,
      };
    }),

  mk('card-draw-simulator', 'Card Draw Simulator', 'کارڈ ڈرا سمیولیٹر (Card Draw)',
    'Draw random playing cards from a shuffled 52-card deck.',
    ['draw a card', 'random playing card'],
    [{ name: 'count', labelEn: 'Cards to draw (1–10)', labelUr: 'کارڈ', kind: 'number', defaultValue: 5 }],
    ({ count }) => {
      const n = Number(count);
      if (!Number.isInteger(n) || n < 1 || n > 10) throw new Error('Cards must be a whole number from 1 to 10.');
      const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
      const suits = ['♠ Spades', '♥ Hearts', '♦ Diamonds', '♣ Clubs'];
      const deck = suits.flatMap((suit) => ranks.map((rank) => `${rank} of ${suit}`));
      return {
        formattedResult: shuffle(deck).slice(0, n).join('\n'),
        detailText: `${n} card(s) drawn without replacement from 52`,
      };
    }),

  mk('motivational-quote-generator', 'Motivational Quote Generator', 'حوصلہ افزائی اقتباس (Motivational Quote)',
    'Get a motivational quote to start your day.',
    ['motivational quotes', 'inspirational quote'],
    [keywordField('success', 'Topic')],
    () => {
      const quotes = [
        'Small steps every day beat big plans someday.',
        'Discipline is choosing what you want most over what you want now.',
        'You do not need to be perfect; you need to be consistent.',
        'Hard days build the strength that easy days never will.',
        'Start where you are. Use what you have. Do what you can.',
        'Progress is quiet. Keep going and let results speak.',
        'The best time to plant a tree was years ago; the second best time is today.',
        'Fear grows in waiting. Courage grows in starting.',
        'Your future self is watching you right now through memories.',
        'Done is better than perfect, and started is better than done.',
      ];
      return { formattedResult: pick(quotes), detailText: 'Original quote — run again for another' };
    }),

  mk('funny-quote-generator', 'Funny Quote Generator', 'مزاحیہ اقتباس (Funny Quote)',
    'Get a light funny quote to share.',
    ['funny quotes', 'hilarious one liners'],
    [keywordField('monday', 'Topic')],
    () => {
      const quotes = [
        'I am not lazy; I am on energy-saving mode.',
        'My bed and I have a special relationship. We are perfect for each other.',
        'Coffee: because adulting is hard.',
        'I put the "pro" in procrastinate.',
        'Exercise? I thought you said extra fries.',
        'My wallet is like an onion. Opening it makes me cry.',
        'I am not arguing; I am just explaining why I am right.',
        'Sleep is my favourite hobby, and I am very dedicated.',
        'Why be moody when you can shake your booty?',
        'I followed my heart and it led me to the fridge.',
      ];
      return { formattedResult: pick(quotes), detailText: 'Run again for another one' };
    }),

  mk('birthday-wish-generator', 'Birthday Wish Generator', 'سالگرہ کی مبارکباد (Birthday Wish)',
    'Generate birthday wishes with the person’s name.',
    ['birthday wishes', 'happy birthday message'],
    [keywordField('Ayesha', 'Name')],
    ({ keyword }) => {
      const name = titled(keyword);
      const wishes = [
        `Happy birthday, ${name}! May your year be filled with health, laughter and success.`,
        `Many many happy returns of the day, ${name}! Keep shining brighter every year.`,
        `Dear ${name}, wishing you a birthday as wonderful as you are. Enjoy your special day!`,
        `Happy birthday ${name}! May all your dreams find their way to you this year.`,
        `Cheers to you, ${name}! Another year wiser, kinder and more amazing.`,
      ];
      return { formattedResult: picks(wishes, 3).join('\n\n'), detailText: '3 wishes — run again for more' };
    }),

  mk('cover-letter-generator', 'Cover Letter Generator', 'کور لیٹر جنریٹر (Cover Letter)',
    'Generate a job cover letter from your details.',
    ['cover letter format', 'job application letter'],
    [{ name: 'name', labelEn: 'Your name', labelUr: 'آپ کا نام', kind: 'text', defaultValue: 'Zainab Fatima' },
     { name: 'role', labelEn: 'Job you want', labelUr: 'نوکری', kind: 'text', defaultValue: 'Web Developer' },
     { name: 'company', labelEn: 'Company name', labelUr: 'کمپنی', kind: 'text', defaultValue: 'Example Company' },
     { name: 'skill', labelEn: 'Your strongest skill', labelUr: 'مہارت', kind: 'text', defaultValue: 'building fast, mobile-friendly websites' }],
    ({ name, role, company, skill }) => {
      const result = [
        'Dear Hiring Manager,',
        '',
        `I am excited to apply for the ${role} position at ${company}. With experience in ${skill}, I believe I can contribute real value to your team from day one.`,
        '',
        'In my previous work I have focused on quality, clear communication and meeting deadlines. I would welcome the chance to discuss how my skills match your needs.',
        '',
        'Thank you for your time and consideration. I look forward to your reply.',
        '',
        'Sincerely,',
        String(name),
      ].join('\n');
      return { formattedResult: result, detailText: 'Personalise with your real experience before sending' };
    }),

  mk('email-subject-generator', 'Email Subject Generator', 'ای میل موضوع جنریٹر (Email Subject)',
    'Generate email subject line ideas for your topic.',
    ['email subject lines', 'subject line ideas'],
    [keywordField('50% off sale', 'Email topic')],
    ({ keyword }) => {
      const topic = titled(keyword);
      const ideas = [
        `${topic} — do not miss out`,
        `Last chance: ${topic}`,
        `You asked, we listened: ${topic}`,
        `${topic} starts today`,
        `Quick question about ${topic.toLowerCase()}`,
        `New: ${topic} for you`,
        `${topic} (limited time)`,
        `Your ${topic.toLowerCase()} update is here`,
      ];
      return { formattedResult: picks(ideas, 6).join('\n'), detailText: '6 subject lines — keep under 50 characters where possible' };
    }),

  mk('mission-statement-generator', 'Mission Statement Generator', 'مشن اسٹیٹمنٹ جنریٹر (Mission Statement)',
    'Generate mission statement ideas for your business.',
    ['mission statement examples', 'company mission'],
    [keywordField('small businesses', 'Who you serve'),
     { name: 'offer', labelEn: 'What you offer', labelUr: 'آپ کیا دیتے ہیں', kind: 'text', defaultValue: 'affordable websites' }],
    ({ keyword, offer }) => {
      const who = String(keyword).trim(); const what = String(offer).trim();
      if (!who || !what) throw new Error('Enter who you serve and what you offer.');
      const ideas = [
        `We help ${who} grow with ${what} that are simple, honest and built to last.`,
        `Our mission is to give ${who} access to ${what} without confusion or hidden costs.`,
        `We exist so ${who} can succeed online through ${what} and genuine support.`,
        `Every day, we work to make ${what} easy and affordable for ${who}.`,
      ];
      return { formattedResult: picks(ideas, 3).join('\n\n'), detailText: '3 mission ideas — choose and refine in your own words' };
    }),
];
