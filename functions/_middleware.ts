// ToolKoraHub edge middleware (DEC-189, master report 2026-12-30).
// 1. www host served a full duplicate of the site (200 on www/en/);
//    _redirects cannot match on hostname, so canonicalise here.
// 2. Uppercase locale paths (/EN/) returned the real 404; send them to
//    the lowercase canonical instead of a dead end.
// 3. Prerendered HTML was max-age=0/DYNAMIC on every request; give the
//    edge a short TTL with stale-while-revalidate. Admin/API untouched.
interface Ctx {
  request: Request;
  next: () => Promise<Response>;
}

const LOCALES = new Set([
  'en', 'ur', 'hi', 'ar', 'bn', 'es', 'fr', 'pt', 'id', 'ru', 'de', 'ja',
  'vi', 'tr', 'ko', 'zh', 'th', 'fa', 'tl', 'sw', 'pa', 'ps', 'sd', 'ms',
  'it', 'nl', 'pl', 'uk', 'ta', 'te',
]);

export const canonicalRedirect = (url: URL): string | null => {
  if (url.hostname === 'www.toolkorahub.app') {
    const target = new URL(url);
    target.hostname = 'toolkorahub.app';
    return target.toString();
  }
  const first = url.pathname.split('/')[1] ?? '';
  const lower = first.toLowerCase();
  if (first !== lower && LOCALES.has(lower)) {
    const target = new URL(url);
    target.pathname = `/${lower}${url.pathname.slice(first.length + 1)}`;
    return target.toString();
  }
  return null;
};

export const onRequest = async (ctx: Ctx): Promise<Response> => {
  const url = new URL(ctx.request.url);
  const redirect = canonicalRedirect(url);
  if (redirect) return Response.redirect(redirect, 301);

  const response = await ctx.next();
  const type = response.headers.get('content-type') ?? '';
  const isHtml = type.includes('text/html');
  const isPrivate =
    url.pathname.startsWith('/api/') ||
    url.pathname === '/admin' ||
    url.pathname.startsWith('/admin.');
  if (
    ctx.request.method === 'GET' &&
    response.status === 200 &&
    isHtml &&
    !isPrivate
  ) {
    const headers = new Headers(response.headers);
    headers.set(
      'Cache-Control',
      'public, max-age=60, s-maxage=300, stale-while-revalidate=86400',
    );
    // Pages may rewrite Cache-Control on static HTML; the CDN-specific
    // header is what the edge actually honours for shared caching.
    headers.set('CDN-Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    headers.set('Cloudflare-CDN-Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  return response;
};
