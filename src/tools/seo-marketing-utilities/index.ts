import { tools as batch2Tools } from './batch2.ts';
import { securityDepth8 } from '../calculator-depth/specs8.ts';
import { marketingMega } from '../mega-depth/specs2.ts';
import { marketingMega3 } from '../mega-depth/specs3.ts';
import { marketingDepth4 } from '../calculator-depth/specs4.ts';
import { marketingDepth5 } from '../calculator-depth/specs5.ts';
import { createTextTool, SEO_MARKETING_UTILITIES_CATEGORY, type TextToolSpec } from '../text-utilities/template.ts';

// Step 72 mega expansion — 25 SEO & Marketing tools from verified CSV.
// Checkers analyse pasted HTML/XML only (no fetching — stated in-tool),
// generators are pattern-based. Browser-only, no new dependency.
type Compute = TextToolSpec['compute'];
type Field = TextToolSpec['fields'][number];
function mk(slug: string, titleEn: string, summaryEn: string, keywords: string[], fields: Field[], compute: Compute, methodText: string): TextToolSpec {
  return { slug, titleEn, titleUr: `${titleEn} (SEO)`, summaryEn,
    summaryUr: 'براؤزر میں مفت ایس ای او/مارکیٹنگ ٹول — کچھ بھی اپلوڈ نہیں ہوتا۔',
    methodText, keywords, fields, compute };
}
const t = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'text', defaultValue: def });
const ta = (name: string, label: string, def: string): Field =>
  ({ name, labelEn: label, labelUr: label, kind: 'textarea', defaultValue: def });
const out = (formattedResult: string, detailText: string) => ({ formattedResult, detailText });
function req(v: string | number, label: string): string {
  const s = String(v ?? '').trim();
  if (!s) throw new Error(`Enter ${label.toLowerCase()} first.`);
  return s;
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((w) => w.length > 2);
const attrs = (html: string, tag: string) =>
  Array.from(html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, 'gi'))).map((m) => m[0]);
const attr = (tagHtml: string, name: string) =>
  tagHtml.match(new RegExp(`${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1] ?? tagHtml.match(new RegExp(`${name}\\s*=\\s*'([^']*)'`, 'i'))?.[1] ?? '';
const SAMPLE_HTML = '<html><head><title>My Page</title><link rel="canonical" href="https://example.com/page">\n<meta property="og:title" content="My Page">\n<meta property="og:description" content="A useful page">\n<meta property="og:image" content="https://example.com/cover.jpg">\n<meta name="twitter:card" content="summary_large_image"></head>\n<body><h1>Hello</h1><img src="a.jpg" alt="Team photo"><img src="b.jpg">\n<a href="/about">About us</a> <a href="https://other.com">External</a> <a href="/pricing">click here</a></body></html>';
const SAMPLE_SITEMAP = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n<url><loc>https://example.com/</loc><lastmod>2026-12-01</lastmod></url>\n<url><loc>https://example.com/about</loc></url>\n</urlset>';

