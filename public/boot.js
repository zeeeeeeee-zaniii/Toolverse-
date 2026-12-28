// DEC-142 (F-30/F-77): externalised boot script (theme/lang/dir/fonts/SW)
// so CSP script-src needs no unsafe-inline. Classic, render-blocking,
// same head position as before: must run before first paint.
(function () {
  // Prevent extension error: "TypeError: Cannot set property fetch of #<Window> which has only a getter"
  try {
    var originalFetch = window.fetch;
    var activeFetch = typeof originalFetch === 'function' ? originalFetch.bind(window) : originalFetch;
    Object.defineProperty(window, 'fetch', {
      configurable: true,
      enumerable: true,
      get: function () {
        return activeFetch;
      },
      set: function (fn) {
        activeFetch = fn;
      },
    });
  } catch (e1) {
    try {
      var proto = Object.getPrototypeOf(window);
      if (proto) {
        var protoFetch = proto.fetch || window.fetch;
        var activeProtoFetch = typeof protoFetch === 'function' ? protoFetch.bind(window) : protoFetch;
        Object.defineProperty(proto, 'fetch', {
          configurable: true,
          enumerable: true,
          get: function () {
            return activeProtoFetch;
          },
          set: function (fn) {
            activeProtoFetch = fn;
          },
        });
      }
    } catch (e2) {}
  }

  // Suppress external extension errors (e.g. requests.js / executors.js) so they do not trigger runtime error overlays
  window.addEventListener(
    'error',
    function (e) {
      if (!e) return;
      var msg = e.message || '';
      var fn = e.filename || '';
      if (
        (msg.indexOf('fetch') !== -1 && msg.indexOf('getter') !== -1) ||
        fn.indexOf('chrome-extension://') !== -1 ||
        fn.indexOf('moz-extension://') !== -1
      ) {
        if (e.stopImmediatePropagation) e.stopImmediatePropagation();
        if (e.preventDefault) e.preventDefault();
        return true;
      }
    },
    true
  );

  try {
    var root = document.documentElement;
    // DEC-158: mark JS before first paint so prerendered pages show the
    // app-matching loading shell instead of flashing the static SEO
    // card ("Free PDF, Image & Text Tools Online") until React mounts.
    // No-JS visitors and crawlers without JS keep the static body.
    root.classList.add('tv-js');
    root.setAttribute('data-tv-palette', 'forest-cream');
    try {
      if (localStorage.getItem('tv-theme') === 'dark') root.classList.add('dark');
    } catch (eTheme) {}

    var pathname = window.location.pathname || '/';
    // DEC-125: all 30 languages live; detect any locale prefix.
    var validLangs = {
      en: 1, ur: 1, hi: 1, ar: 1, bn: 1, es: 1, fr: 1, pt: 1, id: 1,
      ru: 1, de: 1, ja: 1, vi: 1, tr: 1, ko: 1, zh: 1, th: 1, fa: 1,
      tl: 1, sw: 1, pa: 1, ps: 1, sd: 1, ms: 1, it: 1, nl: 1, pl: 1,
      uk: 1, ta: 1, te: 1,
    };
    var firstSegment = pathname.split('/')[1] || '';
    var pathLang = validLangs[firstSegment] ? firstSegment : null;
    var params = new URLSearchParams(window.location.search);
    var urlLang = params.get('lang');
    var savedLang = localStorage.getItem('tv-lang');
    var lang = pathLang
      ? pathLang
      : urlLang && validLangs[urlLang]
        ? urlLang
        : savedLang && validLangs[savedLang]
          ? savedLang
          : 'en';
    root.lang = lang;
    // DEC-140 (F-37): script fonts only for languages that need
    // them; English pages no longer request Nastaliq/Devanagari.
    try {
      var fontFamilies = {
        ur: 'Noto+Nastaliq+Urdu:wght@400;600&family=Noto+Naskh+Arabic:wght@400;600',
        ar: 'Noto+Naskh+Arabic:wght@400;600',
        fa: 'Noto+Naskh+Arabic:wght@400;600',
        ps: 'Noto+Naskh+Arabic:wght@400;600',
        sd: 'Noto+Naskh+Arabic:wght@400;600',
        pa: 'Noto+Naskh+Arabic:wght@400;600',
        hi: 'Noto+Sans+Devanagari:wght@400;600',
        bn: 'Noto+Sans+Bengali:wght@400;600',
      };
      if (fontFamilies[lang]) {
        var fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=' + fontFamilies[lang] + '&display=swap';
        document.head.appendChild(fontLink);
      }
    } catch (eFont) {}
    root.dir =
      lang === 'ur' || lang === 'ar' || lang === 'fa' ||
      lang === 'pa' || lang === 'ps' || lang === 'sd'
        ? 'rtl'
        : 'ltr';

    if (
      'serviceWorker' in navigator &&
      pathname.indexOf('/admin') !== 0 &&
      pathname.indexOf('/preview') !== 0
    ) {
      var hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker.addEventListener('controllerchange', function () {
        if (!hadController || window.self !== window.top) return;
        try {
          if (sessionStorage.getItem('tv-sw-reloaded') === '1') return;
          sessionStorage.setItem('tv-sw-reloaded', '1');
        } catch (err) {}
        window.location.reload();
      });
      navigator.serviceWorker
        .register('/sw.js', { scope: '/', updateViaCache: 'none' })
        .then(function (reg) {
          reg.update().catch(function () {});
        })
        .catch(function () {});
    }
  } catch (e) {}
})();
