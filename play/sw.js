// The game moved to brucesweater.github.io/bruce-run (2026-12-27). Browsers that kept its old worker fetch this one, which clears
// the old game files and removes itself. Saves are not touched.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try { for (const k of await caches.keys()) if (k.startsWith('brw-')) await caches.delete(k); } catch (_) { }
  await self.registration.unregister();
})()));
