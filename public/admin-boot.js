// DEC-142: externalised admin boot script (CSP unsafe-inline removal).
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
    var savedTheme = localStorage.getItem('tv-theme');
    var prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    var savedPalette = localStorage.getItem('tv-palette');
    var validPalettes = ['slate-blue', 'forest-emerald'];
    if (savedPalette && validPalettes.indexOf(savedPalette) !== -1) {
      root.setAttribute('data-tv-palette', savedPalette);
    } else {
      root.setAttribute('data-tv-palette', 'forest-cream');
    }
  } catch (e) {}
})();
