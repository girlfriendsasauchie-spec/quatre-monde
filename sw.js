/* Service worker : fonctionne hors ligne, se met à jour tout seul quand le site change */
const VERSION = 'qm-1798387506';
const CORE = ['./', 'index.html', 'pantheon.html', 'grok.html', 'manifest.webmanifest', 'shared/art.js', 'shared/combat.js', 'shared/engine.js', 'shared/pantheon.js', 'shared/procgen.js', 'shared/chronique.css', 'blackclover/chronique.html', 'bleach/chronique.html', 'bluelock/chronique.html', 'kimetsu/chronique.html', 'blackclover/carriere.html', 'bleach/carriere.html', 'bluelock/carriere.html', 'kimetsu/carriere.html', 'blackclover/data.js', 'bleach/data.js', 'bluelock/data.js', 'kimetsu/data.js', 'icons/apple-touch-icon.png', 'icons/favicon-64.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
self.addEventListener('install', e=>{ e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{
  const req = e.request; if(req.method!=='GET') return;
  const url = new URL(req.url);
  const ok = url.origin===location.origin || /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!ok) return;
  /* cache d'abord, puis mise à jour en arrière-plan */
  e.respondWith(caches.open(VERSION).then(async cache=>{
    const hit = await cache.match(req, {ignoreSearch:true});
    const net = fetch(req).then(r=>{ if(r && (r.ok||r.type==='opaque')) cache.put(req, r.clone()); return r; }).catch(()=>null);
    return hit || (await net) || (req.mode==='navigate' ? cache.match('index.html') : new Response('', {status:504}));
  }));
});
