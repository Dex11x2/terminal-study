// بيخلّي الصفحة تفتح من غير نت: أول زيارة بتحفظ كل الملفات، وبعد كده لو فيه نت بيجيب الجديد ويحدّث المحفوظ،
// ولو مفيش نت بيعرض آخر نسخة محفوظة.
const CACHE = 'terminal-v446';
// محرك تمارين SQL (vendor/pglite، حوالي ٦ ميجا) مش بيتحفظ مع الصفحة: بيتحفظ أول ما تشغّل أول تمرين SQL، في كاش لوحده
// مبيتمسحش مع تغيير CACHE. غيّر الاسم ده بس لما تغيّر نسخة PGlite (tools/vendor-pglite.js).
// و React بتاع دروس React (vendor/react، حوالي ١.٢ ميجا) زيه: بيتحفظ مع أول معاينة، وغيّر اسمه لما تشغّل tools/vendor-react.js بنسخة جديدة.
const VENDORS = { pglite: 'terminal-vendor-pglite-0.5.8', react: 'terminal-vendor-react-19.3.1' };
// the site's own fonts (css/look.css). Only two are named in index.html (preload); the rest are reached from the CSS alone,
// so the list is written out here, or the page would open offline in the fallback fonts. Add a file here when you add one to fonts/.
const FONTS = ['noto-sans-arabic-arabic-wght-normal', 'source-sans-3-latin-wght-normal', 'source-sans-3-latin-ext-wght-normal',
  'jetbrains-mono-latin-wght-normal'].map(f => './fonts/' + f + '.woff2');

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    const html = await (await fetch('./index.html', { cache: 'no-store' })).text();
    // the tab files are listed in the page too, but they load when a tab opens, and that fetch caches them (below)
    const files = [...html.matchAll(/(?:src|href)="((?:js|css|icons)\/[^"]+)"/g)].map(m => './' + m[1]).filter(f => !f.startsWith('./js/tabs/'));
    await c.addAll(['./', './index.html', './manifest.webmanifest', './js/sql-worker.js', ...FONTS, ...new Set(files)]);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && !Object.values(VENDORS).includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !/^fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) return;
  // vendor files are fixed per version: cache first, the network only the first time
  const vendor = same && VENDORS[(url.pathname.match(/\/vendor\/([^/]+)\//) || [])[1]];
  if (vendor) {
    e.respondWith((async () => {
      const c = await caches.open(vendor), hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok) e.waitUntil(c.put(req, r.clone()));
      return r;
    })());
    return;
  }
  // network first, so every update shows up on the next load; the cache is only the offline fallback
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    try {
      const r = await fetch(req, same ? { cache: 'no-cache' } : undefined);
      if (r.ok || r.type === 'opaque') e.waitUntil(c.put(req, r.clone()));
      return r;
    } catch (err) {
      const hit = await c.match(req, { ignoreSearch: same });
      if (hit) return hit;
      return req.mode === 'navigate' ? (await c.match('./index.html')) : Response.error();
    }
  })());
});
