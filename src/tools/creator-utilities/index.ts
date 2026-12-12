import { creatorMega } from '../mega-depth/specs.ts';
import { creatorMega3 } from '../mega-depth/specs3.ts';
import { tools as batch2Tools } from './batch2.ts';
import { createTextTool, CREATOR_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';

// Step 72 mega expansion — 25 Creator & Social tools from verified CSV.
// Pattern-based generators state their limits; pickers use crypto RNG.
// Browser-only (0 bytes uploaded), no new dependency (lightweight for SEO).
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (Creator)`, summaryEn,
    summaryUr: 'براؤزر میں مفت کریئیٹر ٹول — کچھ بھی اپلوڈ نہیں ہوتا۔',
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
const lines = (v: string | number) => String(v ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((w) => w.length > 2);
const tags = (s: string, max = 15) => Array.from(new Set(words(s))).slice(0, max).map((w) => `#${w.replace(/-/g, '')}`).join(' ');
// Crypto RNG with rejection sampling — no modulo bias.
function randBelow(n: number): number {
  const limit = Math.floor(0x100000000 / n) * n;
  const buf = new Uint32Array(1);
  do { crypto.getRandomValues(buf); } while (buf[0] >= limit);
  return buf[0] % n;
}
function pickWinners(entries: string[], count: number): string[] {
  const pool = [...entries];
  const winners: string[] = [];
  while (winners.length < count && pool.length) {
    winners.push(pool.splice(randBelow(pool.length), 1)[0]);
  }
  return winners;
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const specs: TextToolSpec[] = [
  mk('bio-generator', 'Bio Generator', 'Social bio options from your name, niche and city, with character counts.', ['bio generator', 'instagram bio', 'bio banao'],
    [t('name', 'Your name / brand', 'Zainab Fatima'), t('niche', 'What you do', 'Websites and AI tools'), t('city', 'City (optional)', '')],
    ({ name, niche, city }) => {
      const n = req(name, 'Name'), ni = req(niche, 'What you do'), c = String(city ?? '').trim();
      const bios = [
        `${n} | ${cap(ni)}${c ? ` | ${c}` : ''}`,
        `${cap(ni)} — simple, honest, useful${c ? ` · ${c}` : ''}`,
        `Helping you with ${ni.toLowerCase()}${c ? ` from ${c}` : ''} · DM to start`,
        `${n} · ${cap(ni)} · New post every week`,
      ];
      return out(bios.map((b, i) => `${i + 1}. ${b} (${b.length} chars)`).join('\n'), 'Instagram bios allow 150 characters; keep one clear niche and one call to action');
    }, 'template bios with character counts'),
  mk('tweet-formatter', 'Tweet Formatter', 'Split long text into a numbered X/Twitter thread under 280 characters each.', ['tweet formatter', 'thread maker', 'tweet thread'],
    [ta('text', 'Your long text', 'Most people post and hope. The creators who grow do three things: they hook in the first line, they teach one clear thing, and they end with a question. Do that every day for thirty days and watch what changes.')],
    ({ text }) => {
      const s = req(text, 'Text').replace(/\s+/g, ' ');
      const chunks: string[] = [];
      let rest = s;
      while (rest.length > 270) {
        let cut = rest.lastIndexOf(' ', 270);
        if (cut < 100) cut = 270;
        chunks.push(rest.slice(0, cut).trim());
        rest = rest.slice(cut).trim();
      }
      if (rest) chunks.push(rest);
      return out(chunks.map((c, i) => `${i + 1}/${chunks.length} ${c}`).join('\n\n'), `${chunks.length} post(s), each under 280 characters including the counter`);
    }, 'word-boundary split at 270 chars + counter'),
  mk('instagram-caption-generator', 'Instagram Caption Generator', 'Caption options with hook, value line, call to action and hashtags.', ['instagram caption generator', 'caption banao', 'insta caption'],
    [t('topic', 'Post topic', 'How I built a website in one day'), t('niche', 'Your niche', 'web design')],
    ({ topic, niche }) => {
      const tp = req(topic, 'Topic'), ni = req(niche, 'Niche');
      const caps = [
        `${cap(tp)} — and it was easier than you think.\nSave this for later and follow for more ${ni} tips.\n${tags(`${tp} ${ni}`)}`,
        `Stop scrolling. ${cap(tp)}.\nComment START and I will send the steps.\n${tags(`${ni} ${tp}`)}`,
        `Nobody tells you this about ${ni}: ${tp.toLowerCase()}.\nShare it with someone who needs it.\n${tags(`${tp} tips ${ni}`)}`,
      ];
      return out(caps.join('\n\n— — —\n\n'), 'Edit in your own voice; Instagram allows up to 30 hashtags — fewer, relevant ones usually work better');
    }, 'hook + value + CTA + topic hashtags'),
  mk('tiktok-caption-generator', 'TikTok Caption Generator', 'Short TikTok captions with hook and hashtags.', ['tiktok caption generator', 'tiktok caption'],
    [t('topic', 'Video topic', '3 AI tools nobody talks about')],
    ({ topic }) => {
      const tp = req(topic, 'Topic');
      return out([
        `${cap(tp)} 👀 watch till the end ${tags(tp, 8)}`,
        `POV: you finally learn ${tp.toLowerCase()} ${tags(`${tp} fyp`, 8)}`,
        `Part 1: ${tp.toLowerCase()} — follow for part 2 ${tags(tp, 8)}`,
      ].join('\n\n'), 'Keep the hook in the first words; captions are cut off in feed');
    }, 'short hook captions + hashtags'),
  mk('youtube-title-generator', 'YouTube Title Generator', 'Clickable YouTube title options under 60 characters where possible.', ['youtube title generator', 'video title banao'],
    [t('topic', 'Video topic', 'build a website with AI')],
    ({ topic }) => {
      const tp = req(topic, 'Topic').toLowerCase();
      const titles = [
        `How to ${tp} (Step by Step)`,
        `I Tried to ${cap(tp)} — Honest Result`,
        `7 Mistakes When You ${cap(tp)}`,
        `${cap(tp)} for Beginners (Full Guide)`,
        `Stop Doing This: ${cap(tp)} the Right Way`,
        `${cap(tp)} in 10 Minutes`,
      ];
      return out(titles.map((x, i) => `${i + 1}. ${x} (${x.length} chars)`).join('\n'), 'Titles under ~60 characters avoid truncation in search results');
    }, 'proven title patterns with length check'),
  mk('youtube-description-generator', 'YouTube Description Generator', 'Video description with hook, chapters placeholder and hashtags.', ['youtube description generator'],
    [t('topic', 'Video topic', 'build a website with AI'), t('channel', 'Channel name', 'Build With Zainab')],
    ({ topic, channel }) => {
      const tp = req(topic, 'Topic'), ch = req(channel, 'Channel name');
      return out(
        `${cap(tp)} — full step-by-step guide for beginners.\n\nIn this video you will learn exactly how to ${tp.toLowerCase()}, what to avoid, and how to finish fast.\n\n⏱ Chapters\n00:00 Intro\n00:30 The problem\n02:00 Step by step\n08:00 Final result\n\nSubscribe to ${ch} for weekly tutorials.\n\n${tags(tp, 10)}`,
        'Replace chapter times with your real timestamps; first two lines show in search');
    }, 'hook + chapters + CTA + hashtags'),
  mk('youtube-tag-generator', 'YouTube Tag Generator', 'Tag list from your topic, within the 500-character tag limit.', ['youtube tag generator', 'video tags'],
    [t('topic', 'Video topic', 'build a website with AI')],
    ({ topic }) => {
      const tp = req(topic, 'Topic').toLowerCase();
      const w = words(tp);
      const list = Array.from(new Set([tp, `${tp} tutorial`, `${tp} for beginners`, `how to ${tp}`, ...w, w.join(' '), `${w[0] ?? ''} tips`, `${w[0] ?? ''} guide`].filter(Boolean)));
      let joined = '';
      const kept: string[] = [];
      for (const tag of list) {
        if ((joined + tag).length > 480) break;
        kept.push(tag); joined += `${tag}, `;
      }
      return out(kept.join(', '), `${kept.length} tags, ${joined.length} of 500 characters used`);
    }, 'topic phrases + keywords, 500-char cap'),
  mk('engagement-rate-calculator', 'Engagement Rate Calculator', 'Engagement rate by followers and by reach.', ['engagement rate calculator', 'engagement calculator'],
    [f('followers', 'Followers', 10000), f('likes', 'Likes', 450), f('comments', 'Comments', 60), f('shares', 'Shares + saves', 40), f('reach', 'Reach (0 if unknown)', 8000)],
    ({ followers, likes, comments, shares, reach }) => {
      const fol = pos(followers, 'Followers'), eng = nonNeg(likes, 'Likes') + nonNeg(comments, 'Comments') + nonNeg(shares, 'Shares');
      const reachN = nonNeg(reach, 'Reach');
      return out(
        `Total engagement = ${r(eng)}\nBy followers = ${r(eng / fol * 100)} %${reachN > 0 ? `\nBy reach = ${r(eng / reachN * 100)} %` : ''}`,
        'Rough guide: under 1% low, 1–3% average, 3–6% good, above 6% excellent (varies by platform)');
    }, 'engagement ÷ followers (and ÷ reach) × 100'),
  mk('comment-picker', 'Comment Picker', 'Pick random winners from pasted comments, duplicates removed.', ['comment picker', 'random comment picker', 'winner picker'],
    [ta('comments', 'Comments (one per line, name or name: comment)', 'Ali: done\nSara: joined\nAli: done again\nUsman: yes\nFatima: in'), f('winners', 'Number of winners', 1)],
    ({ comments, winners }) => {
      const names = lines(comments).map((l) => l.split(':')[0].trim()).filter(Boolean);
      const unique = Array.from(new Set(names.map((n) => n.toLowerCase()))).map((n) => names.find((x) => x.toLowerCase() === n) as string);
      const count = Math.floor(pos(winners, 'Winners', 1000));
      if (!unique.length) throw new Error('Paste at least one comment first.');
      if (count > unique.length) throw new Error(`Only ${unique.length} unique commenter(s) — winners cannot exceed that.`);
      const won = pickWinners(unique, count);
      return out(`🏆 Winner${count > 1 ? 's' : ''}: ${won.join(', ')}`, `${unique.length} unique commenters from ${names.length} comments; crypto-random, duplicates removed`);
    }, 'dedupe names + crypto-random pick'),
  mk('giveaway-picker', 'Giveaway Picker', 'Fair giveaway draw from entries with optional extra entries per person.', ['giveaway picker', 'giveaway winner', 'qura andazi'],
    [ta('entries', 'Entries (one per line; repeat a name for extra entries)', 'Ali\nSara\nSara\nUsman\nFatima\nHassan'), f('winners', 'Number of winners', 2)],
    ({ entries, winners }) => {
      const pool = lines(entries);
      const count = Math.floor(pos(winners, 'Winners', 1000));
      const unique = new Set(pool.map((n) => n.toLowerCase()));
      if (!pool.length) throw new Error('Paste at least one entry first.');
      if (count > unique.size) throw new Error(`Only ${unique.size} unique entrant(s) — winners cannot exceed that.`);
      const won: string[] = [];
      const rest = [...pool];
      while (won.length < count) {
        const name = rest[randBelow(rest.length)];
        if (!won.some((w) => w.toLowerCase() === name.toLowerCase())) won.push(name);
        for (let i = rest.length - 1; i >= 0; i--) if (rest[i].toLowerCase() === name.toLowerCase()) rest.splice(i, 1);
      }
      return out(`🎉 Winner${count > 1 ? 's' : ''}: ${won.join(', ')}`, `${pool.length} entries, ${unique.size} unique people; repeated names = extra chances, nobody wins twice`);
    }, 'weighted entries + crypto-random draw'),
  mk('instagram-grid-planner', 'Instagram Grid Planner', 'Plan your next 9 posts in a 3×3 grid order with content pillars.', ['instagram grid planner', 'grid planner'],
    [ta('ideas', 'Post ideas (one per line)', 'AI tool demo\nWebsite before/after\nSMM tip\nBehind the scenes\nClient result\nTutorial\nMyth vs fact\nQ and A\nOffer post')],
    ({ ideas }) => {
      const list = lines(ideas);
      if (list.length < 3) throw new Error('Add at least 3 post ideas, one per line.');
      const nine = [...list];
      while (nine.length < 9) nine.push('(idea needed)');
      const rows = [0, 1, 2].map((row) => nine.slice(row * 3, row * 3 + 3).map((x) => x.slice(0, 22).padEnd(22)).join(' | '));
      return out(rows.join('\n'), 'Post bottom-right first so the grid reads top-left to bottom-right when published in reverse');
    }, '3×3 grid layout of next 9 posts'),
  mk('linkedin-post-formatter', 'LinkedIn Post Formatter', 'Format a post with hook line, spacing and hashtags for LinkedIn.', ['linkedin post formatter', 'linkedin post'],
    [ta('text', 'Your post text', 'I built a full website with AI tools this week. The hard part was not the code. It was knowing what the client actually needed. Talk first, build second.')],
    ({ text }) => {
      const s = req(text, 'Text');
      const sentences = s.replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(Boolean);
      const body = sentences.map((x, i) => (i === 0 ? x : `\n${x}`)).join('\n');
      return out(`${body}\n\n${tags(s, 5)}`, 'First line is the hook — LinkedIn cuts after ~2 lines with “see more”');
    }, 'hook line + spaced sentences + 5 hashtags'),
  mk('linkedin-headline-generator', 'LinkedIn Headline Generator', 'Headline options within the 220-character limit.', ['linkedin headline generator'],
    [t('role', 'Your role', 'Web Developer'), t('skill', 'Main skill / result', 'business websites that bring customers')],
    ({ role, skill }) => {
      const ro = req(role, 'Role'), sk = req(skill, 'Skill');
      const heads = [
        `${ro} | I build ${sk}`,
        `${ro} helping businesses grow online | ${cap(sk)}`,
        `${cap(sk)} | ${ro} | DM to work together`,
      ];
      return out(heads.map((h, i) => `${i + 1}. ${h} (${h.length}/220)`).join('\n'), 'Role + result + call to action beats job title alone');
    }, 'role + outcome headline patterns'),
  mk('facebook-post-formatter', 'Facebook Post Formatter', 'Readable Facebook post with short paragraphs and a question ending.', ['facebook post formatter'],
    [ta('text', 'Your post text', 'Your business page is losing customers. When prices are hidden, people leave. Put services, prices and a WhatsApp button on one clear page.')],
    ({ text }) => {
      const s = req(text, 'Text').replace(/\s+/g, ' ');
      const sentences = s.split(/(?<=[.!?])\s+/).filter(Boolean);
      const paras: string[] = [];
      for (let i = 0; i < sentences.length; i += 2) paras.push(sentences.slice(i, i + 2).join(' '));
      return out(`${paras.join('\n\n')}\n\nWhat do you think? 👇`, 'Short paragraphs and a question ending lift comments');
    }, 'two-sentence paragraphs + question CTA'),
  mk('x-thread-maker', 'X Thread Maker', 'Turn points into a numbered X thread, one point per post.', ['x thread maker', 'twitter thread generator'],
    [ta('points', 'Points (one per line)', 'Hook in the first line\nTeach one clear thing\nShow proof on screen\nEnd with a question')],
    ({ points }) => {
      const list = lines(points);
      if (!list.length) throw new Error('Add at least one point, one per line.');
      const posts = list.map((p, i) => `${i + 1}/${list.length} ${p}`);
      const over = posts.filter((p) => p.length > 280).length;
      return out(posts.join('\n\n'), over ? `${over} post(s) over 280 characters — shorten them` : 'All posts within 280 characters');
    }, 'one point per numbered post'),
  mk('x-character-counter', 'X Character Counter', 'Count characters the X way: URLs count as 23, emoji as 2.', ['x character counter', 'tweet character counter'],
    [ta('text', 'Your post', 'New tutorial is live https://example.com/very/long/link/here check it out 🚀')],
    ({ text }) => {
      const s = String(text ?? '');
      const urls = s.match(/https?:\/\/\S+/g) ?? [];
      let count = [...s.replace(/https?:\/\/\S+/g, '')].length + urls.length * 23;
      count += (s.match(/\p{Extended_Pictographic}/gu) ?? []).length; // emoji ≈ 2 units
      return out(`${count} / 280 characters\n${count <= 280 ? `${280 - count} left` : `${count - 280} over the limit`}`, 'URLs count as 23 characters on X regardless of length; emoji count double');
    }, 'X weighted count: URL=23, emoji=2'),
  mk('snapchat-caption-maker', 'Snapchat Caption Maker', 'Short punchy Snapchat captions from your moment.', ['snapchat caption maker', 'snap caption'],
    [t('moment', 'The moment', 'late night coding session')],
    ({ moment }) => {
      const m = req(moment, 'Moment').toLowerCase();
      return out([`${cap(m)} ✨`, `POV: ${m} 😌`, `No sleep club: ${m} 🌙`, `${cap(m)} — send streaks 🔥`].join('\n'), 'Short beats long on Snapchat; keep it under one line');
    }, 'one-line caption patterns'),
  mk('twitch-title-generator', 'Twitch Title Generator', 'Stream title options with category and hook.', ['twitch title generator', 'stream title'],
    [t('game', 'Game / category', 'Valorant'), t('goal', 'Stream goal', 'road to Diamond')],
    ({ game, goal }) => {
      const g = req(game, 'Game'), go = req(goal, 'Goal');
      return out([`🔴 ${g} — ${cap(go)} | !discord`, `${cap(go)} grind 🔥 ${g} ranked`, `New ${g} player? Start here | ${go}`].join('\n'), 'Put the goal first — viewers scan titles fast');
    }, 'goal-first stream titles'),
  mk('discord-text-formatter', 'Discord Text Formatter', 'Discord markdown: bold, italic, spoiler, code block and quote.', ['discord text formatter', 'discord markdown'],
    [ta('text', 'Your message', 'Game night at 9pm, bring your squad')],
    ({ text }) => {
      const s = req(text, 'Text');
      return out(`**${s}**\n*${s}*\n||${s}||\n> ${s}\n\`\`\`\n${s}\n\`\`\``, 'Bold, italic, spoiler (click to reveal), quote and code block versions');
    }, 'Discord markdown variants'),
  mk('reddit-title-generator', 'Reddit Title Generator', 'Reddit post titles that invite discussion, not clicks.', ['reddit title generator'],
    [t('topic', 'Post topic', 'I built 100 tools in my browser')],
    ({ topic }) => {
      const tp = req(topic, 'Topic');
      return out([tp, `${tp} — what would you add?`, `Honest question: ${tp.toLowerCase()}, is it worth it?`, `[Discussion] ${tp}`].join('\n'), 'Reddit rewards genuine questions; avoid clickbait and self-promo tone');
    }, 'discussion-first title patterns'),
  mk('blog-title-generator', 'Blog Title Generator', 'Blog headline options with numbers, questions and how-tos.', ['blog title generator', 'headline generator'],
    [t('topic', 'Blog topic', 'start a small business website')],
    ({ topic }) => {
      const tp = req(topic, 'Topic').toLowerCase();
      return out([
        `How to ${tp}: A Beginner's Guide`,
        `9 Things Nobody Tells You About ${cap(tp)}`,
        `The Complete Checklist to ${cap(tp)}`,
        `${cap(tp)}: What Works in 2026`,
        `Why Most People Fail to ${cap(tp)} (And How Not To)`,
      ].join('\n'), 'Specific numbers and clear benefit beat clever wordplay for search');
    }, 'headline patterns for search + clicks'),
  mk('blog-idea-generator', 'Blog Idea Generator', 'A month of blog ideas from one niche.', ['blog idea generator', 'content ideas'],
    [t('niche', 'Your niche', 'AI tools for students')],
    ({ niche }) => {
      const ni = req(niche, 'Niche').toLowerCase();
      const ideas = [
        `Beginner's guide to ${ni}`, `10 mistakes in ${ni}`, `${cap(ni)}: tools compared`,
        `How I use ${ni} every day`, `${cap(ni)} on a small budget`, `Myths about ${ni}`,
        `${cap(ni)} checklist`, `Case study: results with ${ni}`, `${cap(ni)} FAQ answered`,
        `Free resources for ${ni}`, `${cap(ni)} trends to watch`, `Step-by-step: first win with ${ni}`,
      ];
      return out(ideas.map((x, i) => `${i + 1}. ${x}`).join('\n'), 'Mix guides, mistakes, comparisons and case studies — one idea per week is plenty');
    }, '12 content angles from one niche'),
  mk('viral-hook-generator', 'Viral Hook Generator', 'First-2-seconds hooks for reels and shorts.', ['viral hook generator', 'hook generator', 'reel hook'],
    [t('topic', 'Video topic', 'your reel gets no views')],
    ({ topic }) => {
      const tp = req(topic, 'Topic').toLowerCase();
      return out([
        `Stop. If ${tp}, watch this.`,
        `Nobody talks about why ${tp}.`,
        `I fixed it in 2 seconds — ${tp} no more.`,
        `3 reasons ${tp} (number 2 is the killer).`,
        `POV: ${tp}, then you learn this.`,
      ].join('\n'), 'Say the hook out loud in the first 2 seconds and show the result on screen');
    }, 'curiosity + problem + promise hooks'),
  mk('call-to-action-generator', 'Call-to-Action Generator', 'CTA lines for posts, videos and pages.', ['call to action generator', 'cta generator'],
    [t('offer', 'What you offer', 'free hook pack'), t('action', 'Action word', 'comment HOOK')],
    ({ offer, action }) => {
      const o = req(offer, 'Offer'), a = req(action, 'Action');
      return out([
        `Want the ${o}? Just ${a} and I will send it.`,
        `${cap(a)} — the ${o} is free today.`,
        `Save this, then ${a} for the ${o}.`,
        `Follow + ${a} = ${o} in your inbox.`,
      ].join('\n'), 'One CTA per post; two actions means zero actions');
    }, 'single-action CTA patterns'),
  mk('emoji-keyboard', 'Emoji Keyboard', 'Copy-ready emoji sets by mood and topic.', ['emoji keyboard', 'emoji copy paste'],
    [t('mood', 'Mood / topic (happy, love, fire, work, food, travel)', 'happy')],
    ({ mood }) => {
      const sets: Record<string, string> = {
        happy: '😀 😄 😁 😆 😊 🙂 😍 🤩 🥳 😎',
        love: '❤️ 🧡 💛 💚 💙 💜 🖤 🤍 💖 💕',
        fire: '🔥 💥 ⚡ ✨ 🌟 💯 🚀 🎯 🏆 👑',
        work: '💻 📱 📊 📈 📝 💼 🎯 ✅ 📌 🗂️',
        food: '🍕 🍔 🍟 🌮 🍜 🍰 🍩 ☕ 🧋 🍓',
        travel: '✈️ 🚗 🚆 🏖️ 🏔️ 🗺️ 📸 🎒 🌍 🧳',
      };
      const key = req(mood, 'Mood').toLowerCase();
      const set = sets[key];
      if (!set) throw new Error(`Pick one of: ${Object.keys(sets).join(', ')}.`);
      return out(set, 'Tap, copy, paste anywhere — these are plain Unicode emoji');
    }, 'curated Unicode emoji sets'),
];

export const tools = [...specs.map((spec) => createTextTool(spec, {
  slug: 'creator-utilities', categoryId: 'cat-creator-utilities',
  filterGroup: 'creator-utilities', categoryName: CREATOR_UTILITIES_CATEGORY,
})), ...batch2Tools, ...[...creatorMega, ...creatorMega3].map((spec) => createTextTool(spec, {
  slug: 'creator-utilities', categoryId: 'cat-creator-utilities',
  filterGroup: 'creator-utilities', categoryName: CREATOR_UTILITIES_CATEGORY,
}))];
export default tools;
