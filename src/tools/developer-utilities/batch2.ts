import { requireText, textField, type TextToolSpec } from '../text-utilities/template.ts';

// Step 64 mega expansion — 25 more Developer Utilities from the verified CSV
// (SEO TV-T-7839–7843, 7847–7849, 7860–7863, 7885–7889; Security
// TV-T-8052, 8055–8057, 8059, 8094–8095; Marketing TV-T-8798).
// All real browser-side tools; nothing is uploaded.

type Compute = TextToolSpec['compute'];
function mk(
  slug: string, titleEn: string, titleUr: string, summaryEn: string,
  keywords: string[], fields: TextToolSpec['fields'], compute: Compute,
  methodText = 'Runs entirely in your browser — 0 bytes uploaded',
): TextToolSpec {
  return {
    slug, titleEn, titleUr, summaryEn,
    summaryUr: 'براؤزر میں مفت استعمال کریں — آپ کا متن اپلوڈ نہیں ہوتا، سب کچھ آپ کے آلے پر ہوتا ہے۔',
    methodText, keywords, fields, compute,
  };
}
const field = (name: string, labelEn: string, def: string): TextToolSpec['fields'][number] =>
  ({ name, labelEn, labelUr: labelEn, kind: 'text', defaultValue: def });
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const lines = (s: string) => s.split('\n').map((l) => l.trim()).filter(Boolean);