const specs: TextToolSpec[] = [
  mk('sitemap-checker', 'Sitemap Checker', 'Check pasted sitemap XML: URL count, duplicates, missing loc/lastmod.', ['sitemap checker', 'sitemap validator'],
    [ta('xml', 'Paste sitemap XML', SAMPLE_SITEMAP)],
    ({ xml }) => {
      const s = req(xml, 'Sitemap XML');
      const locs = Array.from(s.matchAll(/<loc>([^<]+)<\/loc>/gi)).map((m) => m[1].trim());
      if (!locs.length) throw new Error('No <loc> URLs found — paste a real sitemap.xml.');
      const dupes = locs.length - new Set(locs).size;
      const bad = locs.filter((u) => !/^https?:\/\//i.test(u));
      const lastmods = (s.match(/<lastmod>/gi) ?? []).length;
      return out(
        `URLs found: ${locs.length}\nDuplicates: ${dupes}\nNon-absolute URLs: ${bad.length}${bad.length ? ` (${bad.slice(0, 3).join(', ')})` : ''}\nWith lastmod: ${lastmods}/${locs.length}`,
        'Analyses pasted XML only — it does not fetch your live sitemap. Limit is 50,000 URLs per file');
    }, 'parse <loc> entries from pasted XML'),
  mk('open-graph-preview', 'Open Graph Preview', 'Preview how your page looks when shared, from pasted HTML meta tags.', ['open graph preview', 'og preview', 'og tags checker'],
    [ta('html', 'Paste page HTML (head section is enough)', SAMPLE_HTML)],
    ({ html }) => {
      const s = req(html, 'HTML');
      const metas = attrs(s, 'meta');
      const get = (prop: string) => metas.map((m) => (attr(m, 'property') === prop || attr(m, 'name') === prop ? attr(m, 'content') : '')).find(Boolean) ?? '';
      const title = get('og:title') || s.match(/<title>([^<]*)<\/title>/i)?.[1] || '(no og:title)';
      const desc = get('og:description') || '(no og:description)';
      const img = get('og:image') || '(no og:image — shares will have no picture)';
      return out(`🖼 ${img}\n${title}\n${desc}`, 'Reads pasted HTML only. Missing og:image is the most common share-preview problem');
    }, 'extract og:title/description/image from pasted HTML'),
  mk('twitter-card-preview', 'Twitter Card Preview', 'Check Twitter/X card meta tags in pasted HTML.', ['twitter card preview', 'twitter card checker'],
    [ta('html', 'Paste page HTML', SAMPLE_HTML)],
    ({ html }) => {
      const s = req(html, 'HTML');
      const metas = attrs(s, 'meta');
      const get = (name: string) => metas.map((m) => (attr(m, 'name') === name || attr(m, 'property') === name ? attr(m, 'content') : '')).find(Boolean) ?? '';
      const card = get('twitter:card'), title = get('twitter:title') || get('og:title'), img = get('twitter:image') || get('og:image');
      const missing = [!card && 'twitter:card', !title && 'twitter:title (or og:title)', !img && 'twitter:image (or og:image)'].filter(Boolean);
      return out(
        `Card type: ${card || '(missing)'}\nTitle: ${title || '(missing)'}\nImage: ${img || '(missing)'}`,
        missing.length ? `Missing: ${missing.join(', ')}` : 'All key card tags present in the pasted HTML');
    }, 'extract twitter:* meta from pasted HTML'),
  mk('canonical-url-checker', 'Canonical URL Checker', 'Find the canonical link in pasted HTML and flag problems.', ['canonical checker', 'canonical url checker'],
    [ta('html', 'Paste page HTML', SAMPLE_HTML)],
    ({ html }) => {
      const s = req(html, 'HTML');
      const links = attrs(s, 'link').filter((l) => /rel\s*=\s*["']canonical["']/i.test(l));
      if (!links.length) return out('No canonical tag found.', 'Add <link rel="canonical" href="https://yoursite.com/this-page"> to the head');
      const hrefs = links.map((l) => attr(l, 'href'));
      const issues = [
        links.length > 1 && `${links.length} canonical tags (only one allowed)`,
        hrefs.some((h) => !/^https?:\/\//i.test(h)) && 'canonical is not an absolute URL',
      ].filter(Boolean);
      return out(`Canonical: ${hrefs.join('\n')}`, issues.length ? `Problems: ${issues.join('; ')}` : 'One absolute canonical tag — good');
    }, 'find rel=canonical in pasted HTML'),
  mk('image-alt-text-checker', 'Image Alt Text Checker', 'Find images missing alt text in pasted HTML.', ['alt text checker', 'image alt checker'],
    [ta('html', 'Paste page HTML', SAMPLE_HTML)],
    ({ html }) => {
      const s = req(html, 'HTML');
      const imgs = attrs(s, 'img');
      if (!imgs.length) throw new Error('No <img> tags found in the pasted HTML.');
      const missing = imgs.filter((i) => !attr(i, 'alt').trim());
      const empty = imgs.filter((i) => /alt\s*=\s*["']\s*["']/i.test(i));
      return out(
        `Images: ${imgs.length}\nMissing alt: ${missing.length}${missing.length ? `\n${missing.map((i) => attr(i, 'src') || '(no src)').join('\n')}` : ''}\nEmpty alt (decorative): ${empty.length}`,
        'Alt text helps accessibility and image search; empty alt is right only for purely decorative images');
    }, 'scan <img> alt attributes in pasted HTML'),
  mk('internal-link-checker', 'Internal Link Checker', 'Count internal vs external links in pasted HTML.', ['internal link checker', 'link checker'],
    [ta('html', 'Paste page HTML', SAMPLE_HTML), t('domain', 'Your domain', 'example.com')],
    ({ html, domain }) => {
      const s = req(html, 'HTML'), d = req(domain, 'Domain').toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      const hrefs = attrs(s, 'a').map((a) => attr(a, 'href')).filter(Boolean);
      if (!hrefs.length) throw new Error('No links found in the pasted HTML.');
      const internal = hrefs.filter((h) => h.startsWith('/') || h.startsWith('#') || h.toLowerCase().includes(d));
      const external = hrefs.filter((h) => /^https?:\/\//i.test(h) && !h.toLowerCase().includes(d));
      return out(`Total links: ${hrefs.length}\nInternal: ${internal.length}\nExternal: ${external.length}\nOther (mailto/tel/#): ${hrefs.length - internal.length - external.length}`,
        'Analyses pasted HTML only — broken-link status needs a live fetch, which this tool does not do');
    }, 'classify hrefs in pasted HTML'),
  mk('anchor-text-checker', 'Anchor Text Checker', 'Find weak anchor text like “click here” in pasted HTML.', ['anchor text checker'],
    [ta('html', 'Paste page HTML', SAMPLE_HTML)],
    ({ html }) => {
      const s = req(html, 'HTML');
      const anchors = Array.from(s.matchAll(/<a\b[^>]*>(.*?)<\/a>/gis)).map((m) => m[1].replace(/<[^>]+>/g, '').trim());
      if (!anchors.length) throw new Error('No links found in the pasted HTML.');
      const weak = anchors.filter((a) => /^(click here|here|link|read more|more|this)$/i.test(a));
      const empty = anchors.filter((a) => !a);
      return out(`Links: ${anchors.length}\nWeak anchor text: ${weak.length}${weak.length ? ` (${weak.join(', ')})` : ''}\nEmpty anchor text: ${empty.length}`,
        'Descriptive anchors (“pricing plans”) help users and search engines more than “click here”');
    }, 'scan anchor text in pasted HTML'),
  mk('lsi-keyword-generator', 'LSI Keyword Generator', 'Related keyword ideas from your main keyword.', ['lsi keyword generator', 'related keywords'],
    [t('keyword', 'Main keyword', 'website design')],
    ({ keyword }) => {
      const k = req(keyword, 'Keyword').toLowerCase();
      const ideas = [`${k} services`, `${k} cost`, `${k} company`, `best ${k}`, `${k} for small business`, `${k} examples`, `${k} tips`, `how to choose ${k}`, `${k} near me`, `affordable ${k}`, `${k} portfolio`, `${k} process`];
      return out(ideas.join('\n'), 'Pattern-based ideas to research further — check real search volume before targeting');
    }, 'related-term patterns from main keyword'),
  mk('long-tail-keyword-generator', 'Long-Tail Keyword Generator', 'Long-tail keyword variations that are easier to rank for.', ['long tail keyword generator', 'long tail keywords'],
    [t('keyword', 'Main keyword', 'website design'), t('audience', 'Audience / place', 'small businesses in Pakistan')],
    ({ keyword, audience }) => {
      const k = req(keyword, 'Keyword').toLowerCase(), a = req(audience, 'Audience').toLowerCase();
      const ideas = [
        `best ${k} for ${a}`, `affordable ${k} for ${a}`, `how much does ${k} cost for ${a}`,
        `${k} services for ${a}`, `how to start ${k} for ${a}`, `${k} examples for ${a}`,
        `cheap and good ${k} for ${a}`, `${k} checklist for ${a}`,
      ];
      return out(ideas.join('\n'), 'Long-tail phrases have lower volume but clearer intent and less competition');
    }, 'keyword + audience long-tail patterns'),
  mk('xml-sitemap-validator', 'XML Sitemap Validator', 'Validate sitemap structure: urlset, loc format, protocol basics.', ['xml sitemap validator', 'sitemap validate'],
    [ta('xml', 'Paste sitemap XML', SAMPLE_SITEMAP)],
    ({ xml }) => {
      const s = req(xml, 'Sitemap XML');
      const checks: [string, boolean][] = [
        ['XML declaration', /<\?xml/i.test(s)],
        ['urlset or sitemapindex root', /<(urlset|sitemapindex)\b/i.test(s)],
        ['sitemap namespace', /sitemaps\.org\/schemas\/sitemap/i.test(s)],
        ['at least one <loc>', /<loc>[^<]+<\/loc>/i.test(s)],
        ['all loc absolute URLs', Array.from(s.matchAll(/<loc>([^<]+)<\/loc>/gi)).every((m) => /^https?:\/\//i.test(m[1].trim()))],
        ['under 50,000 URLs', (s.match(/<loc>/gi) ?? []).length <= 50000],
      ];
      return out(checks.map(([name, ok]) => `${ok ? '✅' : '❌'} ${name}`).join('\n'),
        checks.every(([, ok]) => ok) ? 'Structure looks valid' : 'Fix the ❌ items; this checks pasted XML only, not the live file');
    }, 'structural sitemap checks on pasted XML'),
  mk('lazy-load-checker', 'Lazy Load Checker', 'Check images for loading="lazy" in pasted HTML.', ['lazy load checker', 'lazy loading checker'],
    [ta('html', 'Paste page HTML', SAMPLE_HTML)],
    ({ html }) => {
      const s = req(html, 'HTML');
      const imgs = attrs(s, 'img');
      if (!imgs.length) throw new Error('No <img> tags found in the pasted HTML.');
      const lazy = imgs.filter((i) => /loading\s*=\s*["']lazy["']/i.test(i));
      return out(`Images: ${imgs.length}\nLazy-loaded: ${lazy.length}\nNot lazy: ${imgs.length - lazy.length}`,
        'Lazy-load below-the-fold images; keep the hero image eager for faster first paint');
    }, 'scan img loading attribute in pasted HTML'),
  mk('review-schema-generator', 'Review Schema Generator', 'JSON-LD Review schema for a product or service review.', ['review schema generator', 'review schema'],
    [t('item', 'Item reviewed', 'Glow Studio Website'), t('author', 'Reviewer name', 'Ayesha Khan'), t('rating', 'Rating (1-5)', '5'), t('text', 'Review text', 'Fast, clear and customers now book on WhatsApp.')],
    ({ item, author, rating, text }) => {
      const ratingN = Number(rating);
      if (!Number.isFinite(ratingN) || ratingN < 1 || ratingN > 5) throw new Error('Rating must be between 1 and 5.');
      const schema = {
        '@context': 'https://schema.org', '@type': 'Review',
        itemReviewed: { '@type': 'Thing', name: req(item, 'Item') },
        author: { '@type': 'Person', name: req(author, 'Reviewer') },
        reviewRating: { '@type': 'Rating', ratingValue: ratingN, bestRating: 5 },
        reviewBody: req(text, 'Review text'),
      };
      return out(`<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
        'Only mark up real reviews visible on the page — fake review schema can be penalised');
    }, 'JSON-LD Review schema'),
  mk('product-schema-generator', 'Product Schema Generator', 'JSON-LD Product schema with price and availability.', ['product schema generator', 'product schema'],
    [t('name', 'Product name', 'Business Landing Page'), t('price', 'Price', '15000'), t('currency', 'Currency code', 'PKR'), t('description', 'Description', 'One-page website with WhatsApp booking button.')],
    ({ name, price, currency, description }) => {
      const priceN = Number(price);
      if (!Number.isFinite(priceN) || priceN < 0) throw new Error('Price must be 0 or more.');
      const schema = {
        '@context': 'https://schema.org', '@type': 'Product', name: req(name, 'Product name'),
        description: req(description, 'Description'),
        offers: { '@type': 'Offer', price: priceN, priceCurrency: req(currency, 'Currency').toUpperCase(), availability: 'https://schema.org/InStock' },
      };
      return out(`<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
        'Keep price/availability in sync with the visible page');
    }, 'JSON-LD Product schema'),
  mk('event-schema-generator', 'Event Schema Generator', 'JSON-LD Event schema with date and location.', ['event schema generator', 'event schema'],
    [t('name', 'Event name', 'AI Tools Workshop'), t('date', 'Start date (YYYY-MM-DD)', '2026-12-20'), t('location', 'Location', 'Online')],
    ({ name, date, location }) => {
      const d = req(date, 'Date');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(Date.parse(d))) throw new Error('Use a real date as YYYY-MM-DD.');
      const schema = {
        '@context': 'https://schema.org', '@type': 'Event', name: req(name, 'Event name'),
        startDate: d, eventStatus: 'https://schema.org/EventScheduled',
        location: { '@type': 'Place', name: req(location, 'Location') },
      };
      return out(`<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
        'Add endDate, offers and organizer for richer results');
    }, 'JSON-LD Event schema'),
  mk('ad-copy-generator', 'Ad Copy Generator', 'Ad headline and primary-text options from product and benefit.', ['ad copy generator', 'ad copy banao'],
    [t('product', 'Product / service', 'business landing page'), t('benefit', 'Main benefit', 'customers book on WhatsApp in one tap')],
    ({ product, benefit }) => {
      const p = req(product, 'Product'), b = req(benefit, 'Benefit');
      return out([
        `Headline: ${cap(p)} — ${cap(b)}\nText: Stop losing customers to hidden prices. Get a ${p} where ${b}.`,
        `Headline: Your ${p}, Done in Days\nText: Clear services, clear prices, one button. That is how ${b}.`,
        `Headline: Still No Website?\nText: A simple ${p} means ${b}. Message us to start.`,
      ].join('\n\n'), 'Test 2–3 variants; keep the promise honest and specific');
    }, 'benefit-first ad copy patterns'),
  mk('facebook-ad-generator', 'Facebook Ad Generator', 'Facebook ad primary text, headline and CTA button suggestion.', ['facebook ad generator', 'fb ad copy'],
    [t('product', 'Product / service', 'salon booking page'), t('offer', 'Offer', 'first month free setup')],
    ({ product, offer }) => {
      const p = req(product, 'Product'), o = req(offer, 'Offer');
      return out(
        `Primary text: Your customers are on Facebook right now. Give them a ${p} with clear prices and one-tap WhatsApp booking. ${cap(o)} — message us today.\nHeadline: ${cap(p)} | ${cap(o)}\nCTA button: Send WhatsApp Message`,
        'Keep primary text under ~125 characters above the fold where possible');
    }, 'Facebook ad structure: text + headline + CTA'),
  mk('google-ad-generator', 'Google Ad Generator', 'Responsive search ad headlines (30 chars) and descriptions (90 chars).', ['google ad generator', 'google ads copy'],
    [t('keyword', 'Keyword', 'website design'), t('city', 'City', 'Lahore')],
    ({ keyword, city }) => {
      const k = req(keyword, 'Keyword'), c = req(city, 'City');
      const heads = [`${cap(k)} ${c}`, `Best ${cap(k)}`, `${cap(k)} Services`, `Affordable ${cap(k)}`, `Get a Free Quote`]
        .map((h) => h.slice(0, 30));
      const descs = [
        `Professional ${k} in ${c}. Clear prices, fast delivery. Message us today.`.slice(0, 90),
        `Grow your business with ${k} that brings customers. Get started now.`.slice(0, 90),
      ];
      return out(`Headlines (max 30 chars):\n${heads.map((h) => `• ${h} (${h.length})`).join('\n')}\n\nDescriptions (max 90 chars):\n${descs.map((d) => `• ${d} (${d.length})`).join('\n')}`,
        'Pin your keyword headline first; add at least 8–10 headlines in Google Ads');
    }, 'RSA headlines/descriptions with limits'),
  mk('subject-line-generator', 'Subject Line Generator', 'Email subject lines with character counts.', ['subject line generator', 'email subject'],
    [t('topic', 'Email topic', 'your free website checklist')],
    ({ topic }) => {
      const tp = req(topic, 'Topic').toLowerCase();
      const linesOut = [`${cap(tp)} is inside`, `Quick question about ${tp}`, `You asked, here it is: ${tp}`, `Last chance: ${tp}`, `[Free] ${cap(tp)}`];
      return out(linesOut.map((l) => `${l} (${l.length} chars)`).join('\n'), 'Under ~50 characters avoids mobile truncation; avoid ALL CAPS and spam words');
    }, 'subject patterns with length check'),
  mk('product-description-generator', 'Product Description Generator', 'Product description from features and audience.', ['product description generator'],
    [t('product', 'Product name', 'Glow Serum'), ta('features', 'Features (one per line)', 'Vitamin C 15%\nFor all skin types\n30ml bottle'), t('audience', 'Who it is for', 'busy women who want simple skincare')],
    ({ product, features, audience }) => {
      const p = req(product, 'Product'), a = req(audience, 'Audience');
      const feats = String(features ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      if (!feats.length) throw new Error('Add at least one feature, one per line.');
      return out(
        `${p} — made for ${a}.\n\n${feats.map((x) => `✓ ${x}`).join('\n')}\n\nSimple, honest and ready to use. Order today and feel the difference.`,
        'Lead with the benefit, list features, end with one clear action');
    }, 'benefit + feature bullets + CTA'),
  mk('seo-title-generator', 'SEO Title Generator', 'SEO title options within ~60 characters.', ['seo title generator', 'title tag generator'],
    [t('keyword', 'Main keyword', 'website design'), t('brand', 'Brand', 'Build With Zainab')],
    ({ keyword, brand }) => {
      const k = req(keyword, 'Keyword'), b = req(brand, 'Brand');
      const titles = [
        `${cap(k)} Services | ${b}`,
        `Best ${cap(k)} for Small Businesses | ${b}`,
        `${cap(k)} — Prices, Examples & Guide | ${b}`,
        `How to Choose ${cap(k)} in 2026 | ${b}`,
      ];
      return out(titles.map((x) => `${x} (${x.length} chars)`).join('\n'), 'Aim for 50–60 characters; keyword near the front');
    }, 'title-tag patterns with length check'),
  mk('meta-description-generator', 'Meta Description Generator', 'Meta descriptions within ~155 characters with a call to action.', ['meta description generator'],
    [t('keyword', 'Main keyword', 'website design'), t('benefit', 'Main benefit', 'clear prices and WhatsApp booking')],
    ({ keyword, benefit }) => {
      const k = req(keyword, 'Keyword'), b = req(benefit, 'Benefit');
      const descs = [
        `Professional ${k} with ${b}. Fast delivery, honest prices. Message us today to start.`,
        `Looking for ${k}? Get ${b} on one clear page your customers will love. See examples.`,
      ].map((d) => d.slice(0, 155));
      return out(descs.map((d) => `${d} (${d.length} chars)`).join('\n\n'), '150–160 characters, keyword + benefit + action');
    }, 'meta description patterns, 155-char cap'),
  mk('keyword-generator', 'Keyword Generator', 'Keyword ideas grouped by intent: buy, learn, compare.', ['keyword generator', 'keyword ideas'],
    [t('seed', 'Seed keyword', 'website design')],
    ({ seed }) => {
      const k = req(seed, 'Seed keyword').toLowerCase();
      return out(
        `Buy intent:\n${k} services, ${k} cost, hire ${k}, ${k} near me\n\nLearn intent:\nwhat is ${k}, how to learn ${k}, ${k} tutorial, ${k} examples\n\nCompare intent:\nbest ${k}, ${k} vs templates, top ${k} tools, ${k} reviews`,
        'Pattern-based ideas — verify volume and difficulty in a keyword tool before targeting');
    }, 'intent-grouped keyword patterns'),
  mk('content-idea-generator', 'Content Idea Generator', 'Content ideas for a niche across formats.', ['content idea generator', 'content ideas'],
    [t('niche', 'Your niche', 'AI tools')],
    ({ niche }) => {
      const ni = req(niche, 'Niche').toLowerCase();
      const ideas = [
        `Reel: 3 ${ni} nobody talks about`, `Carousel: ${cap(ni)} mistakes to avoid`,
        `Tutorial: start with ${ni} in 10 minutes`, `Before/after: my ${ni} workflow`,
        `Myth vs fact about ${ni}`, `Q&A: your ${ni} questions answered`,
        `Case study: results using ${ni}`, `Checklist post: ${ni} essentials`,
      ];
      return out(ideas.map((x, i) => `${i + 1}. ${x}`).join('\n'), 'One idea, many formats — film once, post everywhere');
    }, 'format-varied content angles'),
  mk('swot-analyser', 'SWOT Analyser', 'Organise strengths, weaknesses, opportunities and threats into a SWOT table.', ['swot analyser', 'swot analysis'],
    [ta('strengths', 'Strengths (one per line)', 'Fast delivery\nPersonal service'), ta('weaknesses', 'Weaknesses (one per line)', 'Small team\nNo ads budget'), ta('opportunities', 'Opportunities (one per line)', 'Local businesses going online'), ta('threats', 'Threats (one per line)', 'Cheap competitors')],
    ({ strengths, weaknesses, opportunities, threats }) => {
      const cell = (v: string | number) => String(v ?? '').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      const s = cell(strengths), w = cell(weaknesses), o = cell(opportunities), th = cell(threats);
      if (!s.length && !w.length && !o.length && !th.length) throw new Error('Fill at least one SWOT box.');
      const block = (title: string, list: string[]) => `${title}:\n${list.length ? list.map((x) => `• ${x}`).join('\n') : '• (none listed)'}`;
      return out([block('💪 Strengths', s), block('⚠️ Weaknesses', w), block('🚀 Opportunities', o), block('🌩 Threats', th)].join('\n\n'),
        `Balance check: ${s.length}S / ${w.length}W / ${o.length}O / ${th.length}T — use strengths to grab opportunities, fix weaknesses that threats can exploit`);
    }, 'SWOT quadrant organiser'),
  mk('audience-persona-generator', 'Audience Persona Generator', 'A simple buyer persona from age, job, goal and pain point.', ['audience persona generator', 'buyer persona'],
    [t('name', 'Persona name', 'Ayesha, salon owner'), t('age', 'Age range', '25-35'), t('goal', 'Main goal', 'more bookings'), t('pain', 'Biggest pain', 'customers ask prices in DM and disappear')],
    ({ name, age, goal, pain }) => {
      const n = req(name, 'Name'), a = req(age, 'Age'), g = req(goal, 'Goal'), p = req(pain, 'Pain point');
      return out(
        `👤 ${n} (age ${a})\n🎯 Goal: ${g}\n😖 Pain: ${p}\n💬 Message that works: “${cap(g)} without the headache — clear prices, one-tap booking.”\n📱 Reach her on: Instagram + WhatsApp, evening scroll time`,
        'One clear persona beats “everyone” — write every post for this one person');
    }, 'persona card from goal + pain'),
];

export const tools = [...specs.map((spec) => createTextTool(spec, {
  slug: 'seo-marketing-utilities', categoryId: 'cat-seo-marketing-utilities',
  filterGroup: 'seo-marketing-utilities', categoryName: SEO_MARKETING_UTILITIES_CATEGORY,
})), ...batch2Tools, ...[...marketingMega, ...marketingMega3, ...marketingDepth4, ...marketingDepth5, ...securityDepth8].map((spec) => createTextTool(spec, {
  slug: 'seo-marketing-utilities', categoryId: 'cat-seo-marketing-utilities',
  filterGroup: 'seo-marketing-utilities', categoryName: SEO_MARKETING_UTILITIES_CATEGORY,
}))];
export default tools;
