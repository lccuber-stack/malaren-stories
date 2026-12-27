// Mälaren Stories: sparar appen på enheten så att den startar direkt och utan nät.
// Själva uppdateringen sköts av appen, som lägger den nya versionen i samma lager när den är hel och kontrollerad.
const LAGER = 'lilla-villan', sida = u => { const x = new URL(u); return x.origin + x.pathname.replace(/index\.html$/, ''); };
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.mode !== 'navigate' || new URL(r.url).searchParams.has('ny')) return;
  e.respondWith((async () => { try { const s = await (await caches.open(LAGER)).match(sida(r.url)); if (s) return s; } catch { } return fetch(r); })());
});