async function shaHex(text: string, algo: string): Promise<string> {
  const buf = await globalThis.crypto.subtle.digest(algo, new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const specsBatch2: TextToolSpec[] = [
  mk('meta-tag-generator', 'Meta Tag Generator', 'میٹا ٹیگ جنریٹر (Meta Tag Generator)',
    'Generate title, description, Open Graph and Twitter meta tags.',
    ['meta tags generator', 'seo meta tags'],
    [field('title', 'Page title', 'My Website — Best Tools Online'),
     field('description', 'Meta description', 'Free online tools that run in your browser.'),
     field('url', 'Page URL', 'https://example.com/')],
    ({ title, description, url }) => {
      const t = escapeHtml(String(title)); const d = escapeHtml(String(description)); const u = escapeHtml(String(url));
      const result = [
        `<title>${t}</title>`,
        `<meta name="description" content="${d}">`,
        `<link rel="canonical" href="${u}">`,
        `<meta property="og:type" content="website">`,
        `<meta property="og:title" content="${t}">`,
        `<meta property="og:description" content="${d}">`,
        `<meta property="og:url" content="${u}">`,
        `<meta name="twitter:card" content="summary_large_image">`,
        `<meta name="twitter:title" content="${t}">`,
        `<meta name="twitter:description" content="${d}">`,
      ].join('\n');
      return { formattedResult: result, detailText: 'Paste inside your page <head>' };
    }),

  mk('hashtag-generator', 'Hashtag Generator', 'ہیش ٹیگ جنریٹر (Hashtag Generator)',
    'Turn keywords into ready-to-post hashtags.',
    ['hashtag generator', 'instagram hashtags banao'],
    [textField('web design, small business, pakistan, online tools')],
    ({ text }) => {
      const tags = requireText(text, 'Keywords').split(/[,\n]+/).map((k) => k.trim()).filter(Boolean)
        .map((k) => `#${k.replace(/[^a-zA-Z0-9 ]/g, '').split(/\s+/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('')}`)
        .filter((t) => t.length > 1);
      if (!tags.length) throw new Error('Enter at least one keyword.');
      return { formattedResult: tags.join(' '), detailText: `${tags.length} hashtag(s) generated` };
    }),

  mk('keyword-density-checker', 'Keyword Density Checker', 'کی ورڈ ڈینسٹی چیکر (Keyword Density)',
    'Check how often each word appears in your text, as a percentage.',
    ['keyword density', 'word density checker'],
    [textField('Free tools help small businesses. Free tools save time and free tools cost nothing.')],
    ({ text }) => {
      const words = requireText(text).toLowerCase().match(/[a-z0-9']+/g) ?? [];
      if (!words.length) throw new Error('Enter text with words.');
      const counts = new Map<string, number>();
      words.forEach((w) => counts.set(w, (counts.get(w) ?? 0) + 1));
      const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 15);
      const result = top.map(([w, c]) => `${w}: ${c} (${((c / words.length) * 100).toFixed(2)}%)`).join('\n');
      return { formattedResult: result, detailText: `${words.length} total words, top ${top.length} shown` };
    }, 'Word frequency ÷ total words × 100'),

  mk('robots-txt-generator', 'Robots.txt Generator', 'روبوٹس ٹی ایکس ٹی جنریٹر (Robots.txt)',
    'Generate a robots.txt file for your website.',
    ['robots txt generator', 'robots.txt banao'],
    [field('sitemap', 'Sitemap URL', 'https://example.com/sitemap.xml'),
     field('disallow', 'Disallow paths (comma separated)', '/admin/, /private/')],
    ({ sitemap, disallow }) => {
      const paths = String(disallow).split(',').map((p) => p.trim()).filter(Boolean);
      const result = [
        'User-agent: *',
        ...(paths.length ? paths.map((p) => `Disallow: ${p.startsWith('/') ? p : `/${p}`}`) : ['Allow: /']),
        '',
        `Sitemap: ${String(sitemap).trim()}`,
      ].join('\n');
      return { formattedResult: result, detailText: 'Save as robots.txt in your site root' };
    }),

  mk('sitemap-generator', 'Sitemap Generator', 'سائٹ میپ جنریٹر (Sitemap Generator)',
    'Generate an XML sitemap from a list of URLs, one per line.',
    ['xml sitemap generator', 'sitemap banao'],
    [textField('https://example.com/\nhttps://example.com/about/\nhttps://example.com/contact/')],
    ({ text }) => {
      const urls = lines(requireText(text, 'URLs'));
      const bad = urls.find((u) => !/^https?:\/\//.test(u));
      if (bad) throw new Error(`"${bad}" is not a full URL starting with http:// or https://`);
      const result = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((u) => `  <url><loc>${escapeHtml(u)}</loc></url>`),
        '</urlset>',
      ].join('\n');
      return { formattedResult: result, detailText: `${urls.length} URL(s) in sitemap` };
    }),

  mk('seo-title-checker', 'SEO Title Checker', 'ایس ای او ٹائٹل چیکر (SEO Title Checker)',
    'Check title length against the 50–60 character SEO sweet spot.',
    ['title length checker', 'seo title length'],
    [field('title', 'Page title', 'Free Online Tools — PDF, Image and Text Tools')],
    ({ title }) => {
      const t = String(title); const n = t.length;
      const verdict = n === 0 ? 'Empty title.' : n < 30 ? 'Too short — add descriptive keywords.' : n <= 60 ? 'Good length for search results.' : 'Too long — Google may cut it off.';
      return { formattedResult: `${n} characters\n${verdict}`, detailText: 'Sweet spot: 50–60 characters' };
    }),

  mk('meta-description-checker', 'Meta Description Checker', 'میٹا ڈسکرپشن چیکر (Meta Description)',
    'Check meta description length against the 150–160 character guideline.',
    ['meta description length checker'],
    [field('description', 'Meta description', 'Free online PDF, image and text tools that run in your browser with zero uploads.')],
    ({ description }) => {
      const d = String(description); const n = d.length;
      const verdict = n === 0 ? 'Empty description.' : n < 70 ? 'Too short — describe the page benefit.' : n <= 160 ? 'Good length for search results.' : 'Too long — Google may truncate it.';
      return { formattedResult: `${n} characters\n${verdict}`, detailText: 'Guideline: 150–160 characters' };
    }),

  mk('heading-checker', 'Heading Checker', 'ہیڈنگ چیکر (Heading Checker)',
    'List h1–h6 headings from HTML and flag missing or multiple h1 tags.',
    ['heading structure checker', 'h1 checker'],
    [textField('<h1>Main title</h1>\n<h2>Section</h2>\n<h2>Another section</h2>\n<h3>Detail</h3>')],
    ({ text }) => {
      const html = requireText(text, 'HTML');
      const found = [...html.matchAll(/<h([1-6])[^>]*>(.*?)<\/h\1>/gis)]
        .map((m) => `h${m[1]}: ${m[2].replace(/<[^>]+>/g, '').trim()}`);
      if (!found.length) throw new Error('No h1–h6 headings found in that HTML.');
      const h1s = found.filter((f) => f.startsWith('h1:')).length;
      const note = h1s === 0 ? 'Warning: no h1 heading.' : h1s > 1 ? `Warning: ${h1s} h1 headings — usually one is best.` : 'Exactly one h1 — good.';
      return { formattedResult: [...found, '', note].join('\n'), detailText: `${found.length} heading(s) found` };
    }),

  mk('serp-preview', 'SERP Preview', 'سرپ پریویو (SERP Preview)',
    'Preview how your title, URL and description may look in Google results.',
    ['google serp preview', 'search result preview'],
    [field('title', 'Page title', 'Free Online Tools — ToolKoraHub'),
     field('url', 'Page URL', 'https://example.com/tools'),
     field('description', 'Meta description', 'Free PDF, image and text tools that run in your browser.')],
    ({ title, url, description }) => {
      const t = String(title); const d = String(description);
      const shownTitle = t.length > 60 ? `${t.slice(0, 57)}…` : t;
      const shownDesc = d.length > 160 ? `${d.slice(0, 157)}…` : d;
      return {
        formattedResult: `${shownTitle}\n${String(url)}\n${shownDesc}`,
        detailText: `Title ${t.length}/60 chars · Description ${d.length}/160 chars (… marks likely truncation)`,
      };
    }),

  mk('schema-markup-generator', 'Schema Markup Generator', 'اسکیما مارک اپ جنریٹر (Schema Markup)',
    'Generate Organization JSON-LD schema markup.',
    ['json-ld generator', 'organization schema'],
    [field('name', 'Organization name', 'ToolKoraHub'),
     field('url', 'Website URL', 'https://example.com/'),
     field('logo', 'Logo URL', 'https://example.com/logo.png')],
    ({ name, url, logo }) => {
      const schema = {
        '@context': 'https://schema.org', '@type': 'Organization',
        name: String(name), url: String(url), logo: String(logo),
      };
      return {
        formattedResult: `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
        detailText: 'Paste inside your page <head> or body',
      };
    }),

  mk('faq-schema-generator', 'FAQ Schema Generator', 'ایف اے کیو اسکیما جنریٹر (FAQ Schema)',
    'Generate FAQPage JSON-LD from question/answer pairs (Q: and A: lines).',
    ['faq schema json-ld', 'faq structured data'],
    [textField('Q: Is it free?\nA: Yes, all tools are free.\nQ: Are files uploaded?\nA: No, everything runs in your browser.')],
    ({ text }) => {
      const pairs: { q: string; a: string }[] = [];
      let current: { q: string; a: string } | null = null;
      for (const line of lines(requireText(text))) {
        if (/^Q:/i.test(line)) { current = { q: line.slice(2).trim(), a: '' }; pairs.push(current); }
        else if (/^A:/i.test(line) && current) current.a = line.slice(2).trim();
      }
      const valid = pairs.filter((p) => p.q && p.a);
      if (!valid.length) throw new Error('Enter pairs as "Q: question" then "A: answer" lines.');
      const schema = {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: valid.map((p) => ({
          '@type': 'Question', name: p.q,
          acceptedAnswer: { '@type': 'Answer', text: p.a },
        })),
      };
      return {
        formattedResult: `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
        detailText: `${valid.length} FAQ pair(s) in schema`,
      };
    }),

  mk('breadcrumb-generator', 'Breadcrumb Generator', 'بریڈ کرمب جنریٹر (Breadcrumb Schema)',
    'Generate BreadcrumbList JSON-LD from "Name | URL" lines.',
    ['breadcrumb schema generator'],
    [textField('Home | https://example.com/\nTools | https://example.com/tools/\nPDF Merger | https://example.com/tools/pdf-merger/')],
    ({ text }) => {
      const items = lines(requireText(text)).map((line, i) => {
        const [name, url] = line.split('|').map((s) => s.trim());
        if (!name || !url) throw new Error(`Line ${i + 1} must look like "Name | https://…"`);
        return { '@type': 'ListItem', position: i + 1, name, item: url };
      });
      const schema = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
      return {
        formattedResult: `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`,
        detailText: `${items.length} breadcrumb level(s)`,
      };
    }),

  mk('html-validator', 'HTML Validator', 'ایچ ٹی ایم ایل ویلیڈیٹر (HTML Validator)',
    'Check HTML for unclosed tags, missing alt text and basic structure issues.',
    ['html checker', 'validate html'],
    [textField('<html>\n<head><title>Hi</title></head>\n<body>\n<h1>Hello</h1>\n<img src="cat.png">\n</body>\n</html>')],
    ({ text }) => {
      const html = requireText(text, 'HTML');
      const issues: string[] = [];
      const voidTags = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'area', 'base', 'col', 'embed', 'track', 'wbr']);
      const stack: string[] = [];
      for (const m of html.matchAll(/<\/?([a-zA-Z][a-zA-Z0-9-]*)([^>]*)>/g)) {
        const tag = m[1].toLowerCase();
        if (voidTags.has(tag) || m[0].endsWith('/>')) continue;
        if (m[0].startsWith('</')) {
          if (stack[stack.length - 1] === tag) stack.pop();
          else issues.push(`Closing </${tag}> does not match open <${stack[stack.length - 1] ?? 'nothing'}>.`);
        } else stack.push(tag);
      }
      stack.forEach((tag) => issues.push(`<${tag}> is never closed.`));
      const imgsNoAlt = [...html.matchAll(/<img(?![^>]*\balt=)[^>]*>/gi)].length;
      if (imgsNoAlt) issues.push(`${imgsNoAlt} <img> tag(s) missing alt text.`);
      if (!/<title>.+<\/title>/is.test(html)) issues.push('Missing or empty <title>.');
      return {
        formattedResult: issues.length ? issues.join('\n') : 'No basic issues found. Tags balanced, title present, images have alt text.',
        detailText: 'Basic structural check — not a full W3C validation',
      };
    }, 'Tag-balance, title and alt-text checks'),

  mk('css-validator', 'CSS Validator', 'سی ایس ایس ویلیڈیٹر (CSS Validator)',
    'Check CSS for unbalanced braces and declarations missing colons.',
    ['css checker', 'validate css'],
    [textField('.card {\n  color: red;\n  padding 10px;\n}')],
    ({ text }) => {
      const css = requireText(text, 'CSS');
      const issues: string[] = [];
      let depth = 0;
      for (const ch of css) {
        if (ch === '{') depth += 1;
        if (ch === '}') { depth -= 1; if (depth < 0) { issues.push('Extra closing brace }.'); depth = 0; } }
      }
      if (depth > 0) issues.push(`${depth} unclosed brace(s) {.`);
      for (const block of css.matchAll(/\{([^}]*)\}/g)) {
        for (const decl of block[1].split(';')) {
          const t = decl.trim();
          if (t && !t.includes(':')) {
            issues.push(`"${t}" looks like a declaration without a colon.`);
          }
        }
      }
      return {
        formattedResult: issues.length ? issues.join('\n') : 'No basic issues found. Braces balanced, declarations look valid.',
        detailText: 'Basic structural check — not a full W3C validation',
      };
    }, 'Brace-balance and declaration checks'),

  mk('javascript-minifier', 'JavaScript Minifier', 'جاوا اسکرپٹ منیفائر (JS Minifier)',
    'Minify JavaScript by removing comments and extra whitespace.',
    ['js minifier', 'minify javascript'],
    [textField('// greet\nfunction greet( name ) {\n  return "Hello " + name;\n}')],
    ({ text }) => {
      const code = requireText(text, 'Code');
      let out = '';
      let inString: string | null = null;
      for (let i = 0; i < code.length; i += 1) {
        const ch = code[i]; const next = code[i + 1] ?? '';
        if (inString) {
          out += ch;
          if (ch === inString && code[i - 1] !== '\\') inString = null;
          continue;
        }
        if (ch === '"' || ch === "'" || ch === '`') { inString = ch; out += ch; continue; }
        if (ch === '/' && next === '/') { while (i < code.length && code[i] !== '\n') i += 1; continue; }
        if (ch === '/' && next === '*') { i += 2; while (i < code.length && !(code[i] === '*' && code[i + 1] === '/')) i += 1; i += 1; continue; }
        out += ch;
      }
      const result = out.replace(/\s+/g, ' ').replace(/\s*([{}();,:=+\-*/<>])\s*/g, '$1').trim();
      return {
        formattedResult: result,
        detailText: `${code.length} → ${result.length} characters. Test minified code before shipping.`,
      };
    }, 'Comment strip + whitespace collapse, strings preserved'),

  mk('html-minifier', 'HTML Minifier', 'ایچ ٹی ایم ایل منیفائر (HTML Minifier)',
    'Minify HTML by removing comments and collapsing whitespace.',
    ['html minifier', 'minify html'],
    [textField('<div class="card">\n  <!-- note -->\n  <p>Hello   world</p>\n</div>')],
    ({ text }) => {
      const html = requireText(text, 'HTML');
      const result = html.replace(/<!--[\s\S]*?-->/g, '').replace(/>\s+</g, '><').replace(/\s+/g, ' ').trim();
      return { formattedResult: result, detailText: `${html.length} → ${result.length} characters` };
    }),

  mk('css-minifier', 'CSS Minifier', 'سی ایس ایس منیفائر (CSS Minifier)',
    'Minify CSS by removing comments and extra whitespace.',
    ['css minifier', 'minify css'],
    [textField('/* card */\n.card {\n  color: red;\n  padding: 10px;\n}')],
    ({ text }) => {
      const css = requireText(text, 'CSS');
      const result = css.replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();
      return { formattedResult: result, detailText: `${css.length} → ${result.length} characters` };
    }),

  mk('password-strength-checker', 'Password Strength Checker', 'پاس ورڈ طاقت چیکر (Password Strength)',
    'Estimate password strength and crack time locally — never sent anywhere.',
    ['password strength test', 'how strong is my password'],
    [field('password', 'Password to check', 'correct horse battery staple')],
    ({ password }) => {
      const pw = String(password);
      if (!pw) throw new Error('Enter a password to check.');
      let pool = 0;
      if (/[a-z]/.test(pw)) pool += 26;
      if (/[A-Z]/.test(pw)) pool += 26;
      if (/[0-9]/.test(pw)) pool += 10;
      if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
      // DEC-140 (F-47): penalise repeats/sequences so "aaaaaaaa1!" is
      // not rated like a random password of the same length.
      const uniqueRatio = new Set(pw).size / pw.length;
      let sequencePenalty = 0;
      for (let i = 2; i < pw.length; i += 1) {
        const a = pw.charCodeAt(i - 2), b = pw.charCodeAt(i - 1), c = pw.charCodeAt(i);
        if ((b === a + 1 && c === b + 1) || (b === a - 1 && c === b - 1)) sequencePenalty += 4;
      }
      const entropy = Math.max(0, Math.round(pw.length * Math.log2(pool || 1) * (0.35 + 0.65 * uniqueRatio)) - sequencePenalty);
      const label = entropy < 40 ? 'Weak' : entropy < 60 ? 'Fair' : entropy < 80 ? 'Strong' : 'Very strong';
      const guesses = 2 ** (entropy - 1);
      const years = guesses / 1e10 / 31557600;
      const time = years < 1 / 365 ? 'under a day at 10 billion guesses/sec'
        : years < 1 ? `${Math.round(years * 365)} days at 10 billion guesses/sec`
        : years < 1e6 ? `${Math.round(years).toLocaleString('en-US')} years at 10 billion guesses/sec`
        : 'millions of years at 10 billion guesses/sec';
      return {
        formattedResult: `${label} — about ${entropy} bits of entropy\nEstimated crack time: ${time}`,
        detailText: 'Checked locally in your browser; the password is never uploaded',
      };
    }, 'Entropy = length × log2(character pool)'),

  mk('jwt-decoder', 'JWT Decoder', 'جے ڈبلیو ٹی ڈیکوڈر (JWT Decoder)',
    'Decode a JWT header and payload locally (signature not verified).',
    ['jwt decode', 'json web token decoder'],
    [textField('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.signature')],
    ({ text }) => {
      const token = requireText(text, 'JWT').trim();
      const parts = token.split('.');
      if (parts.length !== 3) throw new Error('A JWT has three parts separated by dots.');
      const decode = (part: string) => {
        const b64 = part.replace(/-/g, '+').replace(/_/g, '/');
        const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4);
        // DEC-140 (F-47): UTF-8 decode so Urdu/emoji payloads are not mojibake.
        const bytes = Uint8Array.from(atob(padded), (c) => c.charCodeAt(0));
        return JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
      };
      try {
        const header = decode(parts[0]);
        const payload = decode(parts[1]);
        const timeNote = (label: string, value: unknown) =>
          typeof value === 'number'
            ? `\n${label}: ${new Date(value * 1000).toISOString()}`
            : '';
        return {
          formattedResult: `Header:\n${JSON.stringify(header, null, 2)}\n\nPayload:\n${JSON.stringify(payload, null, 2)}${timeNote('Issued (iat)', payload.iat)}${timeNote('Expires (exp)', payload.exp)}`,
          detailText: 'Decoded locally (UTF-8). Signature is NOT verified — do not trust contents without verification.',
        };
      } catch {
        throw new Error('Could not decode that token — header/payload are not valid Base64url JSON.');
      }
    }, 'Base64url decode of header and payload'),

  mk('hash-generator', 'Hash Generator', 'ہیش جنریٹر (Hash Generator)',
    'Generate SHA-256 and SHA-512 hashes of any text.',
    ['sha256 generator', 'hash text online'],
    [textField('hello world')],
    async ({ text }) => {
      const value = requireText(text);
      const [s256, s512] = await Promise.all([shaHex(value, 'SHA-256'), shaHex(value, 'SHA-512')]);
      return { formattedResult: `SHA-256: ${s256}\nSHA-512: ${s512}`, detailText: 'Web Crypto digests (UTF-8)' };
    }, 'SHA-256/512 via Web Crypto'),

  mk('hmac-generator', 'HMAC Generator', 'ایچ میک جنریٹر (HMAC Generator)',
    'Generate an HMAC-SHA256 signature for a message with your secret key.',
    ['hmac sha256 generator', 'hmac signature'],
    [textField('message to sign'), field('key', 'Secret key', 'my-secret-key')],
    async ({ text, key }) => {
      const secret = String(key);
      if (!secret) throw new Error('Enter a secret key.');
      const cryptoKey = await globalThis.crypto.subtle.importKey(
        'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
      const sig = new Uint8Array(await globalThis.crypto.subtle.sign(
        'HMAC', cryptoKey, new TextEncoder().encode(requireText(text, 'Message'))));
      const hex = [...sig].map((b) => b.toString(16).padStart(2, '0')).join('');
      return { formattedResult: hex, detailText: 'HMAC-SHA256, computed locally — key never leaves your browser' };
    }, 'HMAC-SHA256 via Web Crypto'),

  mk('api-key-generator', 'API Key Generator', 'اے پی آئی کلید جنریٹر (API Key Generator)',
    'Generate secure random API keys with your chosen prefix.',
    ['api key generator', 'secret key banao'],
    [field('prefix', 'Prefix', 'sk_live_'),
     { name: 'length', labelEn: 'Random length (16–64)', labelUr: 'لمبائی', kind: 'number', defaultValue: 32 }],
    ({ prefix, length }) => {
      const n = Number(length);
      if (!Number.isInteger(n) || n < 16 || n > 64) throw new Error('Length must be a whole number from 16 to 64.');
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      const buf = new Uint32Array(n);
      globalThis.crypto.getRandomValues(buf);
      const random = [...buf].map((v) => alphabet[v % alphabet.length]).join('');
      return {
        formattedResult: `${String(prefix)}${random}`,
        detailText: 'Crypto-random. Store it safely — anyone with this key can use your API.',
      };
    }, 'Crypto randomness with chosen prefix'),

  mk('iban-validator', 'IBAN Validator', 'آئی بین ویلیڈیٹر (IBAN Validator)',
    'Validate an IBAN with the mod-97 checksum.',
    ['iban checker', 'validate iban'],
    [field('iban', 'IBAN', 'GB29 NWBK 6016 1331 9268 19')],
    ({ iban }) => {
      const compact = String(iban).replace(/\s+/g, '').toUpperCase();
      if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(compact)) {
        return { formattedResult: 'Invalid format — an IBAN starts with 2 letters, 2 digits, then 11–30 characters.', detailText: 'Format check failed' };
      }
      const rearranged = compact.slice(4) + compact.slice(0, 4);
      let remainder = 0;
      for (const ch of rearranged) {
        const digits = ch >= 'A' && ch <= 'Z' ? String(ch.charCodeAt(0) - 55) : ch;
        for (const d of digits) remainder = (remainder * 10 + Number(d)) % 97;
      }
      const valid = remainder === 1;
      return {
        formattedResult: valid ? `Valid IBAN (country ${compact.slice(0, 2)}, ${compact.length} characters)` : 'Invalid IBAN — mod-97 checksum failed.',
        detailText: 'Checksum only; account existence is not checked',
      };
    }, 'ISO 13616 mod-97 checksum'),

  mk('credit-card-validator', 'Credit Card Validator', 'کریڈٹ کارڈ ویلیڈیٹر (Card Validator)',
    'Check a card number with the Luhn checksum and detect its brand.',
    ['luhn checker', 'card number validator'],
    [field('card', 'Card number', '4242 4242 4242 4242')],
    ({ card }) => {
      const digits = String(card).replace(/[\s-]/g, '');
      if (!/^[0-9]{13,19}$/.test(digits)) {
        return { formattedResult: 'Invalid — card numbers are 13–19 digits.', detailText: 'Format check failed' };
      }
      let sum = 0;
      [...digits].reverse().forEach((d, i) => {
        let n = Number(d);
        if (i % 2 === 1) { n *= 2; if (n > 9) n -= 9; }
        sum += n;
      });
      const valid = sum % 10 === 0;
      const brand = /^4/.test(digits) ? 'Visa' : /^(5[1-5]|2[2-7])/.test(digits) ? 'Mastercard'
        : /^3[47]/.test(digits) ? 'American Express' : /^6/.test(digits) ? 'Discover' : 'Unknown brand';
      return {
        formattedResult: valid ? `Valid ${brand} number (Luhn checksum passed)` : `Invalid number — Luhn checksum failed (${brand} prefix)`,
        detailText: 'Checked locally; never enter a real card number on sites you do not trust',
      };
    }, 'Luhn checksum + brand prefix detection'),

  mk('utm-generator', 'UTM Generator', 'یو ٹی ایم جنریٹر (UTM Generator)',
    'Build a campaign URL with UTM tracking parameters.',
    ['utm builder', 'campaign url generator'],
    [field('url', 'Website URL', 'https://example.com/landing'),
     field('source', 'utm_source', 'instagram'),
     field('medium', 'utm_medium', 'social'),
     field('campaign', 'utm_campaign', 'launch-2026')],
    ({ url, source, medium, campaign }) => {
      let parsed: URL;
      try { parsed = new URL(String(url)); } catch { throw new Error('Enter a full URL like https://example.com/page'); }
      parsed.searchParams.set('utm_source', String(source).trim());
      parsed.searchParams.set('utm_medium', String(medium).trim());
      parsed.searchParams.set('utm_campaign', String(campaign).trim());
      return { formattedResult: parsed.toString(), detailText: 'Share this URL in your campaign' };
    }),
];
