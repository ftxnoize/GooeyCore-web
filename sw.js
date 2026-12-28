// GooeyCore Studio offline support.
//
// Saves every file the app needs when it is first opened, so it runs with no
// connection and can be installed as an app. While online every request still
// goes to the site first and the saved copy is refreshed, so an upload to the
// site reaches users on their next visit; offline, the saved copy is used.
//
// FILES must list every file the page loads, and every one of them must exist
// on the site, or nothing is saved. Change CACHE when the list changes.

const CACHE = 'gooeycore-v1';

const FILES = [
  './',
  'index.html',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/favicon-32.png',
  'debug_config.js',
  'common.js',
  'reserved_words.js',
  'registers.js',
  'mnemonic.js',
  'shunting_yard.js',
  'line_parse.js',
  'intel_hex.js',
  'symbol_table.js',
  'fxcore_ic.js',
  'assembler.js',
  'fxl_library.js',
  'preprocessor.js',
  'program.js',
  'fxcore-emu.js',
  'fxcore-sim.js',
  'fxcore-midi.js',
  'FT260_wrap.js',
  'FXCoreTargets.js',
  'FXCoreProgrammer.js',
  'FXCoreFunctions.js',
  'gooeycore_studio.js',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// Remove caches left by older versions.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  // Only the app's own files; Cloudflare's /cdn-cgi/ scripts are left alone.
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith('/cdn-cgi/')) return;
  event.respondWith(respond(event));
});

// Network first, falling back to the saved copy.
async function respond(event) {
  const req = event.request;
  try {
    const res = await fetch(req);
    if (res.status === 200) {
      const copy = res.clone();
      event.waitUntil(caches.open(CACHE).then((c) => c.put(req, copy)));
    }
    return res;
  } catch (e) {
    const saved = await caches.match(req, { ignoreSearch: true });
    if (saved) return saved;
    if (req.mode === 'navigate') {
      const home = await caches.match('./');
      if (home) return home;
    }
    return Response.error();
  }
}
